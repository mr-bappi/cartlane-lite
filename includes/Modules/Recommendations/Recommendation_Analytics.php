<?php
namespace CartLane\Modules\Recommendations;

use CartLane\Core\Currency;
use CartLane\Modules\Analytics\Core\Recorder;

defined( 'ABSPATH' ) || exit;

class Recommendation_Analytics {

    private const IMPRESSION_TTL = 900;
    private const CLICK_TTL = 30;

    private static array $recorded_events = [];

    public function register_hooks(): void {
        add_action( 'wp_ajax_cartlane_track_recommendation_event', [ $this, 'ajax_track_event' ] );
        add_action( 'wp_ajax_nopriv_cartlane_track_recommendation_event', [ $this, 'ajax_track_event' ] );
        add_action( 'cartlane_side_cart_recommendation_accepted', [ $this, 'record_side_cart_acceptance' ], 5, 3 );
        add_action( 'woocommerce_checkout_create_order_line_item', [ $this, 'mark_order_item' ], 9, 4 );
        add_action( 'woocommerce_payment_complete', [ $this, 'track_order_revenue_by_id' ], 12 );
        add_action( 'woocommerce_order_status_processing', [ $this, 'track_order_revenue_by_id' ], 12 );
        add_action( 'woocommerce_order_status_completed', [ $this, 'track_order_revenue_by_id' ], 12 );
    }

    public function ajax_track_event(): void {
        $nonce = sanitize_text_field( wp_unslash( $_POST['nonce'] ?? '' ) );
        if ( '' === $nonce || ( ! wp_verify_nonce( $nonce, 'cartlane_cart_nonce' ) && ! wp_verify_nonce( $nonce, 'cartlane_checkout_nonce' ) ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Could not verify Smart Offer tracking.', 'cartlane' ), 403 );
        }

        $event = sanitize_key( wp_unslash( $_POST['event'] ?? '' ) );
        if ( ! in_array( $event, [ 'impression', 'click' ], true ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid Smart Offer tracking event.', 'cartlane' ), 400 );
        }

        $campaign_id        = absint( wp_unslash( $_POST['campaign_id'] ?? 0 ) );
        $product_id         = absint( wp_unslash( $_POST['product_id'] ?? 0 ) );
        $placement          = sanitize_key( wp_unslash( $_POST['placement'] ?? '' ) );
        $recommendation_type = sanitize_key( wp_unslash( $_POST['recommendation_type'] ?? '' ) );
        $current_product_id = absint( wp_unslash( $_POST['current_product_id'] ?? 0 ) );

        if ( $campaign_id <= 0 || $product_id <= 0 || ! $this->is_valid_frontend_tuple( $campaign_id, $product_id, $placement, $recommendation_type, $current_product_id ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid Smart Offer tracking payload.', 'cartlane' ), 400 );
        }

        $tracked = $this->record_event(
            'recommendation_' . $event,
            $campaign_id,
            $product_id,
            $placement,
            $recommendation_type,
            [ 'source' => sanitize_key( wp_unslash( $_POST['source'] ?? 'frontend' ) ) ]
        );

        wp_send_json_success( [ 'tracked' => $tracked ] );
    }

    public function record_side_cart_acceptance( int $campaign_id, int $product_id, array $meta = [] ): void {
        if ( $campaign_id <= 0 || $product_id <= 0 ) {
            return;
        }

        $this->record_event( 'recommendation_accepted', $campaign_id, $product_id, 'side_cart', 'cart_recommendation', $meta );
    }

    public function mark_order_item( \WC_Order_Item_Product $item, string $cart_item_key, array $cart_item, \WC_Order $order ): void {
        unset( $cart_item_key, $order );

        $campaign_id = absint( $cart_item['cartlane_recommendation_campaign_id'] ?? $cart_item['cartlane_checkout_addon_campaign_id'] ?? 0 );
        if ( $campaign_id <= 0 ) {
            return;
        }

        $item->add_meta_data( '_cartlane_recommendation_campaign_id', $campaign_id, true );
        $item->add_meta_data( '_cartlane_recommendation_type', sanitize_key( (string) ( $cart_item['cartlane_recommendation_type'] ?? 'recommendation' ) ), true );
        $item->add_meta_data( '_cartlane_recommendation_placement', sanitize_key( (string) ( $cart_item['cartlane_recommendation_placement'] ?? '' ) ), true );
        if ( class_exists( Recorder::class ) ) {
            $item->add_meta_data( '_cartlane_analytics_session_id', Recorder::get_session_id(), true );
        }
    }

    public function track_order_revenue_by_id( int $order_id ): void {
        if ( $order_id <= 0 || ! function_exists( 'wc_get_order' ) ) {
            return;
        }

        $order = wc_get_order( $order_id );
        if ( ! $order instanceof \WC_Order ) {
            return;
        }

        if ( 'yes' === (string) $order->get_meta( '_cartlane_recommendation_revenue_tracked', true ) ) {
            return;
        }

        foreach ( $order->get_items( 'line_item' ) as $item ) {
            if ( ! $item instanceof \WC_Order_Item_Product ) {
                continue;
            }

            $campaign_id = absint( $item->get_meta( '_cartlane_recommendation_campaign_id', true ) );
            if ( $campaign_id <= 0 ) {
                continue;
            }

            $this->record_event(
                'recommendation_revenue',
                $campaign_id,
                absint( $item->get_product_id() ),
                sanitize_key( (string) $item->get_meta( '_cartlane_recommendation_placement', true ) ),
                sanitize_key( (string) $item->get_meta( '_cartlane_recommendation_type', true ) ),
                [
                    'order_id'             => absint( $order->get_id() ),
                    'order_item_id'        => absint( $item->get_id() ),
                    'user_id'              => absint( $order->get_customer_id() ),
                    'analytics_session_id' => sanitize_text_field( (string) $item->get_meta( '_cartlane_analytics_session_id', true ) ),
                    'currency'             => Currency::order_currency( $order ),
                ],
                Currency::normalize_amount( (float) $item->get_total() )
            );
        }

        $order->update_meta_data( '_cartlane_recommendation_revenue_tracked', 'yes' );
        $order->save();
    }

    private function is_valid_frontend_tuple( int $campaign_id, int $product_id, string $placement, string $recommendation_type, int $current_product_id ): bool {
        $manager  = new Recommendation_Manager();
        $campaign = $manager->get_campaign( $campaign_id );
        if ( ! is_array( $campaign ) ) {
            return false;
        }

        if ( 'side_cart' === $placement && 'cart_recommendation' === $recommendation_type && $manager->is_free_compatible_campaign( $campaign ) ) {
            return null !== ( new Side_Cart_Recommendations( $manager ) )->find_available_product( $product_id, $campaign_id );
        }

        /**
         * Filters validation for advanced Pro-owned Smart Offer tuples.
         *
         * @param bool  $valid               Whether the tuple is valid.
         * @param array $campaign            Stored campaign.
         * @param int   $product_id          Product ID.
         * @param string $placement          Placement key.
         * @param string $recommendation_type Recommendation type.
         * @param int   $current_product_id  Current product context.
         */
        return (bool) apply_filters(
            'cartlane_smart_offers_validate_frontend_tuple',
            false,
            $campaign,
            $product_id,
            $placement,
            $recommendation_type,
            $current_product_id
        );
    }

    private function record_event( string $event_type, int $campaign_id, int $product_id, string $placement, string $recommendation_type, array $meta = [], float $revenue = 0.0 ): bool {
        if ( ! class_exists( Recorder::class ) ) {
            return false;
        }

        $placement           = sanitize_key( $placement );
        $recommendation_type = sanitize_key( $recommendation_type );

        if ( in_array( $event_type, [ 'recommendation_impression', 'recommendation_click' ], true ) ) {
            $session_id = Recorder::get_session_id();
            $ttl        = 'recommendation_impression' === $event_type ? self::IMPRESSION_TTL : self::CLICK_TTL;
            $fingerprint = hash( 'sha256', implode( '|', [ $event_type, $session_id, $campaign_id, $product_id, $placement, $recommendation_type ] ) );
            if ( ! $this->claim_event( $event_type, $fingerprint, $ttl ) ) {
                return false;
            }
            $meta['analytics_session_id'] = $session_id;
            $meta['event_key']            = 'recommendation:' . $fingerprint;
        }

        $payload = [
            'campaign_id'         => $campaign_id,
            'product_id'          => $product_id,
            'placement'           => $placement,
            'recommendation_type' => $recommendation_type,
            'revenue'             => max( 0, Currency::normalize_amount( $revenue ) ),
            'currency'            => Currency::code( (string) ( $meta['currency'] ?? '' ) ),
        ];

        foreach ( $meta as $key => $value ) {
            $key = sanitize_key( (string) $key );
            if ( '' === $key ) {
                continue;
            }
            if ( is_bool( $value ) || is_numeric( $value ) ) {
                $payload[ $key ] = $value;
            } else {
                $payload[ $key ] = sanitize_text_field( (string) $value );
            }
        }

        return Recorder::record( $event_type, $payload );
    }

    private function claim_event( string $event_type, string $fingerprint, int $ttl ): bool {
        $cache_key = 'cartlane_recommendation_' . sanitize_key( $event_type ) . '_' . substr( $fingerprint, 0, 40 );
        if ( isset( self::$recorded_events[ $cache_key ] ) ) {
            return false;
        }

        $expires_after = time() - max( 1, $ttl );
        $session       = function_exists( 'WC' ) && WC() && isset( WC()->session ) ? WC()->session : null;
        if ( is_object( $session ) && method_exists( $session, 'get' ) && method_exists( $session, 'set' ) ) {
            if ( absint( $session->get( $cache_key ) ) > $expires_after ) {
                return false;
            }
            $session->set( $cache_key, time() );
        } else {
            if ( absint( get_transient( $cache_key ) ) > $expires_after ) {
                return false;
            }
            set_transient( $cache_key, time(), max( 1, $ttl ) );
        }

        self::$recorded_events[ $cache_key ] = true;
        return true;
    }
}
