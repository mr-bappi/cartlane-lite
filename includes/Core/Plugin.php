<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

/**
 * Main Plugin Class (Singleton)
 */
final class Plugin {

    private static ?self $instance = null;

    public static function instance(): self {
        if ( null === self::$instance ) {
            self::$instance = new self();
            self::$instance->boot();
        }
        return self::$instance;
    }

    private function __construct() {
        // Construction is restricted to instance() to preserve the singleton lifecycle.
    }

    private function __clone() {
        // Cloning is intentionally disabled so the plugin has one runtime instance.
    }

    private function boot(): void {
        if ( ! $this->check_woocommerce() ) {
            return;
        }

        Installer::maybe_upgrade();
        $this->load_modules();
        $this->register_hooks();

        do_action( 'cartlane_loaded' );
    }

    private function check_woocommerce(): bool {
        if ( ! class_exists( 'WooCommerce' ) ) {
            add_action( 'admin_notices', [ $this, 'wc_missing_notice' ] );
            return false;
        }
        return true;
    }

    private function load_modules(): void {
        // Initialize public-facing asset registration.
        new \CartLane\Core\Assets();

        // Core Free modules — always active.
        new \CartLane\Modules\SideCart\Side_Cart();
        new \CartLane\Modules\Checkout\Checkout_Manager();
        new \CartLane\Modules\OrderBump\Order_Bump();
        new \CartLane\Modules\AbandonedCart\Cart_Tracker();
        new \CartLane\Modules\AbandonedCart\Privacy();
        new \CartLane\Modules\Analytics\Event_Tracker();
        ( new \CartLane\Modules\Analytics\Store_Timeline_Event_Recorder() )->register_hooks();
        ( new \CartLane\Modules\Analytics\Revenue_Health_Change_Recorder() )->register_hooks();
        \CartLane\Modules\Analytics\Analytics_Context_Cache::register_hooks();

        if ( defined( 'WP_CLI' ) && WP_CLI ) {
            \WP_CLI::add_command( 'cartlane analytics', new \CartLane\Modules\Analytics\Analytics_Command() );
        }

        // Admin only
        if ( is_admin() ) {
            new \CartLane\Admin\Admin_Menu();
            new \CartLane\Admin\Upgrade_Notices();
        }
    }

    private function register_hooks(): void {
        // REST API
        add_action( 'rest_api_init', [ $this, 'register_rest_routes' ] );


        // Abandoned cart cron
        add_action( 'cartlane_check_abandoned_carts', [ $this, 'run_abandoned_cart_check' ] );
        add_action( 'cartlane_migrate_legacy_abandoned_cart_tokens', [ Installer::class, 'run_legacy_abandoned_cart_token_migration' ] );

        // Cleanup crons
        add_action( 'cartlane_cleanup_analytics', [ $this, 'run_analytics_cleanup' ] );
        add_action( 'cartlane_cleanup_abandoned_carts', [ $this, 'run_abandoned_cart_cleanup' ] );
        add_action( 'cartlane_capture_revenue_health_snapshot', [ $this, 'run_revenue_health_snapshot' ] );
    }

    public function register_rest_routes(): void {
        ( new \CartLane\API\Cart_API() )->register_routes();
        ( new \CartLane\API\Bump_API() )->register_routes();
        ( new \CartLane\API\Analytics_API() )->register_routes();
        ( new \CartLane\API\Settings_API() )->register_routes();
        ( new \CartLane\API\Integrations_API() )->register_routes();
    }

    public function run_abandoned_cart_check(): void {
        $tracker = new \CartLane\Modules\AbandonedCart\Cart_Tracker();
        $tracker->process_abandoned_carts();
    }

    public function run_analytics_cleanup(): void {
        global $wpdb;
        $retention_days = (int) apply_filters(
            'cartlane_analytics_retention_days',
            (int) get_option( 'cartlane_analytics_retention_days', 0 )
        );
        $retention_days = max( 0, $retention_days );

        if ( $retention_days > 0 ) {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $wpdb->query(
                $wpdb->prepare(
                    "DELETE FROM {$wpdb->prefix}wcf_analytics WHERE created_at < %s",
                    gmdate( 'Y-m-d H:i:s', strtotime( "-{$retention_days} days" ) )
                )
            );
        }

        ( new \CartLane\Modules\Analytics\Revenue_Health_History() )->cleanup();
        ( new \CartLane\Modules\Analytics\Revenue_Opportunity_Repository() )->cleanup();
    }

    public function run_revenue_health_snapshot(): void {
        ( new \CartLane\Modules\Analytics\Revenue_Health_History() )->capture_all();
    }

    public function run_abandoned_cart_cleanup(): void {
        global $wpdb;
        $retention_days = (int) get_option( 'cartlane_abandon_retention_days', 90 );
        $retention_days = max( 1, $retention_days );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->query(
            $wpdb->prepare(
                "DELETE FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE last_activity < %s
                   AND NOT (
                       status = %s
                       AND source = %s
                       AND email LIKE %s
                   )",
                gmdate( 'Y-m-d H:i:s', strtotime( "-{$retention_days} days" ) ),
                'unsubscribed',
                'privacy_erasure',
                'erased:%'
            )
        );
    }

    public function wc_missing_notice(): void {
        echo '<div class="notice notice-error"><p>';
        echo '<strong>' . esc_html__( 'CartLane', 'cartlane' ) . '</strong> ';
        echo wp_kses(
            sprintf(
                /* translators: %s: WooCommerce link */
                esc_html__( 'requires %s to be installed and active.', 'cartlane' ),
                '<a href="https://wordpress.org/plugins/woocommerce/" target="_blank" rel="noopener noreferrer">' . esc_html__( 'WooCommerce', 'cartlane' ) . '</a>'
            ),
            [
                'a' => [
                    'href'   => true,
                    'target' => true,
                    'rel'    => true,
                ],
            ]
        );
        echo '</p></div>';
    }
}
