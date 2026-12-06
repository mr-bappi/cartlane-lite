<?php
namespace CartLane\API;

defined( 'ABSPATH' ) || exit;

class Cart_API extends REST_Controller {

    private function get_cart_token(): string {
        if ( ! function_exists( 'WC' ) || ! WC()->session ) {
            return '';
        }

        $customer_id = (string) WC()->session->get_customer_id();
        if ( '' === $customer_id ) {
            return '';
        }

        return hash( 'sha256', 'cartlane_cart|' . $customer_id );
    }

    public function register_routes(): void {
        // GET /cartlane/v1/cart
        \register_rest_route( $this->namespace, '/cart', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_cart' ],
                'permission_callback' => [ $this, 'cart_permissions_check' ],
            ],
        ] );

        // POST /cartlane/v1/cart/update-item
        \register_rest_route( $this->namespace, '/cart/update-item', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'update_item' ],
                'permission_callback' => [ $this, 'cart_permissions_check' ],
                'args'                => [
                    'cart_item_key' => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_text_field',
                        'validate_callback' => function( $value ) {
                            return '' !== trim( (string) $value );
                        },
                    ],
                    'quantity'      => [
                        'required'          => true,
                        'sanitize_callback' => static function( $value ) {
                            if ( is_int( $value ) ) {
                                return $value;
                            }

                            if ( is_string( $value ) && 1 === preg_match( '/^-?\d+$/', trim( $value ) ) ) {
                                return (int) $value;
                            }

                            return $value;
                        },
                        'validate_callback' => static function( $value ) {
                            if ( is_string( $value ) && 1 === preg_match( '/^-?\d+$/', trim( $value ) ) ) {
                                $value = (int) $value;
                            }

                            return is_int( $value ) && $value >= 0 && $value <= 999;
                        },
                    ],
                ],
            ],
        ] );

        // POST /cartlane/v1/cart/remove-item
        \register_rest_route( $this->namespace, '/cart/remove-item', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'remove_item' ],
                'permission_callback' => [ $this, 'cart_permissions_check' ],
                'args'                => [
                    'cart_item_key' => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_text_field',
                        'validate_callback' => function( $value ) {
                            return '' !== trim( (string) $value );
                        },
                    ],
                ],
            ],
        ] );

        // POST /cartlane/v1/cart/apply-coupon
        \register_rest_route( $this->namespace, '/cart/apply-coupon', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'apply_coupon' ],
                'permission_callback' => [ $this, 'cart_permissions_check' ],
                'args'                => [
                    'coupon_code' => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_text_field',
                        'validate_callback' => function( $value ) {
                            return '' !== trim( (string) $value );
                        },
                    ],
                ],
            ],
        ] );

        // POST /cartlane/v1/cart/add-bump
        \register_rest_route( $this->namespace, '/cart/add-bump', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'add_bump' ],
                'permission_callback' => [ $this, 'cart_permissions_check' ],
                'args'                => [
                    'product_id' => [
                        'required'          => true,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return (int) $value > 0;
                        },
                    ],
                    'bump_id'    => [
                        'required'          => true,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return (int) $value > 0;
                        },
                    ],
                ],
            ],
        ] );
    }

    public function cart_permissions_check( \WP_REST_Request $request ): bool|\WP_Error {
        if ( \current_user_can( 'manage_woocommerce' ) ) {
            return true;
        }

        if ( is_user_logged_in() ) {
            $nonce = $request->get_header( 'X-WP-Nonce' );
            if ( empty( $nonce ) ) {
                $nonce = $request->get_header( 'X-CartLane-Nonce' );
            }
            if ( empty( $nonce ) ) {
                $nonce = $request->get_param( 'nonce' );
            }

            $valid = ! empty( $nonce ) && ( \wp_verify_nonce( (string) $nonce, 'wp_rest' ) || \wp_verify_nonce( (string) $nonce, 'cartlane_cart_nonce' ) );
            if ( ! $valid ) {
                return new \WP_Error(
                    'cartlane_invalid_nonce',
                    cartlane_i18n_text( 'Invalid request.', 'cartlane' ),
                    [ 'status' => 403 ]
                );
            }

            return true;
        }

        $token = $request->get_header( 'X-CartLane-Cart-Token' );
        if ( empty( $token ) ) {
            $token = $request->get_param( 'cart_token' );
        }

        $expected = $this->get_cart_token();
        $valid    = '' !== $expected && is_string( $token ) && hash_equals( $expected, (string) $token );
        if ( ! $valid ) {
            return new \WP_Error(
                'cartlane_invalid_cart_token',
                cartlane_i18n_text( 'Invalid request.', 'cartlane' ),
                [ 'status' => 403 ]
            );
        }

        return true;
    }

    public function get_cart( \WP_REST_Request $request ): \WP_REST_Response {
        $side_cart = new \CartLane\Modules\SideCart\Side_Cart();
        return $this->success( $side_cart->get_cart_data() );
    }

    public function update_item( $request ): \WP_REST_Response|\WP_Error {
        $key = $request->get_param( 'cart_item_key' );
        $qty = $request->get_param( 'quantity' );

        if ( $qty === 0 ) {
            WC()->cart->remove_cart_item( $key );
        } else {
            WC()->cart->set_quantity( $key, $qty );
        }
        WC()->cart->calculate_totals();

        $side_cart = new \CartLane\Modules\SideCart\Side_Cart();
        return $this->success( $side_cart->get_cart_data() );
    }

    public function remove_item( \WP_REST_Request $request ): \WP_REST_Response {
        WC()->cart->remove_cart_item( $request->get_param( 'cart_item_key' ) );
        WC()->cart->calculate_totals();

        $side_cart = new \CartLane\Modules\SideCart\Side_Cart();
        return $this->success( $side_cart->get_cart_data() );
    }

    public function apply_coupon( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        wc_clear_notices();
        $result = WC()->cart->apply_coupon( $request->get_param( 'coupon_code' ) );

        if ( ! $result ) {
            $notices = wc_get_notices( 'error' );
            $msg     = ! empty( $notices ) ? wp_strip_all_tags( $notices[0]['notice'] ) : cartlane_i18n_text( 'Invalid coupon.', 'cartlane' );
            return $this->error( $msg, 400 );
        }

        WC()->cart->calculate_totals();
        $side_cart = new \CartLane\Modules\SideCart\Side_Cart();
        return $this->success( $side_cart->get_cart_data() );
    }

    public function add_bump( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        $product_id = $request->get_param( 'product_id' );
        $bump_id    = $request->get_param( 'bump_id' );

        $bump_module = new \CartLane\Modules\OrderBump\Order_Bump();
        $bump        = $bump_module->get_bump( (int) $bump_id );
        if ( ! $bump || 1 !== (int) $bump->status ) {
            return $this->error( cartlane_i18n_text( 'Invalid offer.', 'cartlane' ), 400 );
        }

        $cart_product = $bump_module->resolve_bump_cart_product( $bump );
        if ( null === $cart_product || (int) $product_id !== (int) $cart_product['product_id'] ) {
            return $this->error( cartlane_i18n_text( 'Product not available.', 'cartlane' ), 400 );
        }

        if ( ! $bump_module->can_add_bump_to_cart( $bump ) ) {
            return $this->error( cartlane_i18n_text( 'This offer is no longer available for your cart.', 'cartlane' ), 403 );
        }

        $key = WC()->cart->add_to_cart(
            (int) $cart_product['product_id'],
            1,
            (int) $cart_product['variation_id'],
            $cart_product['variation'],
            [ 'cartlane_bump_id' => (int) $bump_id ]
        );
        if ( ! $key ) {
            return $this->error( cartlane_i18n_text( 'Could not add to cart.', 'cartlane' ), 500 );
        }

        WC()->cart->calculate_totals();
        return $this->success( [
            'cart_total_value'     => (float) WC()->cart->get_total( 'edit' ),
            'currency'             => \CartLane\Core\Currency::meta(),
        ] );
    }
}
