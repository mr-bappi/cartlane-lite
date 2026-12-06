<?php
namespace CartLane\Modules\RevenueRescue;

use CartLane\Modules\Analytics\Core\Cache_Version;
use CartLane\Modules\Analytics\Core\Recorder;

\defined( 'ABSPATH' ) || exit;

final class Autopilot_Service {
    private const VERSION = '1.0';

    /** @return array<string,mixed> */
    public function apply(): array {
        $applied   = [];
        $preserved = [];

        $this->ensure_option( 'cartlane_abandon_enabled', 'yes', $applied, $preserved, true );
        $this->ensure_option( 'cartlane_abandon_threshold', 30, $applied, $preserved );
        $this->ensure_option( 'cartlane_abandon_email_1_delay', 60, $applied, $preserved );
        $this->ensure_option( 'cartlane_abandon_email_2_delay', 1440, $applied, $preserved );
        $this->ensure_option( 'cartlane_abandon_email_3_delay', 4320, $applied, $preserved );
        $this->ensure_option( 'cartlane_abandon_retention_days', 90, $applied, $preserved );
        $this->ensure_option( 'cartlane_abandon_capture_phone', 'yes', $applied, $preserved );
        $this->ensure_option( 'cartlane_abandon_restore_policy', 'ask', $applied, $preserved );

        $scheduler_repaired = false;
        if ( ! wp_next_scheduled( 'cartlane_check_abandoned_carts' ) ) {
            $scheduled = wp_schedule_event(
                time() + MINUTE_IN_SECONDS,
                'every_15_minutes',
                'cartlane_check_abandoned_carts'
            );
            $scheduler_repaired = ! is_wp_error( $scheduled ) && false !== $scheduled;
        }

        update_option( 'cartlane_revenue_rescue_autopilot_version', self::VERSION, false );
        update_option( 'cartlane_revenue_rescue_autopilot_enabled_at', gmdate( 'Y-m-d H:i:s' ), false );

        Health_Orchestrator::invalidate_cache();
        Cache_Version::bump();
        Recorder::record(
            'revenue_rescue_enabled',
            [
                'privacy_anonymous'       => true,
                'omit_analytics_session'  => true,
                'skip_session_context'    => true,
                'source'                  => 'autopilot',
                'applied_count'           => count( $applied ),
                'preserved_count'         => count( $preserved ),
                'scheduler_repaired'      => $scheduler_repaired,
            ]
        );

        return [
            'enabled'            => 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' ),
            'applied'            => array_values( $applied ),
            'preserved'          => array_values( $preserved ),
            'scheduler_repaired' => $scheduler_repaired,
            'enabled_at'         => sanitize_text_field( (string) get_option( 'cartlane_revenue_rescue_autopilot_enabled_at', '' ) ),
            'version'            => self::VERSION,
        ];
    }

    /** @return array<string,mixed> */
    public function status(): array {
        $enabled_at = sanitize_text_field( (string) get_option( 'cartlane_revenue_rescue_autopilot_enabled_at', '' ) );

        return [
            'active'     => '' !== $enabled_at && 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' ),
            'enabled_at' => $enabled_at,
            'version'    => sanitize_text_field( (string) get_option( 'cartlane_revenue_rescue_autopilot_version', '' ) ),
        ];
    }

    /**
     * Preserve merchant customizations while filling missing settings.
     * Recovery itself is the only setting Autopilot is allowed to turn on.
     *
     * @param array<int,string> $applied
     * @param array<int,string> $preserved
     */
    private function ensure_option( string $key, mixed $fallback_value, array &$applied, array &$preserved, bool $force = false ): void {
        $existing = get_option( $key, null );

        if ( $force ) {
            if ( $existing !== $fallback_value ) {
                update_option( $key, $fallback_value, false );
                $applied[] = $key;
                return;
            }
            $preserved[] = $key;
            return;
        }

        if ( null === $existing || '' === $existing ) {
            update_option( $key, $fallback_value, false );
            $applied[] = $key;
            return;
        }

        $preserved[] = $key;
    }
}
