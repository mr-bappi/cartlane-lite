<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Loads bounded analytics windows and builds the internal segment observation context.
 */
final class Customer_Segment_Window_Query {

    private const DEFAULT_MAX_ROWS = 5000;
    private const MAX_PRODUCTS     = 100;

    private const PERIOD_EVENTS = [
        'checkout_view',
        'order_completed',
        'cart_recovered',
        'coupon_applied',
        'abandoned_cart_recovery_clicked',
        'add_to_cart',
    ];

    /**
     * @return array<string,mixed>
     */
    public function load( string $date_from, string $date_to, string $history_from ): array {
        $max_rows     = $this->max_rows();
        $period_rows  = $this->read_rows( $date_from, $date_to, self::PERIOD_EVENTS, $max_rows + 1 );
        $history_rows = $this->read_rows( $history_from, $date_from, [ 'order_completed' ], $max_rows + 1 );
        $truncated    = count( $period_rows ) > $max_rows || count( $history_rows ) > $max_rows;
        $period_rows  = array_slice( $period_rows, 0, $max_rows );
        $history_rows = array_slice( $history_rows, 0, $max_rows );
        $catalog      = $this->catalog_context( $period_rows );
        $observations = ( new Customer_Segment_Observation_Collector() )->collect(
            $period_rows,
            $history_rows
        );

        return compact(
            'max_rows',
            'date_from',
            'date_to',
            'period_rows',
            'history_rows',
            'truncated',
            'catalog',
            'observations'
        );
    }

    /**
     * @param array<int,string> $event_types
     *
     * @return array<int,array<string,mixed>>
     */
    private function read_rows( string $date_from, string $date_to, array $event_types, int $limit ): array {
        global $wpdb;

        if ( [] === $event_types ) {
            return [];
        }

        $table_name   = esc_sql( $wpdb->prefix . 'wcf_analytics' );
        $placeholders = implode( ', ', array_fill( 0, count( $event_types ), '%s' ) );
        $where_to     = '' !== $date_to ? ' AND created_at < %s' : '';
        $sql          = "SELECT id, event_type, order_id, user_id, session_id, revenue, meta, created_at
            FROM {$table_name}
            WHERE created_at >= %s{$where_to}
              AND event_type IN ({$placeholders})
            ORDER BY created_at ASC, id ASC
            LIMIT %d";
        $args         = [ $date_from ];
        if ( '' !== $date_to ) {
            $args[] = $date_to;
        }
        $args = array_merge( $args, $event_types, [ min( self::DEFAULT_MAX_ROWS + 1, max( 1, $limit ) ) ] );

        // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Dynamic placeholders are prepared with the complete argument list; table name is fixed and escaped.
        $rows = $wpdb->get_results( $wpdb->prepare( $sql, ...$args ), ARRAY_A );
        return is_array( $rows ) ? $rows : [];
    }

    /**
     * @param array<int,array<string,mixed>> $rows
     *
     * @return array<string,mixed>
     */
    private function catalog_context( array $rows ): array {
        $product_ids = [];
        foreach ( $rows as $row ) {
            $meta = $this->decode_meta( $row['meta'] ?? '' );
            foreach ( [ $meta['product_id'] ?? 0, $meta['variation_id'] ?? 0 ] as $candidate ) {
                $product_id = absint( $candidate );
                if ( $product_id > 0 ) {
                    $product_ids[ $product_id ] = $product_id;
                }
            }

            $context = is_array( $meta['session_context'] ?? null ) ? $meta['session_context'] : [];
            $cart    = is_array( $context['cart_snapshot'] ?? null ) ? $context['cart_snapshot'] : [];
            $items   = is_array( $cart['items'] ?? null ) ? $cart['items'] : [];
            foreach ( array_slice( $items, 0, 10 ) as $item ) {
                if ( ! is_array( $item ) ) {
                    continue;
                }
                $product_id = absint( $item['product_id'] ?? $item['variation_id'] ?? 0 );
                if ( $product_id > 0 ) {
                    $product_ids[ $product_id ] = $product_id;
                }
            }

            if ( count( $product_ids ) >= self::MAX_PRODUCTS ) {
                break;
            }
        }

        $products           = [];
        $categories         = [];
        $product_categories = [];
        foreach ( array_slice( array_values( $product_ids ), 0, self::MAX_PRODUCTS ) as $product_id ) {
            $title                   = function_exists( 'get_the_title' ) ? get_the_title( $product_id ) : '';
            $products[ $product_id ] = sanitize_text_field( (string) $title );

            if ( ! function_exists( 'wp_get_post_terms' ) ) {
                continue;
            }

            $terms = wp_get_post_terms( $product_id, 'product_cat', [ 'fields' => 'id=>name' ] );
            if ( is_wp_error( $terms ) || ! is_array( $terms ) ) {
                continue;
            }

            foreach ( $terms as $term_id => $term_name ) {
                $term_id = absint( $term_id );
                if ( $term_id <= 0 ) {
                    continue;
                }
                $categories[ $term_id ] = sanitize_text_field( (string) $term_name );
                $product_categories[ $product_id ][ $term_id ] = $term_id;
            }
        }

        foreach ( $product_categories as $product_id => $category_ids ) {
            $product_categories[ $product_id ] = array_values( $category_ids );
        }

        return compact( 'products', 'categories', 'product_categories' );
    }

    /**
     * @return array<string,mixed>
     */
    private function decode_meta( mixed $meta ): array {
        if ( is_array( $meta ) ) {
            return $meta;
        }
        if ( ! is_string( $meta ) || '' === trim( $meta ) ) {
            return [];
        }
        $decoded = json_decode( $meta, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    private function max_rows(): int {
        $rows = (int) apply_filters( 'cartlane_customer_segment_max_event_rows', self::DEFAULT_MAX_ROWS );
        return min( self::DEFAULT_MAX_ROWS, max( 500, $rows ) );
    }
}
