<?php
namespace CartLane\Admin;

defined( 'ABSPATH' ) || exit;

class Upgrade_Notices {

    public function __construct() {
        add_action( 'admin_notices', [ $this, 'maybe_show_notice' ] );
        add_action( 'wp_ajax_cartlane_dismiss_notice', [ $this, 'dismiss_notice' ] );
    }

    public function maybe_show_notice(): void {
        $screen = get_current_screen();
        if ( ! $screen || 'toplevel_page_cartlane' !== (string) $screen->id ) {
            return;
        }

        if ( function_exists( 'cartlane_is_pro_installed' ) && cartlane_is_pro_installed() ) {
            return;
        }

        if ( function_exists( 'cartlane_is_pro' ) && cartlane_is_pro() ) {
            return;
        }

        // Only show once per day
        if ( get_transient( 'cartlane_upgrade_notice_dismissed' ) ) {
            return;
        }

        $installed_date = get_option( 'cartlane_installed_date' );
        if ( ! $installed_date ) {
            update_option( 'cartlane_installed_date', time() );
            return;
        }

        // Show after 3 days
        if ( time() - $installed_date < 3 * DAY_IN_SECONDS ) {
            return;
        }

        ?>
        <div class="notice notice-info cartlane-upgrade-notice is-dismissible" id="cartlane-upgrade-notice">
            <div class="cartlane-upgrade-notice__content">
                <div class="cartlane-upgrade-notice__body">
                    <strong><?php esc_html_e( 'CartLane Pro is available now.', 'cartlane' ); ?></strong>
                    <p class="cartlane-upgrade-notice__text">
                        <?php esc_html_e( 'Unlock funnels, A/B testing, post-purchase upsells, dynamic pricing, BOGO campaigns, and advanced conversion workflows.', 'cartlane' ); ?>
                        <a href="https://cartlane.tophive.dev/#pricing" target="_blank" rel="noopener noreferrer" class="cartlane-upgrade-notice__link">
                            <?php esc_html_e( 'Upgrade to CartLane Pro', 'cartlane' ); ?>
                        </a>
                    </p>
                </div>
            </div>
        </div>
        <?php
    }

    public function dismiss_notice(): void {
        check_ajax_referer( 'cartlane_nonce', 'nonce' );
        if ( ! current_user_can( 'manage_woocommerce' ) ) {
            wp_die();
        }
        set_transient( 'cartlane_upgrade_notice_dismissed', 1, DAY_IN_SECONDS );
        wp_send_json_success();
    }
}
