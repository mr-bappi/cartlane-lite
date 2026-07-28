<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Finds recent sessions that contain the investigated event type.
 */
final class Similar_Sessions_Provider {

    private const WINDOW_DAYS         = 30;
    private const CANDIDATE_LIMIT     = 25;
    private const RESULT_LIMIT        = 5;
    private const MINIMUM_SAMPLE_SIZE = 20;

    private const COMPLETION_EVENTS = [
        'order_completed',
        'cart_recovered',
        'funnel_completed',
    ];

    /**
     * Build population metrics and a bounded recent-session preview.
     */
    public function get( array $event, array $session ): array {
        $event_type         = sanitize_key( (string) ( $event['event_type'] ?? '' ) );
        $current_session_id = sanitize_text_field( (string) ( $event['session_id'] ?? '' ) );

        if ( '' === $event_type || '' === $current_session_id ) {
            return $this->empty_result( $event_type );
        }

        $date_from  = $this->date_from( $event );
        $population = $this->query_population( $event_type, $current_session_id, $date_from );
        $count      = max( 0, absint( $population['population_count'] ?? 0 ) );
        $completed  = min( $count, max( 0, absint( $population['population_completed'] ?? 0 ) ) );

        if ( 0 === $count ) {
            return $this->empty_result( $event_type );
        }

        $rows  = $this->query_preview_rows( $event_type, $current_session_id, $date_from );
        $items = [];
        foreach ( $rows as $row ) {
            if ( ! is_array( $row ) ) {
                continue;
            }
            $normalized = $this->normalize_row( $row, $session, $event_type );
            if ( [] !== $normalized ) {
                $items[] = $normalized;
            }
        }

        $conversion_rate = round( ( $completed / $count ) * 100, 1 );

        return [
            'available'                  => true,
            'window_days'                => self::WINDOW_DAYS,
            'match_event_type'           => $event_type,
            'minimum_sample_size'        => self::MINIMUM_SAMPLE_SIZE,
            'sample_sufficient'          => $count >= self::MINIMUM_SAMPLE_SIZE,
            'population_count'           => $count,
            'population_completed'       => $completed,
            'population_conversion_rate' => $conversion_rate,
            'preview_count'              => count( $items ),
            'preview_items'              => array_slice( $items, 0, self::RESULT_LIMIT ),
            // Backward-compatible aliases now reflect the complete population, not the preview rows.
            'count'                      => $count,
            'completed_count'            => $completed,
            'conversion_rate'            => $conversion_rate,
            'items'                      => array_slice( $items, 0, self::RESULT_LIMIT ),
        ];
    }

    /**
     * Aggregate the complete matching population over the bounded 30-day window.
     */
    private function query_population( string $event_type, string $current_session_id, string $date_from ): array {
        global $wpdb;

        $table     = $wpdb->prefix . 'wcf_analytics';
        $completed = $this->prepared_event_list( self::COMPLETION_EVENTS );
        $sql       = "SELECT COUNT(*) AS population_count,
                             COALESCE(SUM(population.completed), 0) AS population_completed
                      FROM (
                          SELECT matched.session_id,
                                 MAX(CASE WHEN session_events.event_type IN ({$completed}) THEN 1 ELSE 0 END) AS completed
                          FROM (
                              SELECT session_id
                              FROM {$table}
                              WHERE event_type = %s
                                AND created_at >= %s
                                AND session_id IS NOT NULL
                                AND session_id <> ''
                                AND session_id <> %s
                              GROUP BY session_id
                          ) AS matched
                          INNER JOIN {$table} AS session_events
                                  ON session_events.session_id = matched.session_id
                          GROUP BY matched.session_id
                      ) AS population";

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table name and event list are internal; all request values remain prepared.
        $prepared = $wpdb->prepare( $sql, $event_type, $date_from, $current_session_id );
        $row      = $wpdb->get_row( $prepared, ARRAY_A );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return is_array( $row ) ? $row : [];
    }

    /**
     * Filter preview candidates by the event_created index, then aggregate through session_created.
     */
    private function query_preview_rows( string $event_type, string $current_session_id, string $date_from ): array {
        global $wpdb;

        $table              = $wpdb->prefix . 'wcf_analytics';
        $completed          = $this->prepared_event_list( self::COMPLETION_EVENTS );
        $terminal_events    = $this->prepared_event_list( Analytics_Event_Registry::terminal_revenue_event_types() );
        $incremental_events = $this->prepared_event_list( Analytics_Event_Registry::incremental_revenue_event_types() );
        $terminal_case      = "CASE WHEN session_events.event_type IN ({$terminal_events}) THEN GREATEST(session_events.revenue, 0) ELSE 0 END";
        $incremental_case   = "CASE WHEN session_events.event_type IN ({$incremental_events}) THEN GREATEST(session_events.revenue, 0) ELSE 0 END";

        $sql = "SELECT candidates.session_id,
                       candidates.representative_event_id,
                       representative.event_type,
                       representative.funnel_id,
                       representative.order_id,
                       representative.user_id,
                       representative.revenue,
                       representative.meta,
                       representative.created_at,
                       COUNT(session_events.id) AS total_events,
                       MIN(session_events.created_at) AS started_at,
                       MAX(session_events.created_at) AS ended_at,
                       MAX({$terminal_case}) AS terminal_revenue,
                       SUM({$incremental_case}) AS incremental_revenue,
                       CASE
                           WHEN MAX({$terminal_case}) > 0 THEN MAX({$terminal_case})
                           ELSE SUM({$incremental_case})
                       END AS recorded_revenue,
                       MAX(CASE WHEN session_events.event_type IN ({$completed}) THEN 1 ELSE 0 END) AS completed
                FROM (
                    SELECT session_id,
                           MAX(id) AS representative_event_id,
                           MAX(created_at) AS matched_at
                    FROM {$table}
                    WHERE event_type = %s
                      AND created_at >= %s
                      AND session_id IS NOT NULL
                      AND session_id <> ''
                      AND session_id <> %s
                    GROUP BY session_id
                    ORDER BY matched_at DESC
                    LIMIT " . self::CANDIDATE_LIMIT . "
                ) AS candidates
                INNER JOIN {$table} AS representative
                        ON representative.id = candidates.representative_event_id
                INNER JOIN {$table} AS session_events
                        ON session_events.session_id = candidates.session_id
                GROUP BY candidates.session_id,
                         candidates.representative_event_id,
                         candidates.matched_at,
                         representative.event_type,
                         representative.funnel_id,
                         representative.order_id,
                         representative.user_id,
                         representative.revenue,
                         representative.meta,
                         representative.created_at
                ORDER BY candidates.matched_at DESC
                LIMIT " . self::RESULT_LIMIT;

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table name, event lists and limits are internal; all request values remain prepared.
        $prepared = $wpdb->prepare( $sql, $event_type, $date_from, $current_session_id );
        $rows     = $wpdb->get_results( $prepared, ARRAY_A );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return is_array( $rows ) ? $rows : [];
    }

    private function normalize_row( array $row, array $current_session, string $event_type ): array {
        $event_id   = absint( $row['representative_event_id'] ?? 0 );
        $session_id = sanitize_text_field( (string) ( $row['session_id'] ?? '' ) );
        $created_at = sanitize_text_field( (string) ( $row['created_at'] ?? '' ) );
        if ( $event_id <= 0 || '' === $session_id || '' === $created_at ) {
            return [];
        }

        $meta        = $this->decode_meta( $row['meta'] ?? '' );
        $session_ctx = is_array( $meta['session_context'] ?? null ) ? $meta['session_context'] : [];
        $device      = is_array( $session_ctx['device'] ?? null ) ? $session_ctx['device'] : [];
        $acquisition = is_array( $session_ctx['acquisition'] ?? null ) ? $session_ctx['acquisition'] : [];
        $completed   = ! empty( $row['completed'] );
        $score_data  = $this->similarity_score( $current_session, $completed, $device, $acquisition );

        return [
            'session_id'          => $session_id,
            'session_reference'   => $this->session_reference( $session_id ),
            'score'               => $score_data['score'],
            'match_keys'          => $score_data['match_keys'],
            'total_events'        => max( 0, absint( $row['total_events'] ?? 0 ) ),
            'started_at'          => sanitize_text_field( (string) ( $row['started_at'] ?? '' ) ),
            'ended_at'            => sanitize_text_field( (string) ( $row['ended_at'] ?? '' ) ),
            'duration_seconds'    => $this->duration_seconds(
                (string) ( $row['started_at'] ?? '' ),
                (string) ( $row['ended_at'] ?? '' )
            ),
            'recorded_revenue'    => max( 0, round( (float) ( $row['recorded_revenue'] ?? 0 ), 2 ) ),
            'incremental_revenue' => max( 0, round( (float) ( $row['incremental_revenue'] ?? 0 ), 2 ) ),
            'terminal_revenue'    => max( 0, round( (float) ( $row['terminal_revenue'] ?? 0 ), 2 ) ),
            'completed'           => $completed,
            'representative_event' => [
                'id'         => $event_id,
                'event_type' => $event_type,
                'funnel_id'  => absint( $row['funnel_id'] ?? 0 ),
                'order_id'   => absint( $row['order_id'] ?? 0 ),
                'session_id' => $session_id,
                'user_id'    => absint( $row['user_id'] ?? 0 ),
                'revenue'    => max( 0, (float) ( $row['revenue'] ?? 0 ) ),
                'meta'       => $meta,
                'created_at' => $created_at,
            ],
        ];
    }

    private function similarity_score( array $current_session, bool $candidate_completed, array $device, array $acquisition ): array {
        $summary    = is_array( $current_session['summary'] ?? null ) ? $current_session['summary'] : [];
        $score      = 55;
        $match_keys = [ 'same_event_type' ];

        if ( ! empty( $summary['available'] ) && (bool) ( $summary['converted'] ?? false ) === $candidate_completed ) {
            $score       += 15;
            $match_keys[] = 'same_outcome';
        }

        $current_device   = sanitize_key( (string) ( $summary['device_type'] ?? '' ) );
        $candidate_device = sanitize_key( (string) ( $device['type'] ?? '' ) );
        if ( '' !== $current_device && $current_device === $candidate_device ) {
            $score       += 15;
            $match_keys[] = 'same_device';
        }

        $current_source   = sanitize_text_field( (string) ( $summary['entry_source'] ?? '' ) );
        $candidate_source = sanitize_text_field( (string) ( $acquisition['source'] ?? '' ) );
        if ( '' !== $current_source && $current_source === $candidate_source ) {
            $score       += 15;
            $match_keys[] = 'same_source';
        }

        return [
            'score'      => min( 100, $score ),
            'match_keys' => $match_keys,
        ];
    }

    private function date_from( array $event ): string {
        $event_time = strtotime( (string) ( $event['created_at'] ?? '' ) . ' UTC' );
        if ( false === $event_time ) {
            $event_time = time();
        }

        return gmdate( 'Y-m-d H:i:s', $event_time - ( self::WINDOW_DAYS * 86400 ) );
    }

    private function duration_seconds( string $started_at, string $ended_at ): int {
        $start = strtotime( $started_at . ' UTC' );
        $end   = strtotime( $ended_at . ' UTC' );
        if ( false === $start || false === $end ) {
            return 0;
        }

        return max( 0, $end - $start );
    }

    private function session_reference( string $session_id ): string {
        if ( strlen( $session_id ) <= 12 ) {
            return $session_id;
        }

        return substr( $session_id, 0, 10 ) . '…';
    }

    private function prepared_event_list( array $event_types ): string {
        global $wpdb;

        return implode(
            ', ',
            array_map(
                static function ( string $event_type ) use ( $wpdb ): string {
                    return $wpdb->prepare( '%s', sanitize_key( $event_type ) );
                },
                $event_types
            )
        );
    }

    private function decode_meta( mixed $meta ): array {
        if ( is_array( $meta ) ) {
            return $meta;
        }

        $decoded = json_decode( (string) $meta, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    private function empty_result( string $event_type ): array {
        return [
            'available'                  => false,
            'window_days'                => self::WINDOW_DAYS,
            'match_event_type'           => $event_type,
            'minimum_sample_size'        => self::MINIMUM_SAMPLE_SIZE,
            'sample_sufficient'          => false,
            'population_count'           => 0,
            'population_completed'       => 0,
            'population_conversion_rate' => 0.0,
            'preview_count'              => 0,
            'preview_items'              => [],
            'count'                      => 0,
            'completed_count'            => 0,
            'conversion_rate'            => 0.0,
            'items'                      => [],
        ];
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
