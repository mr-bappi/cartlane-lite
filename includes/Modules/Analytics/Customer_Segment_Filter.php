<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Resolves server-only segment memberships into bounded analytics event IDs.
 */
final class Customer_Segment_Filter {

    private const MAX_EVENT_IDS = 1000;
    private const MAX_SCAN_ROWS = 5000;
    private const CACHE_TTL     = 5 * MINUTE_IN_SECONDS;

    /**
     * @param array<string,mixed> $observations
     * @param array<string,mixed> $catalog
     * @param array<string,mixed> $response
     *
     * @return array<string,mixed>
     */
    public function build_context(
        string $segment_key,
        array $observations,
        array $catalog,
        array $response
    ): array {
        $segment_key = Customer_Segment_Definitions::normalize_key( $segment_key );
        $selection   = is_array( $response['selection'] ?? null ) ? $response['selection'] : [];

        if ( '' === $segment_key || 'ready' !== (string) ( $selection['status'] ?? '' ) ) {
            return [
                'status'      => 'unavailable',
                'segment_key' => $segment_key,
                'selection'   => $selection,
                'identities'  => [],
                'sessions'    => [],
                'orders'      => [],
            ];
        }

        $sets = $this->membership_sets( $segment_key, $observations, $catalog, $response );

        return [
            'status'      => 'ready',
            'segment_key' => $segment_key,
            'selection'   => $selection,
            'identities'  => array_keys( $sets['identities'] ),
            'sessions'    => array_keys( $sets['sessions'] ),
            'orders'      => array_keys( $sets['orders'] ),
        ];
    }

    /**
     * Resolve a selected segment into a bounded set of matching event IDs.
     *
     * @return array<string,mixed>
     */
    public function event_ids( int $days, string $segment_key ): array {
        $days        = min( 365, max( 1, $days ) );
        $segment_key = Customer_Segment_Definitions::normalize_key( $segment_key );

        if ( '' === $segment_key ) {
            return [
                'status'      => 'inactive',
                'segment_key' => '',
                'event_ids'   => [],
                'truncated'   => false,
                'selection'   => null,
            ];
        }

        $cache_key = Analytics_Cache_Version::key( "customer_segment_event_filter_{$days}_{$segment_key}" );
        $cached    = get_transient( $cache_key );
        if ( false !== $cached && is_array( $cached ) ) {
            return $cached;
        }

        $context = ( new Customer_Segment_Query() )->get_filter_context( $days, $segment_key );
        if ( 'ready' !== (string) ( $context['status'] ?? '' ) ) {
            $result = [
                'status'      => 'unavailable',
                'segment_key' => $segment_key,
                'event_ids'   => [],
                'truncated'   => false,
                'selection'   => $context['selection'] ?? null,
            ];
            set_transient( $cache_key, $result, self::CACHE_TTL );
            return $result;
        }

        $rows      = $this->read_event_identity_rows( $days, self::MAX_SCAN_ROWS + 1 );
        $truncated = count( $rows ) > self::MAX_SCAN_ROWS;
        $rows      = array_slice( $rows, 0, self::MAX_SCAN_ROWS );
        $sets      = [
            'identities' => array_fill_keys( $context['identities'] ?? [], true ),
            'sessions'   => array_fill_keys( $context['sessions'] ?? [], true ),
            'orders'     => array_fill_keys( $context['orders'] ?? [], true ),
        ];
        $event_ids = [];

        foreach ( $rows as $row ) {
            if ( ! is_array( $row ) || ! $this->row_matches( $row, $sets ) ) {
                continue;
            }
            $event_id = absint( $row['id'] ?? 0 );
            if ( $event_id > 0 ) {
                $event_ids[ $event_id ] = $event_id;
            }
            if ( count( $event_ids ) >= self::MAX_EVENT_IDS ) {
                $truncated = true;
                break;
            }
        }

        $result = [
            'status'      => 'ready',
            'segment_key' => $segment_key,
            'event_ids'   => array_values( $event_ids ),
            'truncated'   => $truncated,
            'selection'   => $context['selection'] ?? null,
            'scan_limit'  => self::MAX_SCAN_ROWS,
            'result_limit' => self::MAX_EVENT_IDS,
        ];
        set_transient( $cache_key, $result, self::CACHE_TTL );

        return $result;
    }

    /**
     * @param array<string,mixed> $observations
     * @param array<string,mixed> $catalog
     * @param array<string,mixed> $response
     *
     * @return array<string,array<string,bool>>
     */
    private function membership_sets(
        string $segment_key,
        array $observations,
        array $catalog,
        array $response
    ): array {
        $identities      = [];
        $sessions        = [];
        $orders          = [];
        $identity_scoped = ! in_array(
            $segment_key,
            [ 'first_order', 'repeat_order', 'high_cart_value_session' ],
            true
        );

        $direct_memberships = $observations['memberships'][ $segment_key ] ?? null;
        if ( is_array( $direct_memberships ) ) {
            $identities = $direct_memberships;
        } elseif ( in_array( $segment_key, [ 'first_order', 'repeat_order' ], true ) ) {
            foreach ( $observations['order_groups'][ $segment_key ] ?? [] as $order_key => $order ) {
                $orders[ (string) $order_key ] = true;
                if ( is_array( $order ) ) {
                    $session = sanitize_text_field( (string) ( $order['session'] ?? '' ) );
                    if ( '' !== $session ) {
                        $sessions[ $session ] = true;
                    }
                }
            }
        } elseif ( 'high_value_customer' === $segment_key ) {
            $threshold = $response['thresholds']['high_value_customer'] ?? null;
            if ( is_numeric( $threshold ) ) {
                foreach ( $observations['registered_spend'] ?? [] as $identity => $value ) {
                    if ( (float) $value >= (float) $threshold ) {
                        $identities[ (string) $identity ] = true;
                    }
                }
            }
        } elseif ( 'high_cart_value_session' === $segment_key ) {
            $threshold = $response['thresholds']['high_cart_value_session'] ?? null;
            if ( is_numeric( $threshold ) ) {
                foreach ( $observations['session_values'] ?? [] as $session => $value ) {
                    if ( (float) $value >= (float) $threshold ) {
                        $sessions[ (string) $session ] = true;
                    }
                }
            }
        } elseif ( 'product_category_affinity' === $segment_key ) {
            $selection   = is_array( $response['selection'] ?? null ) ? $response['selection'] : [];
            $evidence    = is_array( $selection['evidence'] ?? null ) ? $selection['evidence'] : [];
            $entity_type = sanitize_key( (string) ( $evidence['entity_type'] ?? '' ) );
            $entity_id   = absint( $evidence['entity_id'] ?? 0 );

            if ( 'product' === $entity_type && $entity_id > 0 ) {
                $identities = is_array( $observations['product_audiences'][ $entity_id ] ?? null )
                    ? $observations['product_audiences'][ $entity_id ]
                    : [];
            } elseif ( 'category' === $entity_type && $entity_id > 0 ) {
                foreach ( $catalog['product_categories'] ?? [] as $product_id => $category_ids ) {
                    if ( ! in_array( $entity_id, array_map( 'absint', (array) $category_ids ), true ) ) {
                        continue;
                    }
                    $identities += is_array( $observations['product_audiences'][ $product_id ] ?? null )
                        ? $observations['product_audiences'][ $product_id ]
                        : [];
                }
            }
        }

        foreach ( $observations['sessions'] ?? [] as $session_key => $session ) {
            if ( ! is_array( $session ) ) {
                continue;
            }
            $identity = (string) ( $session['identity'] ?? '' );
            if ( $identity_scoped && isset( $identities[ $identity ] ) ) {
                $sessions[ (string) $session_key ] = true;
            }
            if ( isset( $sessions[ (string) $session_key ] ) ) {
                foreach ( $session['orders'] ?? [] as $order_key => $_order ) {
                    $orders[ (string) $order_key ] = true;
                }
            }
        }

        foreach ( $observations['identities'] ?? [] as $identity_key => $identity ) {
            if ( ! $identity_scoped
                || ! isset( $identities[ (string) $identity_key ] )
                || ! is_array( $identity ) ) {
                continue;
            }
            foreach ( $identity['orders'] ?? [] as $order_key => $_order ) {
                $orders[ (string) $order_key ] = true;
            }
        }

        return compact( 'identities', 'sessions', 'orders' );
    }

    /**
     * @return array<int,array<string,mixed>>
     */
    private function read_event_identity_rows( int $days, int $limit ): array {
        global $wpdb;

        $offset     = max( 0, $days - 1 );
        $date_from  = gmdate( 'Y-m-d 00:00:00', strtotime( "-{$offset} days" ) );
        $table_name = esc_sql( $wpdb->prefix . 'wcf_analytics' );
        $sql        = "SELECT id, order_id, user_id, session_id
            FROM {$table_name}
            WHERE created_at >= %s
            ORDER BY created_at DESC, id DESC
            LIMIT %d";

        // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Fixed plugin table and complete prepared argument list.
        $rows = $wpdb->get_results( $wpdb->prepare( $sql, $date_from, $limit ), ARRAY_A );

        return is_array( $rows ) ? $rows : [];
    }

    /**
     * @param array<string,mixed>              $row
     * @param array<string,array<string,bool>> $sets
     */
    private function row_matches( array $row, array $sets ): bool {
        $identity = $this->identity_key( $row );
        $session  = $this->session_key( $row, $identity );
        $order    = $this->order_key( $row );

        return ( '' !== $identity && isset( $sets['identities'][ $identity ] ) )
            || ( '' !== $session && isset( $sets['sessions'][ $session ] ) )
            || ( '' !== $order && isset( $sets['orders'][ $order ] ) );
    }

    /** @param array<string,mixed> $row */
    private function identity_key( array $row ): string {
        $user_id = absint( $row['user_id'] ?? 0 );
        if ( $user_id > 0 ) {
            return 'user:' . $user_id;
        }

        $session_id = sanitize_text_field( (string) ( $row['session_id'] ?? '' ) );
        if ( '' !== $session_id ) {
            return 'session:' . substr( $session_id, 0, 100 );
        }

        $order_id = absint( $row['order_id'] ?? 0 );
        return $order_id > 0 ? 'guest-order:' . $order_id : '';
    }

    /** @param array<string,mixed> $row */
    private function session_key( array $row, string $identity_key ): string {
        $session_id = sanitize_text_field( (string) ( $row['session_id'] ?? '' ) );
        if ( '' !== $session_id ) {
            return 'session:' . substr( $session_id, 0, 100 );
        }

        $order_id = absint( $row['order_id'] ?? 0 );
        if ( $order_id > 0 ) {
            return 'order:' . $order_id;
        }

        return $identity_key;
    }

    /** @param array<string,mixed> $row */
    private function order_key( array $row ): string {
        $order_id = absint( $row['order_id'] ?? 0 );
        return $order_id > 0 ? 'order:' . $order_id : '';
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
