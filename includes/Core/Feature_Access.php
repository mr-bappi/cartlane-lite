<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

class Feature_Access {

    private const PRO_FEATURES = [
        'pro',
        'funnel_builder',
        'upsells',
        'ab_tests',
        'integrations',
        'gateway_readiness',
        'pro_product_search',
        'analytics_extended_history',
        'analytics_intelligence',
        'analytics_forecast',
        'analytics_offer_intelligence',
        'analytics_segments',
        'analytics_timeline',
        'analytics_event_investigation',
        'analytics_event_export',
    ];

    private const LIMITED_FEATURES = [
        'order_bumps',
        'smart_offers',
        'pricing',
        'funnels',
    ];

    private const FREE_FEATURES = [
        'dashboard',
        'side_cart',
        'checkout',
        'abandoned_cart',
        'analytics',
        'settings',
        'product_search',
    ];

    /**
     * Zero means unlimited after a validated extension override.
     * Missing keys mean the feature does not use an active-record quota.
     */
    private const FREE_ACTIVE_LIMITS = [
        'order_bumps' => 2,
        'smart_offers' => 1,
        'pricing'      => 1,
        'funnels'      => 1,
    ];

    /**
     * Base capabilities owned by Free. Pro may elevate only through the
     * server-side capability filter after entitlement validation.
     */
    private const CAPABILITIES = [
        'order_bumps' => [
            'create'               => true,
            'edit'                 => true,
            'activate'             => true,
            'highlight_template'   => false,
            'countdown_timer'      => false,
            'custom_display_order' => false,
        ],
        'smart_offers' => [
            'create'                    => true,
            'edit'                      => true,
            'activate'                  => true,
            'manual_products'           => true,
            'side_cart_placement'       => true,
            'simple_targeting'          => true,
            'multiple_placements'       => false,
            'recommendation_scoring'    => false,
            'frequently_bought_together' => false,
            'checkout_addons'           => false,
            'recipes'                   => false,
            'advanced_targeting'        => false,
            'analytics_intelligence'    => false,
        ],
        'pricing' => [
            'create'             => true,
            'edit'               => true,
            'activate'           => true,
            'percentage'         => true,
            'fixed'              => true,
            'basic_bogo'         => true,
            'product_scope'      => true,
            'category_scope'     => true,
            'minimum_quantity'   => true,
            'minimum_subtotal'   => true,
            'role_targeting'     => false,
            'quantity_tiers'     => false,
            'advanced_bogo'      => false,
            'schedules'          => false,
            'usage_limits'       => false,
            'advanced_targeting' => false,
            'analytics_intelligence' => false,
        ],
        'funnels' => [
            'create'                 => true,
            'edit'                   => true,
            'activate'               => true,
            'linear_path'            => true,
            'two_executable_steps'   => true,
            'basic_runtime'          => true,
            'advanced_branching'     => false,
            'deep_steps'             => false,
            'advanced_targeting'     => false,
            'multi_offer_sequences'  => false,
            'advanced_analytics'     => false,
        ],
    ];

    public static function normalize_key( string $feature ): string {
        $feature = sanitize_key( $feature );

        $aliases = [
            'recommendations' => 'smart_offers',
            'smart-offers'    => 'smart_offers',
            'ab-tests'        => 'ab_tests',
            'funnel-builder'  => 'funnel_builder',
            'order-bumps'     => 'order_bumps',
            'side-cart'       => 'side_cart',
            'pro-search'      => 'pro_product_search',
            'search-products'       => 'product_search',
            'analytics-forecasting' => 'analytics_forecast',
            'analytics-offers'      => 'analytics_offer_intelligence',
            'analytics-customers'   => 'analytics_segments',
            'analytics-events'      => 'analytics_event_investigation',
        ];

        return $aliases[ $feature ] ?? $feature;
    }

    public static function mode( string $feature ): string {
        $feature = self::normalize_key( $feature );

        if ( in_array( $feature, self::LIMITED_FEATURES, true ) ) {
            return 'limited';
        }

        if ( in_array( $feature, self::PRO_FEATURES, true ) ) {
            return 'pro';
        }

        if ( in_array( $feature, self::FREE_FEATURES, true ) ) {
            return 'free';
        }

        /**
         * Filters the mode for an extension-provided CartLane feature.
         *
         * Supported values are free, limited, and pro.
         *
         * @param string $mode    Default feature mode.
         * @param string $feature Normalized feature key.
         */
        $mode = sanitize_key( (string) apply_filters( 'cartlane_feature_mode', 'pro', $feature ) );

        return in_array( $mode, [ 'free', 'limited', 'pro' ], true ) ? $mode : 'pro';
    }

    public static function is_pro_feature( string $feature ): bool {
        return 'pro' === self::mode( $feature );
    }

    public static function is_limited_feature( string $feature ): bool {
        return 'limited' === self::mode( $feature );
    }

    public static function is_free_feature( string $feature ): bool {
        return in_array( self::mode( $feature ), [ 'free', 'limited' ], true );
    }

    public static function is_available( string $feature ): bool {
        $feature = self::normalize_key( $feature );
        $mode    = self::mode( $feature );

        if ( in_array( $mode, [ 'free', 'limited' ], true ) ) {
            return true;
        }

        if ( 'pro' === $mode && in_array( $feature, self::PRO_FEATURES, true ) ) {
            return cartlane_is_pro();
        }

        /**
         * Filters whether an extension-provided CartLane feature is available.
         *
         * @param bool   $available Default availability for the feature.
         * @param string $feature   Normalized feature key.
         */
        return (bool) apply_filters( 'cartlane_feature_available', false, $feature );
    }

    public static function active_limit( string $feature ): ?int {
        $feature = self::normalize_key( $feature );
        if ( ! array_key_exists( $feature, self::FREE_ACTIVE_LIMITS ) ) {
            return null;
        }

        $base_limit = max( 0, (int) self::FREE_ACTIVE_LIMITS[ $feature ] );

        /**
         * Filters the effective active-record limit for a limited CartLane feature.
         * Pro may remove this limit only after the entitlement-backed cartlane_is_pro
         * bridge reports active access. Invalid/inactive extensions cannot elevate
         * a Free installation by returning a smaller limit here.
         *
         * @param int    $limit   Free active-record limit. Zero means unlimited.
         * @param string $feature Normalized feature key.
         */
        $filtered_limit = max( 0, (int) apply_filters( 'cartlane_feature_active_limit', $base_limit, $feature ) );
        $limit          = cartlane_is_pro() ? $filtered_limit : max( $base_limit, $filtered_limit );

        // Backward compatibility for Order Bump limit customizations and older Pro releases.
        if ( 'order_bumps' === $feature ) {
            $legacy_limit = max( 0, (int) apply_filters( 'cartlane_order_bump_max_active', $limit ) );

            // The new Free contract guarantees at least two active bumps. Older
            // inactive Pro releases returned 1 here, so a legacy callback may
            // raise the Free quota but cannot silently reduce the new baseline.
            // Unlimited remains valid only when the entitlement-backed Pro flag
            // is active.
            if ( 0 === $legacy_limit && cartlane_is_pro() ) {
                return 0;
            }

            $limit = max( $limit, $legacy_limit );
        }

        return max( 0, $limit );
    }

    public static function capabilities( string $feature ): array {
        $feature      = self::normalize_key( $feature );
        $capabilities = self::CAPABILITIES[ $feature ] ?? [];

        foreach ( $capabilities as $capability => $allowed ) {
            /**
             * Filters one known CartLane feature capability.
             * Pro callbacks must never elevate capability without valid entitlement.
             *
             * @param bool   $allowed    Base capability access.
             * @param string $feature    Normalized feature key.
             * @param string $capability Normalized capability key.
             */
            $capabilities[ $capability ] = (bool) apply_filters(
                'cartlane_feature_capability',
                (bool) $allowed,
                $feature,
                sanitize_key( $capability )
            );
        }

        /**
         * Filters the complete safe capability map exposed to admin consumers.
         *
         * @param array  $capabilities Capability map.
         * @param string $feature      Normalized feature key.
         */
        $capabilities = (array) apply_filters( 'cartlane_feature_capabilities', $capabilities, $feature );

        $normalized = [];
        foreach ( $capabilities as $capability => $allowed ) {
            $capability = sanitize_key( (string) $capability );
            if ( '' !== $capability ) {
                $normalized[ $capability ] = (bool) $allowed;
            }
        }

        return $normalized;
    }

    public static function capability( string $feature, string $capability ): bool {
        $capability = sanitize_key( $capability );
        if ( '' === $capability ) {
            return false;
        }

        $capabilities = self::capabilities( $feature );

        return (bool) ( $capabilities[ $capability ] ?? false );
    }

    public static function limits( string $feature ): array {
        $active_limit = self::active_limit( $feature );

        return null === $active_limit ? [] : [ 'active' => $active_limit ];
    }

    public static function normalize_usage( array $usage ): array {
        $normalized = [];
        foreach ( $usage as $key => $value ) {
            $key = sanitize_key( (string) $key );
            if ( '' === $key || ! is_numeric( $value ) ) {
                continue;
            }
            $normalized[ $key ] = max( 0, (int) $value );
        }

        return $normalized;
    }

    public static function can_activate( string $feature, int $active_count, bool $already_active = false ): bool {
        if ( $already_active ) {
            return true;
        }

        $limit = self::active_limit( $feature );
        if ( null === $limit || 0 === $limit ) {
            return true;
        }

        return max( 0, $active_count ) < $limit;
    }

    public static function quota( string $feature, array $usage = [] ): array {
        $feature = self::normalize_key( $feature );
        $limits  = self::limits( $feature );
        $usage   = self::normalize_usage( $usage );
        $limit   = $limits['active'] ?? null;
        $active  = (int) ( $usage['active'] ?? 0 );

        return [
            'feature'    => $feature,
            'mode'       => self::mode( $feature ),
            'limits'     => $limits,
            'usage'      => $usage,
            'unlimited'  => 0 === $limit,
            'reached'    => null !== $limit && $limit > 0 && $active >= $limit,
            'canActivate' => self::can_activate( $feature, $active ),
        ];
    }

    public static function plan_limit_details( string $feature, int $active_count, string $action = 'activate' ): array {
        $feature = self::normalize_key( $feature );
        $limit   = self::active_limit( $feature );

        return [
            'reason'     => 'plan_limit_reached',
            'feature'    => $feature,
            'mode'       => self::mode( $feature ),
            'limit'      => null === $limit ? 0 : $limit,
            'active'     => max( 0, $active_count ),
            'action'     => sanitize_key( $action ),
            'upgradeUrl' => self::upgrade_url(),
        ];
    }

    public static function access( string $feature, array $usage = [] ): array {
        $feature      = self::normalize_key( $feature );
        $mode         = self::mode( $feature );
        $requires_pro = 'pro' === $mode;
        $available    = self::is_available( $feature );
        $limits       = self::limits( $feature );
        $usage        = self::normalize_usage( $usage );

        if ( $available && 'limited' === $mode ) {
            $message = cartlane_i18n_text( 'This CartLane feature is available with Free plan limits.', 'cartlane' );
        } elseif ( $available ) {
            $message = cartlane_i18n_text( 'This CartLane feature is available.', 'cartlane' );
        } else {
            $message = cartlane_i18n_text( 'CartLane Pro is required to use this feature.', 'cartlane' );
        }

        return [
            'key'            => $feature,
            'mode'           => $mode,
            'plan'           => $mode,
            'requiresPro'    => $requires_pro,
            'available'      => $available,
            'proUnlocked'    => cartlane_is_pro(),
            'isPro'          => cartlane_is_pro(),
            'isProInstalled' => cartlane_is_pro_installed(),
            'limits'         => $limits,
            'usage'          => $usage,
            'capabilities'   => self::capabilities( $feature ),
            'upgradeUrl'     => self::upgrade_url(),
            'codecanyonUrl'  => self::codecanyon_url(),
            'message'        => $message,
        ];
    }

    public static function all(): array {
        $features = [];

        foreach ( array_merge( self::FREE_FEATURES, self::LIMITED_FEATURES, self::PRO_FEATURES ) as $feature ) {
            $features[ $feature ] = self::access( $feature );
        }

        /**
         * Filters the feature access map exposed to the CartLane admin UI.
         *
         * @param array $features Feature access map keyed by normalized feature ID.
         */
        return (array) apply_filters( 'cartlane_feature_access_map', $features );
    }

    public static function upgrade_url(): string {
        /**
         * Filters the CartLane Pro upgrade URL shown in Free feature locks.
         *
         * @param string $url Upgrade URL.
         */
        $url = (string) apply_filters( 'cartlane_upgrade_url', 'https://cartlane.tophive.dev/' );

        return function_exists( 'esc_url_raw' ) ? esc_url_raw( $url ) : filter_var( $url, FILTER_SANITIZE_URL );
    }

    public static function codecanyon_url(): string {
        /**
         * Filters the CodeCanyon URL shown in CartLane Pro upgrade actions.
         *
         * @param string $url CodeCanyon URL.
         */
        $url = (string) apply_filters( 'cartlane_codecanyon_url', 'https://codecanyon.net/item/cartlane-woocommerce-upsells-order-bumps-funnels-cart-recovery/64398873' );

        return function_exists( 'esc_url_raw' ) ? esc_url_raw( $url ) : filter_var( $url, FILTER_SANITIZE_URL );
    }
}
