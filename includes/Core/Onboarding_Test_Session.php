<?php
namespace CartLane\Core;

use CartLane\Modules\Analytics\Core\Recorder;

defined( 'ABSPATH' ) || exit;

/**
 * Manages a bounded, privacy-safe storefront verification session.
 */
final class Onboarding_Test_Session {

    public const OPTION_NAME = 'cartlane_onboarding_test_session';
    public const COOKIE_NAME = 'cartlane_onboarding_test_session';
    public const QUERY_ARG   = 'cartlane_test_session';

    private const SCHEMA_VERSION = 1;
    private const DURATION       = 30 * MINUTE_IN_SECONDS;
    private const STATUSES       = [ 'idle', 'active', 'complete', 'stopped', 'expired' ];
    private const TRACKED_EVENTS = [ 'add_to_cart', 'side_cart_open', 'checkout_view', 'bump_impression' ];

    private static bool $bootstrap_redirect = false;

    public static function register_hooks(): void {
        add_action( 'init', [ self::class, 'bootstrap_request' ], 1 );
        add_action( 'template_redirect', [ self::class, 'redirect_bootstrap_request' ], 1 );
        add_filter( 'cartlane_analytics_event_meta_before_record', [ self::class, 'enrich_event_meta' ], 10, 2 );
        add_action( 'wp_ajax_cartlane_track_onboarding_test_event', [ self::class, 'ajax_track_event' ] );
        add_action( 'wp_ajax_nopriv_cartlane_track_onboarding_test_event', [ self::class, 'ajax_track_event' ] );
    }

    /**
     * @return array<string,mixed>
     */
    public static function start(): array {
        $started_at = self::now_timestamp();
        $session    = [
            'schema_version' => self::SCHEMA_VERSION,
            'id'             => wp_generate_uuid4(),
            'status'         => 'active',
            'started_at'     => gmdate( 'Y-m-d H:i:s', $started_at ),
            'expires_at'     => gmdate( 'Y-m-d H:i:s', $started_at + self::DURATION ),
            'completed_at'   => '',
            'stopped_at'     => '',
        ];

        update_option( self::OPTION_NAME, $session, false );
        self::clear_cookie();

        return self::normalize( $session );
    }

    /**
     * @return array<string,mixed>
     */
    public static function get(): array {
        $stored  = get_option( self::OPTION_NAME, [] );
        $session = self::normalize( is_array( $stored ) ? $stored : [] );

        if ( 'active' === $session['status'] && self::has_expired( $session ) ) {
            $session['status'] = 'expired';
            update_option( self::OPTION_NAME, $session, false );
            self::clear_cookie();
        }

        return $session;
    }

    /**
     * @return array<string,mixed>
     */
    public static function stop(): array {
        $session = self::get();
        if ( 'active' === $session['status'] ) {
            $session['status']     = 'stopped';
            $session['stopped_at'] = current_time( 'mysql', true );
            update_option( self::OPTION_NAME, $session, false );
        }

        self::clear_cookie();
        return $session;
    }

    /**
     * @return array<string,mixed>
     */
    public static function complete(): array {
        $session = self::get();
        if ( '' !== $session['id'] && 'complete' !== $session['status'] ) {
            $session['status']       = 'complete';
            $session['completed_at'] = current_time( 'mysql', true );
            update_option( self::OPTION_NAME, $session, false );
        }

        self::clear_cookie();
        return $session;
    }

    /**
     * @return array<string,mixed>
     */
    public static function public_payload( string $storefront_url ): array {
        $session = self::get();
        $status  = $session['status'];
        $expires = self::timestamp_from_mysql( (string) $session['expires_at'] );
        $now     = self::now_timestamp();

        return [
            'id'                => $session['id'],
            'status'            => $status,
            'started_at'        => $session['started_at'],
            'expires_at'        => $session['expires_at'],
            'completed_at'      => $session['completed_at'],
            'stopped_at'        => $session['stopped_at'],
            'seconds_remaining' => 'active' === $status ? max( 0, $expires - $now ) : 0,
            'launch_url'        => 'active' === $status && '' !== $storefront_url
                ? self::build_launch_url( $storefront_url, $session )
                : '',
        ];
    }

    public static function bootstrap_request(): void {
        // The signed, short-lived token is the public bootstrap credential.
        // phpcs:disable WordPress.Security.NonceVerification.Recommended
        $token = isset( $_GET[ self::QUERY_ARG ] )
            ? sanitize_text_field( wp_unslash( $_GET[ self::QUERY_ARG ] ) )
            : '';
        // phpcs:enable WordPress.Security.NonceVerification.Recommended

        if ( '' === $token ) {
            return;
        }

        self::$bootstrap_redirect = true;
        $session                  = self::validate_token( $token );

        if ( null === $session ) {
            self::clear_cookie();
            return;
        }

        self::set_cookie( $token, self::timestamp_from_mysql( (string) $session['expires_at'] ) );
    }

    public static function redirect_bootstrap_request(): void {
        if ( ! self::$bootstrap_redirect || headers_sent() ) {
            return;
        }

        $request_uri = isset( $_SERVER['REQUEST_URI'] )
            ? esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) )
            : '/';
        $target = self::remove_query_argument( $request_uri, self::QUERY_ARG );

        wp_safe_redirect( $target, 302, 'CartLane' );
        exit;
    }

    /**
     * @param array<string,mixed> $meta Event metadata.
     * @return array<string,mixed>
     */
    public static function enrich_event_meta( array $meta, string $event_type ): array {
        $event_type = sanitize_key( $event_type );
        if ( ! in_array( $event_type, self::TRACKED_EVENTS, true ) ) {
            return $meta;
        }

        $session = self::current_request_session();
        if ( null === $session ) {
            return $meta;
        }

        $meta['onboarding_test']            = true;
        $meta['onboarding_test_session_id'] = $session['id'];

        return $meta;
    }

    public static function ajax_track_event(): void {
        check_ajax_referer( 'cartlane_cart_nonce', 'nonce' );

        $session = self::current_request_session();
        if ( null === $session ) {
            wp_send_json_error(
                [ 'message' => cartlane_i18n_text( 'The onboarding test session is not active.', 'cartlane' ) ],
                409
            );
            return;
        }

        $event = sanitize_key( wp_unslash( $_POST['event'] ?? '' ) );
        if ( 'side_cart_open' !== $event ) {
            wp_send_json_error(
                [ 'message' => cartlane_i18n_text( 'Unsupported onboarding test event.', 'cartlane' ) ],
                400
            );
            return;
        }

        $transient_key = 'cartlane_test_side_cart_' . hash( 'sha256', (string) $session['id'] );
        if ( get_transient( $transient_key ) ) {
            wp_send_json_success( [ 'tracked' => false ] );
            return;
        }

        $tracked = Recorder::record(
            'side_cart_open',
            [
                'source'                     => 'side_cart',
                'onboarding_test'            => true,
                'onboarding_test_session_id' => $session['id'],
            ]
        );

        if ( $tracked ) {
            set_transient( $transient_key, 1, self::DURATION );
        }

        wp_send_json_success( [ 'tracked' => $tracked ] );
    }

    public static function is_current_request_active(): bool {
        return null !== self::current_request_session();
    }

    public static function current_request_id(): string {
        $session = self::current_request_session();
        return null !== $session ? (string) $session['id'] : '';
    }

    /**
     * @return array<int,string>
     */
    public static function tracked_events(): array {
        return self::TRACKED_EVENTS;
    }

    /**
     * @param array<string,mixed> $session Session data.
     */
    private static function build_launch_url( string $storefront_url, array $session ): string {
        $token = self::create_token( $session );
        if ( '' === $token ) {
            return '';
        }

        $parts = wp_parse_url( $storefront_url );
        if ( ! is_array( $parts ) ) {
            return '';
        }

        $query = [];
        if ( isset( $parts['query'] ) && is_string( $parts['query'] ) ) {
            parse_str( $parts['query'], $query );
        }
        $query[ self::QUERY_ARG ] = $token;

        $scheme   = isset( $parts['scheme'] ) ? $parts['scheme'] . '://' : '';
        $user     = $parts['user'] ?? '';
        $pass     = isset( $parts['pass'] ) ? ':' . $parts['pass'] : '';
        $auth     = '' !== $user ? $user . $pass . '@' : '';
        $host     = $parts['host'] ?? '';
        $port     = isset( $parts['port'] ) ? ':' . $parts['port'] : '';
        $path     = $parts['path'] ?? '/';
        $fragment = isset( $parts['fragment'] ) ? '#' . $parts['fragment'] : '';

        return esc_url_raw( $scheme . $auth . $host . $port . $path . '?' . http_build_query( $query ) . $fragment );
    }

    /**
     * @param array<string,mixed> $session Session data.
     */
    private static function create_token( array $session ): string {
        $session_id = sanitize_text_field( (string) ( $session['id'] ?? '' ) );
        $expires_at = self::timestamp_from_mysql( (string) ( $session['expires_at'] ?? '' ) );
        if ( '' === $session_id || $expires_at <= 0 ) {
            return '';
        }

        $payload   = $session_id . '|' . $expires_at;
        $signature = hash_hmac( 'sha256', $payload, wp_salt( 'auth' ) );

        return rawurlencode( $session_id . '.' . $expires_at . '.' . $signature );
    }

    /**
     * @return array<string,mixed>|null
     */
    private static function validate_token( string $token ): ?array {
        $token = rawurldecode( $token );
        $parts = explode( '.', $token );
        if ( 3 !== count( $parts ) ) {
            return null;
        }

        [ $session_id, $expires_at, $signature ] = $parts;
        $session_id = sanitize_text_field( $session_id );
        $expires_at = absint( $expires_at );
        $signature  = sanitize_text_field( $signature );

        if ( '' === $session_id || $expires_at <= self::now_timestamp() || 64 !== strlen( $signature ) ) {
            return null;
        }

        $expected = hash_hmac( 'sha256', $session_id . '|' . $expires_at, wp_salt( 'auth' ) );
        if ( ! hash_equals( $expected, $signature ) ) {
            return null;
        }

        $session = self::get();
        if ( 'active' !== $session['status'] || $session_id !== $session['id'] ) {
            return null;
        }

        $stored_expires = self::timestamp_from_mysql( (string) $session['expires_at'] );
        if ( $stored_expires !== $expires_at ) {
            return null;
        }

        return $session;
    }

    /**
     * @return array<string,mixed>|null
     */
    private static function current_request_session(): ?array {
        $token = isset( $_COOKIE[ self::COOKIE_NAME ] )
            ? sanitize_text_field( wp_unslash( $_COOKIE[ self::COOKIE_NAME ] ) )
            : '';

        return '' !== $token ? self::validate_token( $token ) : null;
    }

    private static function set_cookie( string $token, int $expires_at ): void {
        if ( 'cli' === PHP_SAPI || headers_sent() || $expires_at <= self::now_timestamp() ) {
            return;
        }

        $path   = defined( 'COOKIEPATH' ) && COOKIEPATH ? COOKIEPATH : '/';
        $domain = defined( 'COOKIE_DOMAIN' ) ? (string) COOKIE_DOMAIN : '';

        setcookie(
            self::COOKIE_NAME,
            $token,
            [
                'expires'  => $expires_at,
                'path'     => $path,
                'domain'   => $domain,
                'secure'   => function_exists( 'is_ssl' ) && is_ssl(),
                'httponly' => true,
                'samesite' => 'Lax',
            ]
        );
        $_COOKIE[ self::COOKIE_NAME ] = $token;
    }

    private static function clear_cookie(): void {
        unset( $_COOKIE[ self::COOKIE_NAME ] );

        if ( 'cli' === PHP_SAPI || headers_sent() ) {
            return;
        }

        $path   = defined( 'COOKIEPATH' ) && COOKIEPATH ? COOKIEPATH : '/';
        $domain = defined( 'COOKIE_DOMAIN' ) ? (string) COOKIE_DOMAIN : '';

        setcookie(
            self::COOKIE_NAME,
            '',
            [
                'expires'  => time() - 3600,
                'path'     => $path,
                'domain'   => $domain,
                'secure'   => function_exists( 'is_ssl' ) && is_ssl(),
                'httponly' => true,
                'samesite' => 'Lax',
            ]
        );
    }

    /**
     * @param array<string,mixed> $session Session data.
     */
    private static function has_expired( array $session ): bool {
        return self::timestamp_from_mysql( (string) $session['expires_at'] ) <= self::now_timestamp();
    }

    private static function now_timestamp(): int {
        $current = current_time( 'mysql', true );
        $parsed  = strtotime( $current . ' UTC' );
        return false !== $parsed ? $parsed : time();
    }

    private static function timestamp_from_mysql( string $value ): int {
        if ( '' === $value ) {
            return 0;
        }

        $parsed = strtotime( $value . ' UTC' );
        return false !== $parsed ? $parsed : 0;
    }

    private static function remove_query_argument( string $request_uri, string $argument ): string {
        $parts = wp_parse_url( $request_uri );
        if ( ! is_array( $parts ) ) {
            return '/';
        }

        $query = [];
        if ( isset( $parts['query'] ) && is_string( $parts['query'] ) ) {
            parse_str( $parts['query'], $query );
        }
        unset( $query[ $argument ] );

        $path     = $parts['path'] ?? '/';
        $fragment = isset( $parts['fragment'] ) ? '#' . $parts['fragment'] : '';
        return $path . ( [] !== $query ? '?' . http_build_query( $query ) : '' ) . $fragment;
    }

    /**
     * @param array<string,mixed> $session Session data.
     * @return array<string,mixed>
     */
    private static function normalize( array $session ): array {
        $defaults = [
            'schema_version' => self::SCHEMA_VERSION,
            'id'             => '',
            'status'         => 'idle',
            'started_at'     => '',
            'expires_at'     => '',
            'completed_at'   => '',
            'stopped_at'     => '',
        ];
        $session = wp_parse_args( $session, $defaults );
        $status  = sanitize_key( (string) $session['status'] );

        return [
            'schema_version' => self::SCHEMA_VERSION,
            'id'             => sanitize_text_field( (string) $session['id'] ),
            'status'         => in_array( $status, self::STATUSES, true ) ? $status : 'idle',
            'started_at'     => sanitize_text_field( (string) $session['started_at'] ),
            'expires_at'     => sanitize_text_field( (string) $session['expires_at'] ),
            'completed_at'   => sanitize_text_field( (string) $session['completed_at'] ),
            'stopped_at'     => sanitize_text_field( (string) $session['stopped_at'] ),
        ];
    }

    private function __construct() {}
}
