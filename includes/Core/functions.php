<?php
/**
 * CartLane Global Helper Functions
 */

defined( 'ABSPATH' ) || exit;

/**
 * Translate and sanitize a plain-text CartLane string.
 *
 * Use this helper for REST data, notices, menu labels, email subjects,
 * localized JavaScript data, and other non-HTML values. Escape again only
 * when a later renderer places the value in an HTML, attribute, or URL context.
 */
function cartlane_i18n_text( string $text, string $domain = 'cartlane' ): string {
    unset( $domain );

    // phpcs:ignore WordPress.WP.I18n -- Extracted by the custom POT generator.
    return sanitize_text_field( translate( $text, 'cartlane' ) );
}

/**
 * Translate and sanitize a context-aware plain-text CartLane string.
 */
function cartlane_i18n_context(
    string $text,
    string $context,
    string $domain = 'cartlane'
): string {
    unset( $domain );

    return sanitize_text_field(
        // phpcs:ignore WordPress.WP.I18n -- Context-aware wrapper literals are extracted by scripts/generate-pot.mjs.
        translate_with_gettext_context( $text, $context, 'cartlane' )
    );
}

/**
 * Check if CartLane Pro is active.
 */
function cartlane_is_pro(): bool {
    return apply_filters( 'cartlane_is_pro', false );
}

/**
 * Determine whether CartLane Pro is active without requiring its runtime to boot.
 */
function cartlane_is_pro_installed(): bool {
    $plugin = 'cartlane-pro/cartlane-pro.php';
    $active = (array) get_option( 'active_plugins', [] );

    if ( in_array( $plugin, $active, true ) ) {
        return true;
    }

    if ( is_multisite() ) {
        $network_active = (array) get_site_option( 'active_sitewide_plugins', [] );
        return isset( $network_active[ $plugin ] );
    }

    return false;
}

/**
 * Return the injected CartLane Pro license page URL.
 */
function cartlane_pro_license_url(): string {
    return add_query_arg( 'page', 'cartlane-pro-license', admin_url( 'admin.php' ) );
}


/**
 * Get feature access metadata for Free/Pro boundary checks.
 */
function cartlane_feature_access( string $feature ): array {
    return \CartLane\Core\Feature_Access::access( $feature );
}

/**
 * Determine whether a CartLane feature is available for the current installation.
 */
function cartlane_feature_available( string $feature ): bool {
    return \CartLane\Core\Feature_Access::is_available( $feature );
}

/**
 * Get the effective Free/limited/Pro mode for a CartLane feature.
 */
function cartlane_feature_mode( string $feature ): string {
    return \CartLane\Core\Feature_Access::mode( $feature );
}

/**
 * Get an active-record limit for a limited CartLane feature.
 *
 * Null means the feature does not use an active-record quota. Zero means unlimited.
 */
function cartlane_feature_active_limit( string $feature ): ?int {
    return \CartLane\Core\Feature_Access::active_limit( $feature );
}

/**
 * Determine whether a named advanced capability is allowed for a feature.
 */
function cartlane_feature_capability( string $feature, string $capability ): bool {
    return \CartLane\Core\Feature_Access::capability( $feature, $capability );
}

/**
 * Get structured quota metadata for a CartLane feature.
 */
function cartlane_feature_quota( string $feature, array $usage = [] ): array {
    return \CartLane\Core\Feature_Access::quota( $feature, $usage );
}

/**
 * Get the CartLane feature access map for the admin UI.
 */
function cartlane_feature_access_map(): array {
    return \CartLane\Core\Feature_Access::all();
}

/**
 * Get a CartLane setting with fallback to default.
 */
// phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.defaultFound -- Preserves the public helper's named-argument compatibility.
function cartlane_get_option( string $key, $default = '' ) {
    return get_option( $key, $default );
}

/**
 * Format price for display.
 */
function cartlane_format_price( float $price, ?string $currency = null ): string {
    return \CartLane\Core\Currency::format( $price, $currency );
}

/**
 * Get the current WooCommerce currency metadata for JS consumers.
 */
function cartlane_currency_meta( ?string $currency = null ): array {
    return \CartLane\Core\Currency::meta( $currency );
}

/**
 * Get current WooCommerce cart total.
 */
function cartlane_get_cart_total(): float {
    if ( ! function_exists( 'WC' ) || null === WC()->cart ) {
        return 0.0;
    }
    return (float) WC()->cart->get_cart_contents_total();
}

/**
 * Determine whether the Side Cart can run on the current public frontend request.
 */
function cartlane_is_side_cart_frontend_context(): bool {
    if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
        return false;
    }

    if ( ! function_exists( 'WC' ) || null === WC()->cart ) {
        return false;
    }

    if ( is_feed() || is_robots() || is_trackback() ) {
        return false;
    }

    $excluded = false;

    if ( function_exists( 'is_cart' ) && is_cart() ) {
        $excluded = true;
    }

    if ( function_exists( 'is_checkout' ) && is_checkout() ) {
        $excluded = true;
    }

    if ( function_exists( 'is_account_page' ) && is_account_page() ) {
        $excluded = true;
    }

    if ( $excluded ) {
        return false;
    }

    $visibility = sanitize_key( (string) get_option( 'cartlane_side_cart_visibility', 'store_pages' ) );
    if ( 'all_public' === $visibility ) {
        return true;
    }

    $allowed = function_exists( 'is_product' ) && is_product();

    if ( function_exists( 'is_shop' ) && is_shop() ) {
        $allowed = true;
    }

    if ( function_exists( 'is_product_taxonomy' ) && is_product_taxonomy() ) {
        $allowed = true;
    }

    return $allowed;
}

/**
 * Generate a unique recovery token.
 */
function cartlane_generate_token( int $length = 32 ): string {
    return bin2hex( random_bytes( $length / 2 ) );
}

function cartlane_hash_token( string $token ): string {
    return hash_hmac( 'sha256', $token, wp_salt( 'auth' ) );
}

function cartlane_bump_limit(): int {
    $limit = cartlane_feature_active_limit( 'order_bumps' );

    return null === $limit ? 0 : $limit;
}

/**
 * Sanitize and validate a product ID.
 */
function cartlane_sanitize_product_id( int $id ): int {
    $product = wc_get_product( $id );
    return ( $product && $product->is_purchasable() ) ? $id : 0;
}

/**
 * Log debug messages when WP_DEBUG is enabled.
 */
function cartlane_log( string $message, string $level = 'info' ): void {
    if ( defined( 'WP_DEBUG' ) && WP_DEBUG ) {
        $logger  = wc_get_logger();
        $context = [ 'source' => 'cartlane' ];
        $logger->$level( $message, $context );
    }
}
