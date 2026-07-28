<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Builds bounded device, acquisition, cart and conversion-path intelligence for one session.
 */
final class Session_Provider {

    private const EDGE_LIMIT = 24;
    private const PATH_LIMIT = 12;

    private const COMPLETION_EVENTS = [
        'order_completed',
        'cart_recovered',
        'funnel_completed',
    ];

    /**
     * Build session intelligence, reusing a complete session journey when possible.
     */
    public function get( array $event, array $journey = [] ): array {
        $session_id = sanitize_text_field( (string) ( $event['session_id'] ?? '' ) );
        if ( '' === $session_id ) {
            return $this->empty_session();
        }

        $session_data = $this->rows_from_journey( $journey );
        if ( null === $session_data ) {
            $session_data = $this->query_rows( $event, $session_id );
        }

        $rows = $session_data['rows'];
        if ( [] === $rows ) {
            return $this->empty_session( $session_id );
        }

        $rows        = $this->normalize_rows( $rows, absint( $event['id'] ?? 0 ) );
        $contexts    = array_map( [ $this, 'event_context' ], $rows );
        $device      = $this->first_device( $contexts );
        $acquisition = $this->entry_acquisition( $contexts );
        $entry_page  = $this->first_page( $contexts );
        $exit_page   = $this->last_page( $contexts );
        $cart        = $this->latest_cart_snapshot( $contexts );
        $path        = $this->conversion_path( $rows, $contexts );
        $stats       = $session_data['stats'];

        return [
            'summary' => [
                'available'        => true,
                'session_id'       => $session_id,
                'total_events'     => max( count( $rows ), (int) ( $stats['total_events'] ?? 0 ) ),
                'started_at'       => (string) ( $stats['started_at'] ?? $rows[0]['created_at'] ),
                'ended_at'         => (string) ( $stats['ended_at'] ?? $rows[ count( $rows ) - 1 ]['created_at'] ),
                'duration_seconds' => $this->duration_seconds(
                    (string) ( $stats['started_at'] ?? $rows[0]['created_at'] ),
                    (string) ( $stats['ended_at'] ?? $rows[ count( $rows ) - 1 ]['created_at'] )
                ),
                'converted'        => ! empty( $stats['completed'] ) || $this->rows_completed( $rows ),
                'device_type'      => $device['type'],
                'browser'          => $device['browser'],
                'browser_version'  => $device['version'],
                'entry_source'     => $acquisition['source'],
                'entry_medium'     => $acquisition['medium'],
                'entry_page'       => $entry_page,
                'exit_page'        => $exit_page,
                'is_truncated'     => (int) ( $stats['total_events'] ?? count( $rows ) ) > count( $rows ),
            ],
            'acquisition'    => $acquisition,
            'cart_snapshot'  => $cart,
            'conversion_path' => $path,
        ];
    }

    /**
     * Reuse the Journey Provider result only when it represents the entire session.
     */
    private function rows_from_journey( array $journey ): ?array {
        $summary  = is_array( $journey['summary'] ?? null ) ? $journey['summary'] : [];
        $timeline = is_array( $journey['timeline'] ?? null ) ? $journey['timeline'] : [];

        if ( 'session_id' !== ( $summary['grouped_by'] ?? '' ) || ! empty( $summary['is_truncated'] ) || [] === $timeline ) {
            return null;
        }

        return [
            'rows'  => $timeline,
            'stats' => [
                'total_events' => (int) ( $summary['total_events'] ?? count( $timeline ) ),
                'started_at'   => sanitize_text_field( (string) ( $summary['started_at'] ?? '' ) ),
                'ended_at'     => sanitize_text_field( (string) ( $summary['ended_at'] ?? '' ) ),
                'completed'    => ! empty( $summary['completed'] ),
            ],
        ];
    }

    /**
     * Query first and last session edges plus the current event in one indexed SQL call.
     */
    private function query_rows( array $event, string $session_id ): array {
        global $wpdb;

        $event_id = absint( $event['id'] ?? 0 );
        if ( $event_id <= 0 ) {
            return [ 'rows' => [], 'stats' => [] ];
        }

        $table     = $wpdb->prefix . 'wcf_analytics';
        $completed = implode(
            ', ',
            array_map(
                static function ( string $event_type ) use ( $wpdb ): string {
                    return $wpdb->prepare( '%s', $event_type );
                },
                self::COMPLETION_EVENTS
            )
        );

        $sql = "SELECT session_rows.id,
                       session_rows.event_type,
                       session_rows.funnel_id,
                       session_rows.order_id,
                       session_rows.session_id,
                       session_rows.user_id,
                       session_rows.revenue,
                       session_rows.meta,
                       session_rows.created_at,
                       session_stats.total_events AS session_total_events,
                       session_stats.started_at AS session_started_at,
                       session_stats.ended_at AS session_ended_at,
                       session_stats.completed AS session_completed
                FROM (
                    (SELECT id, event_type, funnel_id, order_id, session_id, user_id, revenue, meta, created_at
                     FROM {$table}
                     WHERE session_id = %s
                     ORDER BY created_at ASC, id ASC
                     LIMIT " . self::EDGE_LIMIT . ")
                    UNION ALL
                    (SELECT id, event_type, funnel_id, order_id, session_id, user_id, revenue, meta, created_at
                     FROM {$table}
                     WHERE session_id = %s
                     ORDER BY created_at DESC, id DESC
                     LIMIT " . self::EDGE_LIMIT . ")
                    UNION ALL
                    (SELECT id, event_type, funnel_id, order_id, session_id, user_id, revenue, meta, created_at
                     FROM {$table}
                     WHERE session_id = %s AND id = %d
                     LIMIT 1)
                ) AS session_rows
                CROSS JOIN (
                    SELECT COUNT(*) AS total_events,
                           MIN(created_at) AS started_at,
                           MAX(created_at) AS ended_at,
                           MAX(CASE WHEN event_type IN ({$completed}) THEN 1 ELSE 0 END) AS completed
                    FROM {$table}
                    WHERE session_id = %s
                ) AS session_stats
                ORDER BY session_rows.created_at ASC, session_rows.id ASC";

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table is an internal identifier and all request values remain prepared.
        $prepared = $wpdb->prepare( $sql, $session_id, $session_id, $session_id, $event_id, $session_id );
        $rows     = $wpdb->get_results( $prepared, ARRAY_A );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter

        if ( ! is_array( $rows ) || [] === $rows ) {
            return [ 'rows' => [], 'stats' => [] ];
        }

        return [
            'rows'  => $rows,
            'stats' => [
                'total_events' => max( 0, (int) ( $rows[0]['session_total_events'] ?? 0 ) ),
                'started_at'   => sanitize_text_field( (string) ( $rows[0]['session_started_at'] ?? '' ) ),
                'ended_at'     => sanitize_text_field( (string) ( $rows[0]['session_ended_at'] ?? '' ) ),
                'completed'    => ! empty( $rows[0]['session_completed'] ),
            ],
        ];
    }

    private function normalize_rows( array $rows, int $current_event_id ): array {
        $normalized = [];

        foreach ( $rows as $row ) {
            if ( ! is_array( $row ) ) {
                continue;
            }

            $id = absint( $row['id'] ?? 0 );
            if ( $id <= 0 ) {
                continue;
            }

            $normalized[ $id ] = [
                'id'         => $id,
                'event_type' => sanitize_key( (string) ( $row['event_type'] ?? '' ) ),
                'revenue'    => (float) ( $row['revenue'] ?? 0 ),
                'meta'       => $this->decode_meta( $row['meta'] ?? [] ),
                'created_at' => sanitize_text_field( (string) ( $row['created_at'] ?? '' ) ),
                'is_current' => $id === $current_event_id || ! empty( $row['is_current'] ),
            ];
        }

        $normalized = array_values( $normalized );
        usort(
            $normalized,
            static function ( array $left, array $right ): int {
                $date_compare = strcmp( $left['created_at'], $right['created_at'] );
                return 0 !== $date_compare ? $date_compare : $left['id'] <=> $right['id'];
            }
        );

        return $normalized;
    }

    private function event_context( array $event ): array {
        $meta    = is_array( $event['meta'] ) ? $event['meta'] : [];
        $context = is_array( $meta['session_context'] ?? null ) ? $meta['session_context'] : [];
        $page    = is_array( $context['page'] ?? null ) ? $context['page'] : [];
        $acq     = is_array( $context['acquisition'] ?? null ) ? $context['acquisition'] : [];
        $device  = is_array( $context['device'] ?? null ) ? $context['device'] : [];
        $cart    = is_array( $context['cart_snapshot'] ?? null ) ? $context['cart_snapshot'] : [];

        if ( [] === $page ) {
            $page = [ 'path' => $meta['page_path'] ?? $meta['page_url'] ?? '' ];
        }

        if ( [] === $acq && isset( $meta['entry_source'] ) ) {
            $acq = [ 'source' => $meta['entry_source'] ];
        }

        if ( [] === $cart && is_array( $meta['cart_snapshot'] ?? null ) ) {
            $cart = $meta['cart_snapshot'];
        }

        return [
            'device'     => $this->normalize_device( $device ),
            'page'       => $this->normalize_page( $page ),
            'acquisition' => $this->normalize_acquisition( $acq ),
            'cart'       => $this->normalize_cart( $cart, $event['created_at'] ),
        ];
    }

    private function normalize_device( array $device ): array {
        $type = sanitize_key( (string) ( $device['type'] ?? '' ) );
        if ( ! in_array( $type, [ 'desktop', 'mobile', 'tablet', 'bot' ], true ) ) {
            $type = '';
        }

        return [
            'type'    => $type,
            'browser' => substr( sanitize_text_field( (string) ( $device['browser'] ?? '' ) ), 0, 80 ),
            'version' => substr( sanitize_text_field( (string) ( $device['version'] ?? '' ) ), 0, 16 ),
        ];
    }

    private function normalize_page( array $page ): array {
        $path = sanitize_text_field( (string) ( $page['path'] ?? '' ) );
        if ( '' !== $path && ! str_starts_with( $path, '/' ) ) {
            $parsed = wp_parse_url( $path, PHP_URL_PATH );
            $path   = is_string( $parsed ) ? $parsed : '';
        }

        return [
            'path'          => substr( $path, 0, 512 ),
            'referrer_host' => substr( sanitize_text_field( (string) ( $page['referrer_host'] ?? '' ) ), 0, 120 ),
        ];
    }

    private function normalize_acquisition( array $acquisition ): array {
        $source = substr( sanitize_text_field( (string) ( $acquisition['source'] ?? '' ) ), 0, 120 );
        $medium = substr( sanitize_text_field( (string) ( $acquisition['medium'] ?? '' ) ), 0, 120 );

        return [
            'available'     => '' !== $source || '' !== $medium,
            'source'        => $source,
            'medium'        => $medium,
            'campaign'      => substr( sanitize_text_field( (string) ( $acquisition['campaign'] ?? '' ) ), 0, 120 ),
            'referrer_host' => substr( sanitize_text_field( (string) ( $acquisition['referrer_host'] ?? '' ) ), 0, 120 ),
        ];
    }

    private function normalize_cart( array $cart, string $captured_at ): array {
        $items = [];
        foreach ( is_array( $cart['items'] ?? null ) ? $cart['items'] : [] as $item ) {
            if ( ! is_array( $item ) || count( $items ) >= 10 ) {
                continue;
            }

            $items[] = [
                'product_id'   => absint( $item['product_id'] ?? 0 ),
                'variation_id' => absint( $item['variation_id'] ?? 0 ),
                'name'         => substr( sanitize_text_field( (string) ( $item['name'] ?? '' ) ), 0, 120 ),
                'quantity'     => max( 0, absint( $item['quantity'] ?? 0 ) ),
                'line_total'   => max( 0, (float) ( $item['line_total'] ?? 0 ) ),
            ];
        }

        $item_count = max( 0, absint( $cart['item_count'] ?? 0 ) );
        if ( 0 === $item_count && [] === $items ) {
            return [ 'available' => false, 'items' => [] ];
        }

        return [
            'available'   => true,
            'item_count'  => $item_count,
            'subtotal'    => max( 0, (float) ( $cart['subtotal'] ?? 0 ) ),
            'total'       => max( 0, (float) ( $cart['total'] ?? 0 ) ),
            'currency'    => substr( sanitize_text_field( (string) ( $cart['currency'] ?? '' ) ), 0, 12 ),
            'items'       => $items,
            'truncated'   => ! empty( $cart['truncated'] ),
            'captured_at' => sanitize_text_field( $captured_at ),
        ];
    }

    private function first_device( array $contexts ): array {
        foreach ( $contexts as $context ) {
            $device = $context['device'];
            if ( '' !== $device['type'] || '' !== $device['browser'] ) {
                return $device;
            }
        }

        return [ 'type' => '', 'browser' => '', 'version' => '' ];
    }

    private function entry_acquisition( array $contexts ): array {
        $fallback = null;

        foreach ( $contexts as $context ) {
            $acquisition = $context['acquisition'];
            if ( ! $acquisition['available'] ) {
                continue;
            }

            if ( null === $fallback ) {
                $fallback = $acquisition;
            }

            if ( ! in_array( $acquisition['source'], [ 'internal', '' ], true ) ) {
                return $acquisition;
            }
        }

        return $fallback ?? [
            'available'     => false,
            'source'        => '',
            'medium'        => '',
            'campaign'      => '',
            'referrer_host' => '',
        ];
    }

    private function first_page( array $contexts ): string {
        foreach ( $contexts as $context ) {
            if ( '' !== $context['page']['path'] ) {
                return $context['page']['path'];
            }
        }

        return '';
    }

    private function last_page( array $contexts ): string {
        for ( $index = count( $contexts ) - 1; $index >= 0; --$index ) {
            if ( '' !== $contexts[ $index ]['page']['path'] ) {
                return $contexts[ $index ]['page']['path'];
            }
        }

        return '';
    }

    private function latest_cart_snapshot( array $contexts ): array {
        for ( $index = count( $contexts ) - 1; $index >= 0; --$index ) {
            if ( ! empty( $contexts[ $index ]['cart']['available'] ) ) {
                return $contexts[ $index ]['cart'];
            }
        }

        return [ 'available' => false, 'items' => [] ];
    }

    private function conversion_path( array $rows, array $contexts ): array {
        $path             = [];
        $last_fingerprint = '';

        foreach ( $rows as $index => $event ) {
            $page        = $contexts[ $index ]['page']['path'] ?? '';
            $fingerprint = $event['event_type'] . '|' . $page;
            if ( $fingerprint === $last_fingerprint && ! $event['is_current'] ) {
                continue;
            }

            $last_fingerprint = $fingerprint;
            $path[] = [
                'id'         => $event['id'],
                'event_type' => $event['event_type'],
                'page_path'  => $page,
                'created_at' => $event['created_at'],
                'is_current' => $event['is_current'],
                'converted'  => in_array( $event['event_type'], self::COMPLETION_EVENTS, true ),
            ];
        }

        return $this->limit_path( $path );
    }

    private function limit_path( array $path ): array {
        if ( count( $path ) <= self::PATH_LIMIT ) {
            return $path;
        }

        $selected = array_merge( array_slice( $path, 0, 5 ), array_slice( $path, -6 ) );
        foreach ( $path as $step ) {
            if ( ! empty( $step['is_current'] ) ) {
                $selected[] = $step;
                break;
            }
        }

        $positions = array_flip( array_column( $path, 'id' ) );
        $unique    = [];
        foreach ( $selected as $step ) {
            $unique[ $step['id'] ] = $step;
        }

        uasort(
            $unique,
            static fn( array $left, array $right ): int => ( $positions[ $left['id'] ] ?? 0 ) <=> ( $positions[ $right['id'] ] ?? 0 )
        );

        return array_slice( array_values( $unique ), 0, self::PATH_LIMIT );
    }

    private function rows_completed( array $rows ): bool {
        foreach ( $rows as $row ) {
            if ( in_array( $row['event_type'], self::COMPLETION_EVENTS, true ) ) {
                return true;
            }
        }

        return false;
    }

    private function duration_seconds( string $started_at, string $ended_at ): int {
        $start = strtotime( $started_at . ' UTC' );
        $end   = strtotime( $ended_at . ' UTC' );
        if ( false === $start || false === $end ) {
            return 0;
        }

        return max( 0, $end - $start );
    }

    private function decode_meta( mixed $meta ): array {
        if ( is_array( $meta ) ) {
            return $meta;
        }

        $decoded = json_decode( (string) $meta, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    private function empty_session( string $session_id = '' ): array {
        return [
            'summary' => [
                'available'        => false,
                'session_id'       => $session_id,
                'total_events'     => 0,
                'started_at'       => '',
                'ended_at'         => '',
                'duration_seconds' => 0,
                'converted'        => false,
                'device_type'      => '',
                'browser'          => '',
                'browser_version'  => '',
                'entry_source'     => '',
                'entry_medium'     => '',
                'entry_page'       => '',
                'exit_page'        => '',
                'is_truncated'     => false,
            ],
            'acquisition'     => [ 'available' => false, 'source' => '', 'medium' => '', 'campaign' => '', 'referrer_host' => '' ],
            'cart_snapshot'   => [ 'available' => false, 'items' => [] ],
            'conversion_path' => [],
        ];
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
