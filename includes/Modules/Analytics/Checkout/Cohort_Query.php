<?php
namespace CartLane\Modules\Analytics\Checkout;

use CartLane\Core\Currency;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Aggregates checkout conversion only from verified checkout-session/order joins.
 */
final class Cohort_Query {

    /**
     * @return array<string,float|int|string|null>
     */
    public function get( string $date_from, string $date_to ): array {
        global $wpdb;

        $table = $wpdb->prefix . 'wcf_analytics';

        $matched = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT
                    COUNT(DISTINCT checkout_sessions.session_id) AS matched_sessions,
                    COUNT(completed_orders.session_id) AS matched_orders,
                    COALESCE(SUM(completed_orders.revenue), 0) AS matched_revenue
                 FROM (
                    SELECT DISTINCT session_id
                    FROM %i
                    WHERE event_type = %s
                      AND created_at >= %s
                      AND created_at <= %s
                      AND session_id IS NOT NULL
                      AND session_id <> ''
                 ) AS checkout_sessions
                 LEFT JOIN (
                    SELECT session_id, MAX(revenue) AS revenue
                    FROM (
                        SELECT
                            session_id,
                            CONCAT('order:', COALESCE(NULLIF(order_id, 0), id)) AS order_key,
                            MAX(revenue) AS revenue
                        FROM %i
                        WHERE event_type = %s
                          AND created_at <= %s
                          AND session_id IS NOT NULL
                          AND session_id <> ''
                        GROUP BY session_id, order_key
                    ) AS unique_completed_orders
                    GROUP BY session_id
                 ) AS completed_orders
                    ON completed_orders.session_id = checkout_sessions.session_id",
                $table,
                'checkout_view',
                $date_from,
                $date_to,
                $table,
                'order_completed',
                $date_to
            )
        );

        $matched_revenue_map = $this->matched_revenue_by_currency( $table, $date_from, $date_to );
        $store_currency      = Currency::code();
        if ( [] === $matched_revenue_map && is_numeric( $matched->matched_revenue ?? null ) ) {
            $matched_revenue_map[ $store_currency ] = round( max( 0.0, (float) $matched->matched_revenue ), 8 );
        }
        $matched_revenue = round( max( 0.0, (float) ( $matched_revenue_map[ $store_currency ] ?? 0 ) ), 2 );

        $unmatched_orders = (int) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT COUNT(*)
                 FROM (
                    SELECT CONCAT('order:', COALESCE(NULLIF(completed.id_order, 0), completed.event_id)) AS order_key
                    FROM (
                        SELECT
                            id AS event_id,
                            order_id AS id_order,
                            session_id,
                            JSON_UNQUOTE(JSON_EXTRACT(meta, '$.checkout_origin')) AS checkout_origin
                        FROM %i
                        WHERE event_type = %s
                          AND created_at >= %s
                          AND created_at <= %s
                    ) AS completed
                    LEFT JOIN (
                        SELECT DISTINCT session_id
                        FROM %i
                        WHERE event_type = %s
                          AND created_at <= %s
                          AND session_id IS NOT NULL
                          AND session_id <> ''
                    ) AS tracked_sessions
                        ON tracked_sessions.session_id = completed.session_id
                    WHERE completed.checkout_origin IN (%s, %s)
                      AND tracked_sessions.session_id IS NULL
                    GROUP BY order_key
                 ) AS orphan_orders",
                $table,
                'order_completed',
                $date_from,
                $date_to,
                $table,
                'checkout_view',
                $date_to,
                'tracked_checkout',
                'checkout_unmatched'
            )
        );

        $matched_sessions = max( 0, (int) ( $matched->matched_sessions ?? 0 ) );
        $matched_orders   = max( 0, (int) ( $matched->matched_orders ?? 0 ) );
        $status           = $unmatched_orders > 0
            ? 'incomplete'
            : ( $matched_sessions > 0 ? 'complete' : 'collecting' );
        $conversion_rate  = 'complete' === $status
            ? round( ( $matched_orders / $matched_sessions ) * 100, 1 )
            : null;

        return [
            'conversion_rate'   => $conversion_rate,
            'conversion_status' => $status,
            'matched_sessions'  => $matched_sessions,
            'matched_orders'    => $matched_orders,
            'unmatched_orders'  => max( 0, $unmatched_orders ),
            'currency'          => $store_currency,
            'matched_revenue'   => $matched_revenue,
            'matched_revenue_by_currency' => $matched_revenue_map,
            'matched_aov'       => $matched_orders > 0 ? round( $matched_revenue / $matched_orders, 2 ) : 0.0,
            'cohort_version'    => Cohort::VERSION,
        ];
    }

    /**
     * Aggregate matched checkout revenue without crossing currency boundaries.
     *
     * @return array<string,float>
     */
    private function matched_revenue_by_currency( string $table, string $date_from, string $date_to ): array {
        global $wpdb;

        if ( ! method_exists( $wpdb, 'get_results' ) ) {
            return [];
        }

        $store_currency = Currency::code();
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT
                    matched_orders.currency,
                    COALESCE(SUM(matched_orders.revenue), 0) AS revenue
                 FROM (
                    SELECT
                        completed.session_id,
                        completed.order_key,
                        completed.currency,
                        MAX(completed.revenue) AS revenue
                    FROM (
                        SELECT
                            session_id,
                            CONCAT('order:', COALESCE(NULLIF(order_id, 0), id)) AS order_key,
                            UPPER(COALESCE(NULLIF(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.currency')), ''), %s)) AS currency,
                            revenue
                        FROM %i
                        WHERE event_type = %s
                          AND created_at <= %s
                          AND session_id IS NOT NULL
                          AND session_id <> ''
                    ) AS completed
                    INNER JOIN (
                        SELECT DISTINCT session_id
                        FROM %i
                        WHERE event_type = %s
                          AND created_at >= %s
                          AND created_at <= %s
                          AND session_id IS NOT NULL
                          AND session_id <> ''
                    ) AS checkout_sessions
                        ON checkout_sessions.session_id = completed.session_id
                    GROUP BY completed.session_id, completed.order_key, completed.currency
                 ) AS matched_orders
                 GROUP BY matched_orders.currency",
                $store_currency,
                $table,
                'order_completed',
                $date_to,
                $table,
                'checkout_view',
                $date_from,
                $date_to
            ),
            ARRAY_A
        );

        $totals = [];
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $row = is_object( $row ) ? (array) $row : $row;
            if ( ! is_array( $row ) ) {
                continue;
            }

            $currency = Currency::code( (string) ( $row['currency'] ?? '' ) );
            $totals[ $currency ] = round( max( 0.0, (float) ( $row['revenue'] ?? 0 ) ), 8 );
        }

        ksort( $totals );
        return $totals;
    }
}
