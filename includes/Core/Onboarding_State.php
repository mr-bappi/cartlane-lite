<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

/**
 * Stores the durable first-run onboarding state for one WordPress site.
 */
final class Onboarding_State {

    public const OPTION_NAME = 'cartlane_onboarding_state';
    public const REDIRECT_TRANSIENT = 'cartlane_onboarding_redirect';
    public const SCHEMA_VERSION = 2;

    private const REDIRECT_TTL = 10 * MINUTE_IN_SECONDS;
    private const STATUSES = [ 'pending', 'in_progress', 'complete' ];
    private const STEPS = [ 'store_check', 'essentials', 'test_flow', 'go_live' ];
    private const PROMPTS = [ 'order_bumps', 'cart_recovery', 'analytics', 'first_value' ];

    public static function initialize( bool $fresh_install ): void {
        $stored = get_option( self::OPTION_NAME, null );
        if ( is_array( $stored ) ) {
            return;
        }

        $now   = current_time( 'mysql', true );
        $state = [
            'schema_version'    => self::SCHEMA_VERSION,
            'status'            => $fresh_install ? 'pending' : 'complete',
            'current_step'      => $fresh_install ? 'store_check' : 'go_live',
            'started_at'        => $now,
            'skipped_at'        => '',
            'completed_at'      => $fresh_install ? '' : $now,
            'source'            => $fresh_install ? 'fresh_install' : 'legacy_install',
            'dismissed_prompts' => [],
            'redirect_pending'   => $fresh_install,
        ];

        add_option( self::OPTION_NAME, $state, '', false );

        if ( $fresh_install ) {
            set_transient( self::REDIRECT_TRANSIENT, 1, self::REDIRECT_TTL );
        }
    }

    public static function get(): array {
        $stored = get_option( self::OPTION_NAME, [] );
        return self::normalize( is_array( $stored ) ? $stored : [] );
    }

    public static function set_step( string $step ): array {
        $step = sanitize_key( $step );
        if ( ! in_array( $step, self::STEPS, true ) ) {
            return self::get();
        }

        $state                 = self::get();
        $state['current_step'] = $step;
        if ( 'complete' !== $state['status'] ) {
            $state['status'] = 'in_progress';
        }

        return self::persist( $state );
    }

    public static function skip(): array {
        $state               = self::get();
        $state['status']     = 'complete' === $state['status'] ? 'complete' : 'in_progress';
        $state['skipped_at']      = current_time( 'mysql', true );
        $state['redirect_pending'] = false;
        delete_transient( self::REDIRECT_TRANSIENT );

        return self::persist( $state );
    }

    public static function complete(): array {
        $state                    = self::get();
        $state['status']          = 'complete';
        $state['current_step']    = 'go_live';
        $state['completed_at']    = current_time( 'mysql', true );
        $state['redirect_pending'] = false;
        delete_transient( self::REDIRECT_TRANSIENT );

        return self::persist( $state );
    }

    public static function dismiss_prompt( string $prompt ): array {
        $prompt = sanitize_key( $prompt );
        if ( ! in_array( $prompt, self::PROMPTS, true ) ) {
            return self::get();
        }

        $state                      = self::get();
        $state['dismissed_prompts'] = array_values(
            array_unique( array_merge( $state['dismissed_prompts'], [ $prompt ] ) )
        );

        return self::persist( $state );
    }

    public static function should_redirect(): bool {
        $state = self::get();

        if ( 'complete' === $state['status'] || 'fresh_install' !== $state['source'] ) {
            return false;
        }

        return ! empty( $state['redirect_pending'] )
            || (bool) get_transient( self::REDIRECT_TRANSIENT );
    }

    public static function mark_redirect_consumed(): void {
        $state = self::get();

        if ( ! empty( $state['redirect_pending'] ) ) {
            $state['redirect_pending'] = false;
            self::persist( $state );
        }

        delete_transient( self::REDIRECT_TRANSIENT );
    }

    /**
     * Backward-compatible one-shot redirect consumer.
     */
    public static function consume_redirect(): bool {
        if ( ! self::should_redirect() ) {
            return false;
        }

        self::mark_redirect_consumed();
        return true;
    }

    public static function steps(): array {
        return self::STEPS;
    }

    public static function prompts(): array {
        return self::PROMPTS;
    }

    private static function persist( array $state ): array {
        $normalized = self::normalize( $state );
        update_option( self::OPTION_NAME, $normalized, false );
        return $normalized;
    }

    private static function normalize( array $state ): array {
        $defaults = [
            'schema_version'    => self::SCHEMA_VERSION,
            'status'            => 'pending',
            'current_step'      => 'store_check',
            'started_at'        => current_time( 'mysql', true ),
            'skipped_at'        => '',
            'completed_at'      => '',
            'source'            => 'fresh_install',
            'dismissed_prompts' => [],
            'redirect_pending'   => false,
        ];
        $state = wp_parse_args( $state, $defaults );

        $status            = sanitize_key( (string) $state['status'] );
        $step              = sanitize_key( (string) $state['current_step'] );
        $source            = sanitize_key( (string) $state['source'] );
        $dismissed_prompts = array_values(
            array_filter(
                array_map( 'sanitize_key', is_array( $state['dismissed_prompts'] ) ? $state['dismissed_prompts'] : [] ),
                static fn( string $prompt ): bool => in_array( $prompt, self::PROMPTS, true )
            )
        );

        return [
            'schema_version'    => self::SCHEMA_VERSION,
            'status'            => in_array( $status, self::STATUSES, true ) ? $status : 'pending',
            'current_step'      => in_array( $step, self::STEPS, true ) ? $step : 'store_check',
            'started_at'        => sanitize_text_field( (string) $state['started_at'] ),
            'skipped_at'        => sanitize_text_field( (string) $state['skipped_at'] ),
            'completed_at'      => sanitize_text_field( (string) $state['completed_at'] ),
            'source'            => in_array( $source, [ 'fresh_install', 'legacy_install' ], true ) ? $source : 'fresh_install',
            'dismissed_prompts' => array_values( array_unique( $dismissed_prompts ) ),
            'redirect_pending'   => (bool) $state['redirect_pending'],
        ];
    }

    private function __construct() {}
}
