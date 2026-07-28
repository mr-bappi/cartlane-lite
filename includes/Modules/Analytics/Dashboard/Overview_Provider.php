<?php
namespace CartLane\Modules\Analytics\Dashboard;

use CartLane\Modules\Analytics\Analytics_Query;
use CartLane\Modules\Analytics\Dashboard\Attribution\Registry;
use CartLane\Modules\Analytics\Dashboard\Insights\Adapter;
use CartLane\Modules\Analytics\Dashboard\Series\Revenue_Provider;

defined( 'ABSPATH' ) || exit;

/**
 * Builds the merchant-safe Dashboard V2 overview payload.
 */
final class Overview_Provider {

    public const SCHEMA_VERSION = '1.0';

    /**
     * @param array<string,mixed>|null $comparison  Preloaded comparison payload for tests or orchestration.
     * @param array<string,mixed>|null $attribution Preloaded attribution payload for tests or orchestration.
     * @param array<string,mixed>|null $insights       Preloaded insight payload for tests or orchestration.
     * @param array<string,mixed>|null $revenue_series Preloaded revenue-series payload for tests or orchestration.
     * @return array<string,mixed>
     */
    public function get(
        int $days = 7,
        ?array $comparison = null,
        ?array $attribution = null,
        ?array $insights = null,
        ?array $revenue_series = null
    ): array {
        $comparison = $comparison ?? ( new Analytics_Query() )->get_overview_comparison( $days );
        $period     = is_array( $comparison['period'] ?? null ) ? $comparison['period'] : [];
        $current    = is_array( $comparison['current'] ?? null ) ? $comparison['current'] : [];
        $metrics    = is_array( $comparison['metrics'] ?? null ) ? $comparison['metrics'] : [];
        $attribution = $attribution ?? ( new Registry() )->get( $period );
        $insights       = $insights ?? ( new Adapter() )->get( $current, $days );
        $revenue_series = $revenue_series ?? ( new Revenue_Provider() )->get( $period, $comparison );

        return [
            'schema_version'     => self::SCHEMA_VERSION,
            'period'             => $this->period( $period ),
            'data_coverage'      => $this->data_coverage( $period, $current ),
            'primary_metrics'    => [
                'store_revenue'          => $this->metric( 'store_revenue', $metrics, $current, 'store_revenue', 'analytics_order_completed', 'currency' ),
                'orders'                 => $this->metric( 'orders', $metrics, $current, 'orders', 'analytics_order_completed', 'integer' ),
                'checkout_conversion'    => $this->metric( 'checkout_conversion', $metrics, $current, 'conversion_rate', 'checkout_cohort', 'percent' ),
                'tracked_revenue_impact' => $this->tracked_revenue_impact_metric( $metrics, $current, $attribution ),
            ],
            'supporting_metrics' => [
                'aov' => $this->aov_metric( $metrics, $current ),
            ],
            'revenue_series'     => $revenue_series,
            'attribution'        => $attribution,
            'checkout_journey'   => $this->checkout_journey( $current ),
            'cartlane_results'   => $this->cartlane_results( $current ),
            'attention_items'    => $this->insight_group( $insights, 'attention_items' ),
            'recent_outcomes'    => $this->insight_group( $insights, 'recent_outcomes' ),
            'system_health'      => $this->system_health( $current ),
            'setup_state'        => $this->setup_state( $current ),
        ];
    }

    /**
     * @param array<string,mixed> $period
     * @return array<string,mixed>
     */
    private function period( array $period ): array {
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
    private function data_coverage( array $period, array $current ): array {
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
                'period_type'           => $this->string_or_null( $period['type'] ?? null ) ?? 'previous_equal_period',
                'store_revenue_model'   => 'tracked_gross_event_revenue',
                'tracked_impact_scope'  => [ 'order_bumps', 'recovered_carts' ],
                'unsupported_reason'    => 'refund_status_and_unified_attribution_not_implemented',
                'checkout_cohort_version' => $this->string_or_null( $current['checkout_cohort_version'] ?? null ),
            ],
        ];
    }

    /**
     * @param array<string,array<string,mixed>> $metrics
     * @param array<string,mixed>               $current
     * @return array<string,mixed>
     */
    private function metric(
        string $key,
        array $metrics,
        array $current,
        string $value_key,
        string $source,
        string $value_type
    ): array {
        $comparison        = is_array( $metrics[ $key ] ?? null ) ? $metrics[ $key ] : [];
        $status            = $this->metric_status( $comparison, $current, $value_key );
        $comparison_status = $this->comparison_status( $comparison, $status );

        return [
            'key'               => $key,
            'value'             => $this->number_or_null( $current[ $value_key ] ?? $comparison['current'] ?? null ),
            'previous_value'    => $this->number_or_null( $comparison['previous'] ?? null ),
            'absolute_change'   => $this->number_or_null( $comparison['absolute_change'] ?? null ),
            'percent_change'    => $this->number_or_null( $comparison['percent_change'] ?? null ),
            'point_change'      => $this->number_or_null( $comparison['point_change'] ?? null ),
            'change_type'       => $this->change_type( $comparison ),
            'direction'         => $this->direction( $comparison ),
            'sentiment'         => $this->sentiment( $comparison ),
            'status'            => $status,
            'comparison_status' => $comparison_status,
            'source'            => $source,
            'value_type'        => $value_type,
            'data_state'        => $this->data_state( $status, $current, $value_key ),
        ];
    }

    /**
     * @param array<string,array<string,mixed>> $metrics
     * @param array<string,mixed>               $current
     * @return array<string,mixed>
     */
    private function aov_metric( array $metrics, array $current ): array {
        if ( 0 >= (int) ( $current['orders'] ?? 0 ) ) {
            return [
                'key'               => 'aov',
                'value'             => null,
                'previous_value'    => $this->number_or_null( $metrics['aov']['previous'] ?? null ),
                'absolute_change'   => null,
                'percent_change'    => null,
                'point_change'      => null,
                'change_type'       => 'percent',
                'direction'         => 'unavailable',
                'sentiment'         => 'unavailable',
                'status'            => 'not_applicable',
                'comparison_status' => 'not_applicable',
                'source'            => 'analytics_order_completed',
                'value_type'        => 'currency',
                'data_state'        => 'not_applicable',
            ];
        }

        return $this->metric( 'aov', $metrics, $current, 'aov', 'analytics_order_completed', 'currency' );
    }

    /**
     * @param array<string,array<string,mixed>> $metrics
     * @param array<string,mixed>               $current
     * @param array<string,mixed>               $attribution
     * @return array<string,mixed>
     */
    private function tracked_revenue_impact_metric( array $metrics, array $current, array $attribution ): array {
        $comparison = is_array( $attribution['comparison'] ?? null )
            ? $attribution['comparison']
            : ( is_array( $metrics['tracked_revenue_impact'] ?? null ) ? $metrics['tracked_revenue_impact'] : [] );
        $current_window = is_array( $attribution['current'] ?? null ) ? $attribution['current'] : [];
        $status         = $this->metric_status( $comparison, $current, 'tracked_cartlane_revenue' );

        if ( 'ready' === ( $current_window['status'] ?? '' ) ) {
            $status = 'ready';
        }

        $comparison_status = $this->comparison_status( $comparison, $status );

        return [
            'key'                    => 'tracked_revenue_impact',
            'value'                  => $this->number_or_null( $current_window['total'] ?? $comparison['current'] ?? null ),
            'previous_value'         => $this->number_or_null( $comparison['previous'] ?? null ),
            'absolute_change'        => $this->number_or_null( $comparison['absolute_change'] ?? null ),
            'percent_change'         => $this->number_or_null( $comparison['percent_change'] ?? null ),
            'point_change'           => $this->number_or_null( $comparison['point_change'] ?? null ),
            'change_type'            => $this->change_type( $comparison ),
            'direction'              => $this->direction( $comparison ),
            'sentiment'              => $this->sentiment( $comparison ),
            'status'                 => $status,
            'comparison_status'      => $comparison_status,
            'source'                 => 'dashboard_attribution_registry',
            'value_type'             => 'currency',
            'data_state'             => 0.0 === $this->number_or_null( $current_window['total'] ?? null ) ? 'actual_zero' : $status,
            'contribution_breakdown' => [
                'included' => is_array( $current_window['contributions'] ?? null ) ? $current_window['contributions'] : [],
                'excluded' => is_array( $current_window['excluded_contributions'] ?? null ) ? $current_window['excluded_contributions'] : [],
            ],
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    private function checkout_journey( array $current ): array {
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
    private function cartlane_results( array $current ): array {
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
    private function insight_group( array $insights, string $key ): array {
        $group = is_array( $insights[ $key ] ?? null ) ? $insights[ $key ] : [];

        return [
            'status'      => sanitize_key( (string) ( $group['status'] ?? 'unavailable' ) ),
            'reason_code' => sanitize_key( (string) ( $group['reason_code'] ?? 'source_missing' ) ),
            'items'       => is_array( $group['items'] ?? null ) ? $group['items'] : [],
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    private function system_health( array $current ): array {
        $checks = [
            $this->cron_check( 'abandoned_cart_processing', 'cartlane_check_abandoned_carts', $current ),
            $this->cron_check( 'analytics_cleanup', 'cartlane_cleanup_analytics', $current ),
            $this->cron_check( 'abandoned_cart_cleanup', 'cartlane_cleanup_abandoned_carts', $current ),
            $this->count_check( 'recovery_email_delivery', $current['recovery_email_failures'] ?? null, 'recovery_email_failures_detected' ),
        ];

        $has_unavailable = false;
        $has_issue       = false;

        foreach ( $checks as $check ) {
            if ( 'issue' === $check['status'] ) {
                $has_issue = true;
            }

            if ( 'unavailable' === $check['status'] ) {
                $has_unavailable = true;
            }
        }

        return [
            'status' => $has_issue ? 'issue' : ( $has_unavailable ? 'unavailable' : 'healthy' ),
            'checks' => $checks,
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    private function setup_state( array $current ): array {
        $items = [
            [
                'key'    => 'side_cart',
                'status' => $this->enabled_status( $current['side_cart_enabled'] ?? null ),
                'source' => 'cartlane_side_cart_enabled',
            ],
            [
                'key'    => 'checkout',
                'status' => $this->enabled_status( $current['checkout_enabled'] ?? null ),
                'source' => 'cartlane_checkout_optimized',
            ],
            [
                'key'    => 'cart_recovery',
                'status' => $this->enabled_status( $current['recovery_enabled'] ?? null ),
                'source' => 'cartlane_abandon_enabled',
            ],
            [
                'key'    => 'order_bumps',
                'status' => null !== $this->int_or_null( $current['active_order_bumps'] ?? null )
                    ? ( 0 < (int) $current['active_order_bumps'] ? 'complete' : 'incomplete' )
                    : 'unavailable',
                'source' => 'wcf_order_bumps',
            ],
        ];

        $status = 'complete';
        foreach ( $items as $item ) {
            if ( 'unavailable' === $item['status'] ) {
                $status = 'unavailable';
                break;
            }

            if ( 'incomplete' === $item['status'] ) {
                $status = 'incomplete';
            }
        }

        return [
            'status' => $status,
            'items'  => $items,
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    private function cron_check( string $key, string $hook, array $current ): array {
        $field = [
            'cartlane_check_abandoned_carts'   => 'cron_abandoned_check',
            'cartlane_cleanup_analytics'       => 'cron_analytics_cleanup',
            'cartlane_cleanup_abandoned_carts' => 'cron_abandoned_cleanup',
        ][ $hook ] ?? '';

        if ( '' === $field || ! array_key_exists( $field, $current ) ) {
            return [
                'key'         => $key,
                'status'      => 'unavailable',
                'reason_code' => 'source_missing',
                'source'      => $hook,
            ];
        }

        $scheduled = true === $current[ $field ];

        return [
            'key'         => $key,
            'status'      => $scheduled ? 'healthy' : 'issue',
            'reason_code' => $scheduled ? 'scheduled' : 'cron_not_scheduled',
            'source'      => $hook,
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function count_check( string $key, mixed $count, string $issue_reason ): array {
        $value = $this->int_or_null( $count );

        if ( null === $value ) {
            return [
                'key'         => $key,
                'status'      => 'unavailable',
                'reason_code' => 'source_missing',
                'value'       => null,
            ];
        }

        return [
            'key'         => $key,
            'status'      => $value > 0 ? 'issue' : 'healthy',
            'reason_code' => $value > 0 ? $issue_reason : 'no_failures_detected',
            'value'       => $value,
        ];
    }

    /**
     * @param array<string,mixed> $comparison
     * @param array<string,mixed> $current
     */
    private function metric_status( array $comparison, array $current, string $value_key ): string {
        $comparison_status = sanitize_key( (string) ( $comparison['status'] ?? '' ) );

        if ( in_array( $comparison_status, [ 'insufficient_data', 'tracking_incomplete', 'not_applicable', 'unavailable', 'partial_coverage' ], true ) ) {
            return $comparison_status;
        }

        return array_key_exists( $value_key, $current ) ? 'ready' : 'unavailable';
    }

    /**
     * @param array<string,mixed> $comparison
     */
    private function comparison_status( array $comparison, string $metric_status ): string {
        $status = sanitize_key( (string) ( $comparison['status'] ?? '' ) );

        if ( '' === $status ) {
            return 'ready' === $metric_status ? 'unavailable' : $metric_status;
        }

        return 'actual_zero' === $status ? 'ready' : $status;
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

    /**
     * @param array<string,mixed> $comparison
     */
    private function change_type( array $comparison ): string {
        $type = sanitize_key( (string) ( $comparison['change_type'] ?? 'percent' ) );

        return in_array( $type, [ 'percent', 'percentage_points' ], true ) ? $type : 'percent';
    }

    /**
     * @param array<string,mixed> $comparison
     */
    private function direction( array $comparison ): string {
        $direction = sanitize_key( (string) ( $comparison['direction'] ?? 'unavailable' ) );

        return in_array( $direction, [ 'up', 'down', 'unchanged', 'unavailable', 'unknown' ], true )
            ? ( 'unknown' === $direction ? 'unavailable' : $direction )
            : 'unavailable';
    }

    /**
     * @param array<string,mixed> $comparison
     */
    private function sentiment( array $comparison ): string {
        $sentiment = sanitize_key( (string) ( $comparison['sentiment'] ?? 'unavailable' ) );

        return in_array( $sentiment, [ 'positive', 'negative', 'neutral', 'unavailable' ], true )
            ? $sentiment
            : 'unavailable';
    }

    /**
     * @param array<string,mixed> $current
     */
    private function data_state( string $status, array $current, string $value_key ): string {
        if ( 'ready' !== $status ) {
            return $status;
        }

        $value = $this->number_or_null( $current[ $value_key ] ?? null );

        return 0.0 === $value ? 'actual_zero' : 'ready';
    }

    private function enabled_status( mixed $value ): string {
        if ( ! is_bool( $value ) ) {
            return 'unavailable';
        }

        return $value ? 'complete' : 'incomplete';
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
