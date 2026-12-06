<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

class Assets {

    private function asset_version( string $relative_path ): string {
        $file_path = CARTLANE_PATH . ltrim( $relative_path, '/' );
        if ( file_exists( $file_path ) ) {
            return (string) filemtime( $file_path );
        }

        return CARTLANE_VERSION;
    }

    private function cart_token(): string {
        if ( ! function_exists( 'WC' ) || ! WC()->session ) {
            return '';
        }

        $customer_id = (string) WC()->session->get_customer_id();
        if ( '' === $customer_id ) {
            return '';
        }

        return hash( 'sha256', 'cartlane_cart|' . $customer_id );
    }

    public function __construct() {
        add_action( 'wp_enqueue_scripts', [ $this, 'frontend_assets' ] );
    }

    public function frontend_assets(): void {
        if ( ! function_exists( 'WC' ) ) {
            return;
        }

        // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Public offer token flag only controls asset loading; offer verification happens in the upsell module.
        $is_upsell_offer = isset( $_GET['cartlane_upsell'] );
        $should_load_frontend = $this->should_load_frontend_assets( $is_upsell_offer );

        if ( $should_load_frontend ) {
            wp_enqueue_style(
                'cartlane-frontend',
                CARTLANE_URL . 'assets/css/frontend.css',
                [],
                $this->asset_version( 'assets/css/frontend.css' )
            );
        }

        if ( 'yes' === get_option( 'cartlane_side_cart_enabled', 'yes' ) && $this->is_side_cart_asset_context() ) {

            $side_cart_path = CARTLANE_PATH . 'assets/js/side-cart.js';
            if ( file_exists( $side_cart_path ) ) {
                wp_enqueue_script(
                    'cartlane-side-cart',
                    CARTLANE_URL . 'assets/js/side-cart.js',
                    [ 'wp-i18n' ],
                    $this->asset_version( 'assets/js/side-cart.js' ),
                    true
                );
                wp_set_script_translations( 'cartlane-side-cart', 'cartlane', CARTLANE_PATH . 'languages' );
            }

            if ( wp_script_is( 'cartlane-side-cart', 'enqueued' ) ) {
                wp_localize_script( 'cartlane-side-cart', 'cartlaneCart', [
                    'ajaxUrl'          => admin_url( 'admin-ajax.php' ),
                    'nonce'            => wp_create_nonce( 'cartlane_cart_nonce' ),
                    'restUrl'          => esc_url_raw( rest_url( 'cartlane/v1' ) ),
                    'cartToken'        => $this->cart_token(),
                    'onboardingTest'   => [
                        'active'    => Onboarding_Test_Session::is_current_request_active(),
                        'sessionId' => Onboarding_Test_Session::current_request_id(),
                    ],
                    'currency'         => Currency::meta(),
                    'freeShippingGoal' => get_option( 'cartlane_side_cart_free_shipping', '' ),
                    'openMode'         => get_option( 'cartlane_side_cart_open_mode', 'always' ),
                    'cartUrl'          => wc_get_cart_url(),
                    'checkoutUrl'      => wc_get_checkout_url(),
                    'shopUrl'          => esc_url_raw( wc_get_page_permalink( 'shop' ) ),
                    'i18n'             => [
                        'cartTitle'       => cartlane_i18n_text( 'Your Cart', 'cartlane' ),
                        'emptyCart'       => cartlane_i18n_text( 'Your cart is empty', 'cartlane' ),
                        'checkout'        => cartlane_i18n_text( 'Proceed to Checkout', 'cartlane' ),
                        'browseProducts'  => cartlane_i18n_text( 'Browse products', 'cartlane' ),
                        'remove'          => cartlane_i18n_text( 'Remove', 'cartlane' ),
                        'removeItem'      => cartlane_i18n_text( 'Remove item', 'cartlane' ),
                        'invalidCartItem' => cartlane_i18n_text( 'Invalid cart item.', 'cartlane' ),
                        'removeCoupon'    => cartlane_i18n_text( 'Remove coupon', 'cartlane' ),
                        'decreaseQuantity'=> cartlane_i18n_text( 'Decrease quantity', 'cartlane' ),
                        'increaseQuantity'=> cartlane_i18n_text( 'Increase quantity', 'cartlane' ),
                        'undo'            => cartlane_i18n_text( 'Undo', 'cartlane' ),
                        'freeShipping'    => cartlane_i18n_text( 'You qualify for free shipping', 'cartlane' ),
                        'freeShippingUnlocked' => cartlane_i18n_text( 'You qualify for free shipping', 'cartlane' ),
                        'freeShippingUnlockedShort' => cartlane_i18n_text( 'Qualified', 'cartlane' ),
                        'freeShippingPending' => cartlane_i18n_text( 'Add more to qualify for free shipping', 'cartlane' ),
                        'shippingCalculated' => cartlane_i18n_text( 'Calculated at checkout', 'cartlane' ),
                        'leftLabel'       => cartlane_i18n_text( 'left', 'cartlane' ),
                        'freeShippingLeft'=> cartlane_i18n_text( 'away from free shipping', 'cartlane' ),
                        'couponApplied'   => cartlane_i18n_text( 'Coupon applied!', 'cartlane' ),
                        'couponApplying'  => cartlane_i18n_text( 'Applying...', 'cartlane' ),
                        'couponError'     => cartlane_i18n_text( 'Invalid coupon code.', 'cartlane' ),
                        'couponRequired'  => cartlane_i18n_text( 'Please enter a coupon code.', 'cartlane' ),
                        'couponPrompt'    => cartlane_i18n_text( 'Have a coupon?', 'cartlane' ),
                        'applyCode'       => cartlane_i18n_text( 'Apply code', 'cartlane' ),
                        'hideCouponForm'  => cartlane_i18n_text( 'Hide', 'cartlane' ),
                        'itemRemoved'     => cartlane_i18n_text( 'Item removed.', 'cartlane' ),
                        'cartUpdated'     => cartlane_i18n_text( 'Cart updated.', 'cartlane' ),
                        'recommendedForYou' => cartlane_i18n_text( 'Recommended for you', 'cartlane' ),
                        'recommendedSubtitle' => cartlane_i18n_text( 'Add a relevant product before checkout.', 'cartlane' ),
                        'addRecommendation' => cartlane_i18n_text( 'Add', 'cartlane' ),
                        'addingRecommendation' => cartlane_i18n_text( 'Adding...', 'cartlane' ),
                        'recommendationAdded' => cartlane_i18n_text( 'Recommended product added to cart.', 'cartlane' ),
                        'recommendationError' => cartlane_i18n_text( 'Could not add recommended product.', 'cartlane' ),
                        'itemInCart'      => cartlane_i18n_text( 'item in cart', 'cartlane' ),
                        'itemsInCart'     => cartlane_i18n_text( 'items in cart', 'cartlane' ),
                    ],
                ] );
            }
        }

        // Checkout/cart recovery assets
        if ( is_checkout() || is_cart() ) {
            $is_checkout_block_page = $this->is_checkout_block_page();
            $checkout_path = CARTLANE_PATH . 'assets/js/checkout.js';
            if ( file_exists( $checkout_path ) ) {
                wp_enqueue_script(
                    'cartlane-checkout',
                    CARTLANE_URL . 'assets/js/checkout.js',
                    [ 'wp-i18n' ],
                    $this->asset_version( 'assets/js/checkout.js' ),
                    true
                );
                wp_set_script_translations( 'cartlane-checkout', 'cartlane', CARTLANE_PATH . 'languages' );
            }

            if ( wp_script_is( 'cartlane-checkout', 'enqueued' ) ) {
                wp_localize_script( 'cartlane-checkout', 'cartlaneCheckout', [
                    'ajaxUrl'       => admin_url( 'admin-ajax.php' ),
                    'nonce'         => wp_create_nonce( 'cartlane_checkout_nonce' ),
                    'countdownMins'      => (int) get_option( 'cartlane_checkout_countdown_mins', 15 ),
                    'source'             => is_cart() ? 'cart' : 'checkout',
                    'trackCheckoutView'  => is_checkout() && $is_checkout_block_page,
                    'customerEmail'      => $this->customer_email(),
                    'marketingConsentFieldNames' => $this->marketing_consent_field_names(),
                    'i18n'          => [
                        'orderExpires' => cartlane_i18n_text( 'Order expires in', 'cartlane' ),
                        /* translators: %d: remaining stock count. */
                        'onlyLeft'     => cartlane_i18n_text( 'Only %d left in stock!', 'cartlane' ),
                    ],
                ] );
            }

            if ( $is_checkout_block_page ) {
                $blocks_path = CARTLANE_PATH . 'assets/js/checkout-blocks.js';
                if ( file_exists( $blocks_path ) ) {
                    wp_enqueue_script(
                        'cartlane-checkout-blocks',
                        CARTLANE_URL . 'assets/js/checkout-blocks.js',
                        [
                            'wp-element',
                            'wp-i18n',
                            'wp-plugins',
                            'wp-data',
                            'wc-blocks-checkout',
                            'wc-blocks-data-store',
                        ],
                        $this->asset_version( 'assets/js/checkout-blocks.js' ),
                        true
                    );
                    wp_set_script_translations( 'cartlane-checkout-blocks', 'cartlane', CARTLANE_PATH . 'languages' );
                }

                if ( wp_script_is( 'cartlane-checkout-blocks', 'enqueued' ) ) {
                    wp_localize_script(
                        'cartlane-checkout-blocks',
                        'cartlaneCheckoutBlocks',
                        \CartLane\Modules\Checkout\Blocks_Integration::instance()->data()
                    );
                }
            }
        }
    }


    private function is_checkout_block_page(): bool {
        if ( ! is_checkout() ) {
            return false;
        }

        $post = get_post();
        if ( ! $post instanceof \WP_Post ) {
            return false;
        }

        return has_block( 'woocommerce/checkout', $post );
    }

    private function customer_email(): string {
        if ( ! is_user_logged_in() ) {
            return '';
        }

        $user = wp_get_current_user();
        if ( ! $user || empty( $user->user_email ) || ! is_email( $user->user_email ) ) {
            return '';
        }

        return sanitize_email( $user->user_email );
    }

    /**
     * Return exact checkbox field names that CartLane may treat as marketing consent.
     *
     * Integrations must opt in with an exact field name instead of relying on broad
     * substring selectors that could match unrelated consent checkboxes.
     *
     * @return array<int,string>
     */
    private function marketing_consent_field_names(): array {
        $field_names = apply_filters(
            'cartlane_marketing_consent_field_names',
            [
                'mailchimp_woocommerce_newsletter',
                'kl_newsletter_checkbox',
                'woocommerce_checkout_marketing_opt_in',
                'cartlane_marketing_consent',
            ]
        );

        if ( ! is_array( $field_names ) ) {
            return [];
        }

        $normalized = [];
        foreach ( array_slice( $field_names, 0, 20 ) as $field_name ) {
            if ( ! is_scalar( $field_name ) ) {
                continue;
            }

            $field_name = sanitize_key( (string) $field_name );
            if ( '' !== $field_name ) {
                $normalized[] = $field_name;
            }
        }

        return array_values( array_unique( $normalized ) );
    }

    public function admin_assets( string $hook ): void {
        // Only load on CartLane admin pages
        if ( strpos( $hook, 'cartlane' ) === false ) {
            return;
        }

        wp_enqueue_style(
            'cartlane-admin',
            CARTLANE_URL . 'assets/css/admin-app.css',
            [],
            $this->asset_version( 'assets/css/admin-app.css' )
        );

        // React SPA
        $asset_file = CARTLANE_PATH . 'assets/js/admin-app.asset.php';
        $asset      = file_exists( $asset_file )
            ? require $asset_file
            : [
                'dependencies' => [ 'wp-element', 'wp-i18n', 'wp-api-fetch' ],
                'version'      => $this->asset_version( 'assets/js/admin-app.js' ),
            ];

        wp_enqueue_script(
            'cartlane-admin-app',
            CARTLANE_URL . 'assets/js/admin-app.js',
            $asset['dependencies'],
            $asset['version'],
            true
        );

        wp_set_script_translations( 'cartlane-admin-app', 'cartlane', CARTLANE_PATH . 'languages' );

        wp_localize_script( 'cartlane-admin-app', 'cartlaneAdmin', [
            'apiUrl'      => rest_url( 'cartlane/v1' ),
            'nonce'       => wp_create_nonce( 'wp_rest' ),
            'isProInstalled' => cartlane_is_pro_installed(),
            'proLicenseUrl'  => cartlane_pro_license_url(),
            'isPro'       => cartlane_is_pro(),
            'plan'        => cartlane_is_pro() ? 'pro' : 'free',
            'features'    => cartlane_feature_access_map(),
            'upgradeUrl'  => Feature_Access::upgrade_url(),
            'codecanyonUrl' => Feature_Access::codecanyon_url(),
            'pluginUrl'   => CARTLANE_URL,
            'version'     => CARTLANE_VERSION,
            'adminColorPreset' => $this->get_admin_color_preset(),
            'adminFontPreset'  => $this->get_admin_font_preset(),
            'currency'    => Currency::meta(),
            'woocommerce' => [
                'active'  => class_exists( 'WooCommerce' ),
                'version' => defined( 'WC_VERSION' ) ? WC_VERSION : '',
            ],
            'wc'          => [
                'active'  => class_exists( 'WooCommerce' ),
                'version' => defined( 'WC_VERSION' ) ? WC_VERSION : '',
            ],
            'i18n'        => [
                'save'        => cartlane_i18n_text( 'Save Changes', 'cartlane' ),
                'saving'      => cartlane_i18n_text( 'Saving...', 'cartlane' ),
                'saved'       => cartlane_i18n_text( 'Saved!', 'cartlane' ),
                'error'       => cartlane_i18n_text( 'Something went wrong.', 'cartlane' ),
                'proFeature'  => cartlane_i18n_text( 'Pro Feature', 'cartlane' ),
                'upgradePro'  => cartlane_i18n_text( 'Upgrade to CartLane Pro', 'cartlane' ),
            ],
        ] );
    }

    private function get_admin_color_preset(): string {
        $preset  = sanitize_key( (string) get_option( 'cartlane_admin_color_preset', 'emerald' ) );
        $allowed = [ 'emerald', 'sky', 'violet', 'amber', 'rose' ];

        return in_array( $preset, $allowed, true ) ? $preset : 'emerald';
    }

    private function get_admin_font_preset(): string {
        $preset  = sanitize_key( (string) get_option( 'cartlane_admin_font_preset', 'editorial' ) );
        $allowed = [ 'editorial', 'modern', 'system' ];

        return in_array( $preset, $allowed, true ) ? $preset : 'editorial';
    }

    private function should_load_frontend_assets( bool $is_upsell_offer ): bool {
        // phpcs:ignore WordPress.Security.NonceVerification.Recommended,WordPress.Security.NonceVerification.Missing -- Signed recovery token presence only controls public asset loading.
        $is_recovery_route = isset( $_GET['cartlane_recover'] ) || isset( $_POST['cartlane_recover'] );

        if ( $is_upsell_offer || $is_recovery_route || is_cart() || is_checkout() || is_product() ) {
            return true;
        }

        return $this->is_side_cart_asset_context();
    }

    private function is_side_cart_asset_context(): bool {
        $enabled = 'yes' === get_option( 'cartlane_side_cart_enabled', 'yes' );
        if ( ! $enabled ) {
            return false;
        }

        $allowed = cartlane_is_side_cart_frontend_context();

        /**
         * Filters whether CartLane side-cart frontend assets should load on the current request.
         *
         * @param bool $allowed Whether the current public frontend request is an allowed side-cart asset context.
         */
        return (bool) apply_filters( 'cartlane_load_side_cart_assets', $allowed );
    }
}
