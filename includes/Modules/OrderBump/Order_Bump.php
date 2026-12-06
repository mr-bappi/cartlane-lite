<?php
namespace CartLane\Modules\OrderBump;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

class Order_Bump {
    private const FREE_TEMPLATES = [ 'classic', 'minimal' ];
    private const ALL_TEMPLATES = [ 'classic', 'minimal', 'highlight' ];
    private const DEFAULT_DISPLAY_ORDER = [ 'headline', 'product_summary', 'timer', 'description', 'cta_button' ];
    private const SELECT_COLUMNS = 'id, title, product_id, condition_type, condition_value, display_settings, template, status, priority, created_at';

    /** @var array<int, bool> */
    private array $tracked_conversion_orders = [];

    /** @var array<int, bool> */
    private array $tracked_impressions = [];

    public function __construct( bool $register_hooks = true ) {
        if ( ! $register_hooks ) {
            return;
        }

        // Render bump on checkout
        add_action( 'woocommerce_review_order_before_submit', [ $this, 'render_bump' ], 10 );

        // Handle bump add via AJAX
        add_action( 'wp_ajax_cartlane_add_bump',        [ $this, 'ajax_add_bump' ] );
        add_action( 'wp_ajax_nopriv_cartlane_add_bump', [ $this, 'ajax_add_bump' ] );

        // Remove bump if unchecked
        add_action( 'wp_ajax_cartlane_remove_bump',        [ $this, 'ajax_remove_bump' ] );
        add_action( 'wp_ajax_nopriv_cartlane_remove_bump', [ $this, 'ajax_remove_bump' ] );

        // Track bump acceptance on order create
        add_action( 'woocommerce_checkout_create_order_line_item', [ $this, 'mark_bump_item' ], 10, 4 );

        // Record conversions only from authoritative paid lifecycle hooks.
        add_action( 'woocommerce_payment_complete', [ $this, 'track_bump_conversion_by_order_id' ], 10, 1 );
        add_action( 'woocommerce_order_status_processing', [ $this, 'track_bump_conversion_by_order_id' ], 10, 1 );
        add_action( 'woocommerce_order_status_completed', [ $this, 'track_bump_conversion_by_order_id' ], 10, 1 );
    }

    public function render_bump(): void {
        $bumps = $this->get_active_bumps_for_cart();
        if ( empty( $bumps ) ) {
            return;
        }

        $max_display = max( 1, (int) apply_filters( 'cartlane_order_bump_max_display', 10 ) );
        $shown       = 0;

        foreach ( $bumps as $bump ) {
            if ( $shown >= $max_display ) {
                break;
            }

            $cart_product = $this->resolve_bump_cart_product( $bump );
            if ( null === $cart_product ) {
                continue;
            }

            $product                 = $cart_product['product'];
            $cartlane_add_product_id = $cart_product['product_id'];

            $template      = $this->sanitize_template( $bump->template ?? 'classic' );
            $template_path = CARTLANE_PATH . "templates/checkout/bump-{$template}.php";

            if ( ! file_exists( $template_path ) ) {
                $template_path = CARTLANE_PATH . 'templates/checkout/bump-classic.php';
            }

            $this->track_bump_impression_once( (int) $bump->id );

            include $template_path;
            ++$shown;
        }
    }

    public function ajax_add_bump(): void {
        check_ajax_referer( 'cartlane_checkout_nonce', 'nonce' );

        $bump_id    = absint( wp_unslash( $_POST['bump_id'] ?? 0 ) );
        $product_id = absint( wp_unslash( $_POST['product_id'] ?? 0 ) );

        $result = $this->add_bump_to_cart( $bump_id, $product_id );
        if ( is_wp_error( $result ) ) {
            wp_send_json_error(
                $result->get_error_message(),
                (int) ( $result->get_error_data()['status'] ?? 400 )
            );
        }

        // Return updated totals and fragments for the frontend
        $fragments = [];
        if ( function_exists( 'woocommerce_order_review' ) ) {
            ob_start();
            woocommerce_order_review();
            $fragments['.woocommerce-checkout-review-order-table'] = ob_get_clean();
        }

        wp_send_json_success( [
            'cart_total' => WC()->cart->get_total(),
            'fragments'  => $fragments,
            'message'    => cartlane_i18n_text( 'Added to your order!', 'cartlane' ),
        ] );
    }

    public function add_bump_to_cart( int $bump_id, int $expected_product_id = 0 ): array|\WP_Error {
        if ( ! function_exists( 'WC' ) || ! WC() || ! WC()->cart ) {
            return new \WP_Error(
                'cartlane_cart_unavailable',
                cartlane_i18n_text( 'Cart is not available.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        if ( ! $bump_id ) {
            return new \WP_Error(
                'cartlane_invalid_request',
                cartlane_i18n_text( 'Invalid request.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        $bump = $this->get_bump( $bump_id );
        if ( ! $bump || 1 !== (int) $bump->status ) {
            return new \WP_Error(
                'cartlane_invalid_offer',
                cartlane_i18n_text( 'Invalid offer.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        $cart_product = $this->resolve_bump_cart_product( $bump );
        if ( null === $cart_product || ( $expected_product_id > 0 && $expected_product_id !== (int) $cart_product['product_id'] ) ) {
            return new \WP_Error(
                'cartlane_product_unavailable',
                cartlane_i18n_text( 'Product not available.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        if ( ! $this->can_add_bump_to_cart( $bump ) ) {
            return new \WP_Error(
                'cartlane_offer_unavailable',
                cartlane_i18n_text( 'This offer is no longer available for your cart.', 'cartlane' ),
                [ 'status' => 403 ]
            );
        }

        try {
            $cart_item_key = WC()->cart->add_to_cart(
                (int) $cart_product['product_id'],
                1,
                (int) $cart_product['variation_id'],
                $cart_product['variation'],
                [ 'cartlane_bump_id' => $bump_id ]
            );

            if ( ! $cart_item_key ) {
                $notices = function_exists( 'wc_get_notices' ) ? wc_get_notices( 'error' ) : [];
                $message = ! empty( $notices ) ? wp_strip_all_tags( (string) ( $notices[0]['notice'] ?? '' ) ) : cartlane_i18n_text( 'Could not add product to cart. It might require selection of options.', 'cartlane' );
                if ( function_exists( 'wc_clear_notices' ) ) {
                    wc_clear_notices();
                }

                return new \WP_Error( 'cartlane_cart_add_failed', $message, [ 'status' => 400 ] );
            }
        } catch ( \Exception $e ) {
            return new \WP_Error(
                'cartlane_cart_add_failed',
                cartlane_i18n_text( 'Could not add product to cart.', 'cartlane' ),
                [ 'status' => 500 ]
            );
        }

        $this->track_event( 'bump_accepted', $bump_id );
        $this->persist_cart();

        return [
            'cart_item_key' => (string) $cart_item_key,
            'bump_id'       => $bump_id,
            'product_id'    => (int) $cart_product['product_id'],
        ];
    }

    /**
     * @return array{product_id:int, variation_id:int, variation:array<string, string>, product:\WC_Product}|null
     */
    public function resolve_bump_cart_product( object $bump ): ?array {
        $configured_product_id = absint( $bump->product_id ?? 0 );
        if ( $configured_product_id <= 0 ) {
            return null;
        }

        $product = wc_get_product( $configured_product_id );
        if ( ! $product ) {
            return null;
        }

        if ( $product instanceof \WC_Product_Variation ) {
            if ( ! $product->is_purchasable() || ! $product->is_in_stock() ) {
                return null;
            }

            return [
                'product_id'   => (int) $product->get_parent_id(),
                'variation_id' => (int) $product->get_id(),
                'variation'    => $this->get_variation_attributes_for_cart( $product ),
                'product'      => $product,
            ];
        }

        if ( $product instanceof \WC_Product_Variable ) {
            $variation_args = $this->resolve_default_variation_for_cart( $product );
            if ( empty( $variation_args ) ) {
                return null;
            }

            $variation = wc_get_product( (int) $variation_args['variation_id'] );
            if ( ! $variation instanceof \WC_Product_Variation || ! $variation->is_purchasable() || ! $variation->is_in_stock() ) {
                return null;
            }

            return [
                'product_id'   => (int) $product->get_id(),
                'variation_id' => (int) $variation->get_id(),
                'variation'    => $variation_args['variation'],
                'product'      => $variation,
            ];
        }

        if ( ! $product->is_purchasable() || ! $product->is_in_stock() ) {
            return null;
        }

        return [
            'product_id'   => (int) $product->get_id(),
            'variation_id' => 0,
            'variation'    => [],
            'product'      => $product,
        ];
    }

    /**
     * @return array{variation_id:int, variation:array<string, string>}|array{}
     */
    private function resolve_default_variation_for_cart( \WC_Product_Variable $product ): array {
        $variation_id = 0;
        $attributes   = [];

        foreach ( $product->get_variation_attributes() as $attribute_name => $attribute_values ) {
            $default_value = $product->get_variation_default_attribute( $attribute_name );
            if ( '' !== $default_value ) {
                $attributes[ 'attribute_' . sanitize_title( (string) $attribute_name ) ] = wc_clean( (string) $default_value );
            }
        }

        if ( ! empty( $attributes ) ) {
            $data_store   = \WC_Data_Store::load( 'product' );
            $variation_id = (int) $data_store->find_matching_product_variation( $product, $attributes );
        }

        if ( $variation_id <= 0 ) {
            foreach ( $product->get_available_variations() as $variation ) {
                $candidate_id = absint( $variation['variation_id'] ?? 0 );
                if ( $candidate_id <= 0 || empty( $variation['is_purchasable'] ) || empty( $variation['is_in_stock'] ) ) {
                    continue;
                }

                $variation_id = $candidate_id;
                $attributes   = [];
                foreach ( (array) ( $variation['attributes'] ?? [] ) as $key => $value ) {
                    $attribute_name                = sanitize_key( (string) $key );
                    $attributes[ $attribute_name ] = wc_clean( (string) $value );
                }
                break;
            }
        }

        if ( $variation_id <= 0 ) {
            return [];
        }

        $variation_data = [];
        foreach ( $attributes as $attribute_name => $attribute_value ) {
            $variation_data[ sanitize_key( (string) $attribute_name ) ] = wc_clean( (string) $attribute_value );
        }

        return [
            'variation_id' => $variation_id,
            'variation'    => $variation_data,
        ];
    }

    /**
     * @return array<string, string>
     */
    private function get_variation_attributes_for_cart( \WC_Product_Variation $product ): array {
        $variation_data = [];

        foreach ( wc_get_product_variation_attributes( $product->get_id() ) as $attribute_name => $attribute_value ) {
            $variation_data[ sanitize_key( (string) $attribute_name ) ] = wc_clean( (string) $attribute_value );
        }

        return $variation_data;
    }

    public function ajax_remove_bump(): void {
        check_ajax_referer( 'cartlane_checkout_nonce', 'nonce' );

        $bump_id    = absint( wp_unslash( $_POST['bump_id'] ?? 0 ) );
        $product_id = absint( wp_unslash( $_POST['product_id'] ?? 0 ) );
        $result     = $this->remove_bump_from_cart( $bump_id, $product_id );

        if ( is_wp_error( $result ) ) {
            wp_send_json_error(
                $result->get_error_message(),
                (int) ( $result->get_error_data()['status'] ?? 400 )
            );
        }

        $fragments = [];
        if ( function_exists( 'woocommerce_order_review' ) ) {
            ob_start();
            woocommerce_order_review();
            $fragments['.woocommerce-checkout-review-order-table'] = ob_get_clean();
        }

        wp_send_json_success( [
            'cart_total' => WC()->cart->get_total(),
            'fragments'  => $fragments,
        ] );
    }

    public function remove_bump_from_cart( int $bump_id = 0, int $product_id = 0 ): array|\WP_Error {
        if ( ! function_exists( 'WC' ) || ! WC() || ! WC()->cart ) {
            return new \WP_Error(
                'cartlane_cart_unavailable',
                cartlane_i18n_text( 'Cart is not available.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        if ( $bump_id <= 0 && $product_id <= 0 ) {
            return new \WP_Error(
                'cartlane_invalid_request',
                cartlane_i18n_text( 'Invalid request.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        $removed = false;
        foreach ( WC()->cart->get_cart() as $key => $item ) {
            $item_bump_id = absint( $item['cartlane_bump_id'] ?? 0 );
            $item_product = absint( $item['product_id'] ?? 0 );

            if ( $item_bump_id <= 0 ) {
                continue;
            }
            if ( $bump_id > 0 && $item_bump_id !== $bump_id ) {
                continue;
            }
            if ( $product_id > 0 && $item_product !== $product_id ) {
                continue;
            }

            WC()->cart->remove_cart_item( $key );
            $removed = true;
            break;
        }

        if ( ! $removed ) {
            return new \WP_Error(
                'cartlane_offer_not_in_cart',
                cartlane_i18n_text( 'Offer is not in the cart.', 'cartlane' ),
                [ 'status' => 404 ]
            );
        }

        $this->persist_cart();

        return [
            'bump_id'    => $bump_id,
            'product_id' => $product_id,
        ];
    }

    private function persist_cart(): void {
        WC()->cart->calculate_totals();
        WC()->cart->maybe_set_cart_cookies();

        if ( is_object( WC()->session ) ) {
            WC()->session->set( 'cart', WC()->cart->get_cart_for_session() );
        }
    }

    // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed -- The trailing order argument is required by the WooCommerce hook contract.
    public function mark_bump_item( \WC_Order_Item_Product $item, string $cart_item_key, array $cart_item, \WC_Order $order ): void {
        if ( isset( $cart_item['cartlane_bump_id'] ) ) {
            $item->add_meta_data( '_cartlane_bump_id', (int) $cart_item['cartlane_bump_id'], true );
            $item->add_meta_data( '_cartlane_is_bump', true, true );
        }
    }

    public function track_bump_conversion( $order ): void {
        if ( is_numeric( $order ) ) {
            $this->track_bump_conversion_by_order_id( (int) $order );
            return;
        }

        if ( ! $order instanceof \WC_Order ) {
            return;
        }

        $order_id = (int) $order->get_id();
        if ( ! $this->is_authoritative_paid_order( $order ) || isset( $this->tracked_conversion_orders[ $order_id ] ) ) {
            return;
        }
        $this->tracked_conversion_orders[ $order_id ] = true;

        foreach ( $order->get_items() as $item ) {
            $bump_id = (int) $item->get_meta( '_cartlane_bump_id' );
            if ( $bump_id <= 0 || $this->has_tracked_bump_conversion( $order_id, $bump_id ) ) {
                continue;
            }

            $revenue = (float) $item->get_total() + (float) $item->get_total_tax();
            $this->track_event(
                'bump_converted',
                $bump_id,
                $order_id,
                max( 0, $revenue ),
                [
                    'order_item_id' => (int) $item->get_id(),
                    'currency'      => \CartLane\Core\Currency::order_currency( $order ),
                    'event_key'     => 'order:' . $order_id . '|bump_id:' . $bump_id,
                ]
            );
        }
    }

    public function track_bump_conversion_by_order_id( int $order_id ): void {
        if ( $order_id <= 0 ) {
            return;
        }

        $order = wc_get_order( $order_id );
        if ( ! $order instanceof \WC_Order ) {
            return;
        }

        $this->track_bump_conversion( $order );
    }

    // ── Data Methods ─────────────────────────────────────────────────────────

    public function get_active_bump_for_cart(): ?object {
        $bumps = $this->get_active_bumps_for_cart();
        return $bumps[0] ?? null;
    }

    /**
     * @return array<int, object>
     */
    public function get_active_bumps_for_cart(): array {
        $bumps = $this->get_effective_active_bumps();
        if ( empty( $bumps ) ) {
            return [];
        }

        $matched = [];
        foreach ( $bumps as $bump ) {
            if ( $this->check_condition( $bump ) && ! $this->is_already_in_cart( (int) $bump->product_id ) ) {
                $matched[] = $bump;
            }
        }

        return $matched;
    }

    /**
     * Return deterministic active records that are eligible to execute under
     * the current plan. Stored active records above a Free quota remain intact.
     *
     * @return array<int, object>
     */
    private function get_effective_active_bumps(): array {
        global $wpdb;

        $limit = cartlane_feature_active_limit( 'order_bumps' );

        // phpcs:disable WordPress.DB.PreparedSQL.NotPrepared -- SELECT_COLUMNS is a fixed internal column allowlist; status and limit remain prepared.
        if ( null !== $limit && $limit > 0 ) {
            $bumps = $wpdb->get_results(
                $wpdb->prepare(
                    "SELECT " . self::SELECT_COLUMNS . " FROM {$wpdb->prefix}wcf_order_bumps WHERE status = %d ORDER BY priority ASC, id ASC LIMIT %d",
                    1,
                    $limit
                )
            );
        } else {
            $bumps = $wpdb->get_results(
                $wpdb->prepare(
                    "SELECT " . self::SELECT_COLUMNS . " FROM {$wpdb->prefix}wcf_order_bumps WHERE status = %d ORDER BY priority ASC, id ASC",
                    1
                )
            );
        }
        // phpcs:enable WordPress.DB.PreparedSQL.NotPrepared

        return is_array( $bumps ) ? $bumps : [];
    }

    /**
     * @return array<int, int>
     */
    public function get_effective_active_ids(): array {
        return array_values( array_map( static fn ( object $bump ): int => (int) $bump->id, $this->get_effective_active_bumps() ) );
    }

    public function is_effectively_active( int $bump_id ): bool {
        if ( $bump_id <= 0 ) {
            return false;
        }

        $limit = cartlane_feature_active_limit( 'order_bumps' );
        if ( null === $limit || 0 === $limit ) {
            $bump = $this->get_bump( $bump_id );
            return null !== $bump && 1 === (int) $bump->status;
        }

        return in_array( $bump_id, $this->get_effective_active_ids(), true );
    }

    public function can_add_bump_to_cart( object $bump ): bool {
        if ( ! $this->is_effectively_active( (int) ( $bump->id ?? 0 ) ) ) {
            return false;
        }

        $cart_product = $this->resolve_bump_cart_product( $bump );
        if ( null === $cart_product ) {
            return false;
        }

        return $this->check_condition( $bump )
            && ! $this->is_already_in_cart( (int) $cart_product['product_id'] );
    }

    private function check_condition( object $bump ): bool {
        $type  = $bump->condition_type ?? 'all';
        $value = $bump->condition_value ?? '';

        switch ( $type ) {
            case 'all':
                return true;

            case 'product':
                $product_ids = array_map( 'absint', (array) json_decode( $value, true ) );
                foreach ( WC()->cart->get_cart() as $item ) {
                    if ( in_array( (int) $item['product_id'], $product_ids, true ) ) {
                        return true;
                    }
                }
                return false;

            case 'category':
                $category_ids = array_map( 'absint', (array) json_decode( $value, true ) );
                foreach ( WC()->cart->get_cart() as $item ) {
                    $terms = wp_get_post_terms( $item['product_id'], 'product_cat', [ 'fields' => 'ids' ] );
                    if ( array_intersect( $category_ids, $terms ) ) {
                        return true;
                    }
                }
                return false;

            case 'cart_total':
                $data  = json_decode( $value, true );
                $min   = (float) ( $data['min'] ?? 0 );
                $max   = (float) ( $data['max'] ?? PHP_INT_MAX );
                $total = (float) WC()->cart->get_cart_contents_total();
                return $total >= $min && $total <= $max;

            default:
                return true;
        }
    }

    private function is_already_in_cart( int $product_id ): bool {
        foreach ( WC()->cart->get_cart() as $item ) {
            if ( (int) $item['product_id'] === $product_id ) {
                return true;
            }
        }
        return false;
    }

    private function has_tracked_bump_conversion( int $order_id, int $bump_id ): bool {
        if ( $order_id <= 0 || $bump_id <= 0 ) {
            return false;
        }

        global $wpdb;
        $event_key = hash( 'sha256', 'bump_converted|order:' . $order_id . '|bump_id:' . $bump_id );

        return (bool) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE event_type = %s
                   AND event_key = %s
                 LIMIT 1",
                'bump_converted',
                $event_key
            )
        );
    }

    private function is_authoritative_paid_order( \WC_Order $order ): bool {
        $status = method_exists( $order, 'get_status' )
            ? sanitize_key( (string) $order->get_status() )
            : '';

        if ( in_array( $status, [ 'processing', 'completed' ], true ) ) {
            return true;
        }

        return method_exists( $order, 'is_paid' ) && $order->is_paid();
    }

    private function track_bump_impression_once( int $bump_id ): void {
        if ( $bump_id <= 0 || isset( $this->tracked_impressions[ $bump_id ] ) ) {
            return;
        }

        $session_key = 'cartlane_bump_impression_' . $bump_id;
        if ( function_exists( 'WC' ) && WC() && WC()->session && WC()->session->get( $session_key ) ) {
            $this->tracked_impressions[ $bump_id ] = true;
            return;
        }

        if ( $this->track_event( 'bump_impression', $bump_id ) ) {
            $this->tracked_impressions[ $bump_id ] = true;
            if ( function_exists( 'WC' ) && WC() && WC()->session ) {
                WC()->session->set( $session_key, 1 );
            }
        }
    }

    private function track_event( string $event_type, int $bump_id, int $order_id = 0, float $revenue = 0.0, array $meta = [] ): bool {
        $event_meta = array_merge(
            [
                'bump_id' => $bump_id,
                'order_id' => $order_id > 0 ? $order_id : null,
                'revenue' => max( 0, $revenue ),
            ],
            $meta
        );

        return \CartLane\Modules\Analytics\Core\Recorder::record( $event_type, $event_meta );
    }

    // Public getter for REST API / Admin
    public function get_bumps( int $limit = 100, int $offset = 0 ): array {
        global $wpdb;
        // phpcs:disable WordPress.DB.PreparedSQL.NotPrepared -- SELECT_COLUMNS is a fixed internal column allowlist; limits remain prepared.
        $bumps = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT " . self::SELECT_COLUMNS . " FROM {$wpdb->prefix}wcf_order_bumps ORDER BY priority ASC, id ASC LIMIT %d OFFSET %d",
                $limit,
                $offset
            )
        );
        // phpcs:enable WordPress.DB.PreparedSQL.NotPrepared

        return $bumps;
    }

    public function count_bumps( ?int $status = null ): int {
        global $wpdb;

        if ( null === $status ) {
            return (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_order_bumps" );
        }

        return (int) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_order_bumps WHERE status = %d",
                $status
            )
        );
    }

    public function get_bump( int $id ): ?object {
        global $wpdb;
        // phpcs:disable WordPress.DB.PreparedSQL.NotPrepared -- SELECT_COLUMNS is a fixed internal column allowlist; id remains prepared.
        $bump = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT " . self::SELECT_COLUMNS . " FROM {$wpdb->prefix}wcf_order_bumps WHERE id = %d",
                $id
            )
        );
        // phpcs:enable WordPress.DB.PreparedSQL.NotPrepared

        return $bump;
    }

    public function create_bump( array $data ): int {
        global $wpdb;
        $wpdb->insert(
            $wpdb->prefix . 'wcf_order_bumps',
            [
                'title'            => sanitize_text_field( $data['title'] ?? '' ),
                'product_id'       => absint( $data['product_id'] ?? 0 ),
                'condition_type'   => sanitize_key( $data['condition_type'] ?? 'all' ),
                'condition_value'  => wp_json_encode( $data['condition_value'] ?? null ),
                'display_settings' => wp_json_encode( $this->sanitize_display_settings( $data['display_settings'] ?? [] ) ),
                'template'         => $this->sanitize_template( $data['template'] ?? 'classic' ),
                'status'           => absint( $data['status'] ?? 1 ),
                'priority'         => absint( $data['priority'] ?? 0 ),
                'created_at'       => current_time( 'mysql', true ),
            ],
            [ '%s', '%d', '%s', '%s', '%s', '%s', '%d', '%d', '%s' ]
        );
        return (int) $wpdb->insert_id;
    }

    public function update_bump( int $id, array $data ): bool {
        global $wpdb;
        $update = [];
        $format = [];

        if ( isset( $data['title'] ) ) { $update['title'] = sanitize_text_field( $data['title'] ); $format[] = '%s'; }
        if ( isset( $data['product_id'] ) ) { $update['product_id'] = absint( $data['product_id'] ); $format[] = '%d'; }
        if ( isset( $data['condition_type'] ) ) { $update['condition_type'] = sanitize_key( $data['condition_type'] ); $format[] = '%s'; }
        if ( isset( $data['condition_value'] ) ) { $update['condition_value'] = wp_json_encode( $data['condition_value'] ); $format[] = '%s'; }
        if ( isset( $data['display_settings'] ) ) { $update['display_settings'] = wp_json_encode( $this->sanitize_display_settings( $data['display_settings'] ) ); $format[] = '%s'; }
        if ( isset( $data['template'] ) ) { $update['template'] = $this->sanitize_template( $data['template'] ); $format[] = '%s'; }
        if ( isset( $data['status'] ) ) { $update['status'] = absint( $data['status'] ); $format[] = '%d'; }
        if ( isset( $data['priority'] ) ) { $update['priority'] = absint( $data['priority'] ); $format[] = '%d'; }

        if ( empty( $update ) ) {
            return false;
        }

        return (bool) $wpdb->update(
            $wpdb->prefix . 'wcf_order_bumps',
            $update,
            [ 'id' => $id ],
            $format,
            [ '%d' ]
        );
    }

    public function delete_bump( int $id ): bool {
        global $wpdb;
        return (bool) $wpdb->delete(
            $wpdb->prefix . 'wcf_order_bumps',
            [ 'id' => $id ],
            [ '%d' ]
        );
    }

    private function sanitize_template( string $template ): string {
        $template = sanitize_key( $template );
        if ( ! in_array( $template, self::ALL_TEMPLATES, true ) ) {
            return 'classic';
        }

        if ( cartlane_feature_capability( 'order_bumps', 'highlight_template' ) || in_array( $template, self::FREE_TEMPLATES, true ) ) {
            return $template;
        }

        return 'classic';
    }

    private function sanitize_display_settings( array $settings ): array {
        $clean = [];

        foreach ( [ 'headline', 'description', 'cta_text', 'badge_text' ] as $key ) {
            if ( isset( $settings[ $key ] ) ) {
                $clean[ $key ] = sanitize_text_field( (string) $settings[ $key ] );
            }
        }

        if ( isset( $settings['timer_enabled'] ) ) {
            $clean['timer_enabled'] = rest_sanitize_boolean( $settings['timer_enabled'] );
        }

        if ( isset( $settings['timer_mode'] ) ) {
            $timer_mode = sanitize_key( (string) $settings['timer_mode'] );
            $clean['timer_mode'] = in_array( $timer_mode, [ 'off', 'global', 'custom' ], true ) ? $timer_mode : 'off';
        }

        if ( isset( $settings['timer_minutes'] ) ) {
            $clean['timer_minutes'] = max( 1, min( 120, absint( $settings['timer_minutes'] ) ) );
        }

        if ( isset( $settings['timer_expiry_behavior'] ) ) {
            $behavior = sanitize_key( (string) $settings['timer_expiry_behavior'] );
            $clean['timer_expiry_behavior'] = in_array( $behavior, [ 'hide', 'disable', 'badge' ], true ) ? $behavior : 'hide';
        }

        if ( isset( $settings['display_order'] ) && is_array( $settings['display_order'] ) ) {
            $requested_order = array_values( array_unique( array_map( 'sanitize_key', $settings['display_order'] ) ) );
            $clean_order     = array_values( array_intersect( $requested_order, self::DEFAULT_DISPLAY_ORDER ) );
            $clean['display_order'] = array_values( array_unique( array_merge( $clean_order, self::DEFAULT_DISPLAY_ORDER ) ) );
        }

        if ( ! cartlane_feature_capability( 'order_bumps', 'countdown_timer' ) ) {
            $clean['timer_enabled'] = false;
            $clean['timer_mode'] = 'off';
            $clean['timer_minutes'] = 10;
            $clean['timer_expiry_behavior'] = 'hide';
        }

        if ( ! cartlane_feature_capability( 'order_bumps', 'custom_display_order' ) ) {
            $clean['display_order'] = self::DEFAULT_DISPLAY_ORDER;
        }

        return $clean;
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
