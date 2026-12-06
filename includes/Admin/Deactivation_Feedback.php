<?php
namespace CartLane\Admin;

defined( 'ABSPATH' ) || exit;

final class Deactivation_Feedback {
    private const ACTION = 'cartlane_deactivation_feedback';
    private const NONCE_ACTION = 'cartlane_deactivation_feedback';
    private const OPTION_KEY = 'cartlane_deactivation_feedback_local';
    private const MAX_ENTRIES = 50;

    public function __construct() {
        add_action( 'admin_enqueue_scripts', [ $this, 'enqueue_assets' ] );
        add_action( 'wp_ajax_' . self::ACTION, [ $this, 'save_feedback' ] );
    }

    public function enqueue_assets( string $hook ): void {
        if ( 'plugins.php' !== $hook || ! current_user_can( 'activate_plugins' ) ) {
            return;
        }

        wp_enqueue_style(
            'cartlane-deactivation-feedback',
            CARTLANE_URL . 'assets/css/deactivation-feedback.css',
            [],
            CARTLANE_VERSION
        );
        wp_enqueue_script(
            'cartlane-deactivation-feedback',
            CARTLANE_URL . 'assets/js/deactivation-feedback.js',
            [],
            CARTLANE_VERSION,
            true
        );
        wp_localize_script(
            'cartlane-deactivation-feedback',
            'cartlaneDeactivationFeedback',
            [
                'pluginBasename' => CARTLANE_BASENAME,
                'ajaxUrl'        => admin_url( 'admin-ajax.php' ),
                'action'         => self::ACTION,
                'nonce'          => wp_create_nonce( self::NONCE_ACTION ),
                'title'          => cartlane_i18n_text( 'Before you deactivate CartLane', 'cartlane' ),
                'description'    => cartlane_i18n_text( 'What made you stop using CartLane? This feedback stays on this WordPress site.', 'cartlane' ),
                'submitLabel'    => cartlane_i18n_text( 'Send feedback and deactivate', 'cartlane' ),
                'skipLabel'      => cartlane_i18n_text( 'Skip and deactivate', 'cartlane' ),
                'otherLabel'     => cartlane_i18n_text( 'Optional details', 'cartlane' ),
                'otherHint'      => cartlane_i18n_text( 'Do not include passwords, license keys, customer data, or other sensitive information.', 'cartlane' ),
                'reasons'        => [
                    'testing'       => cartlane_i18n_text( 'Just testing', 'cartlane' ),
                    'not_working'   => cartlane_i18n_text( 'Could not get recovery working', 'cartlane' ),
                    'missing'       => cartlane_i18n_text( 'Missing a feature', 'cartlane' ),
                    'complicated'   => cartlane_i18n_text( 'Too complicated', 'cartlane' ),
                    'compatibility' => cartlane_i18n_text( 'Compatibility problem', 'cartlane' ),
                    'performance'   => cartlane_i18n_text( 'Performance problem', 'cartlane' ),
                    'no_value'      => cartlane_i18n_text( 'Did not see enough value', 'cartlane' ),
                    'switching'     => cartlane_i18n_text( 'Switching to another plugin', 'cartlane' ),
                    'other'         => cartlane_i18n_text( 'Other', 'cartlane' ),
                ],
            ]
        );
    }

    public function save_feedback(): void {
        check_ajax_referer( self::NONCE_ACTION, 'nonce' );
        if ( ! current_user_can( 'activate_plugins' ) ) {
            wp_send_json_error( [ 'message' => cartlane_i18n_text( 'You are not allowed to submit plugin feedback.', 'cartlane' ) ], 403 );
        }

        $allowed = [ 'testing', 'not_working', 'missing', 'complicated', 'compatibility', 'performance', 'no_value', 'switching', 'other' ];
        $reason  = isset( $_POST['reason'] ) ? sanitize_key( wp_unslash( $_POST['reason'] ) ) : '';
        if ( ! in_array( $reason, $allowed, true ) ) {
            wp_send_json_error( [ 'message' => cartlane_i18n_text( 'Choose a valid feedback reason.', 'cartlane' ) ], 400 );
        }

        $details = isset( $_POST['details'] ) ? sanitize_textarea_field( wp_unslash( $_POST['details'] ) ) : '';
        $details = function_exists( 'mb_substr' ) ? mb_substr( $details, 0, 280 ) : substr( $details, 0, 280 );
        $entries = get_option( self::OPTION_KEY, [] );
        $entries = is_array( $entries ) ? $entries : [];
        $entries[] = [
            'reason'  => $reason,
            'details' => $details,
            'version' => CARTLANE_VERSION,
            'at'      => gmdate( 'Y-m-d H:i:s' ),
        ];
        $entries = array_slice( $entries, -self::MAX_ENTRIES );
        update_option( self::OPTION_KEY, $entries, false );

        wp_send_json_success( [ 'stored' => true ] );
    }
}
