<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Loads bounded privacy-safe commerce events and returns aggregate customer segments.
 */
final class Customer_Segment_Query {

    private const CACHE_TTL = 10 * MINUTE_IN_SECONDS;
    private const MAX_DAYS  = 365;

    /**
     * Return the aggregate segment contract with an optional canonical selection.
     *
     * @return array<string,mixed>
     */
    public function get( int $days = 30, string $selected_segment = '' ): array {
        $days             = min( self::MAX_DAYS, max( 1, $days ) );
        $selected_segment = Customer_Segment_Definitions::normalize_key( $selected_segment );
        $cache_key        = Analytics_Cache_Version::key( "customer_segments_{$days}" );
        $cached           = get_transient( $cache_key );

        if ( false !== $cached && is_array( $cached ) ) {
            $response = $this->with_selection( $cached, $selected_segment );
            return $this->with_trend( $response, $selected_segment, $days );
        }

        $context  = $this->load_context( $days );
        $segments = $this->build_response( $context, $days );

        set_transient( $cache_key, $segments, self::CACHE_TTL );

        $response = $this->with_selection( $segments, $selected_segment );
        return $this->with_trend( $response, $selected_segment, $days );
    }

    /**
     * Build the internal membership context used by server-side Analytics filters.
     * Customer identities are never returned through the REST response.
     *
     * @return array<string,mixed>
     */
    public function get_filter_context( int $days, string $segment_key ): array {
        $days        = min( self::MAX_DAYS, max( 1, $days ) );
        $segment_key = Customer_Segment_Definitions::normalize_key( $segment_key );

        if ( '' === $segment_key ) {
            return [
                'status'      => 'invalid',
                'segment_key' => '',
                'days'        => $days,
            ];
        }

        $context  = $this->load_context( $days );
        $response = $this->with_selection( $this->build_response( $context, $days ), $segment_key );

        return ( new Customer_Segment_Filter() )->build_context(
            $segment_key,
            $context['observations'],
            $context['catalog'],
            $response
        );
    }

    /**
     * @return array<string,mixed>
     */
    private function load_context( int $days ): array {
        $date_from    = $this->date_from( $days );
        $history_from = gmdate(
            'Y-m-d 00:00:00',
            strtotime( $date_from . ' -' . Customer_Segment_Definitions::history_lookback_days() . ' days' )
        );

        return ( new Customer_Segment_Window_Query() )->load( $date_from, '', $history_from );
    }

    /**
     * @param array<string,mixed> $context
     *
     * @return array<string,mixed>
     */
    private function build_response( array $context, int $days ): array {
        $segments = ( new Customer_Segment_Aggregator() )->build_from_observations(
            $context['observations'],
            $days,
            Customer_Segment_Definitions::minimum_population(),
            (bool) $context['truncated'],
            $context['catalog']
        );
        $segments['coverage']['max_event_rows'] = (int) $context['max_rows'];
        $segments['coverage']['history_lookback_days'] = Customer_Segment_Definitions::history_lookback_days();
        $segments['query_contract'] = [
            'schema_version'                    => '1.0',
            'strategy'                          => 'bounded_event_windows',
            'cache_versioned'                   => true,
            'cache_ttl_seconds'                 => self::CACHE_TTL,
            'max_rows_per_window'               => (int) $context['max_rows'],
            'selected_trend_additional_windows' => 2,
            'customer_membership_exported'      => false,
        ];

        if ( ! $this->is_valid_response( $segments, $days ) ) {
            return $this->fallback_response( $days, (int) $context['max_rows'] );
        }

        return $segments;
    }

    /**
     * @param array<string,mixed> $response
     *
     * @return array<string,mixed>
     */
    private function with_selection( array $response, string $selected_segment ): array {
        $definitions = Customer_Segment_Definitions::all();
        $available   = [];
        $selected    = null;

        foreach ( $response['segments'] ?? [] as $segment ) {
            if ( ! is_array( $segment ) ) {
                continue;
            }
            $key = Customer_Segment_Definitions::normalize_key( $segment['key'] ?? '' );
            if ( '' === $key ) {
                continue;
            }
            if ( 'ready' === (string) ( $segment['status'] ?? '' ) ) {
                $available[] = $key;
            }
            if ( $key === $selected_segment ) {
                $selected = $segment;
            }
        }

        $response['filter_contract'] = [
            'schema_version' => '1.0',
            'selected'       => $selected_segment,
            'available_keys' => array_values( array_unique( $available ) ),
            'canonical_keys' => Customer_Segment_Definitions::keys(),
            'reset_key'      => '',
            'url_parameter'  => 'segment',
        ];

        if ( '' === $selected_segment ) {
            $response['selection'] = null;
            return $response;
        }

        if ( null === $selected ) {
            $definition = $definitions[ $selected_segment ] ?? [];
            $response['selection'] = [
                'key'         => $selected_segment,
                'label'       => (string) ( $definition['label'] ?? $selected_segment ),
                'description' => (string) ( $definition['description'] ?? '' ),
                'status'      => 'collecting',
                'population'  => null,
                'metrics'     => null,
                'comparison'  => $this->comparison_state( 'collecting', false ),
                'trend'       => null,
            ];
            return $response;
        }

        $selected_status = sanitize_key( (string) ( $selected['status'] ?? 'collecting' ) );
        $truncated       = ! empty( $response['coverage']['truncated'] );
        if ( 'ready' === $selected_status ) {
            $selected['comparison'] = $this->comparison(
                $selected,
                $response['aggregate'] ?? [],
                $truncated
            );
        } else {
            $selected['comparison'] = $this->comparison_state(
                'insufficient' === $selected_status ? 'protected' : 'collecting',
                $truncated
            );
        }
        $selected['trend'] = null;
        $response['selection'] = $selected;

        return $response;
    }

    /**
     * @param array<string,mixed> $segment
     * @param array<string,mixed> $aggregate
     *
     * @return array<string,mixed>
     */
    private function comparison( array $segment, array $aggregate, bool $truncated ): array {
        $segment_metrics   = is_array( $segment['metrics'] ?? null ) ? $segment['metrics'] : [];
        $aggregate_metrics = is_array( $aggregate['metrics'] ?? null ) ? $aggregate['metrics'] : [];

        return [
            'schema_version'     => '1.1',
            'status'             => $truncated ? 'partial' : 'ready',
            'baseline'           => 'all_observed_commerce',
            'coverage_truncated' => $truncated,
            'limitations'        => $truncated ? [ 'bounded_query_limit_reached' ] : [],
            'population_share' => $this->percent_share(
                (float) ( $segment['population'] ?? 0 ),
                (float) ( $aggregate['population'] ?? 0 )
            ),
            'order_share'      => $this->percent_share(
                (float) ( $segment_metrics['orders'] ?? 0 ),
                (float) ( $aggregate_metrics['orders'] ?? 0 )
            ),
            'revenue_share'    => $this->percent_share(
                (float) ( $segment_metrics['revenue'] ?? 0 ),
                (float) ( $aggregate_metrics['revenue'] ?? 0 )
            ),
            'conversion_delta' => null === ( $segment_metrics['conversion_rate'] ?? null )
                || null === ( $aggregate_metrics['conversion_rate'] ?? null )
                ? null
                : round(
                    (float) $segment_metrics['conversion_rate']
                    - (float) $aggregate_metrics['conversion_rate'],
                    1
                ),
        ];
    }

    private function percent_share( float $value, float $total ): ?float {
        return $total > 0 ? round( min( 100, max( 0, ( $value / $total ) * 100 ) ), 1 ) : null;
    }

    /**
     * @return array<string,mixed>
     */
    private function comparison_state( string $status, bool $truncated ): array {
        return [
            'schema_version'     => '1.1',
            'status'             => $status,
            'baseline'           => 'all_observed_commerce',
            'coverage_truncated' => $truncated,
            'limitations'        => $truncated ? [ 'bounded_query_limit_reached' ] : [],
            'population_share'   => null,
            'order_share'        => null,
            'revenue_share'      => null,
            'conversion_delta'   => null,
        ];
    }

    /**
     * @param array<string,mixed> $response
     *
     * @return array<string,mixed>
     */
    private function with_trend(
        array $response,
        string $selected_segment,
        int $days
    ): array {
        if ( '' === $selected_segment || ! is_array( $response['selection'] ?? null ) ) {
            return $response;
        }

        $selection_status = sanitize_key(
            (string) ( $response['selection']['status'] ?? 'collecting' )
        );
        $previous = 'ready' === $selection_status
            ? $this->previous_response( $days, $selected_segment )
            : [];
        $periods = $this->period_contract( $days );
        $trend   = ( new Customer_Segment_Trend_Builder() )->build(
            $response,
            $previous,
            $selected_segment,
            $days,
            $periods
        );

        $response['selection']['trend'] = $trend;
        $response['trend_contract'] = [
            'schema_version'            => Customer_Segment_Trend_Builder::SCHEMA_VERSION,
            'comparison'                => 'previous_equal_period',
            'aggregate_only'            => true,
            'customer_history_exported' => false,
        ];

        return $response;
    }

    /**
     * @return array<string,mixed>
     */
    private function previous_response( int $days, string $selected_segment ): array {
        $periods   = $this->period_contract( $days );
        $cache_key = Analytics_Cache_Version::key(
            'customer_segments_previous_'
            . $days
            . '_'
            . str_replace( '-', '', $periods['current_end'] )
        );
        $cached = get_transient( $cache_key );

        if ( false !== $cached && is_array( $cached ) ) {
            return $this->with_selection( $cached, $selected_segment );
        }

        $history_from = gmdate(
            'Y-m-d 00:00:00',
            strtotime(
                $periods['previous_start']
                . ' -'
                . Customer_Segment_Definitions::history_lookback_days()
                . ' days'
            )
        );
        $context = ( new Customer_Segment_Window_Query() )->load(
            $periods['previous_start'] . ' 00:00:00',
            $periods['previous_end'] . ' 00:00:00',
            $history_from
        );
        $segments = $this->build_response( $context, $days );

        set_transient( $cache_key, $segments, self::CACHE_TTL );

        return $this->with_selection( $segments, $selected_segment );
    }

    /**
     * @return array<string,string>
     */
    private function period_contract( int $days ): array {
        $current_start  = substr( $this->date_from( $days ), 0, 10 );
        $current_end    = gmdate( 'Y-m-d' );
        $previous_end   = $current_start;
        $previous_start = gmdate(
            'Y-m-d',
            strtotime( $previous_end . ' -' . $days . ' days' )
        );

        return compact( 'current_start', 'current_end', 'previous_start', 'previous_end' );
    }

    /**
     * @return array<string,mixed>
     */
    private function fallback_response( int $days, int $max_rows ): array {
        return [
            'schema_version'     => Customer_Segment_Definitions::SCHEMA_VERSION,
            'days'               => $days,
            'status'             => 'collecting',
            'minimum_population' => Customer_Segment_Definitions::minimum_population(),
            'privacy'            => [
                'aggregate_only'               => true,
                'small_populations_suppressed' => true,
                'customer_identity_exposed'    => false,
                'sensitive_inference_used'     => false,
            ],
            'coverage'           => [
                'event_rows'            => 0,
                'history_rows'          => 0,
                'truncated'             => false,
                'available_segments'    => 0,
                'suppressed_segments'   => 0,
                'collecting_segments'   => count( Customer_Segment_Definitions::all() ),
                'history_scope'         => 'cartlane_observed',
                'max_event_rows'        => $max_rows,
                'history_lookback_days' => Customer_Segment_Definitions::history_lookback_days(),
            ],
            'query_contract'      => [
                'schema_version'                    => '1.0',
                'strategy'                          => 'bounded_event_windows',
                'cache_versioned'                   => true,
                'cache_ttl_seconds'                 => self::CACHE_TTL,
                'max_rows_per_window'               => $max_rows,
                'selected_trend_additional_windows' => 2,
                'customer_membership_exported'      => false,
            ],
            'thresholds'         => [
                'high_value_customer'     => null,
                'high_cart_value_session' => null,
            ],
            'aggregate'          => [
                'population' => 0,
                'metrics'    => [
                    'orders'              => 0,
                    'revenue'             => 0.0,
                    'average_order_value' => 0.0,
                    'checkout_sessions'   => 0,
                    'conversion_rate'     => null,
                    'recovered_orders'    => 0,
                    'recovered_revenue'   => 0.0,
                ],
            ],
            'segments'           => [],
        ];
    }

    private function date_from( int $days ): string {
        $offset = max( 0, $days - 1 );
        return gmdate( 'Y-m-d 00:00:00', strtotime( "-{$offset} days" ) );
    }

    private function is_valid_response( mixed $response, int $days ): bool {
        if ( ! is_array( $response )
            || Customer_Segment_Definitions::SCHEMA_VERSION !== (string) ( $response['schema_version'] ?? '' )
            || $days !== (int) ( $response['days'] ?? 0 )
            || ! is_array( $response['segments'] ?? null )
            || ! is_array( $response['privacy'] ?? null ) ) {
            return false;
        }

        if ( empty( $response['privacy']['aggregate_only'] )
            || empty( $response['privacy']['small_populations_suppressed'] )
            || ! empty( $response['privacy']['customer_identity_exposed'] ) ) {
            return false;
        }

        foreach ( $response['segments'] as $segment ) {
            if ( ! is_array( $segment )
                || '' === sanitize_key( (string) ( $segment['key'] ?? '' ) )
                || ! in_array(
                    (string) ( $segment['status'] ?? '' ),
                    [ 'ready', 'insufficient', 'collecting' ],
                    true
                ) ) {
                return false;
            }
        }

        return true;
    }
}
