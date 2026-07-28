<?php
namespace CartLane\Modules\Analytics\Dashboard\Series;

use CartLane\Modules\Analytics\Analytics_Cache_Version;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Builds a source-backed current and previous store-revenue series.
 */
final class Revenue_Provider {

    private const CACHE_TTL = 10 * MINUTE_IN_SECONDS;

    /**
     * @param array<string,mixed> $period
     * @param array<string,mixed> $comparison
     * @return array<string,mixed>
     */
    public function get( array $period, array $comparison ): array {
        $days        = isset( $period['days'] ) ? max( 1, absint( $period['days'] ) ) : 0;
        $timezone_id = sanitize_text_field( (string) ( $period['timezone'] ?? '' ) );
        $timezone    = $this->timezone( $timezone_id );
        $granularity = $this->granularity( $days );

        if (
            0 === $days
            || null === $timezone
            || ! $this->valid_window( $period['current'] ?? null )
            || ! $this->valid_window( $period['previous'] ?? null )
        ) {
            return $this->unavailable( 'invalid_period_contract', $granularity, $timezone_id );
        }

        $current = $this->build_window(
            $period['current'],
            $timezone,
            $granularity,
            is_array( $comparison['current'] ?? null ) ? $comparison['current'] : []
        );
        $previous = $this->build_window(
            $period['previous'],
            $timezone,
            $granularity,
            is_array( $comparison['previous'] ?? null ) ? $comparison['previous'] : []
        );

        if ( 'unavailable' === $current['status'] || 'unavailable' === $previous['status'] ) {
            return $this->unavailable( 'series_query_failed', $granularity, $timezone_id );
        }

        if ( 'mismatch' === $current['parity_status'] || 'mismatch' === $previous['parity_status'] ) {
            return $this->unavailable( 'series_kpi_mismatch', $granularity, $timezone_id );
        }

        $current_measured  = (int) $current['measured_buckets'];
        $previous_measured = (int) $previous['measured_buckets'];
        $missing_buckets   = (int) $current['missing_buckets'] + (int) $previous['missing_buckets'];
        $status            = 0 === $current_measured && 0 === $previous_measured
            ? 'empty'
            : ( 0 < $missing_buckets ? 'partial_coverage' : 'ready' );
        $reason_code       = 'empty' === $status
            ? 'no_order_events'
            : ( 'partial_coverage' === $status ? 'unverified_empty_buckets' : null );

        return [
            'status'      => $status,
            'reason_code' => $reason_code,
            'source'      => 'analytics_order_completed',
            'granularity' => $granularity,
            'timezone'    => $timezone_id,
            'coverage'    => [
                'status'   => 'ready' === $status ? 'complete' : ( 'empty' === $status ? 'unknown' : 'partial' ),
                'current'  => $this->coverage( $current ),
                'previous' => $this->coverage( $previous ),
            ],
            'current'     => $this->public_window( $current ),
            'previous'    => $this->public_window( $previous ),
            'summary'     => [
                'current'  => $this->summary( $current ),
                'previous' => $this->summary( $previous ),
                'parity'   => 'ready',
            ],
            'policy'      => [
                'deduplication'        => 'order_id_or_event_id',
                'revenue_model'        => 'tracked_gross_event_revenue',
                'missing_bucket_policy' => 'preserve_null',
            ],
        ];
    }

    /**
     * @param array<string,mixed> $window
     * @param array<string,mixed> $expected
     * @return array<string,mixed>
     */
    private function build_window( array $window, \DateTimeZone $timezone, string $granularity, array $expected ): array {
        $from = $this->date( (string) $window['from'], $timezone );
        $to   = $this->date( (string) $window['to'], $timezone );

        if ( null === $from || null === $to || $from > $to ) {
            return [ 'status' => 'unavailable' ];
        }

        $query = $this->rows( (string) $window['from_utc'], (string) $window['to_utc'] );
        if ( 'ready' !== $query['status'] ) {
            return [ 'status' => 'unavailable' ];
        }

        $points = $this->buckets( $from, $to, $timezone, $granularity );
        foreach ( $query['rows'] as $row ) {
            $created_at = $this->date_from_utc( (string) ( $row->created_at ?? '' ), $timezone );
            if ( null === $created_at ) {
                continue;
            }

            foreach ( $points as $index => $point ) {
                if ( $created_at < $point['_from'] || $created_at > $point['_to'] ) {
                    continue;
                }

                $revenue = (float) ( $row->revenue ?? 0 );
                if ( 'missing' === $points[ $index ]['state'] ) {
                    $points[ $index ]['state']         = 'measured';
                    $points[ $index ]['store_revenue'] = 0.0;
                    $points[ $index ]['orders']        = 0;
                }

                $points[ $index ]['store_revenue'] += $revenue;
                ++$points[ $index ]['orders'];
                break;
            }
        }

        $store_revenue  = 0.0;
        $orders         = 0;
        $measured       = 0;
        $missing        = 0;
        $public_points  = [];

        foreach ( $points as $point ) {
            if ( 'measured' === $point['state'] ) {
                ++$measured;
                $store_revenue += (float) $point['store_revenue'];
                $orders        += (int) $point['orders'];
            } else {
                ++$missing;
            }

            unset( $point['_from'], $point['_to'] );
            $point['store_revenue'] = null === $point['store_revenue'] ? null : round( (float) $point['store_revenue'], 2 );
            $public_points[] = $point;
        }

        $expected_revenue = $this->number_or_null( $expected['store_revenue'] ?? null );
        $expected_orders  = $this->int_or_null( $expected['orders'] ?? null );
        $parity_status    = null !== $expected_revenue && null !== $expected_orders
            && abs( round( $store_revenue, 2 ) - round( $expected_revenue, 2 ) ) <= 0.01
            && $orders === $expected_orders
            ? 'ready'
            : 'mismatch';

        return [
            'status'          => 'ready',
            'from'            => (string) $window['from'],
            'to'              => (string) $window['to'],
            'points'          => $public_points,
            'store_revenue'   => round( $store_revenue, 2 ),
            'orders'          => $orders,
            'measured_buckets' => $measured,
            'missing_buckets' => $missing,
            'parity_status'   => $parity_status,
        ];
    }

    /**
     * @return array{status:string,rows:array<int,object>}
     */
    private function rows( string $from_utc, string $to_utc ): array {
        global $wpdb;

        $cache_key = Analytics_Cache_Version::key(
            'dashboard_revenue_series_' . md5( $from_utc . '|' . $to_utc )
        );
        $cached = get_transient( $cache_key );
        if ( is_array( $cached ) ) {
            return [
                'status' => 'ready',
                'rows'   => $cached,
            ];
        }

        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT
                    MIN(created_at) AS created_at,
                    MAX(revenue) AS revenue
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                   AND created_at <= %s
                   AND event_type = %s
                 GROUP BY CASE
                    WHEN order_id IS NOT NULL AND order_id > 0 THEN CONCAT('order:', order_id)
                    ELSE CONCAT('event:', id)
                 END
                 ORDER BY created_at ASC",
                $from_utc,
                $to_utc,
                'order_completed'
            )
        );

        if ( ! is_array( $rows ) ) {
            return [
                'status' => 'unavailable',
                'rows'   => [],
            ];
        }

        set_transient( $cache_key, $rows, self::CACHE_TTL );

        return [
            'status' => 'ready',
            'rows'   => $rows,
        ];
    }

    /**
     * @return array<int,array<string,mixed>>
     */
    private function buckets( \DateTimeImmutable $from, \DateTimeImmutable $to, \DateTimeZone $timezone, string $granularity ): array {
        $step_days = 'day' === $granularity ? 1 : ( '7_day' === $granularity ? 7 : 30 );
        $cursor    = $from;
        $points    = [];
        $index     = 0;

        while ( $cursor <= $to ) {
            $bucket_end = $cursor->modify( '+' . $step_days . ' days' )->modify( '-1 second' );
            if ( $bucket_end > $to ) {
                $bucket_end = $to;
            }

            $points[] = [
                'index'         => $index,
                'key'           => $cursor->format( 'Y-m-d\TH:i:sP' ),
                'from'          => $cursor->format( DATE_ATOM ),
                'to'            => $bucket_end->format( DATE_ATOM ),
                'label'         => $this->label( $cursor, $bucket_end, $timezone, $granularity ),
                'store_revenue' => null,
                'orders'        => null,
                'state'         => 'missing',
                '_from'         => $cursor,
                '_to'           => $bucket_end,
            ];

            ++$index;
            $cursor = $bucket_end->modify( '+1 second' );
        }

        return $points;
    }

    private function label( \DateTimeImmutable $from, \DateTimeImmutable $to, \DateTimeZone $timezone, string $granularity ): string {
        if ( 'day' === $granularity ) {
            return function_exists( 'wp_date' )
                ? wp_date( 'M j', $from->getTimestamp(), $timezone )
                : $from->format( 'M j' );
        }

        $from_label = function_exists( 'wp_date' )
            ? wp_date( 'M j', $from->getTimestamp(), $timezone )
            : $from->format( 'M j' );
        $to_label = function_exists( 'wp_date' )
            ? wp_date( 'M j', $to->getTimestamp(), $timezone )
            : $to->format( 'M j' );

        return $from_label . '–' . $to_label;
    }

    private function granularity( int $days ): string {
        if ( $days <= 30 ) {
            return 'day';
        }

        return $days <= 90 ? '7_day' : '30_day';
    }

    /**
     * @param mixed $window
     */
    private function valid_window( mixed $window ): bool {
        return is_array( $window )
            && '' !== (string) ( $window['from'] ?? '' )
            && '' !== (string) ( $window['to'] ?? '' )
            && '' !== (string) ( $window['from_utc'] ?? '' )
            && '' !== (string) ( $window['to_utc'] ?? '' );
    }

    private function timezone( string $timezone_id ): ?\DateTimeZone {
        if ( '' === $timezone_id ) {
            return null;
        }

        try {
            return new \DateTimeZone( $timezone_id );
        } catch ( \Exception ) {
            return null;
        }
    }

    private function date( string $value, \DateTimeZone $timezone ): ?\DateTimeImmutable {
        if ( '' === $value ) {
            return null;
        }

        try {
            return ( new \DateTimeImmutable( $value ) )->setTimezone( $timezone );
        } catch ( \Exception ) {
            return null;
        }
    }

    private function date_from_utc( string $value, \DateTimeZone $timezone ): ?\DateTimeImmutable {
        if ( '' === $value ) {
            return null;
        }

        try {
            return ( new \DateTimeImmutable( $value, new \DateTimeZone( 'UTC' ) ) )->setTimezone( $timezone );
        } catch ( \Exception ) {
            return null;
        }
    }

    /**
     * @param array<string,mixed> $window
     * @return array<string,mixed>
     */
    private function public_window( array $window ): array {
        return [
            'from'   => $window['from'],
            'to'     => $window['to'],
            'points' => $window['points'],
        ];
    }

    /**
     * @param array<string,mixed> $window
     * @return array<string,int|float|string>
     */
    private function summary( array $window ): array {
        return [
            'store_revenue'   => $window['store_revenue'],
            'orders'          => $window['orders'],
            'measured_buckets' => $window['measured_buckets'],
            'missing_buckets' => $window['missing_buckets'],
            'parity_status'   => $window['parity_status'],
        ];
    }

    /**
     * @param array<string,mixed> $window
     * @return array<string,int|string>
     */
    private function coverage( array $window ): array {
        return [
            'status'           => 0 === (int) $window['missing_buckets'] ? 'complete' : ( 0 === (int) $window['measured_buckets'] ? 'unknown' : 'partial' ),
            'measured_buckets' => (int) $window['measured_buckets'],
            'missing_buckets'  => (int) $window['missing_buckets'],
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function unavailable( string $reason_code, string $granularity, string $timezone ): array {
        return [
            'status'      => 'unavailable',
            'reason_code' => $reason_code,
            'source'      => 'analytics_order_completed',
            'granularity' => $granularity,
            'timezone'    => '' !== $timezone ? $timezone : null,
            'coverage'    => [
                'status'   => 'unavailable',
                'current'  => [ 'status' => 'unavailable' ],
                'previous' => [ 'status' => 'unavailable' ],
            ],
            'current'     => [ 'from' => null, 'to' => null, 'points' => [] ],
            'previous'    => [ 'from' => null, 'to' => null, 'points' => [] ],
            'summary'     => [
                'current'  => [ 'store_revenue' => null, 'orders' => null ],
                'previous' => [ 'store_revenue' => null, 'orders' => null ],
                'parity'   => 'unavailable',
            ],
        ];
    }

    private function number_or_null( mixed $value ): ?float {
        return is_numeric( $value ) ? (float) $value : null;
    }

    private function int_or_null( mixed $value ): ?int {
        return is_numeric( $value ) ? (int) $value : null;
    }
}
