<?php
/**
 * Plugin Name:       CartLane - Side Cart for WooCommerce
 * Plugin URI:        https://cartlane.tophive.dev/
 * Description:       Add a fast AJAX side cart with free-shipping progress, smart offers, checkout bumps, and abandoned-cart recovery for WooCommerce.
 * Version:           1.1.10
 * Requires at least: 6.3
 * Requires PHP:      8.0
 * Author:            Tophive
 * Author URI:        https://tophive.dev
 * Text Domain:       cartlane
 * Slug:              cartlane
 * Domain Path:       /languages
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 *
 * WC requires at least: 7.0
 * WC tested up to:      11.0
 */

defined( 'ABSPATH' ) || exit;

define( 'CARTLANE_VERSION',  '1.1.10' );
define( 'CARTLANE_FILE',     __FILE__ );
define( 'CARTLANE_PATH',     plugin_dir_path( __FILE__ ) );
define( 'CARTLANE_URL',      plugin_dir_url( __FILE__ ) );
define( 'CARTLANE_BASENAME', plugin_basename( __FILE__ ) );

// Load global helper functions before plugin boot.
require_once CARTLANE_PATH . 'includes/Core/functions.php';

// HPOS compatibility and Checkout Blocks declaration.
add_action( 'before_woocommerce_init', function () {
    if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility(
            'custom_order_tables', __FILE__, true
        );
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility(
            'cart_checkout_blocks', __FILE__, true
        );
    }
} );

// Register custom cron schedule
add_filter( 'cron_schedules', function ( $schedules ) {
    $schedules['every_15_minutes'] = [
        'interval' => 900,
        'display'  => cartlane_i18n_text( 'Every 15 Minutes', 'cartlane' ),
    ];
    return $schedules;
} );

// Autoloader
spl_autoload_register( function ( $class_name ) {
    if ( strpos( $class_name, 'CartLane\\' ) !== 0 ) {
        return;
    }
    $relative = str_replace( 'CartLane\\', '', $class_name );
    $file     = CARTLANE_PATH . 'includes/' . str_replace( '\\', '/', $relative ) . '.php';
    if ( file_exists( $file ) ) {
        require_once $file;
    }
} );

\CartLane\Modules\Analytics\Compatibility::register();

// Register lifecycle hooks at plugin-file load time so WordPress can run them during activation/deactivation.
register_activation_hook( CARTLANE_FILE, [ \CartLane\Core\Installer::class, 'activate' ] );
register_deactivation_hook( CARTLANE_FILE, [ \CartLane\Core\Installer::class, 'deactivate' ] );
add_action( 'wp_initialize_site', [ \CartLane\Core\Installer::class, 'initialize_site' ], 200, 1 );

/**
 * Returns the main plugin instance.
 */
function cartlane(): \CartLane\Core\Plugin {
    return \CartLane\Core\Plugin::instance();
}

add_action( 'plugins_loaded', 'cartlane', 10 );
