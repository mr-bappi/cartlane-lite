<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Builds a bounded, indexed analytics journey around the current event.
 */
final class Journey_Provider {

    private const TIMELINE_LIMIT              = 25;
    private const RELATED_LIMIT               = 10;
    private const BEFORE_LIMIT                = 13;
    private const AFTER_LIMIT                 = 12;
    private const CORRELATION_WINDOW_SECONDS  = 86400;

    /**
     * Event types that indicate the investigated journey reached a terminal conversion state.
     */
    private const COMPLETION_EVENTS = [
        'order_completed',
        'cart_recovered',
        'funnel_completed',
    ];

    /**
     * Build journey context for the current analytics event.
     */
    public function get( array $event ): array {
        $scope = $this->resolve_scope( $event );
        if ( null === $scope ) {
            return $this->empty_journey();
        }

        $rows = $this->query_rows( $event, $scope );
        if ( [] === $rows ) {
            return $this->empty_journey( $scope );
        }

        $stats      = $this->extract_stats( $rows[0] );
        $normalized = $this->normalize_timeline( $rows, absint( $event['id'] ?? 0 ) );
        $timeline   = $normalized['events'];
        $related    = $this->related_events( $timeline, $event );

        return [
            'summary' => [
                'available'                   => true,
                'grouped_by'                  => $scope['type'],
                'total_events'                => $stats['total_events'],
                'visible_events'              => count( $timeline ),
                'duration_seconds'            => $this->duration_seconds( $stats['started_at'], $stats['ended_at'] ),
                'started_at'                  => $stats['started_at'],
                'ended_at'                    => $stats['ended_at'],
                'completed'                   => $stats['completed'],
                'is_truncated'                => $stats['total_events'] > self::TIMELINE_LIMIT,
                'duplicate_events_suppressed' => $normalized['duplicates_suppressed'],
            ],
            'timeline'       => $timeline,
            'related_events' => $related,
        ];
    }

    /**
     * Resolve the strongest indexed journey identifier.
     */
    private function resolve_scope( array $event ): ?array {
        $order_id   = absint( $event['order_id'] ?? 0 );
        $session_id = sanitize_text_field( (string) ( $event['session_id'] ?? '' ) );

        if ( $order_id > 0 && '' !== $session_id ) {
            return [
                'type'       => 'order_id',
                'mode'       => 'order_session',
                'order_id'   => $order_id,
                'session_id' => $session_id,
            ];
        }

        if ( $order_id > 0 ) {
            return [
                'type'        => 'order_id',
                'mode'        => 'single',
                'column'      => 'order_id',
                'placeholder' => '%d',
                'value'       => $order_id,
            ];
        }

        if ( '' !== $session_id ) {
            return [
                'type'        => 'session_id',
                'mode'        => 'single',
                'column'      => 'session_id',
                'placeholder' => '%s',
                'value'       => $session_id,
            ];
        }

        $user_id = absint( $event['user_id'] ?? 0 );
        if ( $user_id > 0 ) {
            return [
                'type'        => 'user_id',
                'mode'        => 'user_window',
                'user_id'     => $user_id,
            ];
        }

        return null;
    }

    /**
     * Query a 25-event window around the current event and aggregate journey stats in one SQL call.
     */
    private function query_rows( array $event, array $scope ): array {
        global $wpdb;

        $event_id   = absint( $event['id'] ?? 0 );
        $created_at = sanitize_text_field( (string) ( $event['created_at'] ?? '' ) );
        if ( $event_id <= 0 || '' === $created_at ) {
            return [];
        }

        $table        = $wpdb->prefix . 'wcf_analytics';
        $scope_clause = $this->scope_clause( $scope, $created_at );
        $scope_where  = $scope_clause['sql'];
        $scope_args   = $scope_clause['args'];
        $completed    = implode(
            ', ',
            array_map(
                static function ( string $event_type ) use ( $wpdb ): string {
                    return $wpdb->prepare( '%s', $event_type );
                },
                self::COMPLETION_EVENTS
            )
        );

        $sql = "SELECT journey_rows.id,
                       journey_rows.event_type,
                       journey_rows.funnel_id,
                       journey_rows.order_id,
                       journey_rows.session_id,
                       journey_rows.user_id,
                       journey_rows.revenue,
                       journey_rows.meta,
                       journey_rows.created_at,
                       journey_stats.total_events AS journey_total_events,
                       journey_stats.started_at AS journey_started_at,
                       journey_stats.ended_at AS journey_ended_at,
                       journey_stats.completed AS journey_completed
                FROM (
                    (SELECT id, event_type, funnel_id, order_id, session_id, user_id, revenue, meta, created_at
                     FROM {$table}
                     WHERE {$scope_where}
                       AND (created_at < %s OR (created_at = %s AND id <= %d))
                     ORDER BY created_at DESC, id DESC
                     LIMIT " . self::BEFORE_LIMIT . ")
                    UNION ALL
                    (SELECT id, event_type, funnel_id, order_id, session_id, user_id, revenue, meta, created_at
                     FROM {$table}
                     WHERE {$scope_where}
                       AND (created_at > %s OR (created_at = %s AND id > %d))
                     ORDER BY created_at ASC, id ASC
                     LIMIT " . self::AFTER_LIMIT . ")
                ) AS journey_rows
                CROSS JOIN (
                    SELECT COUNT(*) AS total_events,
                           MIN(created_at) AS started_at,
                           MAX(created_at) AS ended_at,
                           MAX(CASE WHEN event_type IN ({$completed}) THEN 1 ELSE 0 END) AS completed
                    FROM {$table}
                    WHERE {$scope_where}
                ) AS journey_stats
                ORDER BY journey_rows.created_at ASC, journey_rows.id ASC";

        $prepared_args = array_merge(
            $scope_args,
            [ $created_at, $created_at, $event_id ],
            $scope_args,
            [ $created_at, $created_at, $event_id ],
            $scope_args
        );

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table and scope clause are internal whitelisted SQL; every external value remains prepared.
        $prepared = $wpdb->prepare( $sql, ...$prepared_args );
        $rows     = $wpdb->get_results( $prepared, ARRAY_A );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter
        return is_array( $rows ) ? $rows : [];
    }

    /**
     * Build an indexed scope clause. Session correlation is time-bounded when an order is available.
     */
    private function scope_clause( array $scope, string $created_at ): array {
        $mode = (string) ( $scope['mode'] ?? '' );
        if ( 'single' === $mode ) {
            return [
                'sql'  => $scope['column'] . ' = ' . $scope['placeholder'],
                'args' => [ $scope['value'] ],
            ];
        }

        $timestamp = $this->timestamp( $created_at );
        if ( $timestamp <= 0 ) {
            if ( 'user_window' === $mode ) {
                return [
                    'sql'  => 'user_id = %d AND created_at = %s',
                    'args' => [ $scope['user_id'], $created_at ],
                ];
            }

            return [
                'sql'  => 'order_id = %d',
                'args' => [ $scope['order_id'] ],
            ];
        }

        $date_from = gmdate( 'Y-m-d H:i:s', $timestamp - self::CORRELATION_WINDOW_SECONDS );
        $date_to   = gmdate( 'Y-m-d H:i:s', $timestamp + self::CORRELATION_WINDOW_SECONDS );

        if ( 'user_window' === $mode ) {
            return [
                'sql'  => 'user_id = %d AND created_at BETWEEN %s AND %s',
                'args' => [ $scope['user_id'], $date_from, $date_to ],
            ];
        }

        return [
            'sql'  => '(order_id = %d OR (session_id = %s AND created_at BETWEEN %s AND %s))',
            'args' => [
                $scope['order_id'],
                $scope['session_id'],
                $date_from,
                $date_to,
            ],
        ];
    }

    /**
     * Normalize database rows and suppress historical duplicate signals.
     */
    private function normalize_timeline( array $rows, int $current_event_id ): array {
        $timeline              = [];
        $fingerprint_positions = [];
        $duplicates_suppressed = 0;

        foreach ( $rows as $row ) {
            if ( ! is_array( $row ) ) {
                continue;
            }

            $normalized  = $this->normalize_event( $row, $current_event_id );
            $fingerprint = $this->duplicate_fingerprint( $normalized );

            if ( isset( $fingerprint_positions[ $fingerprint ] ) ) {
                ++$duplicates_suppressed;
                if ( $normalized['is_current'] ) {
                    $timeline[ $fingerprint_positions[ $fingerprint ] ] = $normalized;
                }
                continue;
            }

            $fingerprint_positions[ $fingerprint ] = count( $timeline );
            $timeline[]                             = $normalized;
        }

        usort(
            $timeline,
            static function ( array $left, array $right ): int {
                $date_compare = strcmp( $left['created_at'], $right['created_at'] );
                return 0 !== $date_compare ? $date_compare : $left['id'] <=> $right['id'];
            }
        );

        return [
            'events'                => array_slice( $timeline, 0, self::TIMELINE_LIMIT ),
            'duplicates_suppressed' => $duplicates_suppressed,
        ];
    }

    /**
     * Normalize a single event for the REST response.
     */
    private function normalize_event( array $row, int $current_event_id ): array {
        return [
            'id'         => absint( $row['id'] ?? 0 ),
            'event_type' => sanitize_key( (string) ( $row['event_type'] ?? '' ) ),
            'funnel_id'  => absint( $row['funnel_id'] ?? 0 ),
            'order_id'   => absint( $row['order_id'] ?? 0 ),
            'session_id' => sanitize_text_field( (string) ( $row['session_id'] ?? '' ) ),
            'user_id'    => absint( $row['user_id'] ?? 0 ),
            'revenue'    => (float) ( $row['revenue'] ?? 0 ),
            'meta'       => $this->decode_meta( $row['meta'] ?? '' ),
            'created_at' => sanitize_text_field( (string) ( $row['created_at'] ?? '' ) ),
            'is_current' => absint( $row['id'] ?? 0 ) === $current_event_id,
        ];
    }

    /**
     * Build compact related events without additional SQL queries.
     */
    private function related_events( array $timeline, array $current_event ): array {
        $current_id   = absint( $current_event['id'] ?? 0 );
        $current_time = $this->timestamp( (string) ( $current_event['created_at'] ?? '' ) );
        $related      = [];

        foreach ( $timeline as $event ) {
            if ( $event['id'] === $current_id ) {
                continue;
            }

            $event_time       = $this->timestamp( $event['created_at'] );
            $event_is_before  = $event_time < $current_time
                || ( $event_time === $current_time && $event['id'] < $current_id );
            $event['relation'] = $event_is_before ? 'before' : 'after';
            $event['distance_seconds'] = abs( $event_time - $current_time );
            $related[] = $event;
        }

        usort(
            $related,
            static function ( array $left, array $right ): int {
                $distance_compare = $left['distance_seconds'] <=> $right['distance_seconds'];
                return 0 !== $distance_compare ? $distance_compare : $left['id'] <=> $right['id'];
            }
        );

        return array_slice( $related, 0, self::RELATED_LIMIT );
    }

    /**
     * Match the duplicate semantics used by the historical analytics cleanup where applicable.
     */
    private function duplicate_fingerprint( array $event ): string {
        $meta       = is_array( $event['meta'] ) ? $event['meta'] : [];
        $event_type = $event['event_type'];
        $event_date = substr( $event['created_at'], 0, 10 );

        if ( 'checkout_view' === $event_type ) {
            return implode( '|', [ $event_type, $event_date, $event['session_id'], sanitize_key( (string) ( $meta['source'] ?? 'checkout' ) ) ] );
        }

        if ( 'bump_impression' === $event_type ) {
            return implode( '|', [ $event_type, $event_date, $event['session_id'], absint( $meta['bump_id'] ?? 0 ) ] );
        }

        return implode(
            '|',
            [
                $event_type,
                $event['order_id'],
                $event['session_id'],
                $event['user_id'],
                $event['created_at'],
                $event['revenue'],
                wp_json_encode( $this->canonicalize_meta( $meta ) ),
            ]
        );
    }

    /**
     * Canonicalize associative metadata so key order does not defeat exact duplicate suppression.
     */
    private function canonicalize_meta( array $meta ): array {
        foreach ( $meta as $key => $value ) {
            if ( is_array( $value ) ) {
                $meta[ $key ] = $this->canonicalize_meta( $value );
            }
        }

        if ( ! $this->is_list( $meta ) ) {
            ksort( $meta );
        }

        return $meta;
    }

    private function is_list( array $value ): bool {
        if ( [] === $value ) {
            return true;
        }

        return array_keys( $value ) === range( 0, count( $value ) - 1 );
    }

    private function extract_stats( array $row ): array {
        return [
            'total_events' => max( 0, (int) ( $row['journey_total_events'] ?? 0 ) ),
            'started_at'   => sanitize_text_field( (string) ( $row['journey_started_at'] ?? '' ) ),
            'ended_at'     => sanitize_text_field( (string) ( $row['journey_ended_at'] ?? '' ) ),
            'completed'    => ! empty( $row['journey_completed'] ),
        ];
    }

    private function duration_seconds( string $started_at, string $ended_at ): int {
        if ( '' === $started_at || '' === $ended_at ) {
            return 0;
        }

        return max( 0, $this->timestamp( $ended_at ) - $this->timestamp( $started_at ) );
    }

    private function timestamp( string $date ): int {
        $timestamp = strtotime( $date . ' UTC' );
        return false === $timestamp ? 0 : $timestamp;
    }

    private function decode_meta( mixed $meta ): array {
        if ( is_array( $meta ) ) {
            return $meta;
        }

        $decoded = json_decode( (string) $meta, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    private function empty_journey( ?array $scope = null ): array {
        return [
            'summary' => [
                'available'                   => false,
                'grouped_by'                  => $scope['type'] ?? '',
                'total_events'                => 0,
                'visible_events'              => 0,
                'duration_seconds'            => 0,
                'started_at'                  => '',
                'ended_at'                    => '',
                'completed'                   => false,
                'is_truncated'                => false,
                'duplicate_events_suppressed' => 0,
            ],
            'timeline'       => [],
            'related_events' => [],
        ];
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
