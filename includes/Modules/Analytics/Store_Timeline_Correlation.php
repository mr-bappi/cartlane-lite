<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds bounded before/after evidence for supported Store Timeline events.
 */
final class Store_Timeline_Correlation {

    public const CORRELATION_VERSION = '1.0';

    private const SNAPSHOT_PERIOD_DAYS = 7;
    private const WINDOW_DAYS          = 7;
    private const MIN_SAMPLES          = 3;
    private const MOVEMENT_THRESHOLD   = 3.0;
    private const MAX_SNAPSHOT_ROWS    = 400;

    /** @var null|callable(int,string,string,string,int):array<int,array<string,mixed>> */
    private $snapshot_loader;

    /**
     * @param null|callable(int,string,string,string,int):array<int,array<string,mixed>> $snapshot_loader Test seam.
     */
    public function __construct( ?callable $snapshot_loader = null ) {
        $this->snapshot_loader = $snapshot_loader;
    }

    /**
     * Enrich supported configuration events without claiming causation.
     *
     * @param array<int,array<string,mixed>> $items Normalized timeline items.
     * @return array<int,array<string,mixed>>
     */
    public function enrich( array $items ): array {
        $range = $this->evidence_range( $items );
        if ( null === $range ) {
            return $items;
        }

        $score_version = Revenue_Health_Score_Composer::SCORE_VERSION;
        $rows          = is_callable( $this->snapshot_loader )
            ? (array) call_user_func(
                $this->snapshot_loader,
                self::SNAPSHOT_PERIOD_DAYS,
                $score_version,
                $range['start'],
                $range['end'],
                self::MAX_SNAPSHOT_ROWS
            )
            : ( new Revenue_Health_Snapshot_Repository() )->read(
                self::SNAPSHOT_PERIOD_DAYS,
                $score_version,
                $range['start'],
                $range['end'],
                self::MAX_SNAPSHOT_ROWS
            );
        $snapshots = $this->normalize_snapshots( $rows, $score_version );

        foreach ( $items as $index => $item ) {
            if ( ! is_array( $item ) || 'configuration' !== (string) ( $item['category'] ?? '' ) ) {
                continue;
            }

            $items[ $index ]['correlation'] = $this->evaluate( $item, $snapshots );
        }

        return $items;
    }

    /**
     * @param array<string,mixed>            $item Timeline item.
     * @param array<int,array<string,mixed>> $snapshots Normalized snapshots.
     * @return array<string,mixed>
     */
    private function evaluate( array $item, array $snapshots ): array {
        $event_date = $this->event_date( (string) ( $item['occurred_at'] ?? '' ) );
        $dimension  = sanitize_key( (string) ( $item['dimension'] ?? '' ) );

        if ( '' === $event_date || '' === $dimension ) {
            return $this->insufficient_payload( $dimension, '', '', [], [] );
        }

        $before_start = gmdate( 'Y-m-d', strtotime( $event_date . ' -' . self::WINDOW_DAYS . ' days' ) );
        $before_end   = gmdate( 'Y-m-d', strtotime( $event_date . ' -1 day' ) );
        $after_start  = gmdate( 'Y-m-d', strtotime( $event_date . ' +1 day' ) );
        $after_end    = gmdate( 'Y-m-d', strtotime( $event_date . ' +' . self::WINDOW_DAYS . ' days' ) );
        $before       = $this->window_samples( $snapshots, $dimension, $before_start, $before_end );
        $after        = $this->window_samples( $snapshots, $dimension, $after_start, $after_end );

        if ( count( $before['dimension'] ) < self::MIN_SAMPLES || count( $after['dimension'] ) < self::MIN_SAMPLES ) {
            return $this->insufficient_payload(
                $dimension,
                $before_start,
                $after_end,
                $before,
                $after
            );
        }

        $before_average = $this->average( $before['dimension'] );
        $after_average  = $this->average( $after['dimension'] );
        $dimension_delta = round( $after_average - $before_average, 1 );
        $overall_before  = $this->average_or_null( $before['overall'] );
        $overall_after   = $this->average_or_null( $after['overall'] );
        $overall_delta   = null;

        if ( null !== $overall_before && null !== $overall_after ) {
            $overall_delta = round( $overall_after - $overall_before, 1 );
        }

        $label = $this->directional_label( $dimension_delta, $overall_delta );

        return [
            'version'     => self::CORRELATION_VERSION,
            'status'      => 'ready',
            'label'       => $label,
            'reason_code' => 'timeline_' . $label,
            'causation'   => 'not_claimed',
            'metric'      => 'revenue_health_dimension_score',
            'dimension'   => $dimension,
            'window_days' => self::WINDOW_DAYS,
            'threshold'   => self::MOVEMENT_THRESHOLD,
            'before'      => $this->public_window( $before_start, $before_end, $before, $before_average ),
            'after'       => $this->public_window( $after_start, $after_end, $after, $after_average ),
            'delta'       => $dimension_delta,
            'overall'     => [
                'before_average' => $overall_before,
                'after_average'  => $overall_after,
                'delta'          => $overall_delta,
            ],
            'events_route' => $this->events_route( $dimension, $before_start, $after_end ),
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $items Timeline items.
     * @return array{start:string,end:string}|null
     */
    private function evidence_range( array $items ): ?array {
        $dates = [];

        foreach ( $items as $item ) {
            if ( ! is_array( $item ) || 'configuration' !== (string) ( $item['category'] ?? '' ) ) {
                continue;
            }

            $date = $this->event_date( (string) ( $item['occurred_at'] ?? '' ) );
            if ( '' !== $date ) {
                $dates[] = $date;
            }
        }

        if ( [] === $dates ) {
            return null;
        }

        sort( $dates );
        $first = (string) reset( $dates );
        $last  = (string) end( $dates );

        return [
            'start' => gmdate( 'Y-m-d', strtotime( $first . ' -' . self::WINDOW_DAYS . ' days' ) ),
            'end'   => gmdate( 'Y-m-d', strtotime( $last . ' +' . self::WINDOW_DAYS . ' days' ) ),
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $rows Stored snapshot rows.
     * @return array<int,array<string,mixed>>
     */
    private function normalize_snapshots( array $rows, string $score_version ): array {
        $snapshots = [];

        foreach ( $rows as $row ) {
            if ( ! is_array( $row )
                || self::SNAPSHOT_PERIOD_DAYS !== absint( $row['period_days'] ?? 0 )
                || $score_version !== sanitize_text_field( (string) ( $row['score_version'] ?? '' ) ) ) {
                continue;
            }

            $date = $this->normalize_date( (string) ( $row['snapshot_date'] ?? '' ) );
            if ( '' === $date || ! is_numeric( $row['overall_score'] ?? null ) ) {
                continue;
            }

            $dimensions = $row['dimensions'] ?? [];
            if ( is_string( $dimensions ) ) {
                $decoded    = json_decode( $dimensions, true );
                $dimensions = is_array( $decoded ) ? $decoded : [];
            }

            $snapshots[] = [
                'date'       => $date,
                'overall'    => max( 0, min( 100, (float) $row['overall_score'] ) ),
                'dimensions' => $this->normalize_dimensions( is_array( $dimensions ) ? $dimensions : [] ),
            ];
        }

        usort(
            $snapshots,
            static fn( array $left, array $right ): int => strcmp( $left['date'], $right['date'] )
        );

        return $snapshots;
    }

    /**
     * @param array<int,array<string,mixed>> $dimensions Snapshot dimensions.
     * @return array<string,float>
     */
    private function normalize_dimensions( array $dimensions ): array {
        $normalized = [];

        foreach ( $dimensions as $dimension ) {
            if ( ! is_array( $dimension ) || ! is_numeric( $dimension['score'] ?? null ) ) {
                continue;
            }

            $key        = sanitize_key( (string) ( $dimension['key'] ?? '' ) );
            $confidence = sanitize_key( (string) ( $dimension['confidence'] ?? 'none' ) );
            $status     = sanitize_key( (string) ( $dimension['status'] ?? 'unmeasured' ) );

            if ( '' === $key
                || ! in_array( $confidence, [ 'medium', 'high' ], true )
                || in_array( $status, [ 'collecting', 'unmeasured' ], true ) ) {
                continue;
            }

            $normalized[ $key ] = max( 0, min( 100, (float) $dimension['score'] ) );
        }

        return $normalized;
    }

    /**
     * @param array<int,array<string,mixed>> $snapshots Normalized snapshots.
     * @return array{dimension:array<int,float>,overall:array<int,float>}
     */
    private function window_samples( array $snapshots, string $dimension, string $start, string $end ): array {
        $samples = [
            'dimension' => [],
            'overall'   => [],
        ];

        foreach ( $snapshots as $snapshot ) {
            $date = (string) ( $snapshot['date'] ?? '' );
            if ( $date < $start || $date > $end || ! isset( $snapshot['dimensions'][ $dimension ] ) ) {
                continue;
            }

            $samples['dimension'][] = (float) $snapshot['dimensions'][ $dimension ];
            $samples['overall'][]   = (float) $snapshot['overall'];
        }

        return $samples;
    }

    private function directional_label( float $dimension_delta, ?float $overall_delta ): string {
        $dimension_direction = $this->direction( $dimension_delta );
        $overall_direction   = null === $overall_delta ? 'stable' : $this->direction( $overall_delta );

        if ( 'stable' !== $dimension_direction
            && 'stable' !== $overall_direction
            && $dimension_direction !== $overall_direction ) {
            return 'mixed';
        }

        if ( 'positive' === $dimension_direction ) {
            return 'positive';
        }

        if ( 'negative' === $dimension_direction ) {
            return 'negative';
        }

        return 'observed_only';
    }

    private function direction( float $delta ): string {
        if ( $delta >= self::MOVEMENT_THRESHOLD ) {
            return 'positive';
        }

        if ( $delta <= -self::MOVEMENT_THRESHOLD ) {
            return 'negative';
        }

        return 'stable';
    }

    /**
     * @param array{dimension:array<int,float>,overall:array<int,float>} $before Before samples.
     * @param array{dimension:array<int,float>,overall:array<int,float>} $after After samples.
     * @return array<string,mixed>
     */
    private function insufficient_payload(
        string $dimension,
        string $before_start,
        string $after_end,
        array $before,
        array $after
    ): array {
        $before_end = '' === $before_start
            ? ''
            : gmdate( 'Y-m-d', strtotime( $before_start . ' +' . ( self::WINDOW_DAYS - 1 ) . ' days' ) );
        $after_start = '' === $after_end
            ? ''
            : gmdate( 'Y-m-d', strtotime( $after_end . ' -' . ( self::WINDOW_DAYS - 1 ) . ' days' ) );

        return [
            'version'     => self::CORRELATION_VERSION,
            'status'      => 'insufficient_evidence',
            'label'       => 'insufficient_evidence',
            'reason_code' => 'insufficient_snapshot_samples',
            'causation'   => 'not_claimed',
            'metric'      => 'revenue_health_dimension_score',
            'dimension'   => $dimension,
            'window_days' => self::WINDOW_DAYS,
            'threshold'   => self::MOVEMENT_THRESHOLD,
            'before'      => [
                'start'       => $before_start,
                'end'         => $before_end,
                'sample_size' => count( $before['dimension'] ?? [] ),
                'average'     => $this->average_or_null( $before['dimension'] ?? [] ),
            ],
            'after'       => [
                'start'       => $after_start,
                'end'         => $after_end,
                'sample_size' => count( $after['dimension'] ?? [] ),
                'average'     => $this->average_or_null( $after['dimension'] ?? [] ),
            ],
            'delta'       => null,
            'overall'     => [
                'before_average' => $this->average_or_null( $before['overall'] ?? [] ),
                'after_average'  => $this->average_or_null( $after['overall'] ?? [] ),
                'delta'          => null,
            ],
            'events_route' => '' !== $dimension && '' !== $before_start && '' !== $after_end
                ? $this->events_route( $dimension, $before_start, $after_end )
                : null,
        ];
    }

    /**
     * @param array{dimension:array<int,float>,overall:array<int,float>} $samples Window samples.
     * @return array<string,mixed>
     */
    private function public_window(
        string $start,
        string $end,
        array $samples,
        float $average
    ): array {
        return [
            'start'       => $start,
            'end'         => $end,
            'sample_size' => count( $samples['dimension'] ),
            'average'     => $average,
        ];
    }

    /**
     * @param array<int,float> $values Values.
     */
    private function average( array $values ): float {
        return round( array_sum( $values ) / count( $values ), 1 );
    }

    /**
     * @param array<int,float> $values Values.
     */
    private function average_or_null( array $values ): ?float {
        return [] === $values ? null : $this->average( $values );
    }

    private function events_route( string $dimension, string $date_from, string $date_to ): string {
        return '/analytics/events?event_type=configuration_changed'
            . '&date_from=' . rawurlencode( $date_from )
            . '&date_to=' . rawurlencode( $date_to )
            . '&search=' . rawurlencode( $dimension )
            . '&sort=asc';
    }

    private function event_date( string $value ): string {
        $timestamp = strtotime( sanitize_text_field( $value ) );
        return false === $timestamp ? '' : gmdate( 'Y-m-d', $timestamp );
    }

    private function normalize_date( string $date ): string {
        if ( 1 !== preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date ) ) {
            return '';
        }

        $parsed = \DateTimeImmutable::createFromFormat( '!Y-m-d', $date, new \DateTimeZone( 'UTC' ) );
        return $parsed && $parsed->format( 'Y-m-d' ) === $date ? $date : '';
    }
}
