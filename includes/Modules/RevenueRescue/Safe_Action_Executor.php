<?php
namespace CartLane\Modules\RevenueRescue;

defined( 'ABSPATH' ) || exit;

final class Safe_Action_Executor {
    /** @return array<string,mixed>|\WP_Error */
    public function execute( string $action ): array|\WP_Error {
        $action = sanitize_key( $action );
        if ( 'enable_recovery' === $action ) {
            update_option( 'cartlane_abandon_enabled', 'yes', false );
            Health_Orchestrator::invalidate_cache();
            return [ 'action' => $action, 'completed' => true ];
        }
        if ( 'repair_scheduler' === $action ) {
            if ( ! wp_next_scheduled( 'cartlane_check_abandoned_carts' ) ) {
                wp_schedule_event( time() + MINUTE_IN_SECONDS, 'every_15_minutes', 'cartlane_check_abandoned_carts' );
            }
            Health_Orchestrator::invalidate_cache();
            return [ 'action' => $action, 'completed' => false !== wp_next_scheduled( 'cartlane_check_abandoned_carts' ) ];
        }
        /**
         * Allow installed extensions to handle an explicitly allowlisted Revenue Rescue action.
         *
         * Extensions must return an array on success, WP_Error on failure, or null when the
         * action is not theirs. Free remains authoritative for REST capability/nonce checks.
         *
         * @param array<string,mixed>|\WP_Error|null $result Extension result.
         * @param string                              $action Sanitized action key.
         */
        $extension_result = apply_filters( 'cartlane_revenue_rescue_execute_extension_action', null, $action );
        if ( is_array( $extension_result ) || is_wp_error( $extension_result ) ) {
            Health_Orchestrator::invalidate_cache();
            return $extension_result;
        }

        return new \WP_Error( 'cartlane_revenue_rescue_action_not_allowed', cartlane_i18n_text( 'This Revenue Rescue action cannot be run automatically.', 'cartlane' ), [ 'status' => 400 ] );
    }
}
