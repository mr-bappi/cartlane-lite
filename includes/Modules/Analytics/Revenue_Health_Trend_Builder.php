<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Converts stored score snapshots into a bounded period-comparison contract.
 */
final class Revenue_Health_Trend_Builder {

    private const MAX_SERIES_POINTS = 60;

    /**
     * @param array<int,array<string,mixed>> $stored_rows Stored database rows.
     * @param array<string,mixed>            $intelligence Current intelligence envelope.
     * @return array<string,mixed>
     */
    public function build( array $stored_rows, array $intelligence, int $period_days, string $as_of ): array {
        $overall       = is_array( $intelligence['overall'] ?? null ) ? $intelligence['overall'] : [];
        $score_version = sanitize_text_field(
            (string) ( $intelligence['score_version'] ?? $overall['score_version'] ?? '' )
        );
        $target_date   = gmdate( 'Y-m-d', strtotime( $as_of . " -{$period_days} days" ) );
        $rows          = $this->normalize_rows( $stored_rows, $period_days, $score_version );
        $current       = $this->current_row( $intelligence, $period_days, $as_of );
        $rows          = $this->merge_current( $rows, $current );
        $baseline      = $this->find_baseline( $rows, $target_date );
        $series        = array_values(
            array_filter(
                $rows,
                static fn( array $row ): bool => (string) $row['snapshot_date'] >= $target_date
            )
        );
        $series        = $this->downsample( $series );
        $comparison    = $this->comparison( $baseline, $current, $period_days );

        return [
            'status'     => $comparison['available'] ? 'ready' : 'collecting',
            'points'     => count( $series ),
            'series'     => array_map( [ $this, 'public_point' ], $series ),
            'comparison' => $comparison,
        ];
    }

    /**
     * @param mixed $candidates Candidate dimensions.
     * @return array<int,array<string,mixed>>
     */
    public function snapshot_dimensions( mixed $candidates ): array {
        if ( ! is_array( $candidates ) ) {
            return [];
        }

        $dimensions = [];
        $seen       = [];

        foreach ( $candidates as $candidate ) {
            if ( ! is_array( $candidate ) ) {
                continue;
            }

            $key = sanitize_key( (string) ( $candidate['key'] ?? '' ) );
            if ( '' === $key || isset( $seen[ $key ] ) || ! is_numeric( $candidate['score'] ?? null ) ) {
                continue;
            }

            $seen[ $key ] = true;
            $dimensions[] = [
                'key'         => $key,
                'score'       => max( 0, min( 100, (int) round( (float) $candidate['score'] ) ) ),
                'status'      => $this->normalize_status( $candidate['status'] ?? 'unmeasured' ),
                'confidence'  => $this->normalize_confidence( $candidate['confidence'] ?? 'none' ),
                'reason_code' => sanitize_key( (string) ( $candidate['reason_code'] ?? '' ) ),
                'weight'      => max( 0, absint( $candidate['weight'] ?? 0 ) ),
            ];
        }

        return $dimensions;
    }

    /**
     * @param array<int,array<string,mixed>> $rows Stored rows.
     * @return array<int,array<string,mixed>>
     */
    private function normalize_rows( array $rows, int $period_days, string $score_version ): array {
        $normalized = [];

        foreach ( $rows as $row ) {
            $row = $this->normalize_row( $row );
            if ( null === $row
                || $period_days !== $row['period_days']
                || $score_version !== $row['score_version'] ) {
                continue;
            }

            $normalized[] = $row;
        }

        usort(
            $normalized,
            static fn( array $left, array $right ): int => strcmp( $left['snapshot_date'], $right['snapshot_date'] )
        );

        return $normalized;
    }

    /**
     * @return array<string,mixed>|null
     */
    private function normalize_row( mixed $row ): ?array {
        if ( ! is_array( $row ) ) {
            return null;
        }

        $snapshot_date = $this->normalize_date( (string) ( $row['snapshot_date'] ?? '' ) );
        if ( '' === $snapshot_date ) {
            return null;
        }

        $dimensions = json_decode( (string) ( $row['dimensions'] ?? '[]' ), true );

        return [
            'snapshot_date'       => $snapshot_date,
            'period_days'         => max( 1, absint( $row['period_days'] ?? 0 ) ),
            'score_version'       => sanitize_text_field( (string) ( $row['score_version'] ?? '' ) ),
            'overall_score'       => max( 0, min( 100, absint( $row['overall_score'] ?? 0 ) ) ),
            'status'              => $this->normalize_status( $row['status'] ?? 'collecting' ),
            'confidence'          => $this->normalize_confidence( $row['confidence'] ?? 'none' ),
            'weighted_coverage'   => max( 0, min( 100, absint( $row['weighted_coverage'] ?? 0 ) ) ),
            'measured_dimensions' => max( 0, absint( $row['measured_dimensions'] ?? 0 ) ),
            'total_dimensions'    => max( 0, absint( $row['total_dimensions'] ?? 0 ) ),
            'dimensions'          => is_array( $dimensions ) ? $dimensions : [],
        ];
    }

    /**
     * @param array<string,mixed> $intelligence Intelligence envelope.
     * @return array<string,mixed>
     */
    private function current_row( array $intelligence, int $period_days, string $snapshot_date ): array {
        $overall = is_array( $intelligence['overall'] ?? null ) ? $intelligence['overall'] : [];

        return [
            'snapshot_date'       => $snapshot_date,
            'period_days'         => $period_days,
            'score_version'       => sanitize_text_field(
                (string) ( $intelligence['score_version'] ?? $overall['score_version'] ?? '' )
            ),
            'overall_score'       => max( 0, min( 100, absint( $overall['score'] ?? 0 ) ) ),
            'status'              => $this->normalize_status( $overall['status'] ?? 'collecting' ),
            'confidence'          => $this->normalize_confidence( $overall['confidence'] ?? 'none' ),
            'weighted_coverage'   => max( 0, min( 100, absint( $overall['weighted_coverage'] ?? 0 ) ) ),
            'measured_dimensions' => max( 0, absint( $overall['measured_dimensions'] ?? 0 ) ),
            'total_dimensions'    => max( 0, absint( $overall['total_dimensions'] ?? 0 ) ),
            'dimensions'          => $this->snapshot_dimensions( $intelligence['dimensions'] ?? [] ),
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $rows Historical rows.
     * @param array<string,mixed>            $current Current point.
     * @return array<int,array<string,mixed>>
     */
    private function merge_current( array $rows, array $current ): array {
        $merged = [];

        foreach ( $rows as $row ) {
            $merged[ $row['snapshot_date'] ] = $row;
        }

        $merged[ $current['snapshot_date'] ] = $current;
        ksort( $merged );

        return array_values( $merged );
    }

    /**
     * @param array<int,array<string,mixed>> $rows Historical rows.
     * @return array<string,mixed>|null
     */
    private function find_baseline( array $rows, string $target_date ): ?array {
        $target = strtotime( $target_date );
        $best   = null;
        $gap    = PHP_INT_MAX;

        foreach ( $rows as $row ) {
            $distance = abs( strtotime( (string) $row['snapshot_date'] ) - $target );
            if ( $distance <= 2 * 86400 && $distance < $gap ) {
                $gap  = $distance;
                $best = $row;
            }
        }

        return $best;
    }

    /**
     * @param array<string,mixed>|null $baseline Baseline row.
     * @param array<string,mixed>      $current Current row.
     * @return array<string,mixed>
     */
    private function comparison( ?array $baseline, array $current, int $period_days ): array {
        if ( null === $baseline ) {
            return [
                'available'         => false,
                'direction'         => 'collecting',
                'baseline_date'     => null,
                'score_delta'       => null,
                'coverage_delta'    => null,
                'dimension_changes' => [],
                'period_days'       => $period_days,
            ];
        }

        $score_delta    = (int) $current['overall_score'] - (int) $baseline['overall_score'];
        $coverage_delta = (int) $current['weighted_coverage'] - (int) $baseline['weighted_coverage'];
        $collecting     = 'collecting' === $current['status'] || 'collecting' === $baseline['status'];
        $direction      = 'stable';

        if ( $collecting ) {
            $direction = 'collecting';
        } elseif ( $score_delta >= 3 ) {
            $direction = 'improved';
        } elseif ( $score_delta <= -3 ) {
            $direction = 'declined';
        }

        return [
            'available'         => true,
            'direction'         => $direction,
            'baseline_date'     => $baseline['snapshot_date'],
            'score_delta'       => $score_delta,
            'coverage_delta'    => $coverage_delta,
            'dimension_changes' => $this->dimension_changes( $baseline['dimensions'], $current['dimensions'] ),
            'period_days'       => $period_days,
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $baseline Baseline dimensions.
     * @param array<int,array<string,mixed>> $current Current dimensions.
     * @return array<int,array<string,mixed>>
     */
    private function dimension_changes( array $baseline, array $current ): array {
        $baseline_by_key = [];

        foreach ( $baseline as $dimension ) {
            if ( is_array( $dimension ) && ! empty( $dimension['key'] ) && is_numeric( $dimension['score'] ?? null ) ) {
                $baseline_by_key[ sanitize_key( (string) $dimension['key'] ) ] = $dimension;
            }
        }

        $changes = [];
        foreach ( $current as $dimension ) {
            $key = sanitize_key( (string) ( $dimension['key'] ?? '' ) );
            if ( '' === $key || ! isset( $baseline_by_key[ $key ] ) || ! is_numeric( $dimension['score'] ?? null ) ) {
                continue;
            }

            $delta = (int) $dimension['score'] - (int) $baseline_by_key[ $key ]['score'];
            if ( 0 === $delta ) {
                continue;
            }

            $changes[] = [
                'key'         => $key,
                'score_delta' => $delta,
                'from_status' => $this->normalize_status( $baseline_by_key[ $key ]['status'] ?? 'unmeasured' ),
                'to_status'   => $this->normalize_status( $dimension['status'] ?? 'unmeasured' ),
            ];
        }

        usort(
            $changes,
            static function( array $left, array $right ): int {
                return abs( (int) $right['score_delta'] ) <=> abs( (int) $left['score_delta'] );
            }
        );

        return array_slice( $changes, 0, 3 );
    }

    /**
     * @param array<int,array<string,mixed>> $rows Historical rows.
     * @return array<int,array<string,mixed>>
     */
    private function downsample( array $rows ): array {
        $count = count( $rows );
        if ( $count <= self::MAX_SERIES_POINTS ) {
            return $rows;
        }

        $sampled = [];
        $last    = $count - 1;

        for ( $index = 0; $index < self::MAX_SERIES_POINTS; ++$index ) {
            $position             = (int) round( ( $index / ( self::MAX_SERIES_POINTS - 1 ) ) * $last );
            $sampled[ $position ] = $rows[ $position ];
        }

        return array_values( $sampled );
    }

    /**
     * @param array<string,mixed> $row Internal row.
     * @return array<string,mixed>
     */
    private function public_point( array $row ): array {
        return [
            'date'              => $row['snapshot_date'],
            'score'             => $row['overall_score'],
            'status'            => $row['status'],
            'confidence'        => $row['confidence'],
            'weighted_coverage' => $row['weighted_coverage'],
        ];
    }

    private function normalize_date( string $date ): string {
        if ( 1 !== preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date ) ) {
            return '';
        }

        $parsed = \DateTimeImmutable::createFromFormat( '!Y-m-d', $date, new \DateTimeZone( 'UTC' ) );
        return $parsed && $parsed->format( 'Y-m-d' ) === $date ? $date : '';
    }

    private function normalize_status( mixed $status ): string {
        $status  = sanitize_key( (string) $status );
        $allowed = [ 'healthy', 'attention', 'issue', 'collecting', 'unmeasured' ];
        return in_array( $status, $allowed, true ) ? $status : 'collecting';
    }

    private function normalize_confidence( mixed $confidence ): string {
        $confidence = sanitize_key( (string) $confidence );
        return in_array( $confidence, [ 'none', 'low', 'medium', 'high' ], true ) ? $confidence : 'none';
    }
}
