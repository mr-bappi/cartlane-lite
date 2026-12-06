<?php
namespace CartLane\Modules\AbandonedCart\Providers;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Event_Sink_Interface;

defined( 'ABSPATH' ) || exit;

final class Free_Event_Sink implements Recovery_Event_Sink_Interface {
    public function get_key(): string {
        return 'free';
    }

    public function record( string $event_type, array $context ): void {
        /**
         * Fires after a normalized recovery lifecycle event is emitted.
         *
         * @param string $event_type Recovery event type.
         * @param array  $context    Privacy-minimized recovery context.
         */
        do_action( 'cartlane_recovery_event', sanitize_key( $event_type ), $context );
    }
}
