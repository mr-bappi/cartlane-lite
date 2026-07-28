<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * WP-CLI utilities for auditing historical analytics duplicates.
 */
final class Analytics_Command {

    /**
     * Audit duplicate checkout and bump impression events.
     *
     * ## OPTIONS
     *
     * [--days=<days>]
     * : Number of UTC days to inspect. Default: 365.
     */
    public function audit( array $args, array $assoc_args ): void {
        unset( $args );
        global $wpdb;

        $days = min( 3650, max( 1, absint( $assoc_args['days'] ?? 365 ) ) );
        $from = gmdate( 'Y-m-d 00:00:00', strtotime( "-{$days} days" ) );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT
                    event_type,
                    DATE(created_at) AS event_date,
                    session_id,
                    CASE
                        WHEN event_type = 'checkout_view'
                            THEN COALESCE(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.source')), 'checkout')
                        ELSE COALESCE(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.bump_id')), '0')
                    END AS context_key,
                    COUNT(*) AS event_count,
                    COUNT(*) - 1 AS duplicate_count
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                   AND event_type IN ('checkout_view', 'bump_impression')
                 GROUP BY event_type, event_date, session_id, context_key
                 HAVING COUNT(*) > 1
                 ORDER BY duplicate_count DESC",
                $from
            ),
            ARRAY_A
        );

        if ( empty( $rows ) ) {
            \WP_CLI::success( cartlane_i18n_text( 'No duplicate checkout views or bump impressions found.', 'cartlane' ) );
            return;
        }

        \WP_CLI\Utils\format_items(
            'table',
            $rows,
            [ 'event_type', 'event_date', 'session_id', 'context_key', 'event_count', 'duplicate_count' ]
        );
        \WP_CLI::warning( cartlane_i18n_text( 'Audit only. No rows were deleted.', 'cartlane' ) );
    }

    /**
     * Remove exact historical duplicates while keeping the oldest event.
     *
     * Runs as a dry-run unless --execute is supplied.
     *
     * ## OPTIONS
     *
     * [--days=<days>]
     * : Number of UTC days to inspect. Default: 365.
     *
     * [--execute]
     * : Delete duplicates after displaying the count.
     */
    public function cleanup( array $args, array $assoc_args ): void {
        unset( $args );
        global $wpdb;

        $days    = min( 3650, max( 1, absint( $assoc_args['days'] ?? 365 ) ) );
        $execute = isset( $assoc_args['execute'] );
        $from    = gmdate( 'Y-m-d 00:00:00', strtotime( "-{$days} days" ) );
        $table   = $wpdb->prefix . 'wcf_analytics';

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $count = (int) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT COUNT(DISTINCT newer.id)
                 FROM %i newer
                 INNER JOIN %i older ON older.event_type = newer.event_type
                    AND DATE(older.created_at) = DATE(newer.created_at)
                    AND older.session_id = newer.session_id
                    AND (
                        (older.event_type = 'checkout_view' AND
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(older.meta, '$.source')), 'checkout') =
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(newer.meta, '$.source')), 'checkout'))
                        OR
                        (older.event_type = 'bump_impression' AND
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(older.meta, '$.bump_id')), '0') =
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(newer.meta, '$.bump_id')), '0'))
                    )
                    AND older.id < newer.id
                 WHERE newer.created_at >= %s
                   AND newer.event_type IN ('checkout_view', 'bump_impression')",
                $table,
                $table,
                $from
            )
        );

        \WP_CLI::log(
            sprintf(
                /* translators: %d: duplicate analytics row count. */
                cartlane_i18n_text( 'Duplicate rows eligible for cleanup: %d', 'cartlane' ),
                $count
            )
        );
        if ( ! $execute || 0 === $count ) {
            \WP_CLI::warning( cartlane_i18n_text( 'Dry-run only. Re-run with --execute to delete eligible duplicates.', 'cartlane' ) );
            return;
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $deleted = $wpdb->query(
            $wpdb->prepare(
                "DELETE newer
                 FROM %i newer
                 INNER JOIN %i older ON older.event_type = newer.event_type
                    AND DATE(older.created_at) = DATE(newer.created_at)
                    AND older.session_id = newer.session_id
                    AND (
                        (older.event_type = 'checkout_view' AND
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(older.meta, '$.source')), 'checkout') =
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(newer.meta, '$.source')), 'checkout'))
                        OR
                        (older.event_type = 'bump_impression' AND
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(older.meta, '$.bump_id')), '0') =
                            COALESCE(JSON_UNQUOTE(JSON_EXTRACT(newer.meta, '$.bump_id')), '0'))
                    )
                    AND older.id < newer.id
                 WHERE newer.created_at >= %s
                   AND newer.event_type IN ('checkout_view', 'bump_impression')",
                $table,
                $table,
                $from
            )
        );

        Analytics_Recorder::invalidate_cache();
        \WP_CLI::success(
            sprintf(
                /* translators: %d: deleted duplicate analytics row count. */
                cartlane_i18n_text( 'Deleted %d duplicate analytics rows.', 'cartlane' ),
                (int) $deleted
            )
        );
    }
}
