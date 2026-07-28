<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Normalizes measured KPI changes without inventing missing values.
 */
final class Analytics_Metric_Change {

    /**
     * @return array<string,mixed>
     */
    public function calculate(
        ?float $current,
        ?float $previous,
        string $change_type = 'percent',
        string $positive_direction = 'up',
        string $status = 'ready'
    ): array {
        $status = sanitize_key( $status );

        if ( 'ready' !== $status || null === $current || null === $previous ) {
            return $this->unavailable( $current, $previous, $change_type, '' !== $status ? $status : 'unavailable' );
        }

        $absolute  = $current - $previous;
        $direction = $absolute > 0 ? 'up' : ( $absolute < 0 ? 'down' : 'unchanged' );
        $sentiment = 'neutral';

        if ( 'unchanged' !== $direction && in_array( $positive_direction, [ 'up', 'down' ], true ) ) {
            $sentiment = $direction === $positive_direction ? 'positive' : 'negative';
        }

        $result = [
            'current'         => $current,
            'previous'        => $previous,
            'absolute_change' => round( $absolute, 4 ),
            'percent_change'  => null,
            'point_change'    => null,
            'change_type'     => $change_type,
            'direction'       => $direction,
            'sentiment'       => $sentiment,
            'status'          => 'ready',
        ];

        if ( 'percentage_points' === $change_type ) {
            $result['point_change'] = round( $absolute, 4 );
            return $result;
        }

        if ( 0.0 === $previous ) {
            $result['status'] = 0.0 === $current ? 'ready' : 'no_previous_activity';
            return $result;
        }

        $result['percent_change'] = round( ( $absolute / abs( $previous ) ) * 100, 4 );
        return $result;
    }

    /**
     * @return array<string,mixed>
     */
    private function unavailable(
        ?float $current,
        ?float $previous,
        string $change_type,
        string $status
    ): array {
        $allowed = [
            'insufficient_data',
            'tracking_incomplete',
            'not_applicable',
            'unavailable',
        ];

        return [
            'current'         => $current,
            'previous'        => $previous,
            'absolute_change' => null,
            'percent_change'  => null,
            'point_change'    => null,
            'change_type'     => $change_type,
            'direction'       => 'unknown',
            'sentiment'       => 'neutral',
            'status'          => in_array( $status, $allowed, true ) ? $status : 'unavailable',
        ];
    }
}
