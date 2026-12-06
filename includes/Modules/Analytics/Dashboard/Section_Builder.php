<?php
namespace CartLane\Modules\Analytics\Dashboard;

defined( 'ABSPATH' ) || exit;

/**
 * Builds non-metric Dashboard overview sections.
 */
final class Section_Builder {

    /**
     * @param array<string,mixed> $period
     * @return array<string,mixed>
     */
    public function period( array $period ): array {
        return [
            'current'         => [
                'from' => $this->string_or_null( $period['current']['from'] ?? null ),
                'to'   => $this->string_or_null( $period['current']['to'] ?? null ),
            ],
            'previous'        => [
                'from' => $this->string_or_null( $period['previous']['from'] ?? null ),
                'to'   => $this->string_or_null( $period['previous']['to'] ?? null ),
            ],
            'timezone'        => $this->string_or_null( $period['timezone'] ?? null ),
            'comparison_type' => $this->string_or_null( $period['type'] ?? null ) ?? 'previous_equal_period',
            'days'            => isset( $period['days'] ) ? absint( $period['days'] ) : null,
        ];
    }

    /**
     * @param array<string,mixed> $period
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    public function data_coverage( array $period, array $current ): array {
        $conversion_status = sanitize_key( (string) ( $current['conversion_status'] ?? '' ) );
        $status            = '' !== $conversion_status && 'complete' !== $conversion_status
            ? $this->coverage_status_from_conversion_status( $conversion_status )
            : 'unknown';

        return [
            'status'              => $status,
            'current_complete'    => null,
            'previous_complete'   => null,
            'tracking_started_at' => null,
            'source'              => 'analytics_overview_comparison',
            'policy'              => [
                'period_type'             => $this->string_or_null( $period['type'] ?? null ) ?? 'previous_equal_period',
                'store_revenue_model'     => 'tracked_gross_event_revenue',
                'tracked_impact_scope'    => [ 'order_bumps', 'recovered_carts' ],
                'unsupported_reason'      => 'refund_status_and_unified_attribution_not_implemented',
                'checkout_cohort_version' => $this->string_or_null( $current['checkout_cohort_version'] ?? null ),
            ],
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    public function checkout_journey( array $current ): array {
        $status = $this->metric_status_from_conversion_status(
            sanitize_key( (string) ( $current['conversion_status'] ?? '' ) )
        );
        $matched_sessions = $this->int_or_null( $current['matched_sessions'] ?? null );
        $matched_orders   = $this->int_or_null( $current['matched_orders'] ?? null );

        return [
            'status'                         => $status,
            'source'                         => 'checkout_cohort',
            'cohort_version'                 => $this->string_or_null( $current['checkout_cohort_version'] ?? null ),
            'tracked_checkout_sessions'      => $matched_sessions,
            'matched_completed_orders'       => $matched_orders,
            'tracked_sessions_without_order' => null !== $matched_sessions && null !== $matched_orders ? max( 0, $matched_sessions - $matched_orders ) : null,
            'unmatched_completed_orders'     => $this->int_or_null( $current['unmatched_orders'] ?? null ),
            'verified_checkout_conversion'   => $this->number_or_null( $current['conversion_rate'] ?? null ),
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<int,array<string,mixed>>
     */
    public function cartlane_results( array $current ): array {
        return [
            [
                'key'     => 'order_bumps',
                'status'  => 'ready',
                'source'  => 'analytics_order_bump_events',
                'metrics' => [
                    'verified_added_revenue' => $this->number_or_null( $current['bump_revenue'] ?? null ),
                    'impressions'            => $this->int_or_null( $current['bump_impressions'] ?? null ),
                    'acceptances'            => $this->int_or_null( $current['bump_accepted'] ?? null ),
                    'paid_conversions'       => $this->int_or_null( $current['bump_converted'] ?? null ),
                    'paid_conversion_rate'   => $this->number_or_null( $current['bump_conversion_rate'] ?? null ),
                ],
            ],
            [
                'key'     => 'cart_recovery',
                'status'  => 'ready',
                'source'  => 'abandoned_cart_records',
                'metrics' => [
                    'recovered_revenue' => $this->number_or_null( $current['recovered_revenue'] ?? null ),
                    'abandoned_carts'   => $this->int_or_null( $current['abandoned_carts'] ?? null ),
                    'recovered_carts'   => $this->int_or_null( $current['recovered_carts'] ?? null ),
                    'recovery_rate'     => $this->number_or_null( $current['recovery_rate'] ?? null ),
                    'delivery_failures' => $this->int_or_null( $current['recovery_email_failures'] ?? null ),
                ],
            ],
        ];
    }

    /**
     * @param array<string,mixed> $insights
     * @return array<string,mixed>
     */
    public function insight_group( array $insights, string $key ): array {
        $group = is_array( $insights[ $key ] ?? null ) ? $insights[ $key ] : [];

        return [
            'status'      => sanitize_key( (string) ( $group['status'] ?? 'unavailable' ) ),
            'reason_code' => sanitize_key( (string) ( $group['reason_code'] ?? 'source_missing' ) ),
            'items'       => is_array( $group['items'] ?? null ) ? $group['items'] : [],
        ];
    }

    private function metric_status_from_conversion_status( string $status ): string {
        if ( 'incomplete' === $status ) {
            return 'tracking_incomplete';
        }

        if ( 'collecting' === $status ) {
            return 'insufficient_data';
        }

        if ( '' === $status ) {
            return 'unavailable';
        }

        return 'ready';
    }

    private function coverage_status_from_conversion_status( string $status ): string {
        if ( 'incomplete' === $status ) {
            return 'partial';
        }

        if ( 'collecting' === $status ) {
            return 'partial';
        }

        if ( '' === $status ) {
            return 'unavailable';
        }

        return 'unknown';
    }

    private function number_or_null( mixed $value ): ?float {
        return is_numeric( $value ) ? (float) $value : null;
    }

    private function int_or_null( mixed $value ): ?int {
        return is_numeric( $value ) ? (int) $value : null;
    }

    private function string_or_null( mixed $value ): ?string {
        $value = is_scalar( $value ) ? trim( (string) $value ) : '';

        return '' === $value ? null : $value;
    }
}
