<?php
namespace CartLane\Modules\RevenueRescue;

use CartLane\Modules\AbandonedCart\Email_Recovery;
use CartLane\Modules\AbandonedCart\Recovery_Scheduler;
use CartLane\Modules\AbandonedCart\Recovery_Sequence_Registry;
use CartLane\Modules\AbandonedCart\Recovery_Token_Service;
use CartLane\Modules\Analytics\Core\Recorder;

\defined( 'ABSPATH' ) || exit;

final class Recovery_Test_Service {
    private const OPTION_KEY = 'cartlane_revenue_rescue_last_test';
    private const RATE_LIMIT_SECONDS = 15;

    /** @return array<string,mixed>|\WP_Error */
    public function run( string $email = '' ): array|\WP_Error {
        $user_id = get_current_user_id();
        $rate_key = 'cartlane_revenue_rescue_test_' . max( 0, $user_id );
        if ( get_transient( $rate_key ) ) {
            return new \WP_Error(
                'cartlane_revenue_rescue_test_rate_limited',
                cartlane_i18n_text( 'Wait a few seconds before running another recovery test.', 'cartlane' ),
                [ 'status' => 429 ]
            );
        }
        set_transient( $rate_key, 1, self::RATE_LIMIT_SECONDS );

        $email = sanitize_email( $email );
        if ( '' === $email ) {
            $email = sanitize_email( (string) wp_get_current_user()->user_email );
        }
        if ( ! is_email( $email ) ) {
            return new \WP_Error(
                'cartlane_revenue_rescue_test_email_invalid',
                cartlane_i18n_text( 'Choose a valid email address for the delivery test.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        $enabled = 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' );
        $sequence = Recovery_Sequence_Registry::instance()->resolve( (object) [], 'free', 'free-default' );
        $scheduler = new Recovery_Scheduler();
        $cron_ready = false !== wp_next_scheduled( 'cartlane_check_abandoned_carts' );
        $scheduler_ready = $scheduler->is_available();

        $token_service = new Recovery_Token_Service();
        $token = 'cartlane-rescue-test-' . wp_generate_uuid4();
        $signature = $token_service->sign_email_step( $token, 1 );
        $link_ready = '' !== $signature && $token_service->verify_email_step( $token, 1, $signature );

        $email_sent = false;
        if ( $enabled && ! empty( $sequence ) ) {
            $email_sent = ( new Email_Recovery() )->send_test_email( $email, 1 );
            if ( $email_sent ) {
                update_option( 'cartlane_recovery_email_verified_at', gmdate( 'Y-m-d H:i:s' ), false );
            }
        }

        $steps = [
            $this->step( 'capture', $enabled && class_exists( 'WooCommerce' ), false, $enabled ? 'capture_ready' : 'recovery_disabled' ),
            $this->step( 'sequence', ! empty( $sequence ), true, ! empty( $sequence ) ? 'sequence_verified' : 'sequence_missing' ),
            $this->step( 'scheduler', $cron_ready && $scheduler_ready, true, ! $cron_ready ? 'scanner_cron_missing' : ( $scheduler_ready ? 'scheduler_verified' : 'action_scheduler_unavailable' ) ),
            $this->step( 'email', $email_sent, true, $email_sent ? 'test_email_sent' : 'test_email_failed' ),
            $this->step( 'recovery_link', $link_ready, true, $link_ready ? 'signed_link_verified' : 'signed_link_failed' ),
        ];

        $blocking = array_filter( $steps, static fn ( array $step ): bool => empty( $step['passed'] ) );
        $result = [
            'id'            => wp_generate_uuid4(),
            'status'        => empty( $blocking ) ? 'passed' : 'needs_attention',
            'ran_at'        => gmdate( 'Y-m-d H:i:s' ),
            'delivery_sent' => $email_sent,
            'steps'         => $steps,
            'summary'       => [
                'passed' => count( array_filter( $steps, static fn ( array $step ): bool => ! empty( $step['passed'] ) ) ),
                'total'  => count( $steps ),
            ],
        ];

        update_option( self::OPTION_KEY, $result, false );
        Health_Orchestrator::invalidate_cache();

        if ( 'passed' === $result['status'] ) {
            Recorder::record(
                'recovery_test_passed',
                [
                    'privacy_anonymous'      => true,
                    'omit_analytics_session' => true,
                    'skip_session_context'   => true,
                    'steps_passed'           => absint( $result['summary']['passed'] ?? 0 ),
                    'steps_total'            => absint( $result['summary']['total'] ?? 0 ),
                ]
            );
        }

        return $result;
    }

    /** @return array<string,mixed>|null */
    public function last_result(): ?array {
        $result = get_option( self::OPTION_KEY, null );
        return is_array( $result ) ? $result : null;
    }

    /** @return array<string,mixed> */
    private function step( string $key, bool $passed, bool $verified, string $reason_code ): array {
        return [
            'key'         => sanitize_key( $key ),
            'status'      => $passed ? 'passed' : 'needs_attention',
            'passed'      => $passed,
            'verified'    => $verified && $passed,
            'reason_code' => sanitize_key( $reason_code ),
        ];
    }
}
