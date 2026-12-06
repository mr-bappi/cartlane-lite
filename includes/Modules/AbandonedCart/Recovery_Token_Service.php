<?php
namespace CartLane\Modules\AbandonedCart;

use DateTimeImmutable;
use DateTimeZone;

// phpcs:disable WordPress.DateTime.RestrictedFunctions.date_date -- Recovery tokens use explicit UTC timestamps for deterministic signatures.

defined( 'ABSPATH' ) || exit;

/**
 * Issues and verifies stable signed recovery tokens without storing raw bearer values.
 */
final class Recovery_Token_Service {

    public const VERSION = 1;

    private const TOKEN_PREFIX = 'r1';
    private const SIGNATURE_PATTERN = '[a-f0-9]{64}';

    /**
     * Issue the first V2 token for a recovery cycle or regenerate the existing token.
     */
    public function issue_or_reuse( object $cart ): string {
        $cart_id = absint( $cart->id ?? 0 );
        if ( $cart_id <= 0 ) {
            return '';
        }

        $expires_at = $this->normalize_mysql_datetime( (string) ( $cart->expires_at ?? '' ) );
        if ( '' === $expires_at || $this->is_expired( $expires_at ) ) {
            $expires_at = $this->new_expiry();
        }

        $issued_at  = $this->normalize_mysql_datetime( (string) ( $cart->recovery_token_issued_at ?? '' ) );
        $version   = absint( $cart->recovery_token_version ?? 0 );

        if ( self::VERSION === $version && '' !== $issued_at ) {
            $token = $this->build_token( $cart_id, $issued_at, $expires_at );
            if ( '' === $token ) {
                return '';
            }

            $expected_hash = cartlane_hash_token( $token );
            $stored_hash   = sanitize_text_field( (string) ( $cart->recovery_token_hash ?? '' ) );

            if ( '' === $stored_hash || hash_equals( $expected_hash, $stored_hash ) ) {
                if ( '' === $stored_hash || $expires_at !== (string) ( $cart->expires_at ?? '' ) ) {
                    if ( ! $this->update_token_state(
                        $cart_id,
                        [
                            'recovery_token_hash' => $expected_hash,
                            'expires_at'           => $expires_at,
                        ],
                        [ '%s', '%s' ]
                    ) ) {
                        return '';
                    }
                }

                $this->attach_token_state( $cart, $token, $issued_at, $expires_at );
                return $token;
            }

            // Preserve the unexpected hash as a compatibility token while repairing V2 state.
            $legacy_hash  = sanitize_text_field( (string) ( $cart->legacy_recovery_token_hash ?? '' ) );
            if ( '' === $legacy_hash ) {
                $legacy_hash = $stored_hash;
            }

            if ( ! $this->update_token_state(
                $cart_id,
                [
                    'recovery_token_hash'        => $expected_hash,
                    'legacy_recovery_token_hash' => '' !== $legacy_hash ? $legacy_hash : null,
                    'expires_at'                  => $expires_at,
                ],
                [ '%s', '%s', '%s' ]
            ) ) {
                return '';
            }

            $cart->legacy_recovery_token_hash = $legacy_hash;
            $this->attach_token_state( $cart, $token, $issued_at, $expires_at );
            return $token;
        }

        $issued_at  = current_time( 'mysql', true );
        $token      = $this->build_token( $cart_id, $issued_at, $expires_at );
        $token_hash = '' !== $token ? cartlane_hash_token( $token ) : '';

        if ( '' === $token || '' === $token_hash ) {
            return '';
        }

        $legacy_hash = sanitize_text_field( (string) ( $cart->legacy_recovery_token_hash ?? '' ) );
        $current_hash = sanitize_text_field( (string) ( $cart->recovery_token_hash ?? '' ) );
        if ( '' === $legacy_hash && '' !== $current_hash ) {
            $legacy_hash = $current_hash;
        }

        if ( ! $this->update_token_state(
            $cart_id,
            [
                'recovery_token_hash'        => $token_hash,
                'legacy_recovery_token_hash' => '' !== $legacy_hash ? $legacy_hash : null,
                'recovery_token_version'     => self::VERSION,
                'recovery_token_issued_at'   => $issued_at,
                'recovery_clicked_at'        => null,
                'recovery_email_step'        => null,
                'recovery_attribution_source' => null,
                'expires_at'                  => $expires_at,
                'updated_at'                  => current_time( 'mysql', true ),
            ],
            [ '%s', '%s', '%d', '%s', '%s', '%d', '%s', '%s', '%s' ]
        ) ) {
            return '';
        }

        $cart->legacy_recovery_token_hash = $legacy_hash;
        $cart->recovery_clicked_at        = null;
        $cart->recovery_email_step        = null;
        $this->attach_token_state( $cart, $token, $issued_at, $expires_at );

        return $token;
    }

    /**
     * Resolve a recoverable cart from a V2 or legacy bearer token.
     */
    public function find_cart_by_token( string $token ): ?object {
        $token = sanitize_text_field( $token );
        if ( '' === $token ) {
            return null;
        }

        $parsed = $this->parse( $token );
        if ( null !== $parsed ) {
            $cart = $this->get_cart_by_id( $parsed['cart_id'] );
            if ( $cart && $this->verify( $cart, $token ) ) {
                $cart->validated_token_version = self::VERSION;
                $cart->validated_token_source  = 'signed_v1';
                return $cart;
            }

            return null;
        }

        return $this->find_legacy_cart( $token );
    }

    /**
     * Verify a V2 token against immutable cart token metadata.
     */
    public function verify( object $cart, string $token ): bool {
        $parsed = $this->parse( $token );
        if ( null === $parsed ) {
            return false;
        }

        $cart_id = absint( $cart->id ?? 0 );
        if ( $cart_id <= 0 || $cart_id !== $parsed['cart_id'] ) {
            return false;
        }

        if ( self::VERSION !== absint( $cart->recovery_token_version ?? 0 ) ) {
            return false;
        }

        if ( ! $this->is_recoverable_cart( $cart ) ) {
            return false;
        }

        $issued_at = $this->normalize_mysql_datetime( (string) ( $cart->recovery_token_issued_at ?? '' ) );
        $expires_at = $this->normalize_mysql_datetime( (string) ( $cart->expires_at ?? '' ) );
        if ( '' === $issued_at || '' === $expires_at || $this->is_expired( $expires_at ) ) {
            return false;
        }

        $expiry_timestamp = $this->mysql_timestamp( $expires_at );
        if ( $expiry_timestamp <= 0 || $expiry_timestamp !== $parsed['expires_at'] ) {
            return false;
        }

        $expected = $this->build_token( $cart_id, $issued_at, $expires_at );
        if ( '' === $expected || ! hash_equals( $expected, $token ) ) {
            return false;
        }

        $stored_hash = sanitize_text_field( (string) ( $cart->recovery_token_hash ?? '' ) );
        return '' !== $stored_hash && hash_equals( $stored_hash, cartlane_hash_token( $token ) );
    }

    /**
     * Sign an email-step hint so older links remain valid without losing exact step context.
     */
    public function sign_email_step( string $token, int $email_step ): string {
        $email_step = $this->normalize_email_step( $email_step );
        if ( '' === $token || 0 === $email_step ) {
            return '';
        }

        return hash_hmac(
            'sha256',
            'cartlane-recovery-step|' . cartlane_hash_token( $token ) . '|' . $email_step,
            wp_salt( 'auth' )
        );
    }

    public function verify_email_step( string $token, int $email_step, string $signature ): bool {
        $expected  = $this->sign_email_step( $token, $email_step );
        $signature = strtolower( sanitize_text_field( $signature ) );

        return '' !== $expected
            && 1 === preg_match( '/^' . self::SIGNATURE_PATTERN . '$/', $signature )
            && hash_equals( $expected, $signature );
    }

    public function sign_coupon( string $token, int $email_step, string $coupon_code ): string {
        $email_step = $this->normalize_email_step( $email_step );
        $coupon_code = strtolower( sanitize_text_field( $coupon_code ) );
        if ( '' === $token || 0 === $email_step || '' === $coupon_code ) {
            return '';
        }

        return hash_hmac(
            'sha256',
            'cartlane-recovery-coupon|' . cartlane_hash_token( $token ) . '|' . $email_step . '|' . hash( 'sha256', $coupon_code ),
            wp_salt( 'auth' )
        );
    }

    public function verify_coupon( string $token, int $email_step, string $coupon_code, string $signature ): bool {
        $expected  = $this->sign_coupon( $token, $email_step, $coupon_code );
        $signature = strtolower( sanitize_text_field( $signature ) );

        return '' !== $expected
            && 1 === preg_match( '/^' . self::SIGNATURE_PATTERN . '$/', $signature )
            && hash_equals( $expected, $signature );
    }

    public function normalize_email_step( int $email_step ): int {
        return $email_step >= 1 && $email_step <= Recovery_Sequence_Registry::MAX_STEPS ? $email_step : 0;
    }

    /**
     * @return array{cart_id:int,expires_at:int}|null
     */
    private function parse( string $token ): ?array {
        if ( 1 !== preg_match(
            '/^' . preg_quote( self::TOKEN_PREFIX, '/' ) . '\.([1-9][0-9]*)\.([1-9][0-9]*)\.(' . self::SIGNATURE_PATTERN . ')$/',
            $token,
            $matches
        ) ) {
            return null;
        }

        $cart_id    = absint( $matches[1] ?? 0 );
        $expires_at = absint( $matches[2] ?? 0 );
        if ( $cart_id <= 0 || $expires_at <= time() ) {
            return null;
        }

        return [
            'cart_id'    => $cart_id,
            'expires_at' => $expires_at,
        ];
    }

    private function build_token( int $cart_id, string $issued_at, string $expires_at ): string {
        $issued_timestamp = $this->mysql_timestamp( $issued_at );
        $expiry_timestamp = $this->mysql_timestamp( $expires_at );
        if ( $cart_id <= 0 || $issued_timestamp <= 0 || $expiry_timestamp <= $issued_timestamp ) {
            return '';
        }

        $payload = implode(
            '|',
            [
                'cartlane-recovery',
                self::TOKEN_PREFIX,
                (string) $cart_id,
                (string) $issued_timestamp,
                (string) $expiry_timestamp,
            ]
        );
        $signature = hash_hmac( 'sha256', $payload, wp_salt( 'auth' ) );

        return implode( '.', [ self::TOKEN_PREFIX, (string) $cart_id, (string) $expiry_timestamp, $signature ] );
    }

    private function get_cart_by_id( int $cart_id ): ?object {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact lookup against the plugin-owned recovery table.
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, email, cart_contents, cart_total, status, recovery_token, recovery_token_hash, legacy_recovery_token_hash, recovery_token_version, recovery_token_issued_at, recovery_clicked_at, recovery_email_step, recovery_attribution_source, recovery_cycle, emails_sent, last_activity, session_key, recovered_at, unsubscribed_at, expires_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $cart_id
            )
        );

        return is_object( $cart ) ? $cart : null;
    }

    private function find_legacy_cart( string $token ): ?object {
        global $wpdb;

        $token_hash = cartlane_hash_token( $token );
        $now        = current_time( 'mysql', true );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Compatibility lookup is limited to pre-V2 bearer tokens.
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, email, cart_contents, cart_total, status, recovery_token, recovery_token_hash, legacy_recovery_token_hash, recovery_token_version, recovery_token_issued_at, recovery_clicked_at, recovery_email_step, recovery_attribution_source, recovery_cycle, emails_sent, last_activity, session_key, recovered_at, unsubscribed_at, expires_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE recovered_at IS NULL
                   AND (expires_at IS NULL OR expires_at >= %s)
                   AND (
                        recovery_token_hash = %s
                        OR legacy_recovery_token_hash = %s
                        OR recovery_token = %s
                   )
                 LIMIT 1",
                $now,
                $token_hash,
                $token_hash,
                $token
            )
        );

        if ( ! is_object( $cart ) || ! $this->is_recoverable_cart( $cart ) ) {
            return null;
        }

        $matches_current = ! empty( $cart->recovery_token_hash )
            && hash_equals( (string) $cart->recovery_token_hash, $token_hash );
        $matches_legacy_hash = ! empty( $cart->legacy_recovery_token_hash )
            && hash_equals( (string) $cart->legacy_recovery_token_hash, $token_hash );
        $matches_plaintext = ! empty( $cart->recovery_token )
            && hash_equals( (string) $cart->recovery_token, $token );

        if ( ! $matches_current && ! $matches_legacy_hash && ! $matches_plaintext ) {
            return null;
        }

        $cart->validated_token_version = 0;
        $cart->validated_token_source  = 'legacy';
        return $cart;
    }

    private function is_recoverable_cart( object $cart ): bool {
        if ( ! empty( $cart->recovered_at ) || ! empty( $cart->unsubscribed_at ) ) {
            return false;
        }

        $status = sanitize_key( (string) ( $cart->status ?? '' ) );
        if ( 'abandoned' === $status ) {
            return true;
        }

        return 'active' === $status && ! empty( $cart->recovery_clicked_at );
    }

    private function update_token_state( int $cart_id, array $data, array $formats ): bool {
        global $wpdb;

        $data['updated_at'] = $data['updated_at'] ?? current_time( 'mysql', true );
        if ( count( $formats ) < count( $data ) ) {
            $formats[] = '%s';
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Token lifecycle state belongs to the plugin-owned recovery table.
        $updated = $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            $data,
            [ 'id' => $cart_id ],
            $formats,
            [ '%d' ]
        );

        return false !== $updated;
    }

    private function attach_token_state( object $cart, string $token, string $issued_at, string $expires_at ): void {
        $cart->recovery_url_token       = $token;
        $cart->recovery_token_hash      = cartlane_hash_token( $token );
        $cart->recovery_token_version   = self::VERSION;
        $cart->recovery_token_issued_at = $issued_at;
        $cart->expires_at              = $expires_at;
    }

    private function new_expiry(): string {
        $retention_days = Recovery_Retention::effective_days();
        return gmdate( 'Y-m-d H:i:s', time() + ( $retention_days * 86400 ) );
    }

    private function is_expired( string $mysql_datetime ): bool {
        $timestamp = $this->mysql_timestamp( $mysql_datetime );
        return $timestamp <= time();
    }

    private function mysql_timestamp( string $mysql_datetime ): int {
        $normalized = $this->normalize_mysql_datetime( $mysql_datetime );
        if ( '' === $normalized ) {
            return 0;
        }

        $date = DateTimeImmutable::createFromFormat(
            '!Y-m-d H:i:s',
            $normalized,
            new DateTimeZone( 'UTC' )
        );

        return $date instanceof DateTimeImmutable ? $date->getTimestamp() : 0;
    }

    private function normalize_mysql_datetime( string $mysql_datetime ): string {
        $mysql_datetime = sanitize_text_field( $mysql_datetime );
        if ( 1 !== preg_match( '/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $mysql_datetime ) ) {
            return '';
        }

        $date = DateTimeImmutable::createFromFormat(
            '!Y-m-d H:i:s',
            $mysql_datetime,
            new DateTimeZone( 'UTC' )
        );

        return $date instanceof DateTimeImmutable && $date->format( 'Y-m-d H:i:s' ) === $mysql_datetime
            ? $mysql_datetime
            : '';
    }
}
// phpcs:enable WordPress.DateTime.RestrictedFunctions.date_date
