<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Resolves one privacy-safe visit identity across Free and Pro events.
 */
final class Analytics_Session_Resolver {

    private const HASH_PREFIX   = 'cartlane_analytics|';
    private const WC_SESSION_ID = 'cartlane_analytics_session_id';

    private static string $request_visit_id = '';

    /**
     * Resolve an existing canonical ID, the active CartLane visit, or a known feature session key.
     */
    public static function resolve( string $known_session_key = '', string $known_session_id = '' ): string {
        $known_session_id = self::normalize_canonical_id( $known_session_id );
        if ( '' !== $known_session_id ) {
            return $known_session_id;
        }

        $woocommerce_session_id = self::woocommerce_visit_id();
        if ( '' !== $woocommerce_session_id ) {
            return $woocommerce_session_id;
        }

        $known_session_key = self::normalize_session_key( $known_session_key );
        if ( '' !== $known_session_key ) {
            return self::hash_key( $known_session_key );
        }

        if ( '' === self::$request_visit_id ) {
            self::$request_visit_id = wp_generate_uuid4();
        }

        return self::$request_visit_id;
    }

    /**
     * Convert a raw internal session key into the canonical analytics identity.
     */
    public static function hash_key( string $session_key ): string {
        return hash( 'sha256', self::HASH_PREFIX . $session_key );
    }

    /**
     * Rotate the canonical visit identity for a new checkout attempt.
     */
    public static function rotate(): string {
        self::$request_visit_id = wp_generate_uuid4();

        if ( function_exists( 'WC' ) && WC() && WC()->session ) {
            $session = WC()->session;
            if ( method_exists( $session, 'set' ) ) {
                $session->set( self::WC_SESSION_ID, self::$request_visit_id );
            }
        }

        return self::$request_visit_id;
    }

    private static function woocommerce_visit_id(): string {
        if ( ! function_exists( 'WC' ) || ! WC() || ! WC()->session ) {
            return '';
        }

        $session = WC()->session;
        if ( ! method_exists( $session, 'get' ) || ! method_exists( $session, 'set' ) ) {
            return '';
        }

        $session_id = self::normalize_canonical_id( (string) $session->get( self::WC_SESSION_ID ) );
        if ( '' !== $session_id ) {
            self::$request_visit_id = $session_id;
            return $session_id;
        }

        $session_id = '' !== self::$request_visit_id
            ? self::$request_visit_id
            : wp_generate_uuid4();
        $session->set( self::WC_SESSION_ID, $session_id );
        self::$request_visit_id = $session_id;

        return $session_id;
    }

    /**
     * Reset request-local state for isolated unit tests.
     *
     * @internal
     */
    public static function reset_runtime_state(): void {
        self::$request_visit_id = '';
    }

    private static function normalize_session_key( string $session_key ): string {
        $session_key = sanitize_text_field( $session_key );
        return substr( $session_key, 0, 512 );
    }

    private static function normalize_canonical_id( string $session_id ): string {
        $session_id = strtolower( sanitize_text_field( $session_id ) );
        if ( 1 === preg_match( '/^[a-f0-9]{64}$/', $session_id ) ) {
            return $session_id;
        }

        if ( 1 === preg_match( '/^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/', $session_id ) ) {
            return $session_id;
        }

        return '';
    }

    private function __construct() {}
}
