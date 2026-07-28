<?php
namespace CartLane\Modules\SideCart;

defined( 'ABSPATH' ) || exit;

class Side_Cart {

    public function __construct() {
        if ( 'yes' !== get_option( 'cartlane_side_cart_enabled', 'yes' ) ) {
            return;
        }

        // Render cart drawer in footer
        add_action( 'wp_footer', [ $this, 'render_cart_drawer' ] );

        // WC fragments (updates cart count on add-to-cart)
        add_filter( 'woocommerce_add_to_cart_fragments', [ $this, 'update_cart_fragments' ] );

        // Open side cart on add to cart (redirect override)
        add_filter( 'woocommerce_add_to_cart_redirect', [ $this, 'maybe_prevent_redirect' ], 99 );

        // AJAX handlers
        $ajax_actions = [
            'cartlane_get_cart'      => 'ajax_get_cart',
            'cartlane_update_item'   => 'ajax_update_item',
            'cartlane_remove_item'   => 'ajax_remove_item',
            'cartlane_apply_coupon'  => 'ajax_apply_coupon',
            'cartlane_remove_coupon'      => 'ajax_remove_coupon',
            'cartlane_add_recommendation' => 'ajax_add_recommendation',
        ];

        foreach ( $ajax_actions as $action => $method ) {
            add_action( "wp_ajax_{$action}",        [ $this, $method ] );
            add_action( "wp_ajax_nopriv_{$action}", [ $this, $method ] );
        }
    }

    public function render_cart_drawer(): void {
        if ( ! $this->should_render_cart_drawer() ) {
            return;
        }
        require_once CARTLANE_PATH . 'templates/cart/side-cart.php';
    }

    private function should_render_cart_drawer(): bool {
        $allowed = cartlane_is_side_cart_frontend_context();

        /**
         * Filters whether the side-cart drawer should render on the current frontend request.
         *
         * @param bool $allowed Whether the current public frontend request is an allowed side-cart drawer context.
         */
        return (bool) apply_filters( 'cartlane_render_side_cart_drawer', $allowed );
    }

    public function update_cart_fragments( array $fragments ): array {
        ob_start();
        $this->render_cart_items_html();
        $fragments['.cartlane-cart-items']  = ob_get_clean();
        $fragments['.cartlane-cart-count']  = '<span class="cartlane-cart-count">' . esc_html( (string) WC()->cart->get_cart_contents_count() ) . '</span>';
        $fragments['.cartlane-cart-total']  = '<span class="cartlane-cart-total">' . wp_kses_post( WC()->cart->get_cart_total() ) . '</span>';
        return $fragments;
    }

    public function maybe_prevent_redirect( string $url ): string {
        // Keep on page, JS will open drawer
        if ( ! isset( $_REQUEST['cartlane_ajax'] ) ) {
            return $url;
        }

        $nonce = '';
        if ( isset( $_REQUEST['cartlane_nonce'] ) ) {
            $nonce = sanitize_text_field( wp_unslash( $_REQUEST['cartlane_nonce'] ) );
        } elseif ( isset( $_REQUEST['nonce'] ) ) {
            $nonce = sanitize_text_field( wp_unslash( $_REQUEST['nonce'] ) );
        } elseif ( isset( $_REQUEST['_wpnonce'] ) ) {
            $nonce = sanitize_text_field( wp_unslash( $_REQUEST['_wpnonce'] ) );
        }

        if ( empty( $nonce ) || ! \wp_verify_nonce( (string) $nonce, 'cartlane_cart_nonce' ) ) {
            return $url;
        }

        $cartlane_ajax = sanitize_text_field( wp_unslash( $_REQUEST['cartlane_ajax'] ) );
        if ( '' === $cartlane_ajax ) {
            return $url;
        }

        return '';
    }

    // ── AJAX Handlers ────────────────────────────────────────────────────────

    public function ajax_get_cart(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        WC()->cart->calculate_totals();
        wp_send_json_success( $this->get_cart_data() );
    }

    public function ajax_update_item(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        $cart_item_key = sanitize_text_field( wp_unslash( $_POST['cart_item_key'] ?? '' ) );
        $quantity      = absint( $_POST['quantity'] ?? 0 );

        if ( empty( $cart_item_key ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid cart item.', 'cartlane' ), 400 );
        }

        if ( ! $this->cart_item_exists( $cart_item_key ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid cart item.', 'cartlane' ), 400 );
        }

        if ( $quantity === 0 ) {
            WC()->cart->remove_cart_item( $cart_item_key );
        } else {
            WC()->cart->set_quantity( $cart_item_key, $quantity, true );
        }

        WC()->cart->calculate_totals();
        wp_send_json_success( $this->get_cart_data() );
    }

    public function ajax_remove_item(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        $cart_item_key = sanitize_text_field( wp_unslash( $_POST['cart_item_key'] ?? '' ) );

        if ( empty( $cart_item_key ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid cart item.', 'cartlane' ), 400 );
        }

        if ( ! $this->cart_item_exists( $cart_item_key ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid cart item.', 'cartlane' ), 400 );
        }

        WC()->cart->remove_cart_item( $cart_item_key );
        WC()->cart->calculate_totals();

        wp_send_json_success( $this->get_cart_data() );
    }

    public function ajax_apply_coupon(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        $coupon_code = isset( $_POST['coupon_code'] )
            ? sanitize_text_field( wp_unslash( $_POST['coupon_code'] ) )
            : '';
        $coupon_code = wc_format_coupon_code( $coupon_code );

        if ( empty( $coupon_code ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Please enter a coupon code.', 'cartlane' ), 400 );
        }

        // Clear existing notices
        wc_clear_notices();

        $result = WC()->cart->apply_coupon( $coupon_code );

        if ( $result ) {
            WC()->cart->calculate_totals();
            wp_send_json_success( array_merge(
                $this->get_cart_data(),
                [ 'message' => cartlane_i18n_text( 'Coupon applied successfully!', 'cartlane' ) ]
            ) );
        } else {
            $notices = wc_get_notices( 'error' );
            $message = ! empty( $notices ) ? $notices[0]['notice'] : cartlane_i18n_text( 'Invalid coupon code.', 'cartlane' );
            $plain_message = html_entity_decode( wp_strip_all_tags( (string) $message ), ENT_QUOTES, 'UTF-8' );
            wp_send_json_error( $plain_message, 400 );
        }
    }

    public function ajax_remove_coupon(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        $coupon_code = isset( $_POST['coupon_code'] )
            ? sanitize_text_field( wp_unslash( $_POST['coupon_code'] ) )
            : '';
        $coupon_code = wc_format_coupon_code( $coupon_code );

        if ( empty( $coupon_code ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid coupon code.', 'cartlane' ), 400 );
        }

        if ( ! WC()->cart->has_discount( $coupon_code ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Coupon is not applied to this cart.', 'cartlane' ), 400 );
        }

        $removed = WC()->cart->remove_coupon( $coupon_code );

        if ( ! $removed ) {
            wp_send_json_error( cartlane_i18n_text( 'Could not remove coupon.', 'cartlane' ), 400 );
        }

        WC()->cart->calculate_totals();

        wp_send_json_success( $this->get_cart_data() );
    }

    public function ajax_add_recommendation(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        $product_id  = absint( $_POST['product_id'] ?? 0 );
        $campaign_id = absint( $_POST['campaign_id'] ?? 0 );
        if ( $product_id <= 0 ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid recommended product.', 'cartlane' ), 400 );
        }

        /**
         * Filters a requested Side Cart recommendation before it is added.
         *
         * Premium extensions may return the canonical recommendation payload.
         * CartLane Free does not own or load recommendation implementation code.
         *
         * @param array|null $recommended Recommended product payload or null.
         * @param int        $product_id   Requested product ID.
         * @param int        $campaign_id  Requested recommendation campaign ID.
         */
        $recommended = apply_filters(
            'cartlane_side_cart_recommendation_product',
            null,
            $product_id,
            $campaign_id
        );
        if ( ! is_array( $recommended ) || $product_id !== absint( $recommended['id'] ?? 0 ) ) {
            wp_send_json_error( cartlane_i18n_text( 'This recommendation is no longer available.', 'cartlane' ), 400 );
        }

        $campaign_id = absint( $recommended['campaign_id'] ?? $campaign_id );
        $cart_item_key = WC()->cart->add_to_cart(
            $product_id,
            1,
            0,
            [],
            [
                'cartlane_recommendation_campaign_id' => $campaign_id,
                'cartlane_recommendation_type'        => 'cart_recommendation',
                'cartlane_recommendation_placement'   => 'side_cart',
            ]
        );
        if ( ! $cart_item_key ) {
            wp_send_json_error( cartlane_i18n_text( 'Could not add recommended product to cart.', 'cartlane' ), 500 );
        }

        /**
         * Fires after a Side Cart recommendation is accepted and added.
         *
         * @param int   $campaign_id Recommendation campaign ID.
         * @param int   $product_id  Accepted product ID.
         * @param array $meta        Acceptance metadata.
         */
        do_action(
            'cartlane_side_cart_recommendation_accepted',
            $campaign_id,
            $product_id,
            [ 'cart_item_key' => (string) $cart_item_key ]
        );

        WC()->cart->calculate_totals();

        wp_send_json_success(
            array_merge(
                $this->get_cart_data(),
                [ 'message' => cartlane_i18n_text( 'Recommended product added to cart.', 'cartlane' ) ]
            )
        );
    }

    // ── Data Builders ─────────────────────────────────────────────────────────

    public function get_cart_data(): array {
        $cart        = WC()->cart;
        $items       = [];
        $free_goal   = (float) get_option( 'cartlane_side_cart_free_shipping', 0 );
        $cart_total  = (float) $cart->get_cart_contents_total();
        $shipping_total = (float) $cart->get_shipping_total();

        foreach ( $cart->get_cart() as $key => $item ) {
            $product = $item['data'];
            if ( ! $product ) {
                continue;
            }

            $image_id  = $product->get_image_id();
            $image_url = $image_id
                ? wp_get_attachment_image_url( $image_id, 'thumbnail' )
                : wc_placeholder_img_src( 'thumbnail' );

            $quantity      = (float) $item['quantity'];
            $line_subtotal = isset( $item['line_subtotal'] )
                ? (float) $item['line_subtotal']
                : (float) $product->get_price() * $quantity;
            $line_total    = isset( $item['line_total'] )
                ? (float) $item['line_total']
                : $line_subtotal;
            $regular_price = $this->get_product_regular_price( $product );
            $price_value   = (float) $product->get_price();
            $is_on_sale    = $regular_price > 0 && $price_value > 0 && $regular_price > $price_value;

            $items[] = [
                'key'                    => $key,
                'product_id'             => $item['product_id'],
                'variation_id'           => $item['variation_id'] ?? 0,
                'name'                   => $this->get_cart_item_display_name( $product, $item ),
                'full_name'              => $product->get_name(),
                'image'                  => $image_url,
                'price_value'            => $price_value,
                'regular_price_value'    => $regular_price,
                'is_on_sale'             => $is_on_sale,
                'line_total_value'       => $line_subtotal,
                'line_subtotal_value'    => $line_subtotal,
                'line_discounted_value'  => $line_total,
                'line_discount_value'    => (float) max( 0.0, $line_subtotal - $line_total ),
                'line_regular_value'     => $is_on_sale ? $regular_price * $quantity : 0,
                'quantity'               => $item['quantity'],
                'max_qty'                => $product->get_manage_stock() ? $product->get_stock_quantity() : 99,
                'permalink'              => get_permalink( $item['product_id'] ),
                'variation'              => $this->format_variation_data( $item['variation'] ?? [] ),
            ];
        }

        $free_shipping_progress = $free_goal > 0
            ? min( 100, round( ( $cart_total / $free_goal ) * 100 ) )
            : 0;

        $free_shipping_remaining = $free_goal > 0
            ? max( 0, $free_goal - $cart_total )
            : 0;

        return [
            'items'                   => $items,
            'item_count'              => $cart->get_cart_contents_count(),
            'subtotal_value'          => (float) $cart->get_subtotal(),
            'total_value'             => (float) $cart->get_total( 'edit' ),
            'shipping_needed'         => (bool) $cart->needs_shipping(),
            'shipping_total_value'    => $shipping_total,
            'coupons'                 => $cart->get_applied_coupons(),
            'discount_value'          => (float) $cart->get_discount_total(),
            'free_shipping_goal'      => $free_goal,
            'free_shipping_progress'  => $free_shipping_progress,
            'free_shipping_remaining_value' => $free_shipping_remaining,
            'free_shipping_unlocked'  => $free_goal > 0 && $cart_total >= $free_goal,
            'currency'                => \CartLane\Core\Currency::meta(),
            'recommendations'         => $this->get_recommendations_data(),
        ];
    }

    private function get_recommendations_data(): array {
        /**
         * Filters Side Cart recommendation payloads supplied by extensions.
         *
         * @param array $recommendations Recommendation payloads.
         * @param int   $limit           Maximum requested recommendations.
         */
        $recommendations = apply_filters( 'cartlane_side_cart_recommendations', [], 3 );

        return is_array( $recommendations ) ? array_values( $recommendations ) : [];
    }

    private function get_cart_item_display_name( \WC_Product $product, array $item ): string {
        $name = $product->get_name();

        if ( empty( $item['variation_id'] ) || empty( $item['product_id'] ) || ! function_exists( 'wc_get_product' ) ) {
            return $name;
        }

        $parent_product = wc_get_product( (int) $item['product_id'] );
        if ( $parent_product instanceof \WC_Product && '' !== trim( (string) $parent_product->get_name() ) ) {
            return $parent_product->get_name();
        }

        return $name;
    }

    private function get_product_regular_price( \WC_Product $product ): float {
        if ( ! method_exists( $product, 'get_regular_price' ) ) {
            return 0.0;
        }

        return (float) $product->get_regular_price();
    }

    private function format_variation_value( string $taxonomy, mixed $value ): string {
        $formatted_value = trim( (string) $value );

        if ( '' === $formatted_value ) {
            return '';
        }

        if ( function_exists( 'taxonomy_exists' ) && taxonomy_exists( $taxonomy ) && function_exists( 'get_term_by' ) ) {
            $term = get_term_by( 'slug', $formatted_value, $taxonomy );
            if ( $term && ! is_wp_error( $term ) && isset( $term->name ) ) {
                $formatted_value = (string) $term->name;
            }
        }

        return $formatted_value;
    }

    private function format_variation_data( array $variation ): array {
        $formatted = [];
        foreach ( $variation as $key => $value ) {
            $taxonomy = str_replace( 'attribute_', '', $key );
            $label    = wc_attribute_label( $taxonomy );
            $formatted_value = $this->format_variation_value( $taxonomy, $value );
            if ( '' === $formatted_value ) {
                continue;
            }

            $formatted[] = [ 'label' => $label, 'value' => $formatted_value ];
        }
        return $formatted;
    }

    private function cart_item_exists( string $cart_item_key ): bool {
        $cart_item = WC()->cart ? WC()->cart->get_cart_item( $cart_item_key ) : null;
        return is_array( $cart_item ) && ! empty( $cart_item );
    }

    private function render_cart_items_html(): void {
        // Used for WC fragments - outputs cart item list
        echo '<div class="cartlane-cart-items">';
        foreach ( WC()->cart->get_cart() as $key => $item ) {
            $product = $item['data'];
            if ( $product ) {
                echo '<div class="cartlane-cart-item" data-key="' . esc_attr( $key ) . '">';
                echo esc_html( $product->get_name() );
                echo '</div>';
            }
        }
        echo '</div>';
    }
}
