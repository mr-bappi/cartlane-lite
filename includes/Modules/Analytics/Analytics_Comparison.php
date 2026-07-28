<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds a normalized comparison contract from two measured overview payloads.
 */
final class Analytics_Comparison {

    private Analytics_Metric_Change $changes;

    public function __construct( ?Analytics_Metric_Change $changes = null ) {
        $this->changes = $changes ?? new Analytics_Metric_Change();
    }

    /**
     * @param array<string,mixed> $current  Current measured overview.
     * @param array<string,mixed> $previous Previous measured overview.
     * @param array<string,mixed> $period   Period metadata.
     * @return array<string,mixed>
     */
    public function build( array $current, array $previous, array $period ): array {
        $conversion_status = $this->conversion_status( $current, $previous );

        return [
            'period'  => $period,
            'current' => $current,
            'previous' => $previous,
            'metrics' => [
                'store_revenue' => $this->metric( $current, $previous, 'store_revenue' ),
                'orders'        => $this->metric( $current, $previous, 'orders' ),
                'aov'           => $this->metric( $current, $previous, 'aov' ),
                'checkout_conversion' => $this->metric(
                    $current,
                    $previous,
                    'conversion_rate',
                    'percentage_points',
                    'up',
                    $conversion_status
                ),
                'tracked_revenue_impact' => $this->metric(
                    $current,
                    $previous,
                    'tracked_cartlane_revenue'
                ),
            ],
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @param array<string,mixed> $previous
     * @return array<string,mixed>
     */
    private function metric(
        array $current,
        array $previous,
        string $key,
        string $change_type = 'percent',
        string $positive_direction = 'up',
        string $status = 'ready'
    ): array {
        return $this->changes->calculate(
            $this->number_or_null( $current[ $key ] ?? null ),
            $this->number_or_null( $previous[ $key ] ?? null ),
            $change_type,
            $positive_direction,
            $status
        );
    }

    /**
     * @param array<string,mixed> $current
     * @param array<string,mixed> $previous
     */
    private function conversion_status( array $current, array $previous ): string {
        $statuses = [
            sanitize_key( (string) ( $current['conversion_status'] ?? '' ) ),
            sanitize_key( (string) ( $previous['conversion_status'] ?? '' ) ),
        ];

        if ( in_array( 'incomplete', $statuses, true ) ) {
            return 'tracking_incomplete';
        }

        if ( in_array( 'collecting', $statuses, true ) ) {
            return 'insufficient_data';
        }

        return 'ready';
    }

    private function number_or_null( mixed $value ): ?float {
        return is_numeric( $value ) ? (float) $value : null;
    }
}
