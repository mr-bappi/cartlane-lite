<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

class Integration_Settings {

    public const OPTION_KEY = 'cartlane_integrations';
    private const SECRET_PREFIX = 'cartlane-secret:v2:';
    private const LEGACY_SECRET_PREFIX = 'cartlane-secret:v1:';
    private const SECRET_IV_BYTES = 12;
    private const SECRET_TAG_BYTES = 16;

    public static function get_all(): array {
        $settings = get_option( self::OPTION_KEY, [] );
        $settings = is_array( $settings ) ? $settings : [];
        $settings = self::migrate_legacy_secrets( $settings );

        return [
            'stripe' => wp_parse_args(
                isset( $settings['stripe'] ) && is_array( $settings['stripe'] ) ? $settings['stripe'] : [],
                [
                    'enabled'              => 'no',
                    'mode'                 => 'test',
                    'publishable_key'      => '',
                    'secret_key'           => '',
                    'webhook_secret'       => '',
                    'statement_descriptor' => '',
                ]
            ),
            'paypal' => wp_parse_args(
                isset( $settings['paypal'] ) && is_array( $settings['paypal'] ) ? $settings['paypal'] : [],
                [
                    'enabled'     => 'no',
                    'mode'        => 'sandbox',
                    'client_id'   => '',
                    'secret'      => '',
                    'merchant_id' => '',
                ]
            ),
        ];
    }

    public static function get_gateway( string $gateway ): array {
        $settings = self::get_all();
        $gateway  = sanitize_key( $gateway );

        return isset( $settings[ $gateway ] ) && is_array( $settings[ $gateway ] ) ? $settings[ $gateway ] : [];
    }

    public static function public_payload(): array {
        $settings = self::get_all();

        return [
            'stripe' => [
                'enabled'             => $settings['stripe']['enabled'] ?? 'no',
                'mode'                => $settings['stripe']['mode'] ?? 'test',
                'publishableKey'      => $settings['stripe']['publishable_key'] ?? '',
                'hasSecretKey'        => self::has_secret( $settings['stripe']['secret_key'] ?? '' ),
                'hasWebhookSecret'    => self::has_secret( $settings['stripe']['webhook_secret'] ?? '' ),
                'statementDescriptor' => $settings['stripe']['statement_descriptor'] ?? '',
                'status'              => self::status_for( $settings['stripe']['enabled'] ?? 'no', self::has_secret( $settings['stripe']['secret_key'] ?? '' ) ),
            ],
            'paypal' => [
                'enabled'    => $settings['paypal']['enabled'] ?? 'no',
                'mode'       => $settings['paypal']['mode'] ?? 'sandbox',
                'clientId'   => $settings['paypal']['client_id'] ?? '',
                'hasSecret'  => self::has_secret( $settings['paypal']['secret'] ?? '' ),
                'merchantId' => $settings['paypal']['merchant_id'] ?? '',
                'status'     => self::status_for( $settings['paypal']['enabled'] ?? 'no', self::has_secret( $settings['paypal']['secret'] ?? '' ) ),
            ],
            'woocommerceGateways' => self::woocommerce_gateways_payload(),
            'realAdapters'         => Gateway_Adapter_Readiness::all(),
            'isPro'                => cartlane_is_pro(),
        ];
    }

    public static function save_all( array $settings ): void {
        update_option( self::OPTION_KEY, $settings, false );
    }

    public static function protect_secret( string $secret ): string|\WP_Error {
        $secret = trim( $secret );
        if ( '' === $secret || self::is_protected_secret( $secret ) ) {
            return $secret;
        }

        if ( ! self::encryption_is_available() ) {
            return self::encryption_error();
        }

        try {
            $iv = random_bytes( self::SECRET_IV_BYTES );
        } catch ( \Throwable $exception ) {
            unset( $exception );
            return self::encryption_error();
        }

        $tag        = '';
        $ciphertext = openssl_encrypt(
            $secret,
            'aes-256-gcm',
            self::secret_key(),
            OPENSSL_RAW_DATA,
            $iv,
            $tag,
            '',
            self::SECRET_TAG_BYTES
        );

        if ( false === $ciphertext || self::SECRET_TAG_BYTES !== strlen( $tag ) ) {
            return self::encryption_error();
        }

        // Encodes authenticated encrypted binary data for option storage; this is not executable code.
        // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode
        return self::SECRET_PREFIX . base64_encode( $iv . $tag . $ciphertext );
    }

    public static function reveal_secret( string $secret ): string {
        $secret = trim( $secret );
        if ( '' === $secret ) {
            return '';
        }

        if ( str_starts_with( $secret, self::SECRET_PREFIX ) ) {
            return self::reveal_current_secret( $secret );
        }

        if ( str_starts_with( $secret, self::LEGACY_SECRET_PREFIX ) ) {
            return self::reveal_legacy_secret( $secret );
        }

        // Never use a legacy plaintext option value as a gateway credential.
        return '';
    }

    public static function has_secret( mixed $secret ): bool {
        $secret = trim( (string) $secret );
        return self::is_protected_secret( $secret ) && '' !== self::reveal_secret( $secret );
    }

    private static function encryption_is_available(): bool {
        $available = function_exists( 'openssl_encrypt' )
            && function_exists( 'openssl_decrypt' )
            && function_exists( 'random_bytes' )
            && function_exists( 'openssl_get_cipher_methods' )
            && in_array( 'aes-256-gcm', openssl_get_cipher_methods(), true );

        /**
         * Filters whether CartLane may use the available authenticated-encryption implementation.
         *
         * Returning false fails closed and prevents a secret from being saved.
         *
         * @param bool $available Whether authenticated encryption is available.
         */
        return (bool) apply_filters( 'cartlane_secret_encryption_available', $available );
    }

    private static function encryption_error(): \WP_Error {
        return new \WP_Error(
            'cartlane_secret_encryption_unavailable',
            cartlane_i18n_text( 'Secure credential storage is unavailable on this server. The secret was not saved.', 'cartlane' ),
            [ 'status' => 500 ]
        );
    }

    private static function is_protected_secret( string $secret ): bool {
        return str_starts_with( $secret, self::SECRET_PREFIX )
            || str_starts_with( $secret, self::LEGACY_SECRET_PREFIX );
    }

    private static function reveal_current_secret( string $secret ): string {
        if ( ! self::encryption_is_available() ) {
            return '';
        }

        // Decodes the plugin's authenticated encrypted option payload; this is not executable code.
        // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_decode
        $payload = base64_decode( substr( $secret, strlen( self::SECRET_PREFIX ) ), true );
        if ( false === $payload || strlen( $payload ) <= self::SECRET_IV_BYTES + self::SECRET_TAG_BYTES ) {
            return '';
        }

        $iv         = substr( $payload, 0, self::SECRET_IV_BYTES );
        $tag        = substr( $payload, self::SECRET_IV_BYTES, self::SECRET_TAG_BYTES );
        $ciphertext = substr( $payload, self::SECRET_IV_BYTES + self::SECRET_TAG_BYTES );
        $plaintext  = openssl_decrypt(
            $ciphertext,
            'aes-256-gcm',
            self::secret_key(),
            OPENSSL_RAW_DATA,
            $iv,
            $tag
        );

        return false === $plaintext ? '' : $plaintext;
    }

    private static function reveal_legacy_secret( string $secret ): string {
        if ( ! function_exists( 'openssl_decrypt' ) ) {
            return '';
        }

        // Decodes the plugin's legacy encrypted option payload for a backward-compatible migration.
        // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_decode
        $payload = base64_decode( substr( $secret, strlen( self::LEGACY_SECRET_PREFIX ) ), true );
        if ( false === $payload || strlen( $payload ) <= 16 ) {
            return '';
        }

        $iv         = substr( $payload, 0, 16 );
        $ciphertext = substr( $payload, 16 );
        $plaintext  = openssl_decrypt(
            $ciphertext,
            'AES-256-CBC',
            self::secret_key(),
            OPENSSL_RAW_DATA,
            $iv
        );

        return false === $plaintext ? '' : $plaintext;
    }

    private static function migrate_legacy_secrets( array $settings ): array {
        $secret_paths = [
            [ 'stripe', 'secret_key' ],
            [ 'stripe', 'webhook_secret' ],
            [ 'paypal', 'secret' ],
        ];
        $changed = false;

        foreach ( $secret_paths as [ $gateway, $key ] ) {
            if ( ! isset( $settings[ $gateway ] ) || ! is_array( $settings[ $gateway ] ) ) {
                continue;
            }

            $stored = trim( (string) ( $settings[ $gateway ][ $key ] ?? '' ) );
            if ( '' === $stored || str_starts_with( $stored, self::SECRET_PREFIX ) ) {
                continue;
            }

            $plaintext = str_starts_with( $stored, self::LEGACY_SECRET_PREFIX )
                ? self::reveal_legacy_secret( $stored )
                : $stored;
            if ( '' === $plaintext ) {
                continue;
            }

            $protected = self::protect_secret( $plaintext );
            if ( is_wp_error( $protected ) ) {
                continue;
            }

            $settings[ $gateway ][ $key ] = $protected;
            $changed                      = true;
        }

        if ( $changed ) {
            self::save_all( $settings );
        }

        return $settings;
    }

    private static function secret_key(): string {
        return hash( 'sha256', wp_salt( 'auth' ) . wp_salt( 'secure_auth' ), true );
    }

    private static function woocommerce_gateways_payload(): array {
        if ( ! function_exists( 'WC' ) ) {
            return [];
        }

        $woocommerce = WC();
        if ( ! is_object( $woocommerce ) || ! is_callable( [ $woocommerce, 'payment_gateways' ] ) ) {
            return [];
        }

        $gateway_manager = $woocommerce->payment_gateways();
        if ( ! is_object( $gateway_manager ) || ! is_callable( [ $gateway_manager, 'payment_gateways' ] ) ) {
            return [];
        }

        $gateways = $gateway_manager->payment_gateways();
        if ( ! is_array( $gateways ) ) {
            return [];
        }

        $payload = [];
        foreach ( $gateways as $gateway ) {
            if ( ! $gateway instanceof \WC_Payment_Gateway ) {
                continue;
            }

            $id       = sanitize_key( (string) $gateway->id );
            $category = self::gateway_category( $id );

            if ( 'other' === $category && ! in_array( $id, [ 'cod', 'bacs', 'cheque' ], true ) ) {
                continue;
            }

            $payload[] = [
                'id'       => $id,
                'title'    => sanitize_text_field( wp_strip_all_tags( (string) $gateway->get_title() ) ),
                'enabled'  => 'yes' === (string) $gateway->enabled,
                'category' => $category,
            ];
        }

        usort(
            $payload,
            static function( array $a, array $b ): int {
                return strcmp( (string) $a['title'], (string) $b['title'] );
            }
        );

        return $payload;
    }

    private static function gateway_category( string $gateway_id ): string {
        if ( in_array( $gateway_id, [ 'cod', 'bacs', 'cheque' ], true ) ) {
            return 'offline';
        }

        if ( in_array( $gateway_id, [ 'stripe', 'woocommerce_payments' ], true ) ) {
            return 'stripe';
        }

        if ( in_array( $gateway_id, [ 'paypal', 'ppcp-gateway', 'paypal_express' ], true ) ) {
            return 'paypal';
        }

        return 'other';
    }

    private static function status_for( string $enabled, bool $has_secret ): string {
        if ( 'yes' !== $enabled ) {
            return 'disabled';
        }

        return $has_secret ? 'configured' : 'needs_secret';
    }
}
