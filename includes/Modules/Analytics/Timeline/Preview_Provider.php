<?php
namespace CartLane\Modules\Analytics\Timeline;

use CartLane\Modules\Analytics\Core\Cache_Version;

// Prevent direct access.
defined( 'ABSPATH' ) || exit;

/**
 * Reads a small privacy-safe operational activity preview for CartLane Free.
 */
final class Preview_Provider {

    private const CACHE_TTL = 2 * MINUTE_IN_SECONDS;

    /**
     * @return array<string,mixed>
     */
    public function get( int $days = 30, int $limit = 5 ): array {
        global $wpdb;

        $days      = min( 90, max( 1, $days ) );
        $limit     = min( 5, max( 1, $limit ) );
        $event_types = Contract::free_preview_event_types();
        $end       = time() + 1;
        $start     = $end - ( DAY_IN_SECONDS * $days );
        $start_sql = gmdate( 'Y-m-d H:i:s', $start );
        $end_sql   = gmdate( 'Y-m-d H:i:s', $end );
        $cache_key = Cache_Version::key( "store_timeline_preview_public_v2_{$days}_{$limit}" );
        $cached    = get_transient( $cache_key );

        if ( is_array( $cached ) ) {
            return $cached;
        }

        if ( [] === $event_types ) {
            return $this->empty_response( $days, $limit );
        }

        $table        = $wpdb->prefix . 'wcf_analytics';
        $placeholders = implode( ', ', array_fill( 0, count( $event_types ), '%s' ) );
        $values       = array_merge( $event_types, [ $start_sql, $end_sql, $limit ] );

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Internal table and placeholder list; all values remain prepared.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_type, meta, created_at
                 FROM {$table}
                 WHERE event_type IN ({$placeholders})
                   AND created_at >= %s
                   AND created_at < %s
                 ORDER BY created_at DESC, id DESC
                 LIMIT %d",
                ...$values
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter

        $items = [];
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            if ( ! is_array( $row ) ) {
                continue;
            }

            $item = Contract::normalize( $row );
            if ( null !== $item ) {
                $items[] = $item;
            }
        }

        $data = [
            'schema_version' => Contract::SCHEMA_VERSION,
            'days'           => $days,
            'effective_days' => $days,
            'category'       => 'all',
            'period'         => [
                'start' => gmdate( 'c', $start ),
                'end'   => gmdate( 'c', $end ),
            ],
            'items'          => array_slice( $items, 0, $limit ),
            'pagination'     => [
                'page'        => 1,
                'per_page'    => $limit,
                'total'       => count( $items ),
                'total_pages' => 1,
                'has_more'    => false,
            ],
            'coverage'       => [
                'preview_only' => true,
            ],
        ];

        set_transient( $cache_key, $data, self::CACHE_TTL );

        return $data;
    }

    /**
     * @return array<string,mixed>
     */
    private function empty_response( int $days, int $limit ): array {
        return [
            'schema_version' => Contract::SCHEMA_VERSION,
            'days'           => $days,
            'effective_days' => $days,
            'category'       => 'all',
            'period'         => [ 'start' => '', 'end' => '' ],
            'items'          => [],
            'pagination'     => [
                'page'        => 1,
                'per_page'    => $limit,
                'total'       => 0,
                'total_pages' => 1,
                'has_more'    => false,
            ],
            'coverage'       => [ 'preview_only' => true ],
        ];
    }
}
