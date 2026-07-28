<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds deterministic aggregate segment summaries from commerce observations.
 */
final class Customer_Segment_Aggregator {

    private const HIGH_VALUE_THRESHOLD_MINIMUM = 10;
    private const HIGH_CART_THRESHOLD_MINIMUM  = 10;

    /**
     * @param array<int,array<string,mixed>|object> $period_rows
     * @param array<int,array<string,mixed>|object> $history_rows
     * @param array<string,mixed>                   $catalog_context
     *
     * @return array<string,mixed>
     */
    public function build(
        array $period_rows,
        array $history_rows,
        int $days,
        int $minimum_population,
        bool $truncated = false,
        array $catalog_context = []
    ): array {
        $days               = min( 365, max( 1, $days ) );
        $minimum_population = min( 100, max( 5, $minimum_population ) );
        $observations       = ( new Customer_Segment_Observation_Collector() )->collect(
            $period_rows,
            $history_rows
        );

        return $this->build_from_observations(
            $observations,
            $days,
            $minimum_population,
            $truncated,
            $catalog_context
        );
    }

    /**
     * Build the aggregate contract from a previously collected bounded observation set.
     *
     * @param array<string,mixed> $observations
     * @param array<string,mixed> $catalog_context
     *
     * @return array<string,mixed>
     */
    public function build_from_observations(
        array $observations,
        int $days,
        int $minimum_population,
        bool $truncated = false,
        array $catalog_context = []
    ): array {
        $days               = min( 365, max( 1, $days ) );
        $minimum_population = min( 100, max( 5, $minimum_population ) );
        $definitions        = Customer_Segment_Definitions::all();

        $registered_spend    = $observations['registered_spend'];
        $high_value_required = max( self::HIGH_VALUE_THRESHOLD_MINIMUM, $minimum_population );
        $high_value_threshold = count( $registered_spend ) >= $high_value_required
            ? $this->percentile( array_values( $registered_spend ), 0.75 )
            : null;
        $high_value_members  = $this->threshold_members( $registered_spend, $high_value_threshold );

        $session_values      = $observations['session_values'];
        $high_cart_required  = max( self::HIGH_CART_THRESHOLD_MINIMUM, $minimum_population );
        $high_cart_threshold = count( $session_values ) >= $high_cart_required
            ? $this->percentile( array_values( $session_values ), 0.75 )
            : null;
        $high_cart_sessions  = $this->threshold_members( $session_values, $high_cart_threshold );
        $affinity            = $this->top_affinity(
            $observations['product_audiences'],
            $catalog_context
        );

        $segments = [];
        foreach ( $definitions as $key => $definition ) {
            $segments[] = $this->build_segment(
                $key,
                $definition,
                $observations,
                $minimum_population,
                $high_value_required,
                $high_value_threshold,
                $high_value_members,
                $high_cart_required,
                $high_cart_threshold,
                $high_cart_sessions,
                $affinity
            );
        }

        return $this->response(
            $segments,
            $observations,
            $days,
            $minimum_population,
            $truncated,
            $high_value_threshold,
            $high_cart_threshold
        );
    }

    /**
     * @param array<string,mixed> $definition
     * @param array<string,mixed> $observations
     * @param array<string,bool>  $high_value_members
     * @param array<string,bool>  $high_cart_sessions
     * @param array<string,mixed> $affinity
     *
     * @return array<string,mixed>
     */
    private function build_segment(
        string $key,
        array $definition,
        array $observations,
        int $minimum_population,
        int $high_value_required,
        ?float $high_value_threshold,
        array $high_value_members,
        int $high_cart_required,
        ?float $high_cart_threshold,
        array $high_cart_sessions,
        array $affinity
    ): array {
        if ( 'first_order' === $key || 'repeat_order' === $key ) {
            return $this->order_segment(
                $definition,
                $observations['order_groups'][ $key ],
                $minimum_population
            );
        }

        if ( 'high_cart_value_session' === $key ) {
            if ( null === $high_cart_threshold ) {
                return $this->collecting_segment(
                    $definition,
                    $high_cart_required,
                    'threshold_population_insufficient'
                );
            }

            return $this->session_segment(
                $definition,
                $high_cart_sessions,
                $observations['sessions'],
                $minimum_population,
                [
                    'metric'    => 'cart_value',
                    'threshold' => round( $high_cart_threshold, 2 ),
                    'quantile'  => 0.75,
                ]
            );
        }

        if ( 'product_category_affinity' === $key ) {
            if ( empty( $affinity['members'] ) ) {
                return $this->collecting_segment(
                    $definition,
                    $minimum_population,
                    'catalog_affinity_unavailable'
                );
            }

            return $this->identity_segment(
                $definition,
                $affinity['members'],
                $observations['identities'],
                $minimum_population,
                [
                    'entity_type'  => $affinity['entity_type'],
                    'entity_id'    => $affinity['entity_id'],
                    'entity_label' => $affinity['entity_label'],
                    'metric'       => 'unique_commerce_identities',
                ]
            );
        }

        if ( 'high_value_customer' === $key ) {
            if ( null === $high_value_threshold ) {
                return $this->collecting_segment(
                    $definition,
                    $high_value_required,
                    'threshold_population_insufficient'
                );
            }

            return $this->identity_segment(
                $definition,
                $high_value_members,
                $observations['identities'],
                $minimum_population,
                [
                    'metric'    => 'customer_revenue',
                    'threshold' => round( $high_value_threshold, 2 ),
                    'quantile'  => 0.75,
                ]
            );
        }

        return $this->identity_segment(
            $definition,
            $observations['memberships'][ $key ] ?? [],
            $observations['identities'],
            $minimum_population
        );
    }

    /**
     * @param array<int,array<string,mixed>> $segments
     * @param array<string,mixed>            $observations
     *
     * @return array<string,mixed>
     */
    private function response(
        array $segments,
        array $observations,
        int $days,
        int $minimum_population,
        bool $truncated,
        ?float $high_value_threshold,
        ?float $high_cart_threshold
    ): array {
        $ready = count(
            array_filter(
                $segments,
                static fn( array $segment ): bool => 'ready' === $segment['status']
            )
        );
        $suppressed = count(
            array_filter(
                $segments,
                static fn( array $segment ): bool => 'insufficient' === $segment['status']
            )
        );
        $collecting = count(
            array_filter(
                $segments,
                static fn( array $segment ): bool => 'collecting' === $segment['status']
            )
        );
        $status = $truncated ? 'partial' : ( $ready > 0 ? 'ready' : 'collecting' );

        return [
            'schema_version'     => Customer_Segment_Definitions::SCHEMA_VERSION,
            'days'               => $days,
            'status'             => $status,
            'minimum_population' => $minimum_population,
            'privacy'            => [
                'aggregate_only'               => true,
                'small_populations_suppressed' => true,
                'customer_identity_exposed'    => false,
                'sensitive_inference_used'     => false,
            ],
            'coverage'           => [
                'event_rows'          => count( $observations['period_rows'] ),
                'history_rows'        => count( $observations['history_rows'] ),
                'truncated'           => $truncated,
                'available_segments'  => $ready,
                'suppressed_segments' => $suppressed,
                'collecting_segments' => $collecting,
                'history_scope'       => 'cartlane_observed',
            ],
            'thresholds'         => [
                'high_value_customer' => null === $high_value_threshold
                    ? null
                    : round( $high_value_threshold, 2 ),
                'high_cart_value_session' => null === $high_cart_threshold
                    ? null
                    : round( $high_cart_threshold, 2 ),
            ],
            'aggregate'          => $this->aggregate_summary( $observations ),
            'segments'           => $segments,
        ];
    }

    /**
     * @param array<string,mixed> $observations
     *
     * @return array<string,mixed>
     */
    private function aggregate_summary( array $observations ): array {
        $orders            = [];
        $checkout_sessions = [];
        $recovered_orders  = [];

        foreach ( $observations['identities'] ?? [] as $identity ) {
            if ( ! is_array( $identity ) ) {
                continue;
            }
            $orders += is_array( $identity['orders'] ?? null ) ? $identity['orders'] : [];
            $checkout_sessions += is_array( $identity['checkout_sessions'] ?? null )
                ? $identity['checkout_sessions']
                : [];
            $recovered_orders += is_array( $identity['recovered_orders'] ?? null )
                ? $identity['recovered_orders']
                : [];
        }

        return [
            'population' => count( $observations['identities'] ?? [] ),
            'metrics'    => $this->metrics( $orders, $checkout_sessions, $recovered_orders ),
        ];
    }

    /**
     * @param array<string,float> $values
     *
     * @return array<string,bool>
     */
    private function threshold_members( array $values, ?float $threshold ): array {
        if ( null === $threshold ) {
            return [];
        }

        $members = [];
        foreach ( $values as $key => $value ) {
            if ( $value >= $threshold ) {
                $members[ $key ] = true;
            }
        }
        return $members;
    }

    /**
     * @param array<string,mixed>               $definition
     * @param array<string,bool>                $members
     * @param array<string,array<string,mixed>> $identities
     * @param array<string,mixed>               $evidence
     *
     * @return array<string,mixed>
     */
    private function identity_segment(
        array $definition,
        array $members,
        array $identities,
        int $minimum_population,
        array $evidence = []
    ): array {
        $population = count( $members );
        if ( $population < $minimum_population ) {
            return $this->insufficient_segment( $definition, $minimum_population, $evidence );
        }

        $orders            = [];
        $checkout_sessions = [];
        $recovered_orders  = [];
        foreach ( $members as $identity_key => $_included ) {
            if ( ! isset( $identities[ $identity_key ] ) ) {
                continue;
            }
            $identity = $identities[ $identity_key ];
            $orders += $identity['orders'];
            $checkout_sessions += $identity['checkout_sessions'];
            $recovered_orders += $identity['recovered_orders'];
        }

        return $this->ready_segment(
            $definition,
            $population,
            $this->metrics( $orders, $checkout_sessions, $recovered_orders ),
            $minimum_population,
            $evidence
        );
    }

    /**
     * @param array<string,mixed>               $definition
     * @param array<string,array<string,mixed>> $orders
     *
     * @return array<string,mixed>
     */
    private function order_segment( array $definition, array $orders, int $minimum_population ): array {
        $population = count( $orders );
        if ( $population < $minimum_population ) {
            return $this->insufficient_segment( $definition, $minimum_population );
        }

        return $this->ready_segment(
            $definition,
            $population,
            $this->metrics( $orders, [], [] ),
            $minimum_population
        );
    }

    /**
     * @param array<string,mixed>               $definition
     * @param array<string,bool>                $members
     * @param array<string,array<string,mixed>> $sessions
     * @param array<string,mixed>               $evidence
     *
     * @return array<string,mixed>
     */
    private function session_segment(
        array $definition,
        array $members,
        array $sessions,
        int $minimum_population,
        array $evidence
    ): array {
        $population = count( $members );
        if ( $population < $minimum_population ) {
            return $this->insufficient_segment( $definition, $minimum_population, $evidence );
        }

        $orders            = [];
        $checkout_sessions = [];
        $recovered_orders  = [];
        foreach ( $members as $session_key => $_included ) {
            if ( ! isset( $sessions[ $session_key ] ) ) {
                continue;
            }
            $session = $sessions[ $session_key ];
            $orders += $session['orders'];
            $recovered_orders += $session['recovered_orders'];
            if ( ! empty( $session['checkout'] ) ) {
                $checkout_sessions[ $session_key ] = true;
            }
        }

        return $this->ready_segment(
            $definition,
            $population,
            $this->metrics( $orders, $checkout_sessions, $recovered_orders ),
            $minimum_population,
            $evidence
        );
    }

    /**
     * @param array<string,array<string,mixed>> $orders
     * @param array<string,bool>                $checkout_sessions
     * @param array<string,array<string,mixed>> $recovered_orders
     *
     * @return array<string,mixed>
     */
    private function metrics( array $orders, array $checkout_sessions, array $recovered_orders ): array {
        $revenue = array_reduce(
            $orders,
            static fn( float $sum, array $order ): float => $sum + (float) $order['revenue'],
            0.0
        );
        $recovered_revenue = array_reduce(
            $recovered_orders,
            static fn( float $sum, array $order ): float => $sum + (float) $order['revenue'],
            0.0
        );
        $order_count    = count( $orders );
        $checkout_count = count( $checkout_sessions );

        return [
            'orders'              => $order_count,
            'revenue'             => round( $revenue, 2 ),
            'average_order_value' => $order_count > 0 ? round( $revenue / $order_count, 2 ) : 0.0,
            'checkout_sessions'   => $checkout_count,
            'conversion_rate'     => $checkout_count > 0
                ? round( min( 100, ( $order_count / $checkout_count ) * 100 ), 1 )
                : null,
            'recovered_orders'    => count( $recovered_orders ),
            'recovered_revenue'   => round( $recovered_revenue, 2 ),
        ];
    }

    /**
     * @param array<string,mixed> $definition
     * @param array<string,mixed> $metrics
     * @param array<string,mixed> $evidence
     *
     * @return array<string,mixed>
     */
    private function ready_segment(
        array $definition,
        int $population,
        array $metrics,
        int $minimum_population,
        array $evidence = []
    ): array {
        return array_merge(
            $definition,
            [
                'status'     => 'ready',
                'population' => $population,
                'metrics'    => $metrics,
                'evidence'   => array_merge(
                    [
                        'reason_code'        => 'segment_ready',
                        'minimum_population' => $minimum_population,
                    ],
                    $evidence
                ),
            ]
        );
    }

    /**
     * @param array<string,mixed> $definition
     * @param array<string,mixed> $evidence
     *
     * @return array<string,mixed>
     */
    private function insufficient_segment(
        array $definition,
        int $minimum_population,
        array $evidence = []
    ): array {
        return array_merge(
            $definition,
            [
                'status'     => 'insufficient',
                'population' => null,
                'metrics'    => null,
                'evidence'   => array_merge(
                    [
                        'reason_code'        => 'minimum_population_not_met',
                        'minimum_population' => $minimum_population,
                    ],
                    $evidence
                ),
            ]
        );
    }

    /**
     * @param array<string,mixed> $definition
     *
     * @return array<string,mixed>
     */
    private function collecting_segment(
        array $definition,
        int $required_population,
        string $reason_code
    ): array {
        return array_merge(
            $definition,
            [
                'status'     => 'collecting',
                'population' => null,
                'metrics'    => null,
                'evidence'   => [
                    'reason_code'        => $reason_code,
                    'minimum_population' => $required_population,
                ],
            ]
        );
    }

    /**
     * @param array<int,float|int> $values
     */
    private function percentile( array $values, float $quantile ): float {
        $values = array_values(
            array_filter(
                array_map( 'floatval', $values ),
                static fn( float $value ): bool => $value >= 0
            )
        );
        if ( [] === $values ) {
            return 0.0;
        }

        sort( $values, SORT_NUMERIC );
        $index = max(
            0,
            min( count( $values ) - 1, (int) ceil( $quantile * count( $values ) ) - 1 )
        );
        return (float) $values[ $index ];
    }

    /**
     * @param array<int,array<string,bool>> $product_audiences
     * @param array<string,mixed>           $catalog_context
     *
     * @return array<string,mixed>
     */
    private function top_affinity( array $product_audiences, array $catalog_context ): array {
        $candidates         = [];
        $products           = is_array( $catalog_context['products'] ?? null )
            ? $catalog_context['products']
            : [];
        $categories         = is_array( $catalog_context['categories'] ?? null )
            ? $catalog_context['categories']
            : [];
        $product_categories = is_array( $catalog_context['product_categories'] ?? null )
            ? $catalog_context['product_categories']
            : [];

        foreach ( $product_audiences as $product_id => $members ) {
            $candidates[] = [
                'entity_type'  => 'product',
                'entity_id'    => (int) $product_id,
                'entity_label' => sanitize_text_field( (string) ( $products[ $product_id ] ?? '' ) ),
                'members'      => $members,
            ];
        }

        $category_audiences = [];
        foreach ( $product_audiences as $product_id => $members ) {
            foreach ( (array) ( $product_categories[ $product_id ] ?? [] ) as $category_id ) {
                $category_id = absint( $category_id );
                if ( $category_id <= 0 ) {
                    continue;
                }
                if ( ! isset( $category_audiences[ $category_id ] ) ) {
                    $category_audiences[ $category_id ] = [];
                }
                $category_audiences[ $category_id ] += $members;
            }
        }

        foreach ( $category_audiences as $category_id => $members ) {
            $candidates[] = [
                'entity_type'  => 'category',
                'entity_id'    => (int) $category_id,
                'entity_label' => sanitize_text_field( (string) ( $categories[ $category_id ] ?? '' ) ),
                'members'      => $members,
            ];
        }

        usort(
            $candidates,
            static function ( array $left, array $right ): int {
                $population = count( $right['members'] ) <=> count( $left['members'] );
                if ( 0 !== $population ) {
                    return $population;
                }
                $type = strcmp( (string) $left['entity_type'], (string) $right['entity_type'] );
                return 0 !== $type
                    ? $type
                    : (int) $left['entity_id'] <=> (int) $right['entity_id'];
            }
        );

        if ( [] === $candidates ) {
            return [ 'members' => [] ];
        }

        $winner = $candidates[0];
        if ( '' === $winner['entity_label'] ) {
            $winner['entity_label'] = 'product' === $winner['entity_type']
                ? sprintf(
                    /* translators: %d is a WooCommerce product ID. */
                    cartlane_i18n_text( 'Product #%d', 'cartlane' ),
                    absint( $winner['entity_id'] )
                )
                : sprintf(
                    /* translators: %d is a WooCommerce product-category ID. */
                    cartlane_i18n_text( 'Category #%d', 'cartlane' ),
                    absint( $winner['entity_id'] )
                );
        }
        return $winner;
    }
}
