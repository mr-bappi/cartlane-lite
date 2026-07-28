<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds aggregate-only cross-period movement for a selected customer segment.
 */
final class Customer_Segment_Trend_Builder {

    public const SCHEMA_VERSION = '1.0';

    private const MATERIAL_PERCENT_CHANGE = 5.0;

    /**
     * @param array<string,mixed> $current
     * @param array<string,mixed> $previous
     * @param array<string,string> $periods
     *
     * @return array<string,mixed>
     */
    public function build(
        array $current,
        array $previous,
        string $segment_key,
        int $days,
        array $periods = []
    ): array {
        $segment_key     = Customer_Segment_Definitions::normalize_key( $segment_key );
        $days            = min( 365, max( 1, $days ) );
        $current_row     = $this->find_segment( $current, $segment_key );
        $previous_row    = $this->find_segment( $previous, $segment_key );
        $current_status  = sanitize_key( (string) ( $current_row['status'] ?? 'collecting' ) );
        $previous_status = sanitize_key( (string) ( $previous_row['status'] ?? 'collecting' ) );
        $truncated       = ! empty( $current['coverage']['truncated'] )
            || ! empty( $previous['coverage']['truncated'] );

        $contract = [
            'schema_version' => self::SCHEMA_VERSION,
            'segment_key'    => $segment_key,
            'days'           => $days,
            'status'         => $this->status( $current_status, $previous_status, $truncated ),
            'direction'      => 'collecting',
            'periods'        => [
                'current'  => [
                    'start' => sanitize_text_field( (string) ( $periods['current_start'] ?? '' ) ),
                    'end'   => sanitize_text_field( (string) ( $periods['current_end'] ?? '' ) ),
                ],
                'previous' => [
                    'start' => sanitize_text_field( (string) ( $periods['previous_start'] ?? '' ) ),
                    'end'   => sanitize_text_field( (string) ( $periods['previous_end'] ?? '' ) ),
                ],
            ],
            'current'        => null,
            'previous'       => null,
            'change'         => null,
            'coverage'       => [
                'truncated'                 => $truncated,
                'current_status'            => $current_status,
                'previous_status'           => $previous_status,
                'customer_history_exported' => false,
            ],
            'privacy'        => [
                'aggregate_only'               => true,
                'small_populations_suppressed' => true,
                'customer_identity_exposed'    => false,
                'membership_exported'          => false,
            ],
        ];

        if ( ! in_array( $contract['status'], [ 'ready', 'partial' ], true ) ) {
            return $contract;
        }

        $current_metrics  = $this->public_metrics( $current_row );
        $previous_metrics = $this->public_metrics( $previous_row );
        $change           = [
            'population'        => $this->change( $current_metrics['population'], $previous_metrics['population'] ),
            'orders'            => $this->change( $current_metrics['orders'], $previous_metrics['orders'] ),
            'revenue'           => $this->change( $current_metrics['revenue'], $previous_metrics['revenue'] ),
            'conversion_points' => $this->point_change(
                $current_metrics['conversion_rate'],
                $previous_metrics['conversion_rate']
            ),
        ];

        $contract['current']   = $current_metrics;
        $contract['previous']  = $previous_metrics;
        $contract['change']    = $change;
        $contract['direction'] = $this->direction( $change );

        return $contract;
    }

    /**
     * @param array<string,mixed> $response
     *
     * @return array<string,mixed>
     */
    private function find_segment( array $response, string $segment_key ): array {
        if ( '' === $segment_key ) {
            return [];
        }

        $selection = is_array( $response['selection'] ?? null ) ? $response['selection'] : [];
        if ( $segment_key === Customer_Segment_Definitions::normalize_key( $selection['key'] ?? '' ) ) {
            return $selection;
        }

        foreach ( $response['segments'] ?? [] as $segment ) {
            if ( ! is_array( $segment ) ) {
                continue;
            }
            if ( $segment_key === Customer_Segment_Definitions::normalize_key( $segment['key'] ?? '' ) ) {
                return $segment;
            }
        }

        return [];
    }

    private function status( string $current, string $previous, bool $truncated ): string {
        if ( 'insufficient' === $current || 'insufficient' === $previous ) {
            return 'protected';
        }
        if ( 'ready' !== $current || 'ready' !== $previous ) {
            return 'collecting';
        }

        return $truncated ? 'partial' : 'ready';
    }

    /**
     * @param array<string,mixed> $segment
     *
     * @return array<string,int|float|null>
     */
    private function public_metrics( array $segment ): array {
        $metrics = is_array( $segment['metrics'] ?? null ) ? $segment['metrics'] : [];

        return [
            'population'      => max( 0, absint( $segment['population'] ?? 0 ) ),
            'orders'          => max( 0, absint( $metrics['orders'] ?? 0 ) ),
            'revenue'         => round( max( 0, (float) ( $metrics['revenue'] ?? 0 ) ), 2 ),
            'conversion_rate' => is_numeric( $metrics['conversion_rate'] ?? null )
                ? round( (float) $metrics['conversion_rate'], 1 )
                : null,
        ];
    }

    /**
     * @return array{absolute:float,percent:?float}
     */
    private function change( int|float $current, int|float $previous ): array {
        $absolute = round( (float) $current - (float) $previous, 2 );

        return [
            'absolute' => $absolute,
            'percent'  => (float) $previous > 0
                ? round( ( $absolute / (float) $previous ) * 100, 1 )
                : null,
        ];
    }

    private function point_change( mixed $current, mixed $previous ): ?float {
        if ( ! is_numeric( $current ) || ! is_numeric( $previous ) ) {
            return null;
        }

        return round( (float) $current - (float) $previous, 1 );
    }

    /**
     * @param array<string,mixed> $change
     */
    private function direction( array $change ): string {
        $revenue = $change['revenue']['percent'] ?? null;
        $orders  = $change['orders']['percent'] ?? null;

        if ( ! is_numeric( $revenue ) && ! is_numeric( $orders ) ) {
            return 'stable';
        }

        $revenue_direction = $this->metric_direction( $revenue );
        $orders_direction  = $this->metric_direction( $orders );

        if ( 'stable' !== $revenue_direction
            && 'stable' !== $orders_direction
            && $revenue_direction !== $orders_direction ) {
            return 'mixed';
        }
        if ( 'stable' !== $revenue_direction ) {
            return $revenue_direction;
        }
        if ( 'stable' !== $orders_direction ) {
            return $orders_direction;
        }

        return 'stable';
    }

    private function metric_direction( mixed $value ): string {
        if ( ! is_numeric( $value ) ) {
            return 'stable';
        }
        if ( (float) $value >= self::MATERIAL_PERCENT_CHANGE ) {
            return 'growing';
        }
        if ( (float) $value <= -self::MATERIAL_PERCENT_CHANGE ) {
            return 'declining';
        }

        return 'stable';
    }
}
