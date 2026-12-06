<?php
namespace CartLane\Modules\Analytics\Dashboard;

defined( 'ABSPATH' ) || exit;

/**
 * Builds normalized Dashboard overview metrics.
 */
final class Metric_Builder {

    /**
     * @param array<string,array<string,mixed>> $metrics
     * @param array<string,mixed>               $current
     * @param array<string,mixed>               $attribution
     * @return array<string,array<string,mixed>>
     */
    public function primary( array $metrics, array $current, array $attribution ): array {
        return [
            'store_revenue'          => $this->metric( 'store_revenue', $metrics, $current, 'store_revenue', 'analytics_order_completed', 'currency' ),
            'orders'                 => $this->metric( 'orders', $metrics, $current, 'orders', 'analytics_order_completed', 'integer' ),
            'checkout_conversion'    => $this->metric( 'checkout_conversion', $metrics, $current, 'conversion_rate', 'checkout_cohort', 'percent' ),
            'tracked_revenue_impact' => $this->tracked_revenue_impact( $metrics, $current, $attribution ),
        ];
    }

    /**
     * @param array<string,array<string,mixed>> $metrics
     * @param array<string,mixed>               $current
     * @return array<string,array<string,mixed>>
     */
    public function supporting( array $metrics, array $current ): array {
        return [
            'aov' => $this->aov( $metrics, $current ),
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
    private function aov( array $metrics, array $current ): array {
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
    private function tracked_revenue_impact( array $metrics, array $current, array $attribution ): array {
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

    private function number_or_null( mixed $value ): ?float {
        return is_numeric( $value ) ? (float) $value : null;
    }
}
