<?php
namespace CartLane\Modules\Analytics\Dashboard\Attribution;

use CartLane\Modules\Analytics\Analytics_Metric_Change;

defined( 'ABSPATH' ) || exit;

final class Registry {

    /**
     * @var array<int,Provider_Interface>|null
     */
    private ?array $providers;

    /**
     * @param array<int,Provider_Interface>|null $providers
     */
    public function __construct( ?array $providers = null ) {
        $this->providers = $providers;
    }

    /**
     * @param array<string,mixed> $period
     * @return array<string,mixed>
     */
    public function get( array $period ): array {
        $providers = $this->providers( $period );
        $currency  = \CartLane\Core\Currency::code();
        $current   = $this->collect_window( 'current', is_array( $period['current'] ?? null ) ? $period['current'] : [], $providers, $currency );
        $previous  = $this->collect_window( 'previous', is_array( $period['previous'] ?? null ) ? $period['previous'] : [], $providers, $currency );
        $change    = ( new Analytics_Metric_Change() )->calculate(
            $current['total'],
            $previous['total'],
            'percent',
            'up',
            $this->comparison_status( $current, $previous )
        );

        return [
            'schema_version'     => '1.0',
            'status'             => $this->status( $current, $previous ),
            'label'              => 'tracked_revenue_impact',
            'currency'           => $currency,
            'attribution_policy' => [
                'version'                  => '1.0',
                'comparison'               => 'previous_equal_period',
                'priority_order'           => array_map(
                    static fn( Provider_Interface $provider ): string => $provider->get_key(),
                    $providers
                ),
                'overlap_strategy'         => 'first_provider_for_order_identity_wins',
                'unsupported_pro_revenue'  => [
                    'upsells',
                    'smart_offers',
                    'funnels',
                    'pricing',
                    'experiments',
                ],
            ],
            'current'            => $current,
            'previous'           => $previous,
            'comparison'         => $change,
        ];
    }

    /**
     * @param array<string,mixed> $period
     * @return array<int,Provider_Interface>
     */
    private function providers( array $period ): array {
        $providers = $this->providers ?? [
            new Cart_Recovery_Provider(),
            new Order_Bump_Provider(),
        ];

        $providers = apply_filters( 'cartlane_dashboard_attribution_providers', $providers, $period );

        return array_values(
            array_filter(
                is_array( $providers ) ? $providers : [],
                static fn( $provider ): bool => $provider instanceof Provider_Interface
            )
        );
    }

    /**
     * @param array<int,Provider_Interface> $providers
     * @param array<string,mixed>                                 $window
     * @return array<string,mixed>
     */
    private function collect_window( string $kind, array $window, array $providers, string $currency ): array {
        $provider_results = [];
        $included         = [];
        $excluded         = [];
        $seen_dedupe      = [];
        $seen_overlap     = [];

        foreach ( $providers as $provider ) {
            $result = $this->provider_result( $provider, array_merge( $window, [ 'kind' => $kind ] ) );
            $provider_results[] = $this->provider_summary( $result );

            foreach ( is_array( $result['contributions'] ?? null ) ? $result['contributions'] : [] as $contribution ) {
                if ( ! is_array( $contribution ) ) {
                    continue;
                }

                $normalized = $this->normalize_contribution( $provider->get_key(), $contribution, $currency );
                if ( null === $normalized ) {
                    continue;
                }

                $dedupe = $normalized['deduplication_key'];
                $overlap = $normalized['overlap_key'];

                if ( isset( $seen_dedupe[ $dedupe ] ) || isset( $seen_overlap[ $overlap ] ) ) {
                    $normalized['excluded_reason'] = isset( $seen_dedupe[ $dedupe ] )
                        ? 'duplicate_contribution'
                        : 'overlapping_order_identity';
                    $excluded[] = $normalized;
                    continue;
                }

                $seen_dedupe[ $dedupe ]  = true;
                $seen_overlap[ $overlap ] = true;
                $included[] = $normalized;
            }
        }

        return [
            'status'                 => $this->window_status( $provider_results ),
            'total'                  => round(
                array_reduce(
                    $included,
                    static fn( float $sum, array $item ): float => $sum + (float) $item['amount'],
                    0.0
                ),
                2
            ),
            'contributions'          => $included,
            'excluded_contributions' => $excluded,
            'providers'              => $provider_results,
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function provider_result( Provider_Interface $provider, array $window ): array {
        try {
            $result = $provider->get_contribution( $window );
        } catch ( \Throwable $throwable ) {
            $result = [
                'key'           => $provider->get_key(),
                'schema_version'=> '1.0',
                'status'        => 'unavailable',
                'reason_code'   => 'provider_exception',
                'coverage'      => 'unavailable',
                'contributions' => [],
            ];
        }

        return is_array( $result ) ? $result : [
            'key'           => $provider->get_key(),
            'schema_version'=> '1.0',
            'status'        => 'unavailable',
            'reason_code'   => 'invalid_provider_response',
            'coverage'      => 'unavailable',
            'contributions' => [],
        ];
    }

    /**
     * @param array<string,mixed> $result
     * @return array<string,mixed>
     */
    private function provider_summary( array $result ): array {
        $contributions = is_array( $result['contributions'] ?? null ) ? $result['contributions'] : [];

        return [
            'key'            => sanitize_key( (string) ( $result['key'] ?? '' ) ),
            'schema_version' => sanitize_text_field( (string) ( $result['schema_version'] ?? '1.0' ) ),
            'status'         => $this->status_value( $result['status'] ?? 'unavailable' ),
            'reason_code'    => sanitize_key( (string) ( $result['reason_code'] ?? '' ) ),
            'source'         => sanitize_key( (string) ( $result['source'] ?? '' ) ),
            'coverage'       => sanitize_key( (string) ( $result['coverage'] ?? 'unavailable' ) ),
            'count'          => count( $contributions ),
        ];
    }

    /**
     * @param array<string,mixed> $contribution
     * @return array<string,mixed>|null
     */
    private function normalize_contribution( string $provider_key, array $contribution, string $expected_currency ): ?array {
        $amount = round( max( 0, (float) ( $contribution['amount'] ?? $contribution['revenue'] ?? 0 ) ), 2 );
        if ( $amount <= 0 ) {
            return null;
        }

        $currency = \CartLane\Core\Currency::code( (string) ( $contribution['currency'] ?? $expected_currency ) );
        if ( $currency !== $expected_currency ) {
            return null;
        }

        $order_id = absint( $contribution['order_id'] ?? 0 );
        if ( $order_id <= 0 ) {
            return null;
        }

        $dedupe = sanitize_key( (string) ( $contribution['deduplication_key'] ?? '' ) );
        if ( '' === $dedupe ) {
            $dedupe = sanitize_key( $provider_key . ':' . $order_id . ':' . (string) ( $contribution['object_id'] ?? '0' ) );
        }

        return [
            'key'                => sanitize_key( (string) ( $contribution['key'] ?? $dedupe ) ),
            'provider'           => sanitize_key( $provider_key ),
            'order_id'           => $order_id,
            'object_id'          => absint( $contribution['object_id'] ?? 0 ),
            'amount'             => $amount,
            'currency'           => $currency,
            'source'             => sanitize_key( (string) ( $contribution['source'] ?? '' ) ),
            'attribution_method' => sanitize_key( (string) ( $contribution['attribution_method'] ?? '' ) ),
            'deduplication_key'  => $dedupe,
            'overlap_key'        => sanitize_key( (string) ( $contribution['overlap_key'] ?? 'order:' . $order_id ) ),
            'evidence_count'     => absint( $contribution['evidence_count'] ?? 1 ),
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $providers
     */
    private function window_status( array $providers ): string {
        if ( [] === $providers ) {
            return 'unavailable';
        }

        foreach ( $providers as $provider ) {
            if ( 'ready' === ( $provider['status'] ?? '' ) ) {
                return 'ready';
            }
        }

        return 'unavailable';
    }

    /**
     * @param array<string,mixed> $current
     * @param array<string,mixed> $previous
     */
    private function comparison_status( array $current, array $previous ): string {
        if ( 'ready' !== $current['status'] || 'ready' !== $previous['status'] ) {
            return 'unavailable';
        }

        return 'ready';
    }

    /**
     * @param array<string,mixed> $current
     * @param array<string,mixed> $previous
     */
    private function status( array $current, array $previous ): string {
        if ( 'ready' === $current['status'] || 'ready' === $previous['status'] ) {
            return 'ready';
        }

        return 'unavailable';
    }

    private function status_value( mixed $status ): string {
        $status = sanitize_key( (string) $status );

        return in_array(
            $status,
            [ 'ready', 'no_previous_activity', 'insufficient_data', 'tracking_incomplete', 'not_applicable', 'unavailable' ],
            true
        ) ? $status : 'unavailable';
    }
}
