<?php
namespace CartLane\Modules\Checkout;

defined( 'ABSPATH' ) || exit;

class Blocks_Context {

    public function data(): array {
        $enabled = 'yes' === get_option( 'cartlane_checkout_optimized', 'yes' );

        return [
            'enabled'       => $enabled,
            'trustBadges'   => $enabled ? $this->trust_badges() : [],
            'countdown'     => $enabled ? $this->countdown() : [ 'enabled' => false ],
            'stockScarcity'  => $enabled ? $this->stock_scarcity() : [],
            'bumps'          => $this->order_bumps(),
            'checkoutAddons' => [],
            'i18n'           => [
                'trustSignalsLabel'   => cartlane_i18n_text( 'CartLane trust signals', 'cartlane' ),
                'stockNoticesLabel'   => cartlane_i18n_text( 'Low stock notices', 'cartlane' ),
                'checkoutOffersLabel' => cartlane_i18n_text( 'Checkout offers', 'cartlane' ),
                'checkoutAddonsLabel' => cartlane_i18n_text( 'Checkout add-ons', 'cartlane' ),
                'stockRemaining'      => cartlane_i18n_text( 'Only %d left in stock.', 'cartlane' ),
                'addToOrder'          => cartlane_i18n_text( 'Add %s to order', 'cartlane' ),
                'removeFromOrder'     => cartlane_i18n_text( 'Remove %s from order', 'cartlane' ),
                'added'               => cartlane_i18n_text( 'Offer added.', 'cartlane' ),
                'removed'             => cartlane_i18n_text( 'Offer removed.', 'cartlane' ),
                'error'               => cartlane_i18n_text( 'Could not update offer.', 'cartlane' ),
            ],
        ];
    }

    private function trust_badges(): array {
        if ( 'yes' !== get_option( 'cartlane_checkout_trust_badges', 'yes' ) ) {
            return [];
        }

        $selected = get_option( 'cartlane_checkout_trust_items', [ 'secure', 'ssl', 'payment' ] );
        if ( ! is_array( $selected ) ) {
            $selected = [ 'secure', 'ssl', 'payment' ];
        }

        $catalog = [
            'secure'  => [ 'icon' => 'lock', 'text' => cartlane_i18n_text( 'Secure Checkout', 'cartlane' ) ],
            'ssl'     => [ 'icon' => 'shield', 'text' => cartlane_i18n_text( 'SSL Encrypted', 'cartlane' ) ],
            'payment' => [ 'icon' => 'star', 'text' => cartlane_i18n_text( 'Protected Payment', 'cartlane' ) ],
            'returns' => [ 'icon' => 'return', 'text' => cartlane_i18n_text( 'Returns Policy', 'cartlane' ) ],
        ];

        $badges = [];
        foreach ( $selected as $key ) {
            $key = sanitize_key( (string) $key );
            if ( isset( $catalog[ $key ] ) ) {
                $badges[] = [
                    'key'  => $key,
                    'icon' => $catalog[ $key ]['icon'],
                    'text' => $catalog[ $key ]['text'],
                ];
            }
        }

        return apply_filters( 'cartlane_blocks_checkout_trust_badges', $badges );
    }

    private function countdown(): array {
        if ( 'yes' !== get_option( 'cartlane_checkout_countdown', 'no' ) ) {
            return [ 'enabled' => false ];
        }

        return [
            'enabled' => true,
            'minutes' => max( 1, min( 120, (int) get_option( 'cartlane_checkout_countdown_mins', 15 ) ) ),
            'label'   => cartlane_i18n_text( 'Complete your order in', 'cartlane' ),
        ];
    }

    private function stock_scarcity(): array {
        if ( 'yes' !== get_option( 'cartlane_checkout_stock_scarcity', 'yes' ) || ! function_exists( 'WC' ) || ! WC() || ! WC()->cart ) {
            return [];
        }

        $threshold = min( 50, max( 1, (int) get_option( 'cartlane_checkout_stock_threshold', 5 ) ) );
        $rows      = [];

        foreach ( WC()->cart->get_cart() as $key => $item ) {
            $product = $item['data'] ?? null;
            if ( ! is_object( $product ) || ! method_exists( $product, 'managing_stock' ) || ! $product->managing_stock() ) {
                continue;
            }

            $stock = method_exists( $product, 'get_stock_quantity' ) ? $product->get_stock_quantity() : null;
            if ( null !== $stock && $stock <= $threshold && $stock > 0 ) {
                $rows[] = [
                    'key'         => sanitize_key( (string) $key ),
                    'productName' => method_exists( $product, 'get_name' ) ? $product->get_name() : cartlane_i18n_text( 'Product', 'cartlane' ),
                    'stock'       => (int) $stock,
                ];
            }
        }

        return $rows;
    }

    private function order_bumps(): array {
        if ( ! class_exists( \CartLane\Modules\OrderBump\Order_Bump::class ) || ! function_exists( 'WC' ) || ! WC() || ! WC()->cart ) {
            return [];
        }

        $module = new \CartLane\Modules\OrderBump\Order_Bump( false );
        $bumps  = [];

        foreach ( $module->get_active_bumps_for_cart() as $bump ) {
            $cart_product = $module->resolve_bump_cart_product( $bump );
            if ( null === $cart_product ) {
                continue;
            }

            $product  = $cart_product['product'];
            $settings = json_decode( (string) ( $bump->display_settings ?? '' ), true );
            $settings = is_array( $settings ) ? $settings : [];
            $presentation = \CartLane\Modules\OrderBump\Presentation::normalize(
                $settings,
                (string) ( $bump->template ?? 'classic' ),
                'yes' === get_option( 'cartlane_checkout_countdown', 'no' ),
                (int) get_option( 'cartlane_checkout_countdown_mins', 15 )
            );

            $price_text = '';
            if ( method_exists( $product, 'get_price' ) ) {
                $price_text = html_entity_decode(
                    wp_strip_all_tags( wc_price( $product->get_price() ) ),
                    ENT_QUOTES | ENT_HTML5,
                    'UTF-8'
                );
            }

            $image_url = '';
            $image_id  = method_exists( $product, 'get_image_id' ) ? absint( $product->get_image_id() ) : 0;
            if ( $image_id ) {
                $image_url = (string) wp_get_attachment_image_url( $image_id, 'woocommerce_thumbnail' );
            } elseif ( function_exists( 'wc_placeholder_img_src' ) ) {
                $image_url = (string) wc_placeholder_img_src( 'woocommerce_thumbnail' );
            }

            $bumps[] = [
                'id'           => (int) $bump->id,
                'productId'    => (int) $cart_product['product_id'],
                'title'        => $presentation['headline'],
                'productName'  => method_exists( $product, 'get_name' ) ? sanitize_text_field( $product->get_name() ) : '',
                'priceText'    => sanitize_text_field( $price_text ),
                'imageUrl'     => esc_url_raw( $image_url ),
                'template'     => $presentation['template'],
                'headline'     => $presentation['headline'],
                'description'  => $presentation['description'],
                'badgeText'    => $presentation['badgeText'],
                'ctaText'      => $presentation['ctaText'],
                'displayOrder' => $presentation['displayOrder'],
                'timer'        => $presentation['timer'],
                'selected'     => $this->bump_is_selected( (int) $bump->id ),
            ];
        }

        return $bumps;
    }

    private function bump_is_selected( int $bump_id ): bool {
        if ( $bump_id <= 0 || ! function_exists( 'WC' ) || ! WC() || ! WC()->cart ) {
            return false;
        }

        foreach ( WC()->cart->get_cart() as $item ) {
            if ( $bump_id === absint( $item['cartlane_bump_id'] ?? 0 ) ) {
                return true;
            }
        }

        return false;
    }
}
