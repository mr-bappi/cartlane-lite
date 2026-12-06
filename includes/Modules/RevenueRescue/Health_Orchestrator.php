<?php
namespace CartLane\Modules\RevenueRescue;

use CartLane\Modules\AbandonedCart\Recovery_Scheduler;
use CartLane\Modules\AbandonedCart\Recovery_Sequence_Registry;
use CartLane\Modules\AbandonedCart\Recovery_Token_Service;
use CartLane\Modules\Analytics\Core\Recorder;

defined( 'ABSPATH' ) || exit;

final class Health_Orchestrator {
    public const SCHEMA_VERSION = '1.0';
    private const CACHE_KEY = 'cartlane_revenue_rescue_health_v1';
    private const CACHE_TTL = 120;

    /**
     * @param array<string,mixed> $context Preloaded Dashboard context where available.
     * @return array<string,mixed>
     */
    public function get( array $context = [], bool $force = false ): array {
        $this->record_first_view();
        if ( ! $force && empty( $context ) ) {
            $cached = get_transient( self::CACHE_KEY );
            if ( is_array( $cached ) && self::SCHEMA_VERSION === (string) ( $cached['schema_version'] ?? '' ) ) {
                return $cached;
            }
        }

        $checks = $this->baseline_checks( $context );
        $capabilities = [
            'abandoned_cart_recovery' => [ 'available' => true, 'plan' => 'free' ],
            'payment_rescue' => [ 'available' => false, 'plan' => cartlane_is_pro() ? 'pro' : 'free' ],
        ];
        $actions = [];
        $base_recovered_carts = is_numeric( $context['recovered_carts'] ?? null ) ? max( 0, (int) $context['recovered_carts'] ) : 0;
        $base_recovered_revenue = is_numeric( $context['recovered_revenue'] ?? null ) ? max( 0, (float) $context['recovered_revenue'] ) : 0.0;
        $abandoned_carts = is_numeric( $context['abandoned_carts'] ?? null ) ? max( 0, (int) $context['abandoned_carts'] ) : 0;
        $outcomes = [
            'recoverable_opportunities' => max( 0, $abandoned_carts - $base_recovered_carts ),
            'recovered_orders' => $base_recovered_carts,
            'recovered_revenue' => round( $base_recovered_revenue, 2 ),
            'payment_recoverable_opportunities' => 0,
            'payment_recovered_orders' => 0,
            'payment_recovered_revenue' => 0.0,
        ];

        foreach ( Health_Registry::instance()->extensions( $context ) as $extension ) {
            foreach ( is_array( $extension['checks'] ?? null ) ? $extension['checks'] : [] as $check ) {
                if ( is_array( $check ) ) {
                    $checks[] = $this->normalize_check( $check );
                }
            }
            if ( is_array( $extension['capabilities'] ?? null ) ) {
                $capabilities = array_replace_recursive( $capabilities, $extension['capabilities'] );
            }
            foreach ( is_array( $extension['actions'] ?? null ) ? $extension['actions'] : [] as $action ) {
                if ( is_array( $action ) ) {
                    $actions[] = $this->normalize_action( $action );
                }
            }
            if ( is_array( $extension['outcomes'] ?? null ) ) {
                $extension_outcomes = $extension['outcomes'];
                $outcomes['payment_recoverable_opportunities'] += max( 0, absint( $extension_outcomes['payment_recoverable_opportunities'] ?? 0 ) );
                $outcomes['payment_recovered_orders'] += max( 0, absint( $extension_outcomes['payment_recovered_orders'] ?? 0 ) );
                $outcomes['payment_recovered_revenue'] += max( 0, (float) ( $extension_outcomes['payment_recovered_revenue'] ?? 0 ) );
            }
        }

        $outcomes['recoverable_opportunities'] += $outcomes['payment_recoverable_opportunities'];
        $outcomes['recovered_orders'] += $outcomes['payment_recovered_orders'];
        $outcomes['recovered_revenue'] = round( $outcomes['recovered_revenue'] + $outcomes['payment_recovered_revenue'], 2 );
        $outcomes['payment_recovered_revenue'] = round( $outcomes['payment_recovered_revenue'], 2 );
        $outcomes['first_win'] = $outcomes['recovered_orders'] > 0 && $outcomes['recovered_revenue'] > 0
            ? [ 'achieved' => true, 'amount' => $outcomes['recovered_revenue'] ]
            : [ 'achieved' => false, 'amount' => 0.0 ];

        foreach ( $checks as $check ) {
            if ( is_array( $check['action'] ?? null ) ) {
                $actions[] = $this->normalize_action( $check['action'] );
            }
        }

        $summary = $this->summary( $checks );
        $result = [
            'schema_version' => self::SCHEMA_VERSION,
            'status' => $summary['status'],
            'score' => $summary['score'],
            'total' => $summary['total'],
            'checks' => $checks,
            'actions' => array_slice( $this->rank_actions( $actions ), 0, 3 ),
            'outcomes' => $outcomes,
            'capabilities' => $capabilities,
            'autopilot' => ( new Autopilot_Service() )->status(),
            'last_test' => ( new Recovery_Test_Service() )->last_result(),
        ];

        if ( empty( $context ) ) {
            set_transient( self::CACHE_KEY, $result, self::CACHE_TTL );
        }
        return $result;
    }


    private function record_first_view(): void {
        $user_id = get_current_user_id();
        if ( $user_id <= 0 || get_user_meta( $user_id, 'cartlane_revenue_rescue_viewed', true ) ) {
            return;
        }

        update_user_meta( $user_id, 'cartlane_revenue_rescue_viewed', gmdate( 'Y-m-d H:i:s' ) );
        Recorder::record(
            'revenue_rescue_viewed',
            [
                'privacy_anonymous'      => true,
                'omit_analytics_session' => true,
                'skip_session_context'   => true,
                'surface'                => 'dashboard',
            ]
        );
    }

    public static function invalidate_cache(): void {
        delete_transient( self::CACHE_KEY );
    }

    /** @param array<string,mixed> $context */
    private function baseline_checks( array $context ): array {
        $enabled = array_key_exists( 'recovery_enabled', $context ) ? true === $context['recovery_enabled'] : 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' );
        $sequence = Recovery_Sequence_Registry::instance()->resolve( (object) [], 'free', 'free-default' );
        $cron = array_key_exists( 'cron_abandoned_check', $context ) ? true === $context['cron_abandoned_check'] : false !== wp_next_scheduled( 'cartlane_check_abandoned_carts' );
        $scheduler_available = ( new Recovery_Scheduler() )->is_available();
        $failures = is_numeric( $context['recovery_email_failures'] ?? null ) ? max( 0, (int) $context['recovery_email_failures'] ) : 0;
        $verified_at = sanitize_text_field( (string) get_option( 'cartlane_recovery_email_verified_at', '' ) );
        $token_service = new Recovery_Token_Service();
        $signature = $token_service->sign_email_step( 'cartlane-health-check', 1 );
        $token_ok = '' !== $signature && $token_service->verify_email_step( 'cartlane-health-check', 1, $signature );

        return [
            $this->check( 'recovery_automation', $enabled ? 'ready' : 'inactive', $enabled ? 'success' : 'critical', $enabled ? 'recovery_enabled' : 'recovery_disabled', $enabled ? null : $this->action( 'enable_recovery', 'execute', '/abandoned-cart', 100 ) ),
            $this->check( 'recovery_sequence', ! empty( $sequence ) ? 'ready' : 'needs_attention', ! empty( $sequence ) ? 'success' : 'critical', ! empty( $sequence ) ? 'sequence_ready' : 'sequence_missing', ! empty( $sequence ) ? null : $this->action( 'open_recovery_settings', 'navigate', '/abandoned-cart', 95 ) ),
            $this->check( 'recovery_scheduler', $cron && $scheduler_available ? 'ready' : 'needs_attention', $cron && $scheduler_available ? 'success' : 'critical', ! $cron ? 'scanner_cron_missing' : ( ! $scheduler_available ? 'action_scheduler_unavailable' : 'scheduler_ready' ), ! $cron ? $this->action( 'repair_scheduler', 'execute', '/abandoned-cart', 90 ) : ( ! $scheduler_available ? $this->action( 'open_recovery_settings', 'navigate', '/abandoned-cart', 90 ) : null ) ),
            $this->check( 'recovery_email_delivery', $failures > 0 ? 'needs_attention' : ( '' !== $verified_at ? 'ready' : 'not_verified' ), $failures > 0 ? 'warning' : ( '' !== $verified_at ? 'success' : 'info' ), $failures > 0 ? 'delivery_failures_detected' : ( '' !== $verified_at ? 'test_email_verified' : 'test_email_not_verified' ), $failures > 0 || '' === $verified_at ? $this->action( 'send_test_email', 'navigate', '/abandoned-cart', $failures > 0 ? 85 : 60 ) : null, [ 'verified_at' => $verified_at, 'failure_count' => $failures ] ),
            $this->check( 'recovery_link', $token_ok ? 'ready' : 'needs_attention', $token_ok ? 'success' : 'critical', $token_ok ? 'token_signing_ready' : 'token_signing_failed', $token_ok ? null : $this->action( 'open_recovery_settings', 'navigate', '/abandoned-cart', 80 ) ),
            $this->check( 'store_readiness', class_exists( 'WooCommerce' ) ? 'ready' : 'unavailable', class_exists( 'WooCommerce' ) ? 'success' : 'critical', class_exists( 'WooCommerce' ) ? 'woocommerce_ready' : 'woocommerce_unavailable', null ),
        ];
    }

    private function check( string $key, string $status, string $severity, string $reason, ?array $action = null, array $meta = [] ): array {
        return $this->normalize_check(
            [
                'key'         => $key,
                'status'      => $status,
                'severity'    => $severity,
                'reason_code' => $reason,
                'action'      => $action,
                'meta'        => $meta,
            ]
        );
    }

    private function action( string $key, string $type, string $route, int $priority ): array {
        return $this->normalize_action(
            [
                'key'      => $key,
                'type'     => $type,
                'route'    => $route,
                'priority' => $priority,
            ]
        );
    }

    /** @param array<string,mixed> $check */
    private function normalize_check( array $check ): array {
        $status = sanitize_key( (string) ( $check['status'] ?? 'unavailable' ) );
        $severity = sanitize_key( (string) ( $check['severity'] ?? 'info' ) );
        return [
            'key' => sanitize_key( (string) ( $check['key'] ?? '' ) ),
            'status' => in_array( $status, [ 'ready', 'needs_attention', 'not_verified', 'inactive', 'unavailable', 'locked' ], true ) ? $status : 'unavailable',
            'severity' => in_array( $severity, [ 'critical', 'warning', 'info', 'success' ], true ) ? $severity : 'info',
            'reason_code' => sanitize_key( (string) ( $check['reason_code'] ?? '' ) ),
            'action' => is_array( $check['action'] ?? null ) ? $this->normalize_action( $check['action'] ) : null,
            'meta' => is_array( $check['meta'] ?? null ) ? $check['meta'] : [],
        ];
    }

    /** @param array<string,mixed> $action */
    private function normalize_action( array $action ): array {
        $type = sanitize_key( (string) ( $action['type'] ?? 'navigate' ) );
        return [
            'key' => sanitize_key( (string) ( $action['key'] ?? '' ) ),
            'type' => in_array( $type, [ 'execute', 'navigate' ], true ) ? $type : 'navigate',
            'route' => '/' . ltrim( sanitize_text_field( (string) ( $action['route'] ?? '/abandoned-cart' ) ), '/' ),
            'priority' => max( 0, min( 100, absint( $action['priority'] ?? 0 ) ) ),
        ];
    }

    /** @param array<int,array<string,mixed>> $actions */
    private function rank_actions( array $actions ): array {
        $deduped = [];
        foreach ( $actions as $action ) {
            $key = sanitize_key( (string) ( $action['key'] ?? '' ) );
            if ( '' === $key ) {
                continue;
            }
            if ( ! isset( $deduped[ $key ] ) || (int) $action['priority'] > (int) $deduped[ $key ]['priority'] ) {
                $deduped[ $key ] = $action;
            }
        }
        $actions = array_values( $deduped );
        usort( $actions, static fn ( array $a, array $b ): int => (int) $b['priority'] <=> (int) $a['priority'] );
        return $actions;
    }

    /** @param array<int,array<string,mixed>> $checks */
    private function summary( array $checks ): array {
        $score      = 0;
        $attention  = false;
        $unverified = false;

        foreach ( $checks as $check ) {
            $status = (string) ( $check['status'] ?? 'unavailable' );
            if ( 'ready' === $status ) {
                ++$score;
            } elseif ( in_array( $status, [ 'needs_attention', 'inactive' ], true ) ) {
                $attention = true;
            } elseif ( 'not_verified' === $status ) {
                $unverified = true;
            }
        }

        return [
            'status' => $attention ? 'needs_attention' : ( $unverified ? 'not_verified' : 'ready' ),
            'score'  => $score,
            'total'  => count( $checks ),
        ];
    }
}
