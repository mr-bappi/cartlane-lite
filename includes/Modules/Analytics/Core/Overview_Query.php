<?php
namespace CartLane\Modules\Analytics\Core;

use CartLane\Modules\Analytics\Checkout\Cohort;
use CartLane\Modules\Analytics\Checkout\Cohort_Query;
use CartLane\Core\Currency;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

final class Overview_Query {

    private const CACHE_TTL = 10 * MINUTE_IN_SECONDS;
    private const MAX_DAYS  = 365;

    private function normalize_days( int $days ): int {
        return min( self::MAX_DAYS, max( 1, $days ) );
    }

    public function get_overview( int $days = 7 ): array {
        $period = ( new Period() )->for_days( $this->normalize_days( $days ) );

        return $this->get_overview_for_window( $period['current'], $period['days'] );
    }

    public function get_overview_comparison( int $days = 7 ): array {
        $period   = ( new Period() )->for_days( $this->normalize_days( $days ) );
        $current  = $this->get_overview_for_window( $period['current'], $period['days'] );
        $previous = $this->get_overview_for_window( $period['previous'], $period['days'] );

        return ( new Comparison() )->build( $current, $previous, $period );
    }

    private function get_overview_for_window( array $window, int $days ): array {
        global $wpdb;

        $date_from = (string) ( $window['from_utc'] ?? '' );
        $date_to   = (string) ( $window['to_utc'] ?? '' );
        $cache_key = Cache_Version::key(
            'overview_' . md5( $date_from . '|' . $date_to )
        );
        $cached    = get_transient( $cache_key );

        if ( false !== $cached ) {
            return $cached;
        }

        $totals = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS orders,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_impressions,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_accepted,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_converted
                 FROM (
                    SELECT
                        event_type,
                        MAX(revenue) AS revenue,
                        CASE
                            WHEN event_type = 'order_completed'
                                THEN CONCAT('order:', COALESCE(NULLIF(order_id, 0), id))
                            WHEN event_type IN ('bump_impression', 'bump_accepted')
                                THEN CONCAT(
                                    DATE(created_at), ':', session_id, ':',
                                    COALESCE(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.bump_id')), '0')
                                )
                            WHEN event_type = 'bump_converted'
                                THEN CONCAT(
                                    COALESCE(NULLIF(order_id, 0), id), ':',
                                    COALESCE(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.bump_id')), '0')
                                )
                            ELSE CONCAT('event:', id)
                        END AS metric_key
                    FROM {$wpdb->prefix}wcf_analytics
                    WHERE created_at >= %s
                      AND created_at <= %s
                      AND event_type IN (%s, %s, %s, %s)
                    GROUP BY event_type, metric_key
                 ) AS unique_events",
                'order_completed',
                'bump_impression',
                'bump_accepted',
                'bump_converted',
                $date_from,
                $date_to,
                'order_completed',
                'bump_impression',
                'bump_accepted',
                'bump_converted'
            )
        );

        $orders           = (int) ( $totals->orders ?? 0 );
        $bump_impressions = (int) ( $totals->bump_impressions ?? 0 );
        $bump_accepted    = (int) ( $totals->bump_accepted ?? 0 );
        $bump_converted   = (int) ( $totals->bump_converted ?? 0 );
        $currency_totals  = $this->event_revenue_by_currency( $date_from, $date_to );
        $store_currency   = Currency::code();
        $store_revenue    = (float) ( $currency_totals['order_completed']['amounts'][ $store_currency ] ?? 0 );
        $store_orders     = (int) ( $currency_totals['order_completed']['orders'][ $store_currency ] ?? 0 );
        $bump_revenue     = (float) ( $currency_totals['bump_converted']['amounts'][ $store_currency ] ?? 0 );
        $checkout_cohort  = ( new Cohort_Query() )->get( $date_from, $date_to );
        $checkout_views      = (int) ( $checkout_cohort['matched_sessions'] ?? 0 );
        $aov                 = $store_orders > 0 ? round( $store_revenue / $store_orders, 2 ) : 0;
        $bump_rate           = $bump_impressions > 0 ? round( ( $bump_accepted / $bump_impressions ) * 100, 1 ) : 0;
        $bump_conversion_rate = $bump_impressions > 0 ? round( ( $bump_converted / $bump_impressions ) * 100, 1 ) : 0;

        $abandon_stats     = ( new \CartLane\Modules\AbandonedCart\Cart_Tracker() )->get_stats( $date_from, $date_to );
        $recovered_revenue_map = is_array( $abandon_stats['revenue_recovered_by_currency'] ?? null ) ? $abandon_stats['revenue_recovered_by_currency'] : [];
        $recovered_revenue     = (float) ( $recovered_revenue_map[ $store_currency ] ?? 0 );

        $active_bumps = (int) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_order_bumps WHERE status = %d",
                1
            )
        );

        $data = [
            'currency'                  => $store_currency,
            'store_revenue'             => $store_revenue,
            'store_revenue_by_currency' => $currency_totals['order_completed']['amounts'],
            'revenue'                   => $store_revenue,
            'orders'                    => $orders,
            'aov'                       => $aov,
            'checkout_views'            => $checkout_views,
            'checkout_sessions'         => $checkout_views,
            'conversion_rate'           => $checkout_cohort['conversion_rate'] ?? null,
            'conversion_status'         => $checkout_cohort['conversion_status'] ?? 'collecting',
            'matched_sessions'          => (int) ( $checkout_cohort['matched_sessions'] ?? 0 ),
            'matched_orders'            => (int) ( $checkout_cohort['matched_orders'] ?? 0 ),
            'unmatched_orders'          => (int) ( $checkout_cohort['unmatched_orders'] ?? 0 ),
            'checkout_revenue'          => (float) ( $checkout_cohort['matched_revenue'] ?? 0 ),
            'checkout_revenue_by_currency' => $checkout_cohort['matched_revenue_by_currency'] ?? [],
            'checkout_aov'              => (float) ( $checkout_cohort['matched_aov'] ?? 0 ),
            'checkout_cohort_version'   => (string) ( $checkout_cohort['cohort_version'] ?? Cohort::VERSION ),
            'bump_impressions'          => $bump_impressions,
            'bump_accepted'             => $bump_accepted,
            'bump_converted'            => $bump_converted,
            'bump_rate'                 => $bump_rate,
            'bump_conversion_rate'      => $bump_conversion_rate,
            'bump_revenue'              => $bump_revenue,
            'bump_revenue_by_currency'  => $currency_totals['bump_converted']['amounts'],
            'abandoned_carts'           => (int) ( $abandon_stats['total_abandoned'] ?? 0 ),
            'captured_carts'            => (int) ( $abandon_stats['total_captured'] ?? 0 ),
            'recovered_carts'           => (int) ( $abandon_stats['total_recovered'] ?? 0 ),
            'recovery_rate'             => (float) ( $abandon_stats['recovery_rate'] ?? 0 ),
            'recovered_revenue'         => $recovered_revenue,
            'recovered_revenue_by_currency' => $recovered_revenue_map,
            'recovery_emails_sent'      => (int) ( $abandon_stats['emails_sent'] ?? 0 ),
            'recovery_email_failures'   => (int) ( $abandon_stats['email_failures'] ?? 0 ),
            'top_recovering_email'      => $abandon_stats['top_recovering_email'] ?? null,
            'tracked_cartlane_revenue'  => round( $bump_revenue + $recovered_revenue, 2 ),
            'side_cart_enabled'         => 'yes' === get_option( 'cartlane_side_cart_enabled', 'yes' ),
            'checkout_enabled'          => 'yes' === get_option( 'cartlane_checkout_optimized', 'yes' ),
            'recovery_enabled'          => 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' ),
            'active_order_bumps'        => $active_bumps,
            'cron_abandoned_check'      => (bool) wp_next_scheduled( 'cartlane_check_abandoned_carts' ),
            'cron_analytics_cleanup'    => (bool) wp_next_scheduled( 'cartlane_cleanup_analytics' ),
            'cron_abandoned_cleanup'    => (bool) wp_next_scheduled( 'cartlane_cleanup_abandoned_carts' ),
            'days'                      => $days,
            'period'                    => [
                'from'     => (string) ( $window['from'] ?? '' ),
                'to'       => (string) ( $window['to'] ?? '' ),
                'from_utc' => $date_from,
                'to_utc'   => $date_to,
            ],
        ];

        set_transient( $cache_key, $data, self::CACHE_TTL );
        return $data;
    }
    /**
     * Aggregate authoritative revenue without crossing currency boundaries.
     *
     * @return array<string,array{amounts:array<string,float>,orders:array<string,int>}>
     */
    private function event_revenue_by_currency( string $date_from, string $date_to ): array {
        global $wpdb;

        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_key, event_type, order_id, revenue, meta
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                   AND created_at <= %s
                   AND event_type IN (%s, %s)
                 ORDER BY id ASC",
                $date_from,
                $date_to,
                'order_completed',
                'bump_converted'
            ),
            ARRAY_A
        );

        $totals = [
            'order_completed' => [ 'amounts' => [], 'orders' => [] ],
            'bump_converted'  => [ 'amounts' => [], 'orders' => [] ],
        ];
        $seen = [];

        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $event_type = sanitize_key( (string) ( $row['event_type'] ?? '' ) );
            if ( ! isset( $totals[ $event_type ] ) ) {
                continue;
            }

            $meta = json_decode( (string) ( $row['meta'] ?? '' ), true );
            $meta = is_array( $meta ) ? $meta : [];
            $event_key = sanitize_text_field( (string) ( $row['event_key'] ?? '' ) );
            if ( '' === $event_key ) {
                $order_id = absint( $row['order_id'] ?? 0 );
                $suffix   = 'bump_converted' === $event_type ? ':bump:' . absint( $meta['bump_id'] ?? 0 ) : '';
                $event_key = $event_type . ':order:' . ( $order_id > 0 ? $order_id : absint( $row['id'] ?? 0 ) ) . $suffix;
            }
            if ( isset( $seen[ $event_key ] ) ) {
                continue;
            }
            $seen[ $event_key ] = true;

            $currency = Currency::code( (string) ( $meta['currency'] ?? '' ) );
            $totals[ $event_type ]['amounts'][ $currency ] = round(
                (float) ( $totals[ $event_type ]['amounts'][ $currency ] ?? 0 ) + max( 0, (float) ( $row['revenue'] ?? 0 ) ),
                8
            );
            if ( 'order_completed' === $event_type ) {
                $totals[ $event_type ]['orders'][ $currency ] = (int) ( $totals[ $event_type ]['orders'][ $currency ] ?? 0 ) + 1;
            }
        }

        foreach ( $totals as &$group ) {
            ksort( $group['amounts'] );
            ksort( $group['orders'] );
        }
        unset( $group );

        return $totals;
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
