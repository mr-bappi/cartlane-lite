<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Records and reads bounded privacy-safe opportunity interaction telemetry.
 */
final class Revenue_Opportunity_Telemetry {

    public const EVENT_VIEWED   = 'revenue_opportunity_viewed';
    public const EVENT_ACTIONED  = 'revenue_opportunity_actioned';
    public const EVENT_DISMISSED = 'revenue_opportunity_dismissed';
    public const EVENT_RESTORED  = 'revenue_opportunity_restored';

    private const MAX_QUERY_ROWS        = 100;
    private const LOOKBACK_DAYS         = 14;
    private const SECONDS_PER_HOUR       = 3600;
    private const SECONDS_PER_DAY        = 86400;
    private const VIEW_DEDUPE_SECONDS   = 6 * self::SECONDS_PER_HOUR;
    private const ACTION_DEDUPE_SECONDS = self::SECONDS_PER_HOUR;
    private const QUERY_CACHE_SECONDS    = 5 * 60;

    /**
     * Record a verified lifecycle interaction.
     *
     * @param array<string,mixed> $opportunity Verified current opportunity.
     * @return array<string,mixed>
     */
    public function record( array $opportunity, string $event, int $days ): array {
        $event = sanitize_key( $event );
        $id    = sanitize_key( (string) ( $opportunity['id'] ?? '' ) );

        if ( ! in_array( $event, [ 'viewed', 'actioned' ], true ) || ! preg_match( '/^op_[a-f0-9]{16}$/', $id ) ) {
            return [
                'recorded' => false,
                'deduped'  => false,
                'event'    => $event,
            ];
        }

        $event_type = 'actioned' === $event ? self::EVENT_ACTIONED : self::EVENT_VIEWED;
        $dedupe_ttl = 'actioned' === $event ? self::ACTION_DEDUPE_SECONDS : self::VIEW_DEDUPE_SECONDS;
        $dedupe_key = 'cartlane_opportunity_telemetry_' . substr(
            hash( 'sha256', implode( '|', [ (string) get_current_user_id(), $id, $event ] ) ),
            0,
            32
        );

        if ( false !== get_transient( $dedupe_key ) ) {
            return [
                'recorded' => false,
                'deduped'  => true,
                'event'    => $event,
                'id'       => $id,
            ];
        }

        $recorded = Analytics_Recorder::record(
            $event_type,
            [
                'opportunity_id'  => $id,
                'opportunity_key' => sanitize_key( (string) ( $opportunity['key'] ?? '' ) ),
                'dimension'       => sanitize_key( (string) ( $opportunity['dimension'] ?? '' ) ),
                'action_key'      => sanitize_key( (string) ( $opportunity['action_key'] ?? '' ) ),
                'period_days'     => max( 1, min( 365, $days ) ),
                'lifecycle_event' => $event,
                'source'               => 'revenue_intelligence',
                'privacy_anonymous'    => true,
                'skip_session_context' => true,
            ]
        );

        if ( $recorded ) {
            set_transient( $dedupe_key, 1, $dedupe_ttl );
            ( new Revenue_Opportunity_Repository() )->record_interaction( $id, $days, $event );
        }

        return [
            'recorded'    => $recorded,
            'deduped'     => false,
            'event'       => $event,
            'id'          => $id,
            'recorded_at' => current_time( 'mysql', true ),
        ];
    }

    /**
     * Return latest viewed and actioned timestamps for current opportunity IDs.
     *
     * @param array<int,string>                  $ids  Current opportunity IDs.
     * @param array<int,array<string,mixed>>|null $rows Optional rows for deterministic tests.
     * @return array<string,array<string,string>>
     */
    public function latest_for( array $ids, ?array $rows = null ): array {
        $ids = array_values(
            array_unique(
                array_filter(
                    array_map( 'sanitize_key', $ids ),
                    static fn( string $id ): bool => 1 === preg_match( '/^op_[a-f0-9]{16}$/', $id )
                )
            )
        );

        if ( [] === $ids ) {
            return [];
        }

        if ( null === $rows ) {
            $rows = $this->query_rows();
        }

        $allowed = array_fill_keys( $ids, true );
        $latest  = [];

        foreach ( $rows as $row ) {
            if ( ! is_array( $row ) ) {
                continue;
            }

            $event_type = sanitize_key( (string) ( $row['event_type'] ?? '' ) );
            if ( ! in_array( $event_type, [ self::EVENT_VIEWED, self::EVENT_ACTIONED ], true ) ) {
                continue;
            }

            $meta = $row['meta'] ?? [];
            if ( is_string( $meta ) ) {
                $meta = json_decode( $meta, true );
            }
            if ( ! is_array( $meta ) ) {
                continue;
            }

            $id = sanitize_key( (string) ( $meta['opportunity_id'] ?? '' ) );
            if ( ! isset( $allowed[ $id ] ) ) {
                continue;
            }

            $field = self::EVENT_ACTIONED === $event_type ? 'actioned_at' : 'viewed_at';
            if ( isset( $latest[ $id ][ $field ] ) ) {
                continue;
            }

            $latest[ $id ][ $field ] = sanitize_text_field( (string) ( $row['created_at'] ?? '' ) );
        }

        return $latest;
    }

    /**
     * @return array<int,array<string,mixed>>
     */
    private function query_rows(): array {
        global $wpdb;

        $cache_key = Analytics_Cache_Version::key( 'cartlane_opportunity_telemetry_rows' );
        $cached    = get_transient( $cache_key );
        if ( is_array( $cached ) ) {
            return $cached;
        }

        $since = gmdate( 'Y-m-d H:i:s', time() - ( self::LOOKBACK_DAYS * self::SECONDS_PER_DAY ) );

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT event_type, meta, created_at
                FROM {$wpdb->prefix}wcf_analytics
                WHERE event_type IN (%s, %s)
                    AND created_at >= %s
                ORDER BY id DESC
                LIMIT %d",
                self::EVENT_VIEWED,
                self::EVENT_ACTIONED,
                $since,
                self::MAX_QUERY_ROWS
            ),
            ARRAY_A
        );

        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared

        $rows = is_array( $rows ) ? $rows : [];
        set_transient( $cache_key, $rows, self::QUERY_CACHE_SECONDS );

        return $rows;
    }
}
