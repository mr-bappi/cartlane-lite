<?php
namespace CartLane\API;

defined( 'ABSPATH' ) || exit;

class Settings_API extends REST_Controller {

    private const SEARCH_NAME_KEY = 'name';

    private array $allowed_keys = [
        'cartlane_admin_color_preset',
        'cartlane_admin_font_preset',
        'cartlane_side_cart_enabled',
        'cartlane_side_cart_free_shipping',
        'cartlane_side_cart_layout',
        'cartlane_side_cart_theme',
        'cartlane_side_cart_radius',
        'cartlane_side_cart_accent',
        'cartlane_side_cart_open_mode',
        'cartlane_side_cart_visibility',
        'cartlane_side_cart_position',
        'cartlane_side_cart_width',
        'cartlane_side_cart_show_reward',
        'cartlane_side_cart_show_coupon',
        'cartlane_side_cart_show_view_cart',
        'cartlane_checkout_optimized',
        'cartlane_checkout_multistep',
        'cartlane_checkout_countdown',
        'cartlane_checkout_countdown_mins',
        'cartlane_checkout_trust_badges',
        'cartlane_checkout_trust_items',
        'cartlane_checkout_stock_scarcity',
        'cartlane_checkout_stock_threshold',
        'cartlane_checkout_color_preset',
        'cartlane_abandon_enabled',
        'cartlane_abandon_threshold',
        'cartlane_abandon_email_1_delay',
        'cartlane_abandon_email_1_subject',
        'cartlane_abandon_email_1_preheader',
        'cartlane_abandon_email_1_headline',
        'cartlane_abandon_email_1_body',
        'cartlane_abandon_email_1_cta',
        'cartlane_abandon_email_2_delay',
        'cartlane_abandon_email_2_subject',
        'cartlane_abandon_email_2_preheader',
        'cartlane_abandon_email_2_headline',
        'cartlane_abandon_email_2_body',
        'cartlane_abandon_email_2_cta',
        'cartlane_abandon_email_3_delay',
        'cartlane_abandon_email_3_subject',
        'cartlane_abandon_email_3_preheader',
        'cartlane_abandon_email_3_headline',
        'cartlane_abandon_email_3_body',
        'cartlane_abandon_email_3_cta',
        'cartlane_abandon_coupon_2',
        'cartlane_abandon_coupon_3',
        'cartlane_abandon_email_from_name',
        'cartlane_abandon_email_from_email',
        'cartlane_abandon_reply_to_email',
        'cartlane_abandon_min_cart_value',
        'cartlane_abandon_logo_url',
        'cartlane_abandon_brand_color',
        'cartlane_abandon_store_url',
        'cartlane_abandon_retention_days',
        'cartlane_abandon_require_marketing_consent',
        'cartlane_abandon_capture_phone',
        'cartlane_abandon_restore_policy',
        'cartlane_field_settings',
        'cartlane_keep_data_on_uninstall',
    ];

    public function register_routes(): void {
        register_rest_route( $this->namespace, '/settings', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_settings' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
            ],
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'save_settings' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'settings' => [
                        'required'          => false,
                        'validate_callback' => function( $value ) {
                            return is_array( $value ) || is_object( $value ) || null === $value;
                        },
                    ],
                ],
            ],
        ] );



        register_rest_route( $this->namespace, '/features', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_features' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
            ],
        ] );

        // Product lookup, including catalog pagination and selected IDs.
        register_rest_route( $this->namespace, '/products/search', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'search_products' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => array_merge( $this->pagination_args( 20, 50 ), [
                    'q'    => $this->search_arg(),
                    'id'   => [ 'sanitize_callback' => 'absint' ],
                    'mode' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static fn( $value ): bool => in_array( $value, [ '', 'page' ], true ),
                    ],
                ] ),
            ],
        ] );
    }

    public function get_features( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->success( [
            'plan'             => cartlane_is_pro() ? 'pro' : 'free',
            'isPro'            => cartlane_is_pro(),
            'isProInstalled'   => cartlane_is_pro_installed(),
            'features'         => cartlane_feature_access_map(),
            'upgradeUrl'       => \CartLane\Core\Feature_Access::upgrade_url(),
        ] );
    }

    public function get_settings( \WP_REST_Request $request ): \WP_REST_Response {
        $settings = [];
        foreach ( $this->allowed_keys as $key ) {
            $settings[ $key ] = get_option( $key );
        }
        return $this->success( $settings );
    }

    public function save_settings( \WP_REST_Request $request ): \WP_REST_Response {
        $params  = $this->request_data( $request );
        if ( ! is_array( $params ) ) {
            return $this->error( cartlane_i18n_text( 'Invalid settings payload.', 'cartlane' ), 400, 'cartlane_invalid_payload' );
        }

        $saved   = [];

        foreach ( $this->allowed_keys as $key ) {
            if ( ! array_key_exists( $key, $params ) ) {
                continue;
            }
            $value = $this->sanitize_setting( $key, $params[ $key ] );
            update_option( $key, $value );
            $saved[ $key ] = $value;
        }

        $retention_keys = [
            'cartlane_abandon_email_1_delay',
            'cartlane_abandon_email_2_delay',
            'cartlane_abandon_email_3_delay',
            'cartlane_abandon_retention_days',
        ];
        if ( ! empty( array_intersect( array_keys( $saved ), $retention_keys ) ) ) {
            $effective_retention = \CartLane\Modules\AbandonedCart\Recovery_Retention::effective_days();
            if ( (int) get_option( 'cartlane_abandon_retention_days', 90 ) !== $effective_retention ) {
                update_option( 'cartlane_abandon_retention_days', $effective_retention );
            }
            $saved['cartlane_abandon_retention_days'] = $effective_retention;
        }

        $scheduler_keys = [
            'cartlane_abandon_enabled',
            'cartlane_abandon_email_1_delay',
            'cartlane_abandon_email_2_delay',
            'cartlane_abandon_email_3_delay',
            'cartlane_abandon_require_marketing_consent',
            'cartlane_abandon_min_cart_value',
        ];
        if ( ! empty( array_intersect( array_keys( $saved ), $scheduler_keys ) ) ) {
            ( new \CartLane\Modules\AbandonedCart\Recovery_Scheduler() )->cancel_all();
        }

        $this->clear_analytics_cache();

        return $this->success( [ 'saved' => $saved ] );
    }

    public function search_products( \WP_REST_Request $request ): \WP_REST_Response {
        $id   = absint( $request->get_param( 'id' ) );
        $page = max( 1, absint( $request->get_param( 'page' ) ) );
        $per_page = absint( $request->get_param( 'per_page' ) );
        $per_page = max( 1, min( 50, $per_page > 0 ? $per_page : 20 ) );

        if ( $id ) {
            $product = function_exists( 'wc_get_product' ) ? wc_get_product( $id ) : false;
            $results = $product instanceof \WC_Product ? [ $product ] : [];
            $has_more = false;
        } else {
            $query = (string) ( $request->get_param( 'q' ) ?? '' );
            $found = \CartLane\Core\Product_Search::find( $query, $page, $per_page );
            $results = $found['products'];
            $has_more = $found['has_more'];
        }

        $products = array_map( [ $this, 'format_search_product' ], $results );
        $needle   = strtolower( trim( (string) ( $request->get_param( 'q' ) ?? '' ) ) );
        if ( '' !== $needle && count( $products ) > 1 ) {
            $products = $this->sort_products_by_relevance( $products, $needle );
        }

        if ( 'page' === $request->get_param( 'mode' ) ) {
            return $this->success( [ 'items' => $products, 'hasMore' => $has_more, 'page' => $page ] );
        }

        // Legacy array contract retained for existing Free search consumers.
        return $this->success( $products );
    }

    private function format_search_product( \WC_Product $product ): array {
        $price_value = \CartLane\Core\Currency::product_display_price( $product );
        $image_id    = absint( $product->get_image_id() );
        $image_url   = wp_get_attachment_image_url( $image_id, 'thumbnail' );

        return [
            'id'              => $product->get_id(),
            self::SEARCH_NAME_KEY => $product->get_name(),
            'price_value'     => $price_value,
            'price_formatted' => \CartLane\Core\Currency::format( $price_value ),
            'price_text'      => \CartLane\Core\Currency::format_plain( $price_value ),
            'currency'        => \CartLane\Core\Currency::meta(),
            'image'           => $image_url ? $image_url : wc_placeholder_img_src(),
            'sku'             => $product->get_sku(),
            'stock'           => $product->get_stock_status(),
        ];
    }

    private function sort_products_by_relevance( array $products, string $needle ): array {
        usort(
            $products,
            function( array $left, array $right ) use ( $needle ): int {
                $left_score  = $this->product_relevance_score( $left, $needle );
                $right_score = $this->product_relevance_score( $right, $needle );

                if ( $left_score !== $right_score ) {
                    return $left_score <=> $right_score;
                }

                return strcasecmp( (string) ( $left[ self::SEARCH_NAME_KEY ] ?? '' ), (string) ( $right[ self::SEARCH_NAME_KEY ] ?? '' ) );
            }
        );

        return $products;
    }

    private function product_relevance_score( array $product, string $needle ): int {
        $name  = strtolower( (string) ( $product[ self::SEARCH_NAME_KEY ] ?? '' ) );
        $sku   = strtolower( (string) ( $product['sku'] ?? '' ) );
        $score = 9;

        if ( $name === $needle || $sku === $needle ) {
            $score = 0;
        } elseif ( 0 === strpos( $name, $needle ) ) {
            $score = 1;
        } elseif ( false !== strpos( $name, $needle ) ) {
            $score = 2;
        } elseif ( 0 === strpos( $sku, $needle ) ) {
            $score = 3;
        } elseif ( false !== strpos( $sku, $needle ) ) {
            $score = 4;
        }

        return $score;
    }
    private function sanitize_setting( string $key, $value ) {
        $yes_no_keys = [
            'cartlane_side_cart_enabled',
            'cartlane_checkout_optimized',
            'cartlane_checkout_multistep',
            'cartlane_checkout_countdown',
            'cartlane_checkout_trust_badges',
            'cartlane_checkout_stock_scarcity',
            'cartlane_abandon_enabled',
            'cartlane_abandon_require_marketing_consent',
            'cartlane_abandon_capture_phone',
            'cartlane_keep_data_on_uninstall',
            'cartlane_side_cart_show_reward',
            'cartlane_side_cart_show_coupon',
            'cartlane_side_cart_show_view_cart',
        ];

        $int_keys = [
            'cartlane_checkout_countdown_mins',
            'cartlane_checkout_stock_threshold',
            'cartlane_abandon_threshold',
            'cartlane_abandon_email_1_delay',
            'cartlane_abandon_email_2_delay',
            'cartlane_abandon_email_3_delay',
            'cartlane_abandon_retention_days',
        ];

        $float_keys = [
            'cartlane_abandon_min_cart_value',
        ];

        if ( in_array( $key, $yes_no_keys, true ) ) {
            return $value === 'yes' || $value === true || $value === 1 ? 'yes' : 'no';
        }

        if ( $key === 'cartlane_admin_color_preset' ) {
            $allowed = [ 'emerald', 'sky', 'violet', 'amber', 'rose' ];
            $preset  = sanitize_key( (string) $value );
            return in_array( $preset, $allowed, true ) ? $preset : 'emerald';
        }

        if ( $key === 'cartlane_admin_font_preset' ) {
            $allowed = [ 'editorial', 'modern', 'system' ];
            $preset  = sanitize_key( (string) $value );
            return in_array( $preset, $allowed, true ) ? $preset : 'editorial';
        }

        if ( $key === 'cartlane_checkout_trust_items' ) {
            $allowed = [ 'secure', 'ssl', 'payment', 'returns' ];
            if ( ! is_array( $value ) ) {
                return [ 'secure', 'ssl', 'payment' ];
            }

            $items = [];
            foreach ( array_slice( $value, 0, 4 ) as $item ) {
                $item = sanitize_key( (string) $item );
                if ( in_array( $item, $allowed, true ) && ! in_array( $item, $items, true ) ) {
                    $items[] = $item;
                }
            }

            return [] !== $items ? $items : [ 'secure', 'ssl', 'payment' ];
        }

        if ( $key === 'cartlane_checkout_color_preset' ) {
            $allowed = cartlane_is_pro()
                ? [ 'sky', 'emerald', 'violet', 'amber', 'rose' ]
                : [ 'sky', 'emerald' ];
            $preset  = sanitize_key( (string) $value );
            return in_array( $preset, $allowed, true ) ? $preset : 'sky';
        }

        if ( $key === 'cartlane_side_cart_layout' ) {
            $allowed = [ 'premium', 'minimal', 'compact' ];
            $layout  = sanitize_key( (string) $value );
            return in_array( $layout, $allowed, true ) ? $layout : 'premium';
        }

        if ( $key === 'cartlane_side_cart_theme' ) {
            $allowed = [ 'light', 'graphite' ];
            $theme   = sanitize_key( (string) $value );
            return in_array( $theme, $allowed, true ) ? $theme : 'light';
        }

        if ( $key === 'cartlane_side_cart_radius' ) {
            $allowed = [ 'soft', 'balanced', 'expressive' ];
            $radius  = sanitize_key( (string) $value );
            return in_array( $radius, $allowed, true ) ? $radius : 'balanced';
        }

        if ( $key === 'cartlane_side_cart_accent' ) {
            $allowed = [ 'emerald', 'black', 'sky' ];
            $accent  = sanitize_key( (string) $value );
            return in_array( $accent, $allowed, true ) ? $accent : 'emerald';
        }

        if ( $key === 'cartlane_side_cart_open_mode' ) {
            $allowed = [ 'always', 'smart', 'manual' ];
            $mode    = sanitize_key( (string) $value );
            return in_array( $mode, $allowed, true ) ? $mode : 'always';
        }

        if ( $key === 'cartlane_side_cart_visibility' ) {
            $allowed    = [ 'store_pages', 'all_public' ];
            $visibility = sanitize_key( (string) $value );
            return in_array( $visibility, $allowed, true ) ? $visibility : 'store_pages';
        }

        if ( $key === 'cartlane_side_cart_position' ) {
            $allowed  = [ 'right', 'left' ];
            $position = sanitize_key( (string) $value );
            return in_array( $position, $allowed, true ) ? $position : 'right';
        }

        if ( $key === 'cartlane_side_cart_width' ) {
            $allowed = [ 'narrow', 'standard', 'wide' ];
            $width   = sanitize_key( (string) $value );
            return in_array( $width, $allowed, true ) ? $width : 'standard';
        }

        if ( in_array( $key, $int_keys, true ) ) {
            if ( 'cartlane_abandon_retention_days' === $key ) {
                return max( 1, absint( $value ) );
            }

            if ( 'cartlane_checkout_stock_threshold' === $key ) {
                return min( 50, max( 1, absint( $value ) ) );
            }

            return absint( $value );
        }

        if ( in_array( $key, $float_keys, true ) ) {
            $amount = function_exists( 'wc_format_decimal' ) ? wc_format_decimal( $value ) : $value;
            return max( 0, (float) $amount );
        }

        if ( $key === 'cartlane_field_settings' ) {
            return $this->sanitize_field_settings( $value );
        }

        if ( in_array( $key, [ 'cartlane_abandon_email_from_email', 'cartlane_abandon_reply_to_email' ], true ) ) {
            $email = sanitize_email( (string) $value );
            return is_email( $email ) ? $email : '';
        }

        if ( 'cartlane_abandon_logo_url' === $key || 'cartlane_abandon_store_url' === $key ) {
            return esc_url_raw( (string) $value );
        }

        if ( 'cartlane_abandon_brand_color' === $key ) {
            $color = sanitize_hex_color( (string) $value );
            return $color ? $color : '#B85C28';
        }

        if ( 'cartlane_abandon_restore_policy' === $key ) {
            $policy = sanitize_key( (string) $value );
            return in_array( $policy, [ 'ask', 'merge', 'replace' ], true ) ? $policy : 'ask';
        }

        if ( in_array( $key, [ 'cartlane_abandon_coupon_2', 'cartlane_abandon_coupon_3' ], true ) ) {
            return sanitize_text_field( $value );
        }

        if ( preg_match( '/^cartlane_abandon_email_[123]_body$/', $key ) ) {
            return sanitize_textarea_field( (string) $value );
        }

        if ( preg_match( '/^cartlane_abandon_email_[123]_(subject|preheader|headline|cta)$/', $key ) ) {
            return sanitize_text_field( (string) $value );
        }

        return sanitize_text_field( (string) $value );
    }

    private function sanitize_field_settings( $value ): array {
        if ( ! is_array( $value ) ) {
            return [];
        }

        $sanitized = [];
        $sections  = [ 'hidden', 'required', 'labels', 'priority' ];

        foreach ( $sections as $section ) {
            if ( ! isset( $value[ $section ] ) || ! is_array( $value[ $section ] ) ) {
                continue;
            }

            $entries = [];
            foreach ( array_slice( $value[ $section ], 0, 100, true ) as $field_key => $field_value ) {
                $field_key = sanitize_key( (string) $field_key );
                if ( ! preg_match( '/^(billing|shipping|order)_[a-z0-9_]{1,80}$/', $field_key ) ) {
                    continue;
                }

                if ( 'labels' === $section ) {
                    $label = sanitize_text_field( (string) $field_value );
                    if ( '' !== $label ) {
                        $entries[ $field_key ] = function_exists( 'mb_substr' )
                            ? mb_substr( $label, 0, 120 )
                            : substr( $label, 0, 120 );
                    }
                    continue;
                }

                if ( 'priority' === $section ) {
                    $entries[ $field_key ] = min( 1000, max( 0, (int) $field_value ) );
                    continue;
                }

                $entries[ $field_key ] = in_array( $field_value, [ true, 1, '1', 'yes', 'true', 'on' ], true );
            }

            if ( [] !== $entries ) {
                $sanitized[ $section ] = $entries;
            }
        }

        return $sanitized;
    }

    private function clear_analytics_cache(): void {
        \CartLane\Modules\Analytics\Core\Cache_Version::bump();
    }
}
