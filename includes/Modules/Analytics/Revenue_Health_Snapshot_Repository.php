<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Owns persistence for revenue-health score snapshots.
 */
final class Revenue_Health_Snapshot_Repository {

    /**
     * @param array<string,mixed> $snapshot Normalized snapshot data.
     */
    public function replace( array $snapshot ): bool {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $stored = $wpdb->replace(
            $this->table_name(),
            $snapshot,
            [ '%s', '%d', '%s', '%d', '%s', '%s', '%d', '%d', '%d', '%s', '%s' ]
        );

        return false !== $stored;
    }

    /**
     * @return array<int,array<string,mixed>>
     */
    public function read(
        int $period_days,
        string $score_version,
        string $date_from,
        string $date_to,
        int $limit
    ): array {
        global $wpdb;

        $table_name = $this->table_name();

        // Trusted CartLane table; values are prepared and the caller caches reads.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:disable PluginCheck.Security.DirectDB.UnescapedDBParameter
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT snapshot_date, period_days, score_version, overall_score, status, confidence,
                    weighted_coverage, measured_dimensions, total_dimensions, dimensions
                FROM {$table_name}
                WHERE period_days = %d
                  AND score_version = %s
                  AND snapshot_date BETWEEN %s AND %s
                ORDER BY snapshot_date ASC
                LIMIT %d",
                $period_days,
                $score_version,
                $date_from,
                $date_to,
                max( 1, $limit )
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:enable PluginCheck.Security.DirectDB.UnescapedDBParameter

        return is_array( $rows ) ? $rows : [];
    }

    public function delete_before( string $cutoff_date ): int {
        global $wpdb;

        $table_name = $this->table_name();

        // The identifier is the trusted CartLane-prefixed table and the cutoff remains prepared.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:disable PluginCheck.Security.DirectDB.UnescapedDBParameter
        $deleted = $wpdb->query(
            $wpdb->prepare(
                "DELETE FROM {$table_name} WHERE snapshot_date < %s",
                $cutoff_date
            )
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:enable PluginCheck.Security.DirectDB.UnescapedDBParameter

        return false === $deleted ? 0 : max( 0, (int) $deleted );
    }

    private function table_name(): string {
        global $wpdb;
        return $wpdb->prefix . 'wcf_revenue_health_snapshots';
    }
}
