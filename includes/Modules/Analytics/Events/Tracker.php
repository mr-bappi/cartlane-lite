<?php
namespace CartLane\Modules\Analytics\Events;

use CartLane\Modules\Analytics\Checkout\Cohort;
use CartLane\Modules\Analytics\Core\Recorder;

defined( 'ABSPATH' ) || exit;

class Tracker {

    public function __construct() {
        // Checkout-created orders are placed, not necessarily paid.
        add_action( 'woocommerce_checkout_order_created', [ $this, 'track_order_placed' ], 10, 1 );
        add_action( 'woocommerce_checkout_order_processed', [ $this, 'track_order_processed' ], 10, 3 );
        add_action( 'woocommerce_store_api_checkout_order_processed', [ $this, 'track_order_placed' ], 10, 1 );

        // Completed revenue is recorded only from authoritative payment/status hooks.
        add_action( 'woocommerce_payment_complete', [ $this, 'track_payment_complete' ], 10, 1 );
        add_action( 'woocommerce_order_status_processing', [ $this, 'track_order_by_id' ], 10, 1 );
        add_action( 'woocommerce_order_status_completed', [ $this, 'track_order_by_id' ], 10, 1 );

        // Track add to cart.
        add_action( 'woocommerce_add_to_cart', [ $this, 'track_add_to_cart' ], 10, 6 );

        // Track checkout page views. Classic checkout uses the PHP hook; Checkout Blocks use the AJAX fallback from checkout.js.
        add_action( 'woocommerce_before_checkout_form', [ $this, 'track_checkout_view' ] );
        add_action( 'wp_ajax_cartlane_track_checkout_view', [ $this, 'ajax_track_checkout_view' ] );
        add_action( 'wp_ajax_nopriv_cartlane_track_checkout_view', [ $this, 'ajax_track_checkout_view' ] );

        // Track real Side Cart interactions without relying on onboarding test state.
        add_action( 'wp_ajax_cartlane_track_side_cart_open', [ $this, 'ajax_track_side_cart_open' ] );
        add_action( 'wp_ajax_nopriv_cartlane_track_side_cart_open', [ $this, 'ajax_track_side_cart_open' ] );
    }

    /**
     * Backward-compatible alias for checkout-created order tracking.
     */
    public function track_order( $order ): void {
        $this->track_order_placed( $order );
    }

    public function track_order_placed( $order ): void {
        if ( is_numeric( $order ) ) {
            $this->track_order_placed_by_id( (int) $order );
            return;
        }

        if ( ! $order instanceof \WC_Order ) {
            return;
        }

        $order_id = absint( $order->get_id() );
        if ( $order_id <= 0 || $this->has_tracked_order_event( $order_id, 'order_placed' ) ) {
            return;
        }

        Cohort::persist_to_order( $order );

        $this->record(
            'order_placed',
            array_merge(
                [
                    'order_id'     => $order_id,
                    'user_id'      => absint( $order->get_customer_id() ),
                    'revenue'      => 0,
                    'order_status' => $this->order_status( $order ),
                    'currency'     => \CartLane\Core\Currency::order_currency( $order ),
                ],
                Cohort::event_meta( $order )
            )
        );
    }

    public function track_order_processed( int $order_id ): void {
        $this->track_order_placed_by_id( $order_id );
    }

    public function track_order_placed_by_id( int $order_id ): void {
        if ( $order_id <= 0 ) {
            return;
        }

        $order = wc_get_order( $order_id );
        if ( $order instanceof \WC_Order ) {
            $this->track_order_placed( $order );
        }
    }

    public function track_payment_complete( int $order_id ): void {
        $this->track_completed_order_by_id( $order_id, true );
    }

    /**
     * Backward-compatible paid-status callback.
     */
    public function track_order_by_id( int $order_id ): void {
        $this->track_completed_order_by_id( $order_id, false );
    }

    private function track_completed_order_by_id( int $order_id, bool $payment_confirmed ): void {
        if ( $order_id <= 0 || $this->has_tracked_order_event( $order_id, 'order_completed' ) ) {
            return;
        }

        $order = wc_get_order( $order_id );
        if ( ! $order instanceof \WC_Order || ! $this->is_authoritative_completed_order( $order, $payment_confirmed ) ) {
            return;
        }

        $this->record(
            'order_completed',
            array_merge(
                [
                    'order_id'     => $order_id,
                    'user_id'      => absint( $order->get_customer_id() ),
                    'revenue'      => (float) $order->get_total(),
                    'order_status' => $this->order_status( $order ),
                    'currency'     => \CartLane\Core\Currency::order_currency( $order ),
                ],
                Cohort::event_meta( $order )
            )
        );
    }

    public function track_add_to_cart( string $cart_item_key, int $product_id, int $quantity ): void {
        unset( $cart_item_key );
        $this->record(
            'add_to_cart',
            [
                'product_id' => $product_id,
                'quantity'   => $quantity,
            ]
        );
    }

    public function track_checkout_view(): void {
        $this->track_checkout_view_once( 'classic_checkout' );
    }

    public function ajax_track_checkout_view(): void {
        check_ajax_referer( 'cartlane_checkout_nonce', 'nonce' );

        $source = sanitize_key( wp_unslash( $_POST['source'] ?? 'checkout' ) );
        if ( ! in_array( $source, [ 'checkout', 'cart', 'checkout_block' ], true ) ) {
            $source = 'checkout';
        }

        $tracked = $this->track_checkout_view_once( $source );
        wp_send_json_success( [ 'tracked' => $tracked ] );
    }

    public function ajax_track_side_cart_open(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        $tracked = $this->track_side_cart_open_once();
        wp_send_json_success( [ 'tracked' => $tracked ] );
    }

    public function record( string $event_type, array $meta = [] ): void {
        Recorder::record( $event_type, $meta );
    }

    private function track_side_cart_open_once(): bool {
        $session_id      = Cohort::begin( 'side_cart' );
        $dedupe_seed     = $session_id;
        $onboarding_test = \CartLane\Core\Onboarding_Test_Session::current_request_id();

        if ( '' !== $onboarding_test ) {
            $dedupe_seed .= '|onboarding|' . $onboarding_test;
        }

        $key = 'cartlane_side_cart_open_' . hash( 'sha256', $dedupe_seed );

        if ( function_exists( 'WC' ) && WC() && WC()->session && WC()->session->get( $key ) ) {
            return false;
        }

        $tracked = Recorder::record(
            'side_cart_open',
            [
                'source'               => 'side_cart',
                'analytics_session_id' => $session_id,
            ]
        );

        if ( $tracked && function_exists( 'WC' ) && WC() && WC()->session ) {
            WC()->session->set( $key, 1 );
        }

        return $tracked;
    }

    private function track_checkout_view_once( string $source ): bool {
        $session_id      = Cohort::begin( $source );
        $dedupe_seed     = $session_id;
        $onboarding_test = \CartLane\Core\Onboarding_Test_Session::current_request_id();

        if ( '' !== $onboarding_test ) {
            $dedupe_seed .= '|onboarding|' . $onboarding_test;
        }

        $key = 'cartlane_checkout_view_' . hash( 'sha256', $dedupe_seed );

        if ( function_exists( 'WC' ) && WC() && WC()->session && WC()->session->get( $key ) ) {
            return false;
        }

        $tracked = Recorder::record(
            'checkout_view',
            [
                'source'               => $source,
                'analytics_session_id' => $session_id,
                'checkout_cohort'      => Cohort::VERSION,
            ]
        );
        if ( $tracked && function_exists( 'WC' ) && WC() && WC()->session ) {
            WC()->session->set( $key, 1 );
        }

        return $tracked;
    }

    private function is_authoritative_completed_order( \WC_Order $order, bool $payment_confirmed ): bool {
        if ( $payment_confirmed ) {
            return true;
        }

        $status = $this->order_status( $order );
        if ( in_array( $status, [ 'processing', 'completed' ], true ) ) {
            return true;
        }

        return method_exists( $order, 'is_paid' ) && $order->is_paid();
    }

    private function order_status( \WC_Order $order ): string {
        return method_exists( $order, 'get_status' )
            ? sanitize_key( (string) $order->get_status() )
            : '';
    }

    private function has_tracked_order_event( int $order_id, string $event_type ): bool {
        if ( $order_id <= 0 ) {
            return false;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $exists = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE event_type = %s
                   AND order_id = %d
                 LIMIT 1",
                Registry::normalize( $event_type ),
                $order_id
            )
        );

        return ! empty( $exists );
    }
}
