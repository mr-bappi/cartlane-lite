<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

class Analytics_Query {

    private const OVERVIEW_CACHE_TTL = 10 * MINUTE_IN_SECONDS;
    private const REVENUE_CACHE_TTL  = 10 * MINUTE_IN_SECONDS;
    private const EVENTS_CACHE_TTL   = 2 * MINUTE_IN_SECONDS;
    private const MAX_DAYS           = 365;

    private function normalize_days( int $days ): int {
        return min( self::MAX_DAYS, max( 1, $days ) );
    }

    /**
     * Returns the UTC lower boundary for legacy event-list queries.
     */
    private function get_date_from( int $days = 7 ): string {
        $period = ( new Analytics_Period() )->for_days( $this->normalize_days( $days ) );

        return (string) ( $period['current']['from_utc'] ?? '' );
    }

    /**
     * Returns the UTC upper boundary for legacy event-list queries.
     */
    private function get_date_to(): string {
        $period = ( new Analytics_Period() )->for_days( self::MAX_DAYS );

        return (string) ( $period['current']['to_utc'] ?? '' );
    }

    public function get_overview( int $days = 7 ): array {
        $period = ( new Analytics_Period() )->for_days( $this->normalize_days( $days ) );

        return $this->get_overview_for_window( $period['current'], $period['days'] );
    }

    /**
     * Returns measured current and previous equal-period data with normalized KPI changes.
     *
     * @return array<string,mixed>
     */
    public function get_overview_comparison( int $days = 7 ): array {
        $period   = ( new Analytics_Period() )->for_days( $this->normalize_days( $days ) );
        $current  = $this->get_overview_for_window( $period['current'], $period['days'] );
        $previous = $this->get_overview_for_window( $period['previous'], $period['days'] );

        return ( new Analytics_Comparison() )->build( $current, $previous, $period );
    }

    /**
     * @param array<string,string> $window
     * @return array<string,mixed>
     */
    private function get_overview_for_window( array $window, int $days ): array {
        global $wpdb;

        $date_from = (string) ( $window['from_utc'] ?? '' );
        $date_to   = (string) ( $window['to_utc'] ?? '' );
        $cache_key = Analytics_Cache_Version::key(
            'overview_' . md5( $date_from . '|' . $date_to )
        );
        $cached    = get_transient( $cache_key );

        if ( false !== $cached ) {
            return $cached;
        }

        $totals = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT
                    SUM(CASE WHEN event_type = %s THEN revenue ELSE 0 END) AS store_revenue,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS orders,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_impressions,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_accepted,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_converted,
                    SUM(CASE WHEN event_type = %s THEN revenue ELSE 0 END) AS bump_revenue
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
                'order_completed',
                'bump_impression',
                'bump_accepted',
                'bump_converted',
                'bump_converted',
                $date_from,
                $date_to,
                'order_completed',
                'bump_impression',
                'bump_accepted',
                'bump_converted'
            )
        );

        $store_revenue       = (float) ( $totals->store_revenue ?? 0 );
        $orders              = (int) ( $totals->orders ?? 0 );
        $bump_impressions    = (int) ( $totals->bump_impressions ?? 0 );
        $bump_accepted       = (int) ( $totals->bump_accepted ?? 0 );
        $bump_converted      = (int) ( $totals->bump_converted ?? 0 );
        $bump_revenue        = (float) ( $totals->bump_revenue ?? 0 );
        $checkout_cohort     = ( new Checkout_Cohort_Query() )->get( $date_from, $date_to );
        $checkout_views      = (int) ( $checkout_cohort['matched_sessions'] ?? 0 );
        $aov                 = $orders > 0 ? round( $store_revenue / $orders, 2 ) : 0;
        $bump_rate           = $bump_impressions > 0 ? round( ( $bump_accepted / $bump_impressions ) * 100, 1 ) : 0;
        $bump_conversion_rate = $bump_impressions > 0 ? round( ( $bump_converted / $bump_impressions ) * 100, 1 ) : 0;

        $abandon_stats     = ( new \CartLane\Modules\AbandonedCart\Cart_Tracker() )->get_stats( $date_from, $date_to );
        $recovered_revenue = (float) ( $abandon_stats['revenue_recovered'] ?? 0 );

        $active_bumps = (int) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_order_bumps WHERE status = %d",
                1
            )
        );

        $data = [
            'store_revenue'             => $store_revenue,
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
            'checkout_aov'              => (float) ( $checkout_cohort['matched_aov'] ?? 0 ),
            'checkout_cohort_version'   => (string) ( $checkout_cohort['cohort_version'] ?? Checkout_Cohort::VERSION ),
            'bump_impressions'          => $bump_impressions,
            'bump_accepted'             => $bump_accepted,
            'bump_converted'            => $bump_converted,
            'bump_rate'                 => $bump_rate,
            'bump_conversion_rate'      => $bump_conversion_rate,
            'bump_revenue'              => $bump_revenue,
            'abandoned_carts'           => (int) ( $abandon_stats['total_abandoned'] ?? 0 ),
            'captured_carts'            => (int) ( $abandon_stats['total_captured'] ?? 0 ),
            'recovered_carts'           => (int) ( $abandon_stats['total_recovered'] ?? 0 ),
            'recovery_rate'             => (float) ( $abandon_stats['recovery_rate'] ?? 0 ),
            'recovered_revenue'         => $recovered_revenue,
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

        set_transient( $cache_key, $data, self::OVERVIEW_CACHE_TTL );
        return $data;
    }

    public function get_recommendation_summary( int $days = 30 ): array {
        global $wpdb;

        $days      = $this->normalize_days( $days );
        $date_from = $this->get_date_from( $days );
        $cache_key = Analytics_Cache_Version::key( "recommendation_summary_{$days}" );
        $cached    = get_transient( $cache_key );

        if ( false !== $cached ) {
            return $cached;
        }

        $totals = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS impressions,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS clicks,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS accepted,
                    SUM(CASE WHEN event_type = %s THEN revenue ELSE 0 END) AS revenue
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                   AND event_type IN (%s, %s, %s, %s)",
                'recommendation_impression',
                'recommendation_click',
                'recommendation_accepted',
                'recommendation_revenue',
                $date_from,
                'recommendation_impression',
                'recommendation_click',
                'recommendation_accepted',
                'recommendation_revenue'
            )
        );

        $impressions     = (int) ( $totals->impressions ?? 0 );
        $clicks          = (int) ( $totals->clicks ?? 0 );
        $accepted        = (int) ( $totals->accepted ?? 0 );
        $revenue         = (float) ( $totals->revenue ?? 0 );
        $click_rate      = $impressions > 0 ? round( ( $clicks / $impressions ) * 100, 1 ) : 0.0;
        $acceptance_rate = $impressions > 0 ? round( ( $accepted / $impressions ) * 100, 1 ) : 0.0;

        $data = [
            'impressions'     => $impressions,
            'clicks'          => $clicks,
            'accepted'        => $accepted,
            'revenue'         => round( $revenue, 2 ),
            'click_rate'      => $click_rate,
            'acceptance_rate' => $acceptance_rate,
            'days'            => $days,
        ];

        set_transient( $cache_key, $data, self::EVENTS_CACHE_TTL );
        return $data;
    }

    public function get_revenue_chart( int $days = 7 ): array {
        global $wpdb;

        $days      = $this->normalize_days( $days );
        $date_from = $this->get_date_from( $days );
        $cache_key = Analytics_Cache_Version::key( "revenue_chart_{$days}" );
        $cached    = get_transient( $cache_key );

        if ( false !== $cached ) {
            return $cached;
        }

        $results = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT
                    event_date AS date,
                    SUM(CASE WHEN event_type = %s THEN revenue ELSE 0 END) AS store_revenue,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS orders,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS checkout_views,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_impressions,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_accepted,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS bump_converted,
                    SUM(CASE WHEN event_type = %s THEN revenue ELSE 0 END) AS bump_revenue
                 FROM (
                    SELECT
                        DATE(created_at) AS event_date,
                        event_type,
                        MAX(revenue) AS revenue,
                        CASE
                            WHEN event_type = 'order_completed'
                                THEN CONCAT('order:', COALESCE(NULLIF(order_id, 0), id))
                            WHEN event_type = 'checkout_view'
                                THEN CONCAT(
                                    DATE(created_at), ':', session_id, ':',
                                    COALESCE(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.source')), 'checkout')
                                )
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
                      AND event_type IN (%s, %s, %s, %s, %s)
                    GROUP BY event_date, event_type, metric_key
                 ) AS unique_events
                 GROUP BY event_date
                 ORDER BY event_date ASC",
                'order_completed',
                'order_completed',
                'checkout_view',
                'bump_impression',
                'bump_accepted',
                'bump_converted',
                'bump_converted',
                $date_from,
                'order_completed',
                'checkout_view',
                'bump_impression',
                'bump_accepted',
                'bump_converted'
            )
        );

        $recovered_results = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT
                    DATE(recovered_at) AS date,
                    COUNT(*) AS recovered_carts,
                    SUM(CASE WHEN recovered_revenue > 0 THEN recovered_revenue ELSE cart_total END) AS recovered_revenue
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE recovered_at IS NOT NULL
                   AND recovered_at >= %s
                   AND status = %s
                 GROUP BY DATE(recovered_at)
                 ORDER BY date ASC",
                $date_from,
                'recovered'
            )
        );

        $chart_data = [];
        for ( $i = $days - 1; $i >= 0; $i-- ) {
            $date = gmdate( 'Y-m-d', strtotime( "-{$i} days" ) );
            $chart_data[ $date ] = [
                'date'              => $date,
                'label'             => gmdate( 'M j', strtotime( $date ) ),
                'store_revenue'     => 0,
                'revenue'           => 0,
                'orders'            => 0,
                'checkout_views'    => 0,
                'checkout_sessions' => 0,
                'bump_impressions'  => 0,
                'bump_accepted'     => 0,
                'bump_converted'    => 0,
                'bump_revenue'      => 0,
                'recovered_carts'   => 0,
                'recovered_revenue' => 0,
            ];
        }

        foreach ( $results as $row ) {
            if ( isset( $chart_data[ $row->date ] ) ) {
                $store_revenue = (float) $row->store_revenue;
                $chart_data[ $row->date ]['store_revenue']     = $store_revenue;
                $chart_data[ $row->date ]['revenue']           = $store_revenue;
                $chart_data[ $row->date ]['orders']            = (int) $row->orders;
                $chart_data[ $row->date ]['checkout_views']    = (int) $row->checkout_views;
                $chart_data[ $row->date ]['checkout_sessions'] = (int) $row->checkout_views;
                $chart_data[ $row->date ]['bump_impressions']  = (int) $row->bump_impressions;
                $chart_data[ $row->date ]['bump_accepted']     = (int) $row->bump_accepted;
                $chart_data[ $row->date ]['bump_converted']    = (int) $row->bump_converted;
                $chart_data[ $row->date ]['bump_revenue']      = (float) $row->bump_revenue;
            }
        }

        foreach ( $recovered_results as $row ) {
            if ( isset( $chart_data[ $row->date ] ) ) {
                $chart_data[ $row->date ]['recovered_carts']   = (int) $row->recovered_carts;
                $chart_data[ $row->date ]['recovered_revenue'] = (float) $row->recovered_revenue;
            }
        }

        $data = array_values( $chart_data );
        set_transient( $cache_key, $data, self::REVENUE_CACHE_TTL );
        return $data;
    }

    public function get_events_log( int $limit = 50, int $offset = 0, int $days = 7, string $segment = '' ): array {
        global $wpdb;

        $days      = $this->normalize_days( $days );
        $segment   = Customer_Segment_Definitions::normalize_key( $segment );

        if ( '' !== $segment ) {
            $page = $this->get_events_page(
                [
                    'page'     => (int) floor( max( 0, $offset ) / max( 1, $limit ) ) + 1,
                    'per_page' => in_array( $limit, [ 25, 50, 100 ], true ) ? $limit : 50,
                    'days'     => $days,
                    'segment'  => $segment,
                ]
            );

            return is_array( $page['items'] ?? null ) ? $page['items'] : [];
        }

        $date_from = $this->get_date_from( $days );
        $limit     = min( 100, max( 1, $limit ) );
        $offset    = max( 0, $offset );
        $cache_key = Analytics_Cache_Version::key( "events_log_{$days}_{$limit}_{$offset}" );
        $cached    = get_transient( $cache_key );

        if ( false !== $cached ) {
            return $cached;
        }

        $operations_event_types = $this->get_operations_event_types();

        $events = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_type, order_id, revenue, meta, created_at
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                 AND event_type NOT IN (%s, %s)
                 ORDER BY created_at DESC
                 LIMIT %d OFFSET %d",
                $date_from,
                $operations_event_types[0],
                $operations_event_types[1],
                $limit,
                $offset
            )
        );

        set_transient( $cache_key, $events, self::EVENTS_CACHE_TTL );
        return $events;
    }

    public function get_events_page( array $filters = [] ): array {
        global $wpdb;

        $page               = max( 1, (int) ( $filters['page'] ?? 1 ) );
        $requested_per_page = (int) ( $filters['per_page'] ?? 25 );
        $per_page           = in_array( $requested_per_page, [ 25, 50, 100 ], true ) ? $requested_per_page : 25;
        $event_type         = sanitize_key( (string) ( $filters['event_type'] ?? '' ) );
        $module             = sanitize_key( (string) ( $filters['module'] ?? '' ) );
        $search             = sanitize_text_field( (string) ( $filters['search'] ?? '' ) );
        $requested_revenue  = (string) ( $filters['revenue'] ?? 'all' );
        $revenue            = in_array( $requested_revenue, [ 'all', 'with', 'without' ], true ) ? $requested_revenue : 'all';
        $sort               = 'asc' === (string) ( $filters['sort'] ?? 'desc' ) ? 'ASC' : 'DESC';
        $segment            = Customer_Segment_Definitions::normalize_key( $filters['segment'] ?? '' );
        $segment_filter     = null;
        $date_from           = $this->normalize_event_date( (string) ( $filters['date_from'] ?? '' ), false );
        $date_to             = $this->normalize_event_date( (string) ( $filters['date_to'] ?? '' ), true );

        if ( '' === $date_from ) {
            $date_from = $this->get_date_from( (int) ( $filters['days'] ?? self::MAX_DAYS ) );
        }

        if ( '' === $date_to ) {
            $date_to = $this->get_date_to();
        }

        $where        = [
            'created_at >= %s',
            'created_at <= %s',
        ];
        $where_values = [
            $date_from,
            $date_to,
        ];

        $operations_event_types = $this->get_operations_event_types();
        if ( [] !== $operations_event_types ) {
            $where[] = 'event_type NOT IN (' . implode( ', ', array_fill( 0, count( $operations_event_types ), '%s' ) ) . ')';
            array_push( $where_values, ...$operations_event_types );
        }

        if ( '' !== $segment ) {
            $segment_filter = ( new Customer_Segment_Filter() )->event_ids(
                (int) ( $filters['days'] ?? self::MAX_DAYS ),
                $segment
            );

            if ( 'ready' !== (string) ( $segment_filter['status'] ?? '' )
                || [] === ( $segment_filter['event_ids'] ?? [] ) ) {
                return [
                    'items'          => [],
                    'total'          => 0,
                    'page'           => 1,
                    'per_page'       => $per_page,
                    'total_pages'    => 1,
                    'event_types'    => $this->get_event_types(),
                    'segment_filter' => $this->public_segment_filter( $segment_filter, $segment ),
                ];
            }

            $event_ids = array_values(
                array_filter(
                    array_map( 'absint', (array) $segment_filter['event_ids'] )
                )
            );
            $where[] = 'id IN (' . implode( ', ', array_fill( 0, count( $event_ids ), '%d' ) ) . ')';
            array_push( $where_values, ...$event_ids );
        }

        if ( '' !== $event_type ) {
            $where[]        = 'event_type = %s';
            $where_values[] = $event_type;
        }

        $module_types = $this->get_module_event_types( $module );
        if ( [] !== $module_types ) {
            $where[] = 'event_type IN (' . implode( ', ', array_fill( 0, count( $module_types ), '%s' ) ) . ')';
            array_push( $where_values, ...$module_types );
        }

        if ( '' !== $search ) {
            $order_id = ltrim( $search, '#' );
            if ( ctype_digit( $order_id ) ) {
                $where[]        = '(order_id = %d OR id = %d)';
                $where_values[] = (int) $order_id;
                $where_values[] = (int) $order_id;
            } else {
                $like           = '%' . $wpdb->esc_like( $search ) . '%';
                $where[]        = '(event_type LIKE %s OR meta LIKE %s)';
                $where_values[] = $like;
                $where_values[] = $like;
            }
        }

        if ( 'with' === $revenue ) {
            $where[] = 'revenue > 0';
        } elseif ( 'without' === $revenue ) {
            $where[] = 'revenue <= 0';
        }

        $table_name = $wpdb->prefix . 'wcf_analytics';
        $where_sql  = implode( ' AND ', $where );
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table, internally generated WHERE/ORDER clauses, and all request values remain prepared.
        $total      = (int) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT COUNT(*) FROM {$table_name} WHERE {$where_sql}",
                ...$where_values
            )
        );

        $total_pages = max( 1, (int) ceil( $total / $per_page ) );
        $page        = min( $page, $total_pages );
        $offset      = ( $page - 1 ) * $per_page;
        $items_values = array_merge( $where_values, [ $per_page, $offset ] );
        $order_sql    = 'ASC' === $sort ? 'ORDER BY created_at ASC, id ASC' : 'ORDER BY created_at DESC, id DESC';
        $items       = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_type, funnel_id, order_id, session_id, user_id, revenue, meta, created_at
                FROM {$table_name}
                WHERE {$where_sql}
                {$order_sql}
                LIMIT %d OFFSET %d",
                ...$items_values
            )
        );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return [
            'items'       => is_array( $items ) ? $items : [],
            'total'       => $total,
            'page'        => $page,
            'per_page'    => $per_page,
            'total_pages'    => $total_pages,
            'event_types'    => $this->get_event_types(),
            'segment_filter' => $this->public_segment_filter( $segment_filter, $segment ),
        ];
    }

    /**
     * @param array<string,mixed>|null $filter
     *
     * @return array<string,mixed>|null
     */
    private function public_segment_filter( ?array $filter, string $segment ): ?array {
        if ( '' === $segment ) {
            return null;
        }

        $selection = is_array( $filter['selection'] ?? null ) ? $filter['selection'] : [];

        return [
            'schema_version' => '1.0',
            'key'            => $segment,
            'label'          => sanitize_text_field( (string) ( $selection['label'] ?? $segment ) ),
            'status'         => sanitize_key( (string) ( $filter['status'] ?? 'unavailable' ) ),
            'truncated'      => ! empty( $filter['truncated'] ),
            'aggregate_only' => true,
        ];
    }

    private function normalize_event_date( string $date, bool $end_of_day ): string {
        if ( '' === $date || 1 !== preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date ) ) {
            return '';
        }

        $parsed = \DateTimeImmutable::createFromFormat( '!Y-m-d', $date, new \DateTimeZone( 'UTC' ) );
        if ( ! $parsed || $parsed->format( 'Y-m-d' ) !== $date ) {
            return '';
        }

        return $date . ( $end_of_day ? ' 23:59:59' : ' 00:00:00' );
    }

    private function get_event_types(): array {
        global $wpdb;

        $operations_event_types = $this->get_operations_event_types();
        $types                  = $wpdb->get_col(
            $wpdb->prepare(
                "SELECT DISTINCT event_type FROM {$wpdb->prefix}wcf_analytics WHERE event_type NOT IN (%s, %s) ORDER BY event_type ASC",
                $operations_event_types[0],
                $operations_event_types[1]
            )
        );

        return array_values( array_filter( array_map( 'sanitize_key', is_array( $types ) ? $types : [] ) ) );
    }

    private function get_operations_event_types(): array {
        return Analytics_Event_Registry::module_event_types( 'operations' );
    }

    private function get_module_event_types( string $module ): array {
        return Analytics_Event_Registry::module_event_types( $module );
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
