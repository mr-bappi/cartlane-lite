<?php
namespace CartLane\Modules\Analytics\Core;

use CartLane\Core\Currency;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

final class Revenue_Query {

    private const CACHE_TTL = 10 * MINUTE_IN_SECONDS;
    private const MAX_DAYS  = 365;

    private function normalize_days( int $days ): int {
        return min( self::MAX_DAYS, max( 1, $days ) );
    }

    public function get_revenue_chart( int $days = 7 ): array {
        global $wpdb;

        $days      = $this->normalize_days( $days );
        $period    = ( new Period() )->for_days( $days );
        $window    = is_array( $period['current'] ?? null ) ? $period['current'] : [];
        $from_utc  = (string) ( $window['from_utc'] ?? '' );
        $to_utc    = (string) ( $window['to_utc'] ?? '' );
        $timezone  = function_exists( 'wp_timezone' ) ? wp_timezone() : new \DateTimeZone( 'UTC' );
        $cache_key = Cache_Version::key( 'revenue_chart_' . md5( $days . '|' . $from_utc . '|' . $to_utc . '|' . $timezone->getName() ) );
        $cached    = get_transient( $cache_key );

        if ( false !== $cached ) {
            return $cached;
        }

        $chart_data = $this->empty_chart( $days, $window, $timezone );
        if ( '' === $from_utc || '' === $to_utc || empty( $chart_data ) ) {
            return [];
        }

        // Fetch UTC rows and bucket them in PHP using the configured store timezone.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_key, event_type, order_id, session_id, revenue, meta, created_at
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                   AND created_at <= %s
                   AND event_type IN (%s, %s, %s, %s, %s)
                 ORDER BY created_at ASC, id ASC",
                $from_utc,
                $to_utc,
                'order_completed',
                'checkout_view',
                'bump_impression',
                'bump_accepted',
                'bump_converted'
            ),
            ARRAY_A
        );

        $seen = [];
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $row = is_object( $row ) ? (array) $row : $row;
            if ( ! is_array( $row ) ) {
                continue;
            }

            $date = $this->store_date_from_utc( (string) ( $row['created_at'] ?? '' ), $timezone );
            if ( '' === $date || ! isset( $chart_data[ $date ] ) ) {
                continue;
            }

            $meta       = json_decode( (string) ( $row['meta'] ?? '' ), true );
            $meta       = is_array( $meta ) ? $meta : [];
            $event_type = sanitize_key( (string) ( $row['event_type'] ?? '' ) );
            $metric_key = $this->metric_key( $row, $meta, $date );
            if ( isset( $seen[ $event_type . '|' . $metric_key ] ) ) {
                continue;
            }
            $seen[ $event_type . '|' . $metric_key ] = true;

            $point =& $chart_data[ $date ];
            if ( 'missing' === $point['state'] ) {
                $point['orders'] = 0;
            }
            $point['state'] = 'measured';

            if ( 'order_completed' === $event_type ) {
                $currency = Currency::code( (string) ( $meta['currency'] ?? '' ) );
                $amount   = max( 0.0, (float) ( $row['revenue'] ?? 0 ) );
                $point['store_revenue_by_currency'][ $currency ] = (float) ( $point['store_revenue_by_currency'][ $currency ] ?? 0 ) + $amount;
                ++$point['orders'];
            } elseif ( 'checkout_view' === $event_type ) {
                ++$point['checkout_views'];
                ++$point['checkout_sessions'];
            } elseif ( 'bump_impression' === $event_type ) {
                ++$point['bump_impressions'];
            } elseif ( 'bump_accepted' === $event_type ) {
                ++$point['bump_accepted'];
            } elseif ( 'bump_converted' === $event_type ) {
                $currency = Currency::code( (string) ( $meta['currency'] ?? '' ) );
                $amount   = max( 0.0, (float) ( $row['revenue'] ?? 0 ) );
                ++$point['bump_converted'];
                $point['bump_revenue_by_currency'][ $currency ] = (float) ( $point['bump_revenue_by_currency'][ $currency ] ?? 0 ) + $amount;
            }
            unset( $point );
        }

        $recovered_rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, recovered_at, recovered_revenue, cart_total, currency
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE recovered_at IS NOT NULL
                   AND recovered_at >= %s
                   AND recovered_at <= %s
                   AND status = %s
                 ORDER BY recovered_at ASC, id ASC",
                $from_utc,
                $to_utc,
                'recovered'
            ),
            ARRAY_A
        );

        foreach ( is_array( $recovered_rows ) ? $recovered_rows : [] as $row ) {
            $row = is_object( $row ) ? (array) $row : $row;
            if ( ! is_array( $row ) ) {
                continue;
            }

            $date = $this->store_date_from_utc( (string) ( $row['recovered_at'] ?? '' ), $timezone );
            if ( '' === $date || ! isset( $chart_data[ $date ] ) ) {
                continue;
            }

            $currency = Currency::code( (string) ( $row['currency'] ?? '' ) );
            $amount   = null !== ( $row['recovered_revenue'] ?? null )
                ? max( 0.0, (float) $row['recovered_revenue'] )
                : max( 0.0, (float) ( $row['cart_total'] ?? 0 ) );
            ++$chart_data[ $date ]['recovered_carts'];
            $chart_data[ $date ]['recovered_revenue_by_currency'][ $currency ] = (float) ( $chart_data[ $date ]['recovered_revenue_by_currency'][ $currency ] ?? 0 ) + $amount;
        }

        $store_currency = Currency::code();
        foreach ( $chart_data as &$point ) {
            foreach ( [ 'store_revenue_by_currency', 'bump_revenue_by_currency', 'recovered_revenue_by_currency' ] as $key ) {
                ksort( $point[ $key ] );
                foreach ( $point[ $key ] as $currency => $amount ) {
                    $point[ $key ][ $currency ] = round( (float) $amount, 8 );
                }
            }

            $point['store_revenue']     = 'measured' === $point['state'] ? round( (float) ( $point['store_revenue_by_currency'][ $store_currency ] ?? 0 ), 8 ) : null;
            $point['revenue']           = $point['store_revenue'];
            $point['bump_revenue']      = round( (float) ( $point['bump_revenue_by_currency'][ $store_currency ] ?? 0 ), 8 );
            $point['recovered_revenue'] = round( (float) ( $point['recovered_revenue_by_currency'][ $store_currency ] ?? 0 ), 8 );
        }
        unset( $point );

        $data = array_values( $chart_data );
        set_transient( $cache_key, $data, self::CACHE_TTL );
        return $data;
    }

    /**
     * @return array<string,array<string,mixed>>
     */
    private function empty_chart( int $days, array $window, \DateTimeZone $timezone ): array {
        try {
            $start = new \DateTimeImmutable( (string) ( $window['from'] ?? '' ) );
            $start = $start->setTimezone( $timezone )->setTime( 0, 0, 0 );
        } catch ( \Exception ) {
            return [];
        }

        $chart = [];
        for ( $offset = 0; $offset < $days; ++$offset ) {
            $date  = $start->modify( '+' . $offset . ' days' );
            $key   = $date->format( 'Y-m-d' );
            $label = function_exists( 'wp_date' ) ? wp_date( 'M j', $date->getTimestamp(), $timezone ) : $date->format( 'M j' );
            $chart[ $key ] = [
                'date'                          => $key,
                'label'                         => $label,
                'store_revenue'                 => null,
                'store_revenue_by_currency'     => [],
                'revenue'                       => null,
                'orders'                        => null,
                'checkout_views'                => 0,
                'checkout_sessions'             => 0,
                'bump_impressions'              => 0,
                'bump_accepted'                 => 0,
                'bump_converted'                => 0,
                'bump_revenue'                  => 0.0,
                'bump_revenue_by_currency'      => [],
                'recovered_carts'               => 0,
                'recovered_revenue'             => 0.0,
                'recovered_revenue_by_currency' => [],
                'state'                         => 'missing',
            ];
        }

        return $chart;
    }

    private function store_date_from_utc( string $value, \DateTimeZone $timezone ): string {
        if ( '' === $value ) {
            return '';
        }

        try {
            $utc = new \DateTimeZone( 'UTC' );
            return ( new \DateTimeImmutable( $value, $utc ) )->setTimezone( $timezone )->format( 'Y-m-d' );
        } catch ( \Exception ) {
            return '';
        }
    }

    private function metric_key( array $row, array $meta, string $store_date ): string {
        $event_key = sanitize_text_field( (string) ( $row['event_key'] ?? '' ) );
        if ( '' !== $event_key ) {
            return 'key:' . $event_key;
        }

        $event_type = sanitize_key( (string) ( $row['event_type'] ?? '' ) );
        $order_id   = absint( $row['order_id'] ?? 0 );
        $session_id = sanitize_text_field( (string) ( $row['session_id'] ?? '' ) );
        $bump_id    = absint( $meta['bump_id'] ?? 0 );

        if ( 'order_completed' === $event_type ) {
            return $order_id > 0 ? 'order:' . $order_id : 'event:' . absint( $row['id'] ?? 0 );
        }
        if ( in_array( $event_type, [ 'bump_impression', 'bump_accepted' ], true ) ) {
            return $store_date . '|session:' . $session_id . '|bump:' . $bump_id;
        }
        if ( 'bump_converted' === $event_type ) {
            return 'order:' . $order_id . '|bump:' . $bump_id;
        }
        if ( 'checkout_view' === $event_type ) {
            return $store_date . '|session:' . $session_id . '|source:' . sanitize_key( (string) ( $meta['source'] ?? 'checkout' ) );
        }

        return 'event:' . absint( $row['id'] ?? 0 );
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
