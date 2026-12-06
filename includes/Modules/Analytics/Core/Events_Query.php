<?php
namespace CartLane\Modules\Analytics\Core;

use CartLane\Modules\Analytics\Events\Registry;

// Prevent direct access.
defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Reads the bounded Free analytics event stream.
 *
 * Advanced filtering, segmentation, pagination, export, investigation, and
 * internal Pro intelligence lifecycle events are implemented only in
 * CartLane Pro.
 */
final class Events_Query {

    private const CACHE_TTL = 2 * MINUTE_IN_SECONDS;
    private const MAX_DAYS  = 90;
    private const MAX_LIMIT = 25;

    /**
     * @return array<int,object>
     */
    public function get_events_log( int $limit = 8, int $offset = 0, int $days = 7 ): array {
        global $wpdb;

        $days                = $this->normalize_days( $days );
        $limit               = min( self::MAX_LIMIT, max( 1, $limit ) );
        $offset              = max( 0, $offset );
        $date_from           = $this->get_date_from( $days );
        $excluded_event_types = $this->get_excluded_event_types();
        $cache_key           = Cache_Version::key( "events_log_public_v2_{$days}_{$limit}_{$offset}" );
        $cached              = get_transient( $cache_key );

        if ( is_array( $cached ) ) {
            return $cached;
        }

        $where        = [ 'created_at >= %s' ];
        $query_values = [ $date_from ];

        if ( [] !== $excluded_event_types ) {
            $where[] = 'event_type NOT IN (' . implode( ', ', array_fill( 0, count( $excluded_event_types ), '%s' ) ) . ')';
            array_push( $query_values, ...$excluded_event_types );
        }

        $query_values[] = $limit;
        $query_values[] = $offset;
        $table           = $wpdb->prefix . 'wcf_analytics';
        $where_sql       = implode( ' AND ', $where );

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table and internally generated WHERE clause; all values remain prepared.
        $events = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_type, order_id, revenue, meta, created_at
                 FROM {$table}
                 WHERE {$where_sql}
                 ORDER BY created_at DESC, id DESC
                 LIMIT %d OFFSET %d",
                ...$query_values
            )
        );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter
        $events = is_array( $events ) ? $events : [];

        set_transient( $cache_key, $events, self::CACHE_TTL );

        return $events;
    }

    /**
     * @param array<string,mixed> $filters Free event filters.
     * @return array<string,mixed>
     */
    public function get_events_page( array $filters = [] ): array {
        global $wpdb;

        $days                = $this->normalize_days( (int) ( $filters['days'] ?? 7 ) );
        $search              = sanitize_text_field( (string) ( $filters['search'] ?? '' ) );
        $date_from           = $this->get_date_from( $days );
        $limit               = min( self::MAX_LIMIT, max( 1, (int) ( $filters['limit'] ?? self::MAX_LIMIT ) ) );
        $where               = [ 'created_at >= %s' ];
        $values              = [ $date_from ];
        $excluded_event_types = $this->get_excluded_event_types();

        if ( [] !== $excluded_event_types ) {
            $where[] = 'event_type NOT IN (' . implode( ', ', array_fill( 0, count( $excluded_event_types ), '%s' ) ) . ')';
            array_push( $values, ...$excluded_event_types );
        }

        if ( '' !== $search ) {
            $order_id = ltrim( $search, '#' );
            if ( ctype_digit( $order_id ) ) {
                $where[]  = '(order_id = %d OR id = %d)';
                $values[] = (int) $order_id;
                $values[] = (int) $order_id;
            } else {
                $like     = '%' . $wpdb->esc_like( $search ) . '%';
                $where[]  = '(event_type LIKE %s OR meta LIKE %s)';
                $values[] = $like;
                $values[] = $like;
            }
        }

        $table        = $wpdb->prefix . 'wcf_analytics';
        $where_sql    = implode( ' AND ', $where );
        $query_values = array_merge( $values, [ $limit ] );

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Internal table and WHERE clauses; all request values remain prepared.
        $items = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_type, order_id, revenue, meta, created_at
                 FROM {$table}
                 WHERE {$where_sql}
                 ORDER BY created_at DESC, id DESC
                 LIMIT %d",
                ...$query_values
            )
        );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter

        $items = is_array( $items ) ? $items : [];

        return [
            'items'          => $items,
            'total'          => count( $items ),
            'page'           => 1,
            'per_page'       => $limit,
            'total_pages'    => 1,
            'event_types'    => [],
            'segment_filter' => null,
        ];
    }

    /**
     * Internal operational and Pro intelligence lifecycle events are not part
     * of the public Free event preview.
     *
     * @return array<int,string>
     */
    private function get_excluded_event_types(): array {
        return array_values(
            array_unique(
                array_merge(
                    Registry::module_event_types( 'operations' ),
                    Registry::module_event_types( 'analytics' )
                )
            )
        );
    }

    private function normalize_days( int $days ): int {
        return min( self::MAX_DAYS, max( 1, $days ) );
    }

    private function get_date_from( int $days ): string {
        $period = ( new Period() )->for_days( $days );

        return (string) ( $period['current']['from_utc'] ?? '' );
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
