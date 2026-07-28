<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

/**
 * Builds privacy-aware operational context for a single analytics event.
 */
final class Analytics_Event_Context {

    public function get( int $event_id ): array|\WP_Error {
        global $wpdb;

        $cached = Analytics_Context_Cache::get( $event_id );
        if ( false !== $cached ) {
            return $cached;
        }

        $event = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, event_type, funnel_id, order_id, session_id, user_id, revenue, meta, created_at
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE id = %d",
                $event_id
            ),
            ARRAY_A
        );

        if ( ! is_array( $event ) ) {
            return new \WP_Error(
                'cartlane_analytics_event_not_found',
                cartlane_i18n_text( 'Analytics event not found.', 'cartlane' ),
                [ 'status' => 404 ]
            );
        }

        $meta     = $this->decode_meta( $event['meta'] ?? '' );
        $order_id = absint( $event['order_id'] ?? $meta['order_id'] ?? 0 );
        $order    = $order_id > 0 && function_exists( 'wc_get_order' ) ? wc_get_order( $order_id ) : false;

        $journey  = ( new Journey_Provider() )->get( $event );
        $customer = $this->customer_context( $event, $order );
        $context = [
            'event_id' => $event_id,
            'customer' => $customer,
            'order'    => $this->order_context( $order ),
            'offer'    => $this->offer_context( $event, $meta ),
            'journey'  => $journey,
            'session'  => ( new Session_Provider() )->get( $event, $journey ),
            'actions'  => $this->actions( $event, $meta, $order, $customer ),
        ];

        $context['investigation'] = ( new Investigation_Provider() )->get( $event, $meta, $context );
        Analytics_Context_Cache::set( $event_id, $context );
        return $context;
    }

    private function customer_context( array $event, $order ): array {
        $user_id = absint( $event['user_id'] ?? 0 );
        $email   = '';
        $phone   = '';
        $name    = '';
        $city    = '';
        $country = '';

        if ( $order && is_callable( [ $order, 'get_customer_id' ] ) ) {
            $order_user_id = absint( $order->get_customer_id() );
            $user_id       = $order_user_id > 0 ? $order_user_id : $user_id;
            $email         = (string) $order->get_billing_email();
            $phone         = (string) $order->get_billing_phone();
            $name          = trim( (string) $order->get_formatted_billing_full_name() );
            $city          = (string) $order->get_billing_city();
            $country       = (string) $order->get_billing_country();
        }

        $user = $user_id > 0 && function_exists( 'get_user_by' ) ? get_user_by( 'id', $user_id ) : false;
        if ( $user ) {
            $email = '' !== $email ? $email : (string) $user->user_email;
            $name  = '' !== $name ? $name : (string) $user->display_name;
        }

        if ( '' === $name && '' === $email && 0 === $user_id ) {
            return [
                'available' => false,
                'type'      => 'anonymous',
                'label'     => cartlane_i18n_text( 'Anonymous visitor', 'cartlane' ),
            ];
        }

        $orders_count = $user_id > 0 && function_exists( 'wc_get_customer_order_count' )
            ? (int) wc_get_customer_order_count( $user_id )
            : 0;
        $total_spent = $user_id > 0 && function_exists( 'wc_get_customer_total_spent' )
            ? (float) wc_get_customer_total_spent( $user_id )
            : 0.0;

        return [
            'available'     => true,
            'type'          => $user_id > 0 ? 'registered' : 'guest',
            'label'         => $user_id > 0 ? cartlane_i18n_text( 'Registered customer', 'cartlane' ) : cartlane_i18n_text( 'Guest customer', 'cartlane' ),
            'user_id'       => $user_id,
            'name'          => '' !== $name ? $name : cartlane_i18n_text( 'Customer', 'cartlane' ),
            'email'         => $this->mask_email( $email ),
            'phone'         => $this->mask_phone( $phone ),
            'location'      => $this->location_label( $city, $country ),
            'orders_count'  => $orders_count,
            'total_spent'   => $total_spent,
            'average_order' => $orders_count > 0 ? round( $total_spent / $orders_count, 2 ) : 0.0,
            'segment'       => $orders_count > 1 ? cartlane_i18n_text( 'Returning customer', 'cartlane' ) : cartlane_i18n_text( 'First-time customer', 'cartlane' ),
        ];
    }

    private function order_context( $order ): array {
        if ( ! $order ) {
            return [ 'available' => false ];
        }

        $items = [];
        foreach ( $order->get_items() as $item ) {
            $items[] = [
                'name'         => (string) $item->get_name(),
                'product_id'   => (int) $item->get_product_id(),
                'variation_id' => (int) $item->get_variation_id(),
                'quantity'     => (int) $item->get_quantity(),
                'total'        => (float) $item->get_total(),
            ];
        }

        return [
            'available'            => true,
            'id'                   => (int) $order->get_id(),
            'number'               => (string) $order->get_order_number(),
            'status'               => (string) $order->get_status(),
            'status_label'         => function_exists( 'wc_get_order_status_name' ) ? wc_get_order_status_name( $order->get_status() ) : (string) $order->get_status(),
            'currency'             => (string) $order->get_currency(),
            'total'                => (float) $order->get_total(),
            'subtotal'             => (float) $order->get_subtotal(),
            'shipping_total'       => (float) $order->get_shipping_total(),
            'discount_total'       => (float) $order->get_discount_total(),
            'payment_method'       => (string) $order->get_payment_method(),
            'payment_method_title' => (string) $order->get_payment_method_title(),
            'coupon_codes'         => array_values( array_map( 'strval', $order->get_coupon_codes() ) ),
            'items'                => $items,
        ];
    }

    private function offer_context( array $event, array $meta ): array {
        global $wpdb;

        $definitions = [
            'order_bump' => [
                'id'    => absint( $meta['bump_id'] ?? 0 ),
                'table' => $wpdb->prefix . 'wcf_order_bumps',
                'route' => '/order-bumps/%d',
            ],
            'upsell' => [
                'id'    => absint( $meta['upsell_id'] ?? $meta['offer_id'] ?? 0 ),
                'table' => $wpdb->prefix . 'wcf_upsell_offers',
                'route' => '/upsells',
            ],
            'recommendation' => [
                'id'    => absint( $meta['recommendation_id'] ?? $meta['campaign_id'] ?? 0 ),
                'table' => $wpdb->prefix . 'wcf_recommendation_campaigns',
                'route' => '/recommendations',
            ],
            'funnel' => [
                'id'    => absint( $event['funnel_id'] ?? $meta['funnel_id'] ?? 0 ),
                'table' => $wpdb->prefix . 'wcf_funnels',
                'route' => '/funnels/%d',
            ],
        ];

        foreach ( $definitions as $type => $definition ) {
            if ( $definition['id'] <= 0 ) {
                continue;
            }

            $record = $wpdb->get_row(
                $wpdb->prepare(
                    'SELECT id, title, status FROM %i WHERE id = %d',
                    $definition['table'],
                    $definition['id']
                ),
                ARRAY_A
            );

            if ( is_array( $record ) && ! empty( $record['title'] ) ) {
                $record_title = (string) $record['title'];
            } else {
                // translators: %d is the related CartLane record ID.
                $record_title = sprintf( cartlane_i18n_text( 'Record #%d', 'cartlane' ), absint( $definition['id'] ) );
            }

            return [
                'available' => true,
                'type'      => $type,
                'id'        => $definition['id'],
                'title'     => $record_title,
                'status'    => is_array( $record ) ? (string) ( $record['status'] ?? '' ) : '',
                'route'     => false !== strpos( $definition['route'], '%d' ) ? sprintf( $definition['route'], $definition['id'] ) : $definition['route'],
                'outcome'   => $this->event_outcome( (string) ( $event['event_type'] ?? '' ) ),
            ];
        }

        return [ 'available' => false ];
    }

    private function actions( array $event, array $meta, $order, array $customer ): array {
        $actions = [];
        if ( $order ) {
            $order_url = $this->order_edit_url( $order );
            if ( '' !== $order_url ) {
                $actions[] = [
                    'key'   => 'order',
                    'label' => cartlane_i18n_text( 'Open order', 'cartlane' ),
                    'url'   => $order_url,
                ];
            }
        }

        $user_id = absint( $customer['user_id'] ?? $event['user_id'] ?? 0 );
        if ( $user_id > 0 ) {
            $actions[] = [
                'key'   => 'customer',
                'label' => cartlane_i18n_text( 'Open customer', 'cartlane' ),
                'url'   => admin_url( 'user-edit.php?user_id=' . $user_id ),
            ];
        }

        $product_id = absint( $meta['product_id'] ?? $meta['variation_id'] ?? 0 );
        if ( $product_id > 0 ) {
            $actions[] = [
                'key'   => 'product',
                'label' => cartlane_i18n_text( 'Open product', 'cartlane' ),
                'url'   => admin_url( 'post.php?post=' . $product_id . '&action=edit' ),
            ];
        }

        return $actions;
    }

    private function order_edit_url( $order ): string {
        if ( ! is_object( $order ) || ! is_callable( [ $order, 'get_edit_order_url' ] ) ) {
            return '';
        }

        return esc_url_raw( (string) $order->get_edit_order_url() );
    }

    private function event_outcome( string $event_type ): string {
        if ( str_contains( $event_type, 'accepted' ) || str_contains( $event_type, 'converted' ) || str_contains( $event_type, 'revenue' ) ) {
            return 'converted';
        }
        if ( str_contains( $event_type, 'rejected' ) || str_contains( $event_type, 'declined' ) || str_contains( $event_type, 'failed' ) ) {
            return 'rejected';
        }
        if ( str_contains( $event_type, 'view' ) || str_contains( $event_type, 'impression' ) ) {
            return 'viewed';
        }
        return 'recorded';
    }

    private function decode_meta( mixed $meta ): array {
        if ( is_array( $meta ) ) {
            return $meta;
        }

        $decoded = json_decode( (string) $meta, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    private function mask_email( string $email ): string {
        if ( '' === $email || false === strpos( $email, '@' ) ) {
            return '';
        }

        [ $local, $domain ] = explode( '@', $email, 2 );
        $visible = substr( $local, 0, min( 2, strlen( $local ) ) );
        return $visible . str_repeat( '•', max( 3, strlen( $local ) - strlen( $visible ) ) ) . '@' . $domain;
    }

    private function mask_phone( string $phone ): string {
        $digits = preg_replace( '/\D+/', '', $phone );
        if ( ! is_string( $digits ) || strlen( $digits ) < 5 ) {
            return '';
        }

        return substr( $digits, 0, 4 ) . str_repeat( '•', max( 4, strlen( $digits ) - 8 ) ) . substr( $digits, -4 );
    }

    private function location_label( string $city, string $country ): string {
        $country_name = $country;
        if ( '' !== $country && function_exists( 'WC' ) && WC() && isset( WC()->countries ) ) {
            $countries    = WC()->countries->get_countries();
            $country_name = (string) ( $countries[ $country ] ?? $country );
        }

        return implode( ', ', array_filter( [ $city, $country_name ] ) );
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
