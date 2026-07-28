<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

class Feature_Access {

    private const PRO_FEATURES = [
        'pro',
        'funnels',
        'funnel_builder',
        'upsells',
        'smart_offers',
        'ab_tests',
        'pricing',
        'integrations',
        'gateway_readiness',
        'pro_product_search',
    ];

    private const FREE_FEATURES = [
        'dashboard',
        'side_cart',
        'checkout',
        'order_bumps',
        'abandoned_cart',
        'analytics',
        'settings',
        'product_search',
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
            'search-products' => 'product_search',
        ];

        return $aliases[ $feature ] ?? $feature;
    }

    public static function is_pro_feature( string $feature ): bool {
        return in_array( self::normalize_key( $feature ), self::PRO_FEATURES, true );
    }

    public static function is_free_feature( string $feature ): bool {
        return in_array( self::normalize_key( $feature ), self::FREE_FEATURES, true );
    }

    public static function is_available( string $feature ): bool {
        $feature = self::normalize_key( $feature );

        if ( self::is_free_feature( $feature ) ) {
            return true;
        }

        if ( self::is_pro_feature( $feature ) ) {
            return cartlane_is_pro();
        }

        /**
         * Filters whether an unknown or extension-provided CartLane feature is available.
         *
         * @param bool   $available Default availability for the feature.
         * @param string $feature   Normalized feature key.
         */
        return (bool) apply_filters( 'cartlane_feature_available', false, $feature );
    }

    public static function access( string $feature ): array {
        $feature      = self::normalize_key( $feature );
        $requires_pro = self::is_pro_feature( $feature );
        $available    = self::is_available( $feature );

        return [
            'key'            => $feature,
            'plan'           => $requires_pro ? 'pro' : 'free',
            'requiresPro'    => $requires_pro,
            'available'      => $available,
            'isPro'          => cartlane_is_pro(),
            'isProInstalled' => defined( 'CARTLANE_PRO_VERSION' ),
            'upgradeUrl'     => self::upgrade_url(),
            'message'        => $available
                ? cartlane_i18n_text( 'This CartLane feature is available.', 'cartlane' )
                : cartlane_i18n_text( 'CartLane Pro is required to use this feature.', 'cartlane' ),
        ];
    }

    public static function all(): array {
        $features = [];

        foreach ( array_merge( self::FREE_FEATURES, self::PRO_FEATURES ) as $feature ) {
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
        $url = (string) apply_filters( 'cartlane_upgrade_url', 'https://cartlane.tophivetheme.com/' );

        return function_exists( 'esc_url_raw' ) ? esc_url_raw( $url ) : filter_var( $url, FILTER_SANITIZE_URL );
    }
}
