<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Reads a bounded, privacy-safe operational timeline from canonical analytics events.
 */
final class Store_Timeline_Provider {

    private const CACHE_TTL       = 5 * MINUTE_IN_SECONDS;
    private const MAX_PER_PAGE    = 50;
    private const MAX_PAGE        = 100;

    /** @var null|callable(array<int,string>,string,string,int,int):array<int,array<string,mixed>> */
    private $row_loader;

    /** @var null|callable(array<int,string>,string,string):int */
    private $count_loader;

    /** @var null|callable(int,string,string,string,int):array<int,array<string,mixed>> */
    private $snapshot_loader;

    /**
     * @param null|callable $row_loader Timeline row loader test seam.
     * @param null|callable $count_loader Timeline count loader test seam.
     * @param null|callable $snapshot_loader Revenue-health snapshot loader test seam.
     */
    public function __construct(
        ?callable $row_loader = null,
        ?callable $count_loader = null,
        ?callable $snapshot_loader = null
    ) {
        $this->row_loader      = $row_loader;
        $this->count_loader    = $count_loader;
        $this->snapshot_loader = $snapshot_loader;
    }

    /**
     * @return array<string,mixed>
     */
    public function get(
        int $days = 30,
        int $page = 1,
        int $per_page = 5,
        string $category = 'all'
    ): array {
        $days           = min( 365, max( 1, $days ) );
        $page           = min( self::MAX_PAGE, max( 1, $page ) );
        $per_page       = min( self::MAX_PER_PAGE, max( 1, $per_page ) );
        $category       = Store_Timeline_Contract::is_category( $category ) ? sanitize_key( $category ) : 'all';
        $retention_days = $this->retention_days();
        $effective_days = $retention_days > 0 ? min( $days, $retention_days ) : $days;
        $period         = $this->period( $effective_days );
        $offset         = ( $page - 1 ) * $per_page;
        $read_limit     = $per_page;
        $cache_key      = Analytics_Cache_Version::key(
            sprintf(
                'store_timeline_%d_%d_%d_%s_%d',
                $days,
                $page,
                $per_page,
                $category,
                $retention_days
            )
        );
        $cached         = is_callable( $this->row_loader ) ? false : get_transient( $cache_key );

        if ( is_array( $cached ) ) {
            return $cached;
        }

        $event_types = Store_Timeline_Contract::event_types_for_category( $category );
        $rows        = is_callable( $this->row_loader )
            ? (array) call_user_func(
                $this->row_loader,
                $event_types,
                $period['start'],
                $period['end'],
                $read_limit,
                $offset
            )
            : $this->read_rows( $event_types, $period['start'], $period['end'], $read_limit, $offset );
        $total       = is_callable( $this->count_loader )
            ? max( 0, (int) call_user_func( $this->count_loader, $event_types, $period['start'], $period['end'] ) )
            : $this->count_rows( $event_types, $period['start'], $period['end'] );
        $normalized  = $this->normalize_items( $rows );
        $items       = array_slice( $normalized['items'], 0, $per_page );
        $items       = ( new Store_Timeline_Correlation( $this->snapshot_loader ) )->enrich( $items );
        $total_pages = 0 === $total ? 0 : (int) ceil( $total / $per_page );

        $data = [
            'schema_version' => Store_Timeline_Contract::SCHEMA_VERSION,
            'days'           => $days,
            'effective_days' => $effective_days,
            'category'       => $category,
            'period'         => [
                'start' => gmdate( 'c', strtotime( $period['start'] . ' UTC' ) ),
                'end'   => gmdate( 'c', strtotime( $period['end'] . ' UTC' ) ),
            ],
            'items'          => $items,
            'pagination'     => [
                'page'        => $page,
                'per_page'    => $per_page,
                'total'       => $total,
                'total_pages' => $total_pages,
                'has_more'    => $page < $total_pages,
            ],
            'coverage'       => [
                'supported_events'     => $event_types,
                'categories'           => Store_Timeline_Contract::categories(),
                'gaps'                 => [
                    'plugin_activation',
                    'experiment_variant_change',
                    'manual_opportunity_resolution',
                ],
                'retention'            => [
                    'policy'         => 0 === $retention_days ? 'unlimited' : 'bounded',
                    'configured_days' => $retention_days,
                    'effective_days'  => $effective_days,
                ],
                'duplicates_suppressed' => $normalized['duplicates_suppressed'],
                'cache_version'        => Analytics_Cache_Version::current(),
            ],
            'correlation_policy' => [
                'version'         => Store_Timeline_Correlation::CORRELATION_VERSION,
                'status'          => 'evaluated_where_supported',
                'labels'          => [
                    'observed_only',
                    'insufficient_evidence',
                    'mixed',
                    'positive',
                    'negative',
                ],
                'causation'       => 'not_claimed',
                'window_days'     => 7,
                'minimum_samples' => 3,
            ],
        ];

        if ( ! is_callable( $this->row_loader ) ) {
            set_transient( $cache_key, $data, self::CACHE_TTL );
        }

        return $data;
    }

    /**
     * @param array<int,string> $event_types Event types.
     * @return array<int,array<string,mixed>>
     */
    private function read_rows(
        array $event_types,
        string $start,
        string $end,
        int $limit,
        int $offset
    ): array {
        global $wpdb;

        if ( [] === $event_types ) {
            return [];
        }

        $table_name   = $wpdb->prefix . 'wcf_analytics';
        $placeholders = implode( ', ', array_fill( 0, count( $event_types ), '%s' ) );
        $args         = array_merge( $event_types, [ $start, $end, $limit, $offset ] );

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
                   AND created_at >= %s
                   AND created_at < %s
                 ORDER BY created_at DESC, id DESC
                 LIMIT %d OFFSET %d",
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
     * @param array<int,string> $event_types Event types.
     */
    private function count_rows( array $event_types, string $start, string $end ): int {
        global $wpdb;

        if ( [] === $event_types ) {
            return 0;
        }

        $table_name   = $wpdb->prefix . 'wcf_analytics';
        $placeholders = implode( ', ', array_fill( 0, count( $event_types ), '%s' ) );
        $args         = array_merge( $event_types, [ $start, $end ] );

        // The table and placeholder list are internal; every value remains prepared.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:disable WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber
        // phpcs:disable PluginCheck.Security.DirectDB.UnescapedDBParameter
        $total = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT COUNT(*)
                 FROM {$table_name}
                 WHERE event_type IN ({$placeholders})
                   AND created_at >= %s
                   AND created_at < %s",
                ...$args
            )
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:enable WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber
        // phpcs:enable PluginCheck.Security.DirectDB.UnescapedDBParameter

        return max( 0, (int) $total );
    }

    /**
     * @param array<int,array<string,mixed>> $rows Stored analytics rows.
     * @return array{items:array<int,array<string,mixed>>,duplicates_suppressed:int}
     */
    private function normalize_items( array $rows ): array {
        $items                 = [];
        $fingerprints          = [];
        $duplicates_suppressed = 0;

        foreach ( $rows as $row ) {
            if ( ! is_array( $row ) ) {
                continue;
            }

            $item = Store_Timeline_Contract::normalize( $row );
            if ( null === $item ) {
                continue;
            }

            $fingerprint = hash(
                'sha256',
                implode(
                    '|',
                    [
                        (string) $item['event_type'],
                        (string) $item['occurred_at'],
                        (string) $item['dimension'],
                        (string) $item['action'],
                        (string) ( $item['entity']['id'] ?? '' ),
                        (string) ( $item['reference'] ?? '' ),
                        wp_json_encode( $item['context'] ?? [] ),
                    ]
                )
            );

            if ( isset( $fingerprints[ $fingerprint ] ) ) {
                ++$duplicates_suppressed;
                continue;
            }

            $fingerprints[ $fingerprint ] = true;
            $items[]                       = $item;
        }

        usort(
            $items,
            static function( array $left, array $right ): int {
                $date_order = strcmp( (string) $right['occurred_at'], (string) $left['occurred_at'] );
                return 0 !== $date_order ? $date_order : (int) $right['event_id'] <=> (int) $left['event_id'];
            }
        );

        return [
            'items'                 => $items,
            'duplicates_suppressed' => $duplicates_suppressed,
        ];
    }

    private function retention_days(): int {
        return max(
            0,
            (int) apply_filters(
                'cartlane_analytics_retention_days',
                (int) get_option( 'cartlane_analytics_retention_days', 0 )
            )
        );
    }

    /**
     * @return array{start:string,end:string}
     */
    private function period( int $days ): array {
        $end   = time() + 1;
        $start = $end - ( DAY_IN_SECONDS * $days );

        return [
            'start' => gmdate( 'Y-m-d H:i:s', $start ),
            'end'   => gmdate( 'Y-m-d H:i:s', $end ),
        ];
    }
}
