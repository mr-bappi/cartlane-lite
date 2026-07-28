<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Connects score changes to bounded, privacy-safe operational evidence.
 */
final class Revenue_Health_Attribution_Provider {

    public const ATTRIBUTION_SCHEMA_VERSION = '1.0';

    private const MAX_QUERY_ROWS  = 50;
    private const MAX_PUBLIC_ROWS = 5;
    private const CACHE_TTL       = 5 * MINUTE_IN_SECONDS;

    private const DIMENSION_MODULES = [
        'checkout'     => 'checkout',
        'recovery'     => 'recovery',
        'order_bump'   => 'order_bump',
        'smart_offers' => 'recommendations',
        'funnels'      => 'funnels',
        'upsells'      => 'upsells',
        'pricing'      => 'pricing',
        'experiments'  => 'experiments',
        'operations'   => 'analytics',
    ];

    private const DIMENSION_ROUTES = [
        'checkout'     => '/checkout',
        'recovery'     => '/abandoned-cart',
        'order_bump'   => '/order-bumps',
        'smart_offers' => '/recommendations',
        'funnels'      => '/funnels',
        'upsells'      => '/upsells',
        'pricing'      => '/pricing',
        'experiments'  => '/ab-tests',
        'operations'   => '/settings',
    ];

    /** @var null|callable(array<int,string>,string,string):array<int,array<string,mixed>> */
    private $row_loader;

    /**
     * @param null|callable(array<int,string>,string,string):array<int,array<string,mixed>> $row_loader
     * Test seam for bounded event reads.
     */
    public function __construct( ?callable $row_loader = null ) {
        $this->row_loader = $row_loader;
    }

    /**
     * @param array<string,mixed> $comparison Score comparison contract.
     * @return array<string,mixed>
     */
    public function get( array $comparison, string $as_of ): array {
        $baseline_date = $this->normalize_date( (string) ( $comparison['baseline_date'] ?? '' ) );
        $as_of         = $this->normalize_date( $as_of );
        $dimensions    = $this->changed_dimensions( $comparison['dimension_changes'] ?? [] );

        if ( empty( $comparison['available'] ) || '' === $baseline_date || '' === $as_of || empty( $dimensions ) ) {
            return $this->empty_payload( 'collecting', $baseline_date, $as_of );
        }

        $event_types = $this->event_types_for_dimensions( $dimensions );
        $cache_key   = $this->cache_key( $dimensions, $baseline_date, $as_of );
        $cached      = is_callable( $this->row_loader ) ? false : get_transient( $cache_key );

        if ( is_array( $cached ) ) {
            return $cached;
        }

        $rows  = is_callable( $this->row_loader )
            ? (array) call_user_func( $this->row_loader, $event_types, $baseline_date, $as_of )
            : $this->read_rows( $event_types, $baseline_date, $as_of );
        $items = $this->normalize_items( $rows, $dimensions, $baseline_date, $as_of );
        $result = [
            'schema_version' => self::ATTRIBUTION_SCHEMA_VERSION,
            'status'         => empty( $items ) ? 'empty' : 'ready',
            'baseline_date'  => $baseline_date,
            'as_of'          => $as_of,
            'items'          => $items,
        ];

        if ( ! is_callable( $this->row_loader ) ) {
            set_transient( $cache_key, $result, self::CACHE_TTL );
        }

        return $result;
    }

    /**
     * @param mixed $changes Dimension changes.
     * @return array<int,string>
     */
    private function changed_dimensions( mixed $changes ): array {
        if ( ! is_array( $changes ) ) {
            return [];
        }

        $allowed    = array_keys( self::DIMENSION_MODULES );
        $dimensions = [];

        foreach ( $changes as $change ) {
            if ( ! is_array( $change ) ) {
                continue;
            }

            $key = sanitize_key( (string) ( $change['key'] ?? '' ) );
            if ( in_array( $key, $allowed, true ) ) {
                $dimensions[ $key ] = $key;
            }
        }

        return array_values( $dimensions );
    }

    /**
     * @param array<int,string> $dimensions Changed health dimensions.
     * @return array<int,string>
     */
    private function event_types_for_dimensions( array $dimensions ): array {
        $types = [ 'configuration_changed' ];

        foreach ( $dimensions as $dimension ) {
            $module = self::DIMENSION_MODULES[ $dimension ] ?? '';
            if ( '' === $module || in_array( $module, [ 'pricing', 'experiments' ], true ) ) {
                continue;
            }

            $types = array_merge( $types, Analytics_Event_Registry::module_event_types( $module ) );
        }

        $query_types = [];
        foreach ( $types as $type ) {
            $type = sanitize_key( (string) $type );
            if ( '' === $type ) {
                continue;
            }

            $query_types[] = $type;
            $query_types[] = Analytics_Event_Registry::normalize( $type );
        }

        $query_types = array_filter( array_unique( $query_types ) );
        sort( $query_types );

        return array_values( $query_types );
    }

    /**
     * @param array<int,string> $event_types Allowed event types.
     * @return array<int,array<string,mixed>>
     */
    private function read_rows( array $event_types, string $baseline_date, string $as_of ): array {
        global $wpdb;

        if ( empty( $event_types ) ) {
            return [];
        }

        $table_name   = $wpdb->prefix . 'wcf_analytics';
        $placeholders = implode( ', ', array_fill( 0, count( $event_types ), '%s' ) );
        $args         = array_merge(
            $event_types,
            [
                $baseline_date . ' 00:00:00',
                $as_of . ' 23:59:59',
                self::MAX_QUERY_ROWS,
            ]
        );

        // The table and placeholder list are internal; every value remains prepared.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:disable WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber
        // phpcs:disable PluginCheck.Security.DirectDB.UnescapedDBParameter
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_type, meta, created_at
                FROM {$table_name}
                WHERE event_type IN ({$placeholders})
                  AND created_at BETWEEN %s AND %s
                ORDER BY created_at DESC, id DESC
                LIMIT %d",
                ...$args
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:enable WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber
        // phpcs:enable PluginCheck.Security.DirectDB.UnescapedDBParameter

        return is_array( $rows ) ? $rows : [];
    }

    /**
     * @param array<int,array<string,mixed>> $rows Candidate analytics rows.
     * @param array<int,string>              $dimensions Changed dimensions.
     * @return array<int,array<string,mixed>>
     */
    private function normalize_items( array $rows, array $dimensions, string $baseline_date, string $as_of ): array {
        $items = [];
        $seen  = [];

        foreach ( $rows as $row ) {
            if ( ! is_array( $row ) ) {
                continue;
            }

            $event_type  = Analytics_Event_Registry::normalize( (string) ( $row['event_type'] ?? '' ) );
            $occurred_at = $this->normalize_datetime( (string) ( $row['created_at'] ?? '' ) );
            $meta        = $this->decode_meta( $row['meta'] ?? '' );
            $dimension   = 'configuration_changed' === $event_type
                ? sanitize_key( (string) ( $meta['dimension'] ?? $meta['module'] ?? '' ) )
                : $this->dimension_for_event( $event_type );

            if ( '' === $event_type
                || '' === $occurred_at
                || ! in_array( $dimension, $dimensions, true )
                || substr( $occurred_at, 0, 10 ) < $baseline_date
                || substr( $occurred_at, 0, 10 ) > $as_of ) {
                continue;
            }

            $event_id = absint( $row['id'] ?? 0 );
            $key      = $event_id > 0
                ? 'event_' . $event_id
                : hash( 'sha256', $event_type . '|' . $dimension . '|' . $occurred_at );

            if ( isset( $seen[ $key ] ) ) {
                continue;
            }
            $seen[ $key ] = true;

            $module       = self::DIMENSION_MODULES[ $dimension ] ?? 'analytics';
            $events_route = '/analytics/events?' . http_build_query(
                [
                    'event_type' => $event_type,
                    'date_from'  => $baseline_date,
                    'date_to'    => $as_of,
                    'sort'       => 'desc',
                ],
                '',
                '&',
                PHP_QUERY_RFC3986
            );

            $items[] = [
                'key'          => $key,
                'kind'         => 'configuration_changed' === $event_type ? 'configuration' : 'event',
                'dimension'    => $dimension,
                'module'       => $module,
                'event_type'   => $event_type,
                'change_type'  => sanitize_key( (string) ( $meta['change_type'] ?? '' ) ),
                'entity_id'    => absint( $meta['entity_id'] ?? 0 ),
                'occurred_at'  => $occurred_at,
                'route'        => self::DIMENSION_ROUTES[ $dimension ] ?? '/analytics/events',
                'events_route' => $events_route,
            ];

            if ( count( $items ) >= self::MAX_PUBLIC_ROWS ) {
                break;
            }
        }

        return $items;
    }

    private function dimension_for_event( string $event_type ): string {
        foreach ( self::DIMENSION_MODULES as $dimension => $module ) {
            if ( in_array( $event_type, Analytics_Event_Registry::module_event_types( $module ), true ) ) {
                return $dimension;
            }
        }

        return '';
    }

    /**
     * @return array<string,mixed>
     */
    private function decode_meta( mixed $meta ): array {
        if ( is_array( $meta ) ) {
            return $meta;
        }

        $decoded = json_decode( (string) $meta, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    /**
     * @return array<string,mixed>
     */
    private function empty_payload( string $status, string $baseline_date, string $as_of ): array {
        return [
            'schema_version' => self::ATTRIBUTION_SCHEMA_VERSION,
            'status'         => sanitize_key( $status ),
            'baseline_date'  => '' !== $baseline_date ? $baseline_date : null,
            'as_of'          => '' !== $as_of ? $as_of : null,
            'items'          => [],
        ];
    }

    /**
     * @param array<int,string> $dimensions Changed dimensions.
     */
    private function cache_key( array $dimensions, string $baseline_date, string $as_of ): string {
        sort( $dimensions );
        $identity = hash( 'sha256', implode( '|', $dimensions ) . '|' . $baseline_date . '|' . $as_of );
        return Analytics_Cache_Version::key( 'cartlane_health_attribution_' . substr( $identity, 0, 16 ) );
    }

    private function normalize_date( string $date ): string {
        if ( 1 !== preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date ) ) {
            return '';
        }

        $parsed = \DateTimeImmutable::createFromFormat( '!Y-m-d', $date, new \DateTimeZone( 'UTC' ) );
        return $parsed && $parsed->format( 'Y-m-d' ) === $date ? $date : '';
    }

    private function normalize_datetime( string $datetime ): string {
        $parsed = \DateTimeImmutable::createFromFormat( '!Y-m-d H:i:s', $datetime, new \DateTimeZone( 'UTC' ) );
        return $parsed && $parsed->format( 'Y-m-d H:i:s' ) === $datetime ? $datetime : '';
    }
}
