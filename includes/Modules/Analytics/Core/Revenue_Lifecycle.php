<?php
namespace CartLane\Modules\Analytics\Core;

defined( 'ABSPATH' ) || exit;

/**
 * Reconciles recorded attribution revenue with the authoritative WooCommerce order lifecycle.
 */
final class Revenue_Lifecycle {

    public function register_hooks(): void {
        add_action( 'woocommerce_order_refunded', [ $this, 'reconcile_refund' ], 20, 2 );
        add_action( 'woocommerce_order_status_refunded', [ $this, 'reconcile_by_id' ], 20, 1 );
        add_action( 'woocommerce_order_status_cancelled', [ $this, 'reconcile_by_id' ], 20, 1 );
    }

    public function reconcile_refund( int $order_id, int $refund_id = 0 ): void {
        unset( $refund_id );
        $this->reconcile_by_id( $order_id );
    }

    public function reconcile_by_id( int $order_id ): void {
        if ( $order_id <= 0 || ! function_exists( 'wc_get_order' ) ) {
            return;
        }

        $order = wc_get_order( $order_id );
        if ( ! $order instanceof \WC_Order ) {
            return;
        }

        $net_order_revenue = $this->net_order_revenue( $order );
        $changed           = $this->reconcile_shared_analytics( $order, $net_order_revenue );
        $changed           = $this->reconcile_recovered_cart( $order_id, $net_order_revenue ) || $changed;

        /**
         * Fires after Free-owned shared revenue has been reconciled.
         *
         * Pro uses this hook to reconcile Pro-owned recovery event rows without
         * taking ownership of the shared analytics schema.
         *
         * @param \WC_Order $order             Order being reconciled.
         * @param float     $net_order_revenue Current authoritative net order revenue.
         */
        do_action( 'cartlane_order_revenue_reconciled', $order, $net_order_revenue );

        if ( $changed ) {
            Cache_Version::bump();
        }
    }

    private function reconcile_shared_analytics( \WC_Order $order, float $net_order_revenue ): bool {
        global $wpdb;

        $order_id = absint( $order->get_id() );
        if ( $order_id <= 0 ) {
            return false;
        }

        $changed = false;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Reconciles plugin-owned analytics rows for one authoritative order.
        $base_updated = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_analytics
                 SET revenue = %f
                 WHERE order_id = %d
                   AND event_type IN (%s, %s)
                   AND revenue <> %f",
                $net_order_revenue,
                $order_id,
                'order_completed',
                'cart_recovered',
                $net_order_revenue
            )
        );
        $changed = false !== $base_updated && $base_updated > 0;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Bounded to one order and two attributed event types.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_type, revenue, meta
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE order_id = %d
                   AND event_type IN (%s, %s)",
                $order_id,
                'bump_converted',
                'recommendation_revenue'
            ),
            ARRAY_A
        );

        $gross_order = max( 0.0, (float) $order->get_total() );
        $ratio       = $gross_order > 0 ? min( 1.0, max( 0.0, $net_order_revenue / $gross_order ) ) : 0.0;

        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $meta          = json_decode( (string) ( $row['meta'] ?? '' ), true );
            $meta          = is_array( $meta ) ? $meta : [];
            $order_item_id = absint( $meta['order_item_id'] ?? 0 );
            $net_revenue   = $order_item_id > 0
                ? $this->net_item_revenue( $order, $order_item_id, (string) ( $row['event_type'] ?? '' ), (float) ( $row['revenue'] ?? 0 ), $ratio )
                : max( 0.0, (float) ( $row['revenue'] ?? 0 ) * $ratio );

            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact primary-key reconciliation of one plugin-owned event.
            $updated = $wpdb->update(
                $wpdb->prefix . 'wcf_analytics',
                [ 'revenue' => $net_revenue ],
                [ 'id' => absint( $row['id'] ?? 0 ) ],
                [ '%f' ],
                [ '%d' ]
            );
            $changed = ( false !== $updated && $updated > 0 ) || $changed;
        }

        return $changed;
    }

    private function reconcile_recovered_cart( int $order_id, float $net_order_revenue ): bool {
        global $wpdb;

        // Preserve recovery attribution/status history; only correct the monetary value.
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact order-linked mutation in the plugin-owned recovery table.
        $updated = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET recovered_revenue = %f,
                     updated_at = %s
                 WHERE order_id = %d
                   AND recovered_at IS NOT NULL
                   AND recovered_revenue <> %f",
                $net_order_revenue,
                current_time( 'mysql', true ),
                $order_id,
                $net_order_revenue
            )
        );

        return false !== $updated && $updated > 0;
    }

    private function net_order_revenue( \WC_Order $order ): float {
        $status = method_exists( $order, 'get_status' ) ? sanitize_key( (string) $order->get_status() ) : '';
        if ( in_array( $status, [ 'cancelled', 'refunded', 'failed' ], true ) ) {
            return 0.0;
        }

        $gross    = max( 0.0, (float) $order->get_total() );
        $refunded = method_exists( $order, 'get_total_refunded' ) ? abs( (float) $order->get_total_refunded() ) : 0.0;

        return max( 0.0, $gross - $refunded );
    }

    private function net_item_revenue( \WC_Order $order, int $item_id, string $event_type, float $recorded_revenue, float $fallback_ratio ): float {
        $item = method_exists( $order, 'get_item' ) ? $order->get_item( $item_id ) : false;
        if ( ! $item instanceof \WC_Order_Item_Product ) {
            return max( 0.0, $recorded_revenue * $fallback_ratio );
        }

        $include_tax = 'bump_converted' === $event_type;
        $gross       = max( 0.0, (float) $item->get_total() + ( $include_tax ? (float) $item->get_total_tax() : 0.0 ) );
        if ( ! method_exists( $order, 'get_total_refunded_for_item' ) ) {
            return max( 0.0, $recorded_revenue * $fallback_ratio );
        }

        $refunded = abs( (float) $order->get_total_refunded_for_item( $item_id, 'line_item' ) );
        if ( $include_tax && method_exists( $order, 'get_tax_refunded_for_item' ) ) {
            $taxes = method_exists( $item, 'get_taxes' ) ? $item->get_taxes() : [];
            foreach ( array_keys( (array) ( $taxes['total'] ?? [] ) ) as $tax_id ) {
                $refunded += abs( (float) $order->get_tax_refunded_for_item( $item_id, absint( $tax_id ), 'line_item' ) );
            }
        }

        return max( 0.0, $gross - $refunded );
    }
}
