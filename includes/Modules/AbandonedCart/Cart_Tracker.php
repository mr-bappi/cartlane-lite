<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

class Cart_Tracker {

    private const STATUS_ACTIVE    = 'active';
    private const STATUS_ABANDONED = 'abandoned';
    private const STATUS_RECOVERED = 'recovered';
    private const STATUS_UNSUBSCRIBED = 'unsubscribed';
    private const MAX_EMAIL_FAILURES = 3;
    private const MAX_CAPTURE_ATTEMPTS_PER_HOUR = 20;
    private const RECOVERABLE_CART_CACHE_GROUP = 'cartlane_abandoned_cart_recovery';
    private const RECOVERABLE_CART_CACHE_TTL = 60;

    public function __construct() {
        // Capture cart on email entry
        add_action( 'wp_ajax_cartlane_capture_cart',        [ $this, 'ajax_capture_cart' ] );
        add_action( 'wp_ajax_nopriv_cartlane_capture_cart', [ $this, 'ajax_capture_cart' ] );

        // Recovery link handler
        add_action( 'init', [ $this, 'handle_recovery_link' ] );
        add_action( 'init', [ $this, 'handle_unsubscribe_link' ] );

        // Mark a cart recovered only after authoritative payment/order status hooks.
        add_action( 'woocommerce_payment_complete', [ $this, 'mark_recovered_payment_complete' ], 10, 1 );
        add_action( 'woocommerce_order_status_processing', [ $this, 'mark_recovered_by_order_id' ], 10, 1 );
        add_action( 'woocommerce_order_status_completed', [ $this, 'mark_recovered_by_order_id' ], 10, 1 );
    }

    private function is_enabled(): bool {
        return 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' );
    }

    private function session_key(): string {
        return \CartLane\Modules\Analytics\Analytics_Session_Resolver::resolve();
    }

    public function ajax_capture_cart(): void {
        check_ajax_referer( 'cartlane_checkout_nonce', 'nonce' );

        if ( ! $this->is_enabled() ) {
            wp_send_json_success( cartlane_i18n_text( 'Abandoned cart recovery is disabled.', 'cartlane' ) );
            return;
        }

        $email = sanitize_email( wp_unslash( $_POST['email'] ?? '' ) );
        if ( ! is_email( $email ) ) {
            $email = $this->current_customer_email();
        }

        $capture_phone = 'yes' === get_option( 'cartlane_abandon_capture_phone', 'yes' );
        $phone = $capture_phone ? sanitize_text_field( wp_unslash( $_POST['phone'] ?? '' ) ) : '';

        if ( ! is_email( $email ) ) {
            wp_send_json_error( cartlane_i18n_text( 'Invalid email.', 'cartlane' ), 400 );
        }

        if ( empty( WC()->cart->get_cart() ) ) {
            wp_send_json_success( cartlane_i18n_text( 'Empty cart.', 'cartlane' ) );
            return;
        }

        $source         = sanitize_key( wp_unslash( $_POST['source'] ?? 'checkout' ) );
        $consent_status = $this->normalize_consent_status(
            sanitize_key( wp_unslash( $_POST['marketing_consent'] ?? '' ) )
        );

        if ( $this->is_capture_rate_limited( $email ) ) {
            wp_send_json_success( cartlane_i18n_text( 'Captured.', 'cartlane' ) );
            return;
        }

        $this->save_or_update_cart( $email, $phone, $source, $consent_status );
        wp_send_json_success( cartlane_i18n_text( 'Captured.', 'cartlane' ) );
    }

    private function current_customer_email(): string {
        if ( ! is_user_logged_in() ) {
            return '';
        }

        $user = wp_get_current_user();
        if ( ! $user || empty( $user->user_email ) || ! is_email( $user->user_email ) ) {
            return '';
        }

        return sanitize_email( $user->user_email );
    }

    private function save_or_update_cart( string $email, string $phone, string $source = 'checkout', string $consent_status = 'unknown' ): void {
        global $wpdb;

        $cart_contents = WC()->cart->get_cart_for_session();
        $cart_total    = (float) WC()->cart->get_cart_contents_total();
        $currency      = get_woocommerce_currency();
        $current_user_id = get_current_user_id();
        $user_id        = $current_user_id > 0 ? $current_user_id : null;
        $now           = current_time( 'mysql', true );
        $source        = in_array( $source, [ 'checkout', 'cart', 'side_cart', 'account' ], true ) ? $source : 'checkout';
        $consent_status = $this->normalize_consent_status( $consent_status );
        $session_key   = $this->session_key();
        $retention     = max( 1, (int) get_option( 'cartlane_abandon_retention_days', 90 ) );
        $expires_at    = gmdate( 'Y-m-d H:i:s', strtotime( "+{$retention} days" ) );

        // Check existing active cart for this session or email.
        if ( '' !== $session_key ) {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Plugin-owned custom table lookup during cart capture.
            $existing = $wpdb->get_row(
                $wpdb->prepare(
                    "SELECT id FROM {$wpdb->prefix}wcf_abandoned_carts WHERE status = %s AND (session_key = %s OR email = %s) ORDER BY last_activity DESC LIMIT 1",
                    self::STATUS_ACTIVE,
                    $session_key,
                    $email
                )
            );
        } else {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Plugin-owned custom table lookup during cart capture.
            $existing = $wpdb->get_row(
                $wpdb->prepare(
                    "SELECT id FROM {$wpdb->prefix}wcf_abandoned_carts WHERE email = %s AND status = %s ORDER BY last_activity DESC LIMIT 1",
                    $email,
                    self::STATUS_ACTIVE
                )
            );
        }

        if ( $existing ) {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $wpdb->update(
                $wpdb->prefix . 'wcf_abandoned_carts',
                [
                    'cart_contents' => wp_json_encode( $cart_contents ),
                    'cart_total'    => $cart_total,
                    'phone'         => $phone,
                    'source'        => $source,
                    'consent_status'=> $consent_status,
                    'session_key'   => $session_key,
                    'recovery_token'=> '',
                    'recovery_token_hash'=> null,
                    'unsubscribe_token_hash'=> null,
                    'last_activity' => $now,
                    'updated_at'    => $now,
                    'expires_at'    => $expires_at,
                ],
                [ 'id' => (int) $existing->id ],
                [ '%s', '%f', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s' ],
                [ '%d' ]
            );
        } else {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $wpdb->insert(
                $wpdb->prefix . 'wcf_abandoned_carts',
                [
                    'user_id'       => $user_id,
                    'email'         => $email,
                    'phone'         => $phone,
                    'cart_contents' => wp_json_encode( $cart_contents ),
                    'cart_total'    => $cart_total,
                    'currency'      => $currency,
                    'status'        => self::STATUS_ACTIVE,
                    'recovery_token'=> '',
                    'recovery_token_hash'=> null,
                    'unsubscribe_token_hash'=> null,
                    'emails_sent'   => 0,
                    'last_activity' => $now,
                    'consent_status'=> $consent_status,
                    'source'        => $source,
                    'session_key'   => $session_key,
                    'expires_at'    => $expires_at,
                    'created_at'    => $now,
                    'updated_at'    => $now,
                ],
                [ '%d', '%s', '%s', '%s', '%f', '%s', '%s', '%s', '%s', '%s', '%d', '%s', '%s', '%s', '%s', '%s', '%s', '%s' ]
            );
        }
    }

    private function normalize_consent_status( string $status ): string {
        $status = sanitize_key( $status );
        return in_array( $status, [ 'accepted', 'declined', 'unknown' ], true ) ? $status : 'unknown';
    }

    private function is_capture_rate_limited( string $email ): bool {
        if ( ! is_email( $email ) ) {
            return true;
        }

        $ip_address = sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ?? '' ) );
        $cache_key  = 'cartlane_capture_' . hash( 'sha256', strtolower( $email ) . '|' . $ip_address );
        $attempts   = (int) get_transient( $cache_key );

        if ( $attempts >= self::MAX_CAPTURE_ATTEMPTS_PER_HOUR ) {
            return true;
        }

        set_transient( $cache_key, $attempts + 1, HOUR_IN_SECONDS );
        return false;
    }

    public function process_abandoned_carts(): void {
        if ( ! $this->is_enabled() ) {
            return;
        }

        global $wpdb;

        $threshold_minutes = (int) get_option( 'cartlane_abandon_threshold', 30 );
        $threshold_time    = gmdate( 'Y-m-d H:i:s', strtotime( "-{$threshold_minutes} minutes" ) );

        // Mark active carts as abandoned
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET status = %s
                 WHERE status = %s AND last_activity < %s",
                self::STATUS_ABANDONED,
                self::STATUS_ACTIVE,
                $threshold_time
            )
        );

        // Get abandoned carts that need emails
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $abandoned = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, email, phone, cart_contents, cart_total, currency, status, recovery_token, recovery_token_hash, unsubscribe_token_hash, emails_sent, last_activity, consent_status, failed_email_attempts, updated_at, unsubscribed_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE status = %s AND emails_sent < 3 AND failed_email_attempts < %d AND unsubscribed_at IS NULL
                 ORDER BY last_activity ASC
                 LIMIT 50",
                self::STATUS_ABANDONED,
                self::MAX_EMAIL_FAILURES
            )
        );

        foreach ( $abandoned as $cart ) {
            $this->maybe_send_recovery_email( $cart );
        }
    }

    private function issue_email_tokens( object $cart ): void {
        $recovery_token    = cartlane_generate_token( 40 );
        $unsubscribe_token = $this->stable_unsubscribe_token( $cart );
        $now               = current_time( 'mysql', true );

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'recovery_token'         => '',
                'recovery_token_hash'    => cartlane_hash_token( $recovery_token ),
                'unsubscribe_token_hash' => cartlane_hash_token( $unsubscribe_token ),
                'updated_at'             => $now,
            ],
            [ 'id' => (int) $cart->id ],
            [ '%s', '%s', '%s', '%s' ],
            [ '%d' ]
        );

        $cart->recovery_url_token    = $recovery_token;
        $cart->unsubscribe_url_token = $unsubscribe_token;
        $cart->recovery_token        = '';
    }

    private function stable_unsubscribe_token( object $cart ): string {
        $cart_id = absint( $cart->id ?? 0 );
        if ( $cart_id <= 0 ) {
            return cartlane_generate_token( 40 );
        }

        $signature = hash_hmac( 'sha256', 'cartlane_unsubscribe|' . $cart_id, wp_salt( 'auth' ) );
        return 'u_' . $cart_id . '_' . $signature;
    }

    private function stable_unsubscribe_token_cart_id( string $token ): int {
        $parts = explode( '_', $token, 3 );
        if ( 3 !== count( $parts ) || 'u' !== $parts[0] || ! ctype_digit( $parts[1] ) ) {
            return 0;
        }

        return absint( $parts[1] );
    }

    private function maybe_send_recovery_email( object $cart ): void {
        if ( ! $this->is_enabled() ) {
            return;
        }

        if ( 'yes' === get_option( 'cartlane_abandon_require_marketing_consent', 'no' ) && 'accepted' !== (string) ( $cart->consent_status ?? 'unknown' ) ) {
            $this->mark_email_blocked( (int) $cart->id, cartlane_i18n_text( 'Marketing consent is required.', 'cartlane' ) );
            return;
        }

        if ( $this->is_email_suppressed( (string) $cart->email ) ) {
            $this->mark_email_blocked( (int) $cart->id, cartlane_i18n_text( 'Customer unsubscribed from cart reminders.', 'cartlane' ) );
            return;
        }

        if ( $this->is_below_min_cart_value( $cart ) ) {
            $this->mark_email_blocked( (int) $cart->id, cartlane_i18n_text( 'Cart total is below the minimum recovery value.', 'cartlane' ) );
            return;
        }

        if ( $this->is_in_email_backoff( $cart ) ) {
            return;
        }

        $emails_sent    = (int) $cart->emails_sent;
        $last_activity  = strtotime( $cart->last_activity );
        $now            = time();

        // Email delays (in minutes, from last_activity)
        $delays = [
            1 => (int) get_option( 'cartlane_abandon_email_1_delay', 60 ),    // 1 hour
            2 => (int) get_option( 'cartlane_abandon_email_2_delay', 1440 ),  // 24 hours
            3 => (int) get_option( 'cartlane_abandon_email_3_delay', 4320 ),  // 72 hours
        ];

        $next_email = $emails_sent + 1;
        if ( ! isset( $delays[ $next_email ] ) ) {
            return;
        }

        $send_after = $last_activity + ( $delays[ $next_email ] * 60 );
        if ( $now < $send_after ) {
            return;
        }

        $this->issue_email_tokens( $cart );

        $recovery = new Email_Recovery();
        $sent     = $recovery->send_email( $cart, $next_email );

        if ( $sent ) {
            global $wpdb;
            $sent_at_column = "email_{$next_email}_sent_at";
            $now            = current_time( 'mysql', true );
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $wpdb->update(
                $wpdb->prefix . 'wcf_abandoned_carts',
                [
                    'emails_sent'           => $next_email,
                    $sent_at_column         => $now,
                    'failed_email_attempts' => 0,
                    'last_email_error'      => '',
                    'updated_at'            => $now,
                ],
                [ 'id' => (int) $cart->id ],
                [ '%d', '%s', '%d', '%s', '%s' ],
                [ '%d' ]
            );
            return;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET failed_email_attempts = failed_email_attempts + 1,
                     last_email_error = %s,
                     updated_at = %s
                 WHERE id = %d",
                cartlane_i18n_text( 'Email send failed.', 'cartlane' ),
                current_time( 'mysql', true ),
                (int) $cart->id
            )
        );
    }

    private function is_in_email_backoff( object $cart ): bool {
        $failures = max( 0, (int) ( $cart->failed_email_attempts ?? 0 ) );
        if ( 0 === $failures ) {
            return false;
        }

        if ( $failures >= self::MAX_EMAIL_FAILURES ) {
            return true;
        }

        $updated_at = strtotime( (string) ( $cart->updated_at ?? '' ) );
        if ( ! $updated_at ) {
            return false;
        }

        $backoff_minutes = min( 240, 15 * ( 2 ** ( $failures - 1 ) ) );
        return time() < ( $updated_at + ( $backoff_minutes * 60 ) );
    }

    private function is_email_suppressed( string $email ): bool {
        if ( ! is_email( $email ) ) {
            return true;
        }

        global $wpdb;
        $email_hash = self::email_suppression_hash( $email );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $has_unsubscribe = (bool) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM {$wpdb->prefix}wcf_abandoned_carts WHERE email = %s AND unsubscribed_at IS NOT NULL LIMIT 1",
                $email
            )
        );

        if ( $has_unsubscribe ) {
            return true;
        }

        if ( '' === $email_hash ) {
            return false;
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        return (bool) $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM {$wpdb->prefix}wcf_abandoned_carts WHERE email = %s AND status = %s LIMIT 1",
                $email_hash,
                self::STATUS_UNSUBSCRIBED
            )
        );
    }

    public function suppress_email( string $email ): bool {
        return self::retain_email_suppression_hash( $email );
    }

    public static function retain_email_suppression_hash( string $email ): bool {
        if ( ! is_email( $email ) ) {
            return false;
        }

        global $wpdb;

        $email_hash = self::email_suppression_hash( $email );
        if ( '' === $email_hash ) {
            return false;
        }

        $now = current_time( 'mysql', true );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $existing = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM {$wpdb->prefix}wcf_abandoned_carts WHERE email = %s AND status = %s LIMIT 1",
                $email_hash,
                self::STATUS_UNSUBSCRIBED
            )
        );

        if ( $existing ) {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $updated = $wpdb->update(
                $wpdb->prefix . 'wcf_abandoned_carts',
                [
                    'unsubscribed_at'  => $now,
                    'updated_at'       => $now,
                    'last_email_error' => cartlane_i18n_text( 'Suppression hash retained after personal data erasure.', 'cartlane' ),
                ],
                [ 'id' => (int) $existing ],
                [ '%s', '%s', '%s' ],
                [ '%d' ]
            );

            return false !== $updated;
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'email'          => $email_hash,
                'phone'          => '',
                'cart_contents'  => wp_json_encode( [] ),
                'cart_total'     => 0,
                'currency'       => function_exists( 'get_woocommerce_currency' ) ? get_woocommerce_currency() : '',
                'status'         => self::STATUS_UNSUBSCRIBED,
                'recovery_token' => '',
                'recovery_token_hash' => null,
                'unsubscribe_token_hash' => null,
                'emails_sent'    => 0,
                'last_activity'  => $now,
                'consent_status' => 'erased',
                'source'         => 'privacy_erasure',
                'unsubscribed_at'=> $now,
                'created_at'     => $now,
                'updated_at'     => $now,
                'expires_at'     => null,
                'last_email_error' => cartlane_i18n_text( 'Suppression hash retained after personal data erasure.', 'cartlane' ),
            ],
            [ '%s', '%s', '%s', '%f', '%s', '%s', '%s', '%s', '%s', '%d', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s' ]
        );

        return false !== $inserted;
    }

    private static function email_suppression_hash( string $email ): string {
        $email = sanitize_email( strtolower( trim( $email ) ) );
        if ( ! is_email( $email ) ) {
            return '';
        }

        return 'erased:' . hash_hmac( 'sha256', $email, wp_salt( 'auth' ) );
    }

    private function mark_email_blocked( int $cart_id, string $reason ): void {
        if ( $cart_id <= 0 ) {
            return;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'last_email_error' => sanitize_text_field( $reason ),
                'updated_at'       => current_time( 'mysql', true ),
            ],
            [ 'id' => $cart_id ],
            [ '%s', '%s' ],
            [ '%d' ]
        );
    }

    public function handle_recovery_link(): void {
        // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Recovery URL is a bearer token sent by email; WP nonces expire before customers open reminders.
        $token = sanitize_text_field( wp_unslash( $_GET['cartlane_recover'] ?? '' ) );

        if ( empty( $token ) ) {
            return;
        }

        global $wpdb;
        $token_hash = cartlane_hash_token( $token );
        $now        = current_time( 'mysql', true );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, email, cart_contents, cart_total, status, recovery_token, recovery_token_hash, emails_sent, last_activity, session_key, unsubscribed_at, expires_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE status = %s
                   AND (recovery_token_hash = %s OR recovery_token = %s)
                   AND (expires_at IS NULL OR expires_at >= %s)
                 LIMIT 1",
                self::STATUS_ABANDONED,
                $token_hash,
                $token,
                $now
            )
        );

        if ( ! $cart ) {
            return;
        }

        $matches_hash = ! empty( $cart->recovery_token_hash ) && hash_equals( (string) $cart->recovery_token_hash, $token_hash );
        $matches_legacy = ! empty( $cart->recovery_token ) && hash_equals( (string) $cart->recovery_token, $token );
        if ( ! $matches_hash && ! $matches_legacy ) {
            return;
        }

        if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
            return;
        }

        $cart_contents = json_decode( $cart->cart_contents, true );
        $restore_result = [
            'restored' => 0,
            'skipped'  => 0,
            'errors'   => [],
        ];

        if ( is_array( $cart_contents ) ) {
            WC()->cart->empty_cart();
            foreach ( $cart_contents as $item ) {
                $restored = $this->restore_cart_item( $item, $restore_result );
                if ( ! $restored ) {
                    ++$restore_result['skipped'];
                }
            }
        }

        $email_num = (int) $cart->emails_sent;
        $coupon_key = "cartlane_abandon_coupon_{$email_num}";
        $coupon     = sanitize_text_field( (string) get_option( $coupon_key, '' ) );
        $coupon_applied = $this->maybe_apply_recovery_coupon( $coupon );
        $now = current_time( 'mysql', true );

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'status'       => self::STATUS_ACTIVE,
                'recovery_token'=> '',
                'recovery_token_hash'=> null,
                'last_activity'=> $now,
                'updated_at'   => $now,
                'last_email_error' => $restore_result['skipped'] > 0 ? implode( ' ', array_slice( $restore_result['errors'], 0, 3 ) ) : '',
            ],
            [ 'id' => (int) $cart->id ],
            [ '%s', '%s', '%s', '%s', '%s', '%s' ],
            [ '%d' ]
        );
        $this->track_recovery_click( $cart, $restore_result, $coupon_applied );
        \CartLane\Modules\Analytics\Checkout_Cohort::restart();

        wp_safe_redirect( wc_get_checkout_url() );
        exit;
    }

    private function restore_cart_item( array $item, array &$result ): bool {
        $product_id   = absint( $item['product_id'] ?? 0 );
        $variation_id = absint( $item['variation_id'] ?? 0 );
        $quantity     = max( 1, absint( $item['quantity'] ?? 1 ) );
        $variation    = isset( $item['variation'] ) && is_array( $item['variation'] ) ? $item['variation'] : [];
        $product      = wc_get_product( $variation_id > 0 ? $variation_id : $product_id );

        if ( ! $product || ! $product->exists() || ! $product->is_purchasable() ) {
            $result['errors'][] = cartlane_i18n_text( 'An unavailable product was skipped.', 'cartlane' );
            return false;
        }

        if ( $variation_id > 0 ) {
            $parent_id = absint( $product->get_parent_id() );
            if ( $parent_id !== $product_id || ! $product instanceof \WC_Product_Variation ) {
                $result['errors'][] = cartlane_i18n_text( 'An invalid variation was skipped.', 'cartlane' );
                return false;
            }
        }

        if ( ! $product->is_in_stock() || ! $product->has_enough_stock( $quantity ) ) {
            $result['errors'][] = cartlane_i18n_text( 'An out-of-stock product was skipped.', 'cartlane' );
            return false;
        }

        $cart_item_key = WC()->cart->add_to_cart( $product_id, $quantity, $variation_id, $variation );
        if ( ! $cart_item_key ) {
            $result['errors'][] = cartlane_i18n_text( 'A product could not be restored.', 'cartlane' );
            return false;
        }

        ++$result['restored'];
        return true;
    }

    private function maybe_apply_recovery_coupon( string $coupon_code ): bool {
        if ( '' === $coupon_code || ! function_exists( 'wc_get_coupon_id_by_code' ) ) {
            return false;
        }

        $coupon_id = wc_get_coupon_id_by_code( $coupon_code );
        if ( $coupon_id <= 0 ) {
            return false;
        }

        $coupon = new \WC_Coupon( $coupon_id );
        if ( ! $coupon->get_id() ) {
            return false;
        }

        $discounts = new \WC_Discounts( WC()->cart );
        $valid     = $discounts->is_coupon_valid( $coupon );
        if ( is_wp_error( $valid ) ) {
            return false;
        }

        return (bool) WC()->cart->apply_coupon( $coupon_code );
    }

    private function track_recovery_click( object $cart, array $restore_result, bool $coupon_applied ): void {
        \CartLane\Modules\Analytics\Analytics_Recorder::record(
            'abandoned_cart_recovery_clicked',
            [
                'analytics_session_id' => sanitize_text_field( (string) ( $cart->session_key ?? '' ) ),
                'revenue'              => 0,
                'cart_id'             => (int) $cart->id,
                'email_hash'          => is_email( $cart->email ?? '' ) ? hash( 'sha256', strtolower( (string) $cart->email ) ) : '',
                'emails_sent'         => (int) ( $cart->emails_sent ?? 0 ),
                'items_restored'      => (int) ( $restore_result['restored'] ?? 0 ),
                'items_skipped'       => (int) ( $restore_result['skipped'] ?? 0 ),
                'coupon_applied'      => $coupon_applied,
            ]
        );
    }

    public function handle_unsubscribe_link(): void {
        // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Unsubscribe URL is a bearer token from the email and must remain valid without a browser session nonce.
        $token = sanitize_text_field( wp_unslash( $_GET['cartlane_unsubscribe'] ?? '' ) );
        if ( empty( $token ) ) {
            return;
        }

        global $wpdb;
        $token_hash    = cartlane_hash_token( $token );
        $token_cart_id = $this->stable_unsubscribe_token_cart_id( $token );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, email, recovery_token, unsubscribe_token_hash
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d OR unsubscribe_token_hash = %s OR recovery_token = %s
                 LIMIT 1",
                $token_cart_id,
                $token_hash,
                $token
            )
        );

        if ( ! $cart || ! is_email( $cart->email ) ) {
            return;
        }

        $matches_stable = hash_equals( $this->stable_unsubscribe_token( $cart ), $token );
        $matches_hash = ! empty( $cart->unsubscribe_token_hash ) && hash_equals( (string) $cart->unsubscribe_token_hash, $token_hash );
        $matches_legacy = ! empty( $cart->recovery_token ) && hash_equals( (string) $cart->recovery_token, $token );
        if ( ! $matches_stable && ! $matches_hash && ! $matches_legacy ) {
            return;
        }

        $now = current_time( 'mysql', true );
        $this->suppress_email( (string) $cart->email );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET unsubscribed_at = %s,
                     updated_at = %s,
                     last_email_error = %s,
                     recovery_token = '',
                     recovery_token_hash = NULL,
                     unsubscribe_token_hash = NULL
                 WHERE email = %s",
                $now,
                $now,
                cartlane_i18n_text( 'Customer unsubscribed from cart reminders.', 'cartlane' ),
                sanitize_email( $cart->email )
            )
        );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET status = %s
                 WHERE email = %s
                   AND status IN (%s, %s)",
                self::STATUS_UNSUBSCRIBED,
                sanitize_email( $cart->email ),
                self::STATUS_ACTIVE,
                self::STATUS_ABANDONED
            )
        );

        wp_safe_redirect( home_url( '/?cartlane_unsubscribed=1' ) );
        exit;
    }

    public function mark_recovered( $order ): void {
        if ( is_numeric( $order ) ) {
            $this->mark_recovered_by_order_id( (int) $order );
            return;
        }

        $this->mark_recovered_order( $order, false );
    }

    public function mark_recovered_payment_complete( int $order_id ): void {
        $this->mark_recovered_by_order_id( $order_id, true );
    }

    private function mark_recovered_order( $order, bool $payment_confirmed ): void {
        if ( ! $order instanceof \WC_Order || ! $this->is_authoritative_recovered_order( $order, $payment_confirmed ) ) {
            return;
        }

        $email = $order->get_billing_email();
        if ( ! $email ) {
            return;
        }

        $recovered_at = current_time( 'mysql', true );
        $cart_id      = $this->get_recoverable_cart_id_for_email( $email );

        if ( $cart_id <= 0 ) {
            return;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $updated = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET status = %s,
                     recovered_at = %s,
                     order_id = %d,
                     recovered_revenue = %f,
                     updated_at = %s
                 WHERE id = %d
                   AND recovered_at IS NULL",
                self::STATUS_RECOVERED,
                $recovered_at,
                (int) $order->get_id(),
                (float) $order->get_total(),
                $recovered_at,
                $cart_id
            )
        );

        if ( $updated > 0 ) {
            $this->delete_recoverable_cart_id_cache( $email );

            \CartLane\Modules\Analytics\Analytics_Recorder::record(
                'cart_recovered',
                [
                    'order_id'     => absint( $order->get_id() ),
                    'user_id'      => absint( $order->get_customer_id() ),
                    'revenue'      => (float) $order->get_total(),
                    'order_status' => method_exists( $order, 'get_status' ) ? sanitize_key( (string) $order->get_status() ) : '',
                    'currency'     => \CartLane\Core\Currency::order_currency( $order ),
                ]
            );
        }
    }

    private function get_recoverable_cart_id_for_email( string $email ): int {
        $email     = sanitize_email( $email );
        $cache_key = $this->recoverable_cart_cache_key( $email );
        $found     = false;
        $cached    = wp_cache_get( $cache_key, self::RECOVERABLE_CART_CACHE_GROUP, false, $found );

        if ( $found ) {
            return absint( $cached );
        }

        global $wpdb;

        // Recovery-link flow sets status to active before checkout. Prefer that exact
        // recent flow; otherwise attribute only the latest eligible abandoned cart.
        $cart_id = absint(
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery -- Plugin-owned custom table lookup cached by sanitized email hash.
            $wpdb->get_var(
                $wpdb->prepare(
                    "SELECT id
                     FROM {$wpdb->prefix}wcf_abandoned_carts
                     WHERE email = %s
                       AND recovered_at IS NULL
                       AND (
                            status = %s
                            OR ( status = %s AND emails_sent > 0 )
                       )
                     ORDER BY CASE WHEN status = %s THEN 0 ELSE 1 END,
                              last_activity DESC,
                              id DESC
                     LIMIT 1",
                    $email,
                    self::STATUS_ABANDONED,
                    self::STATUS_ACTIVE,
                    self::STATUS_ACTIVE
                )
            )
        );

        wp_cache_set( $cache_key, $cart_id, self::RECOVERABLE_CART_CACHE_GROUP, self::RECOVERABLE_CART_CACHE_TTL );

        return $cart_id;
    }

    private function delete_recoverable_cart_id_cache( string $email ): void {
        wp_cache_delete( $this->recoverable_cart_cache_key( sanitize_email( $email ) ), self::RECOVERABLE_CART_CACHE_GROUP );
    }

    private function recoverable_cart_cache_key( string $email ): string {
        return 'recoverable_cart_id_' . hash( 'sha256', strtolower( sanitize_email( $email ) ) );
    }

    public function mark_recovered_by_order_id( int $order_id, bool $payment_confirmed = false ): void {
        if ( $order_id <= 0 ) {
            return;
        }

        $order = wc_get_order( $order_id );
        if ( $order instanceof \WC_Order ) {
            $this->mark_recovered_order( $order, $payment_confirmed );
        }
    }

    private function is_authoritative_recovered_order( \WC_Order $order, bool $payment_confirmed ): bool {
        if ( $payment_confirmed ) {
            return true;
        }

        $status = method_exists( $order, 'get_status' )
            ? sanitize_key( (string) $order->get_status() )
            : '';

        if ( in_array( $status, [ 'processing', 'completed' ], true ) ) {
            return true;
        }

        return method_exists( $order, 'is_paid' ) && $order->is_paid();
    }

    // ── Admin Data Methods ────────────────────────────────────────────────────

    public function get_abandoned_carts( int $limit = 50, int $offset = 0, string $status = '', string $search = '', string $date_from = '', string $date_to = '' ): array {
        global $wpdb;

        $limit  = max( 1, $limit );
        $offset = max( 0, $offset );
        $filter = $this->build_admin_cart_filter( $status, $search, $date_from, $date_to );
        $params = array_merge( $filter['params'], [ $limit, $offset ] );

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table and internally generated WHERE fragments; values remain prepared.
        return $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, email, phone, cart_total, recovered_revenue, currency, status, emails_sent, last_activity, recovered_at, consent_status, source, order_id, failed_email_attempts, created_at, updated_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 {$filter['where']}
                 ORDER BY last_activity DESC
                 LIMIT %d OFFSET %d",
                ...$params
            )
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter
    }

    public function count_abandoned_carts( string $status = '', string $search = '', string $date_from = '', string $date_to = '' ): int {
        global $wpdb;

        $filter = $this->build_admin_cart_filter( $status, $search, $date_from, $date_to );
        $sql    = "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_abandoned_carts {$filter['where']}";

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table and internally generated WHERE fragments; values remain prepared when placeholders exist.
        return (int) ( empty( $filter['params'] ) ? $wpdb->get_var( $sql ) : $wpdb->get_var( $wpdb->prepare( $sql, ...$filter['params'] ) ) );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter
    }

    public function get_abandoned_cart( int $id ): ?array {
        global $wpdb;

        if ( $id <= 0 ) {
            return null;
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, user_id, email, phone, cart_contents, cart_total, recovered_revenue, currency, status, recovery_token, emails_sent, last_activity, recovered_at, consent_status, source, session_key, order_id, email_1_sent_at, email_2_sent_at, email_3_sent_at, last_email_error, failed_email_attempts, unsubscribed_at, expires_at, created_at, updated_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $id
            ),
            ARRAY_A
        );

        if ( ! is_array( $cart ) ) {
            return null;
        }

        $cart['id']                    = (int) $cart['id'];
        $cart['user_id']               = (int) $cart['user_id'];
        $cart['cart_total']            = (float) $cart['cart_total'];
        $cart['recovered_revenue']     = (float) $cart['recovered_revenue'];
        $cart['emails_sent']           = (int) $cart['emails_sent'];
        $cart['order_id']              = (int) $cart['order_id'];
        $cart['failed_email_attempts'] = (int) $cart['failed_email_attempts'];
        $cart['items']                 = $this->summarize_cart_contents( (string) $cart['cart_contents'] );
        $cart['customer']              = [
            'email'           => (string) $cart['email'],
            'phone'           => (string) $cart['phone'],
            'user_id'         => (int) $cart['user_id'],
            'consent_status'  => (string) $cart['consent_status'],
            'unsubscribed_at' => $cart['unsubscribed_at'],
        ];
        $cart['cart']                  = [
            'items'      => $cart['items'],
            'cart_total' => $cart['cart_total'],
            'currency'   => (string) $cart['currency'],
        ];
        $cart['timeline']              = [
            'captured_at'      => $cart['created_at'],
            'last_activity'    => $cart['last_activity'],
            'email_1_sent_at'  => $cart['email_1_sent_at'],
            'email_2_sent_at'  => $cart['email_2_sent_at'],
            'email_3_sent_at'  => $cart['email_3_sent_at'],
            'recovered_at'     => $cart['recovered_at'],
        ];
        unset( $cart['cart_contents'], $cart['recovery_token'], $cart['session_key'] );

        return $cart;
    }

    public function delete_abandoned_cart( int $id ): bool {
        global $wpdb;

        if ( $id <= 0 ) {
            return false;
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $deleted = $wpdb->delete(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [ 'id' => $id ],
            [ '%d' ]
        );

        return false !== $deleted && $deleted > 0;
    }

    public function send_recovery_email_now( int $id, int $email_number = 0 ): array|\WP_Error {
        global $wpdb;

        if ( $id <= 0 ) {
            return new \WP_Error( 'cartlane_abandoned_not_found', cartlane_i18n_text( 'Abandoned cart not found.', 'cartlane' ), [ 'status' => 404 ] );
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, email, phone, cart_contents, cart_total, currency, status, recovery_token, recovery_token_hash, unsubscribe_token_hash, emails_sent, last_activity, consent_status, failed_email_attempts, updated_at, unsubscribed_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $id
            )
        );

        if ( ! $cart ) {
            return new \WP_Error( 'cartlane_abandoned_not_found', cartlane_i18n_text( 'Abandoned cart not found.', 'cartlane' ), [ 'status' => 404 ] );
        }

        if ( self::STATUS_RECOVERED === (string) $cart->status ) {
            return new \WP_Error( 'cartlane_abandoned_already_recovered', cartlane_i18n_text( 'Recovered carts do not need another recovery email.', 'cartlane' ), [ 'status' => 400 ] );
        }

        if ( self::STATUS_UNSUBSCRIBED === (string) $cart->status || ! empty( $cart->unsubscribed_at ) || $this->is_email_suppressed( (string) $cart->email ) ) {
            return new \WP_Error( 'cartlane_abandoned_email_blocked', cartlane_i18n_text( 'Customer unsubscribed from cart reminders.', 'cartlane' ), [ 'status' => 403 ] );
        }

        if ( 'yes' === get_option( 'cartlane_abandon_require_marketing_consent', 'no' ) && 'accepted' !== (string) ( $cart->consent_status ?? 'unknown' ) ) {
            return new \WP_Error( 'cartlane_abandoned_email_blocked', cartlane_i18n_text( 'Marketing consent is required.', 'cartlane' ), [ 'status' => 403 ] );
        }

        if ( $this->is_below_min_cart_value( $cart ) ) {
            return new \WP_Error( 'cartlane_abandoned_email_blocked', cartlane_i18n_text( 'Cart total is below the minimum recovery value.', 'cartlane' ), [ 'status' => 403 ] );
        }

        $email_number = in_array( $email_number, [ 1, 2, 3 ], true )
            ? $email_number
            : min( 3, max( 1, (int) $cart->emails_sent + 1 ) );

        $this->issue_email_tokens( $cart );

        $recovery = new Email_Recovery();
        $sent     = $recovery->send_email( $cart, $email_number );

        if ( ! $sent ) {
            $now = current_time( 'mysql', true );
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $wpdb->query(
                $wpdb->prepare(
                    "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                     SET failed_email_attempts = failed_email_attempts + 1,
                         last_email_error = %s,
                         updated_at = %s
                     WHERE id = %d",
                    cartlane_i18n_text( 'Manual email resend failed.', 'cartlane' ),
                    $now,
                    $id
                )
            );

            return new \WP_Error( 'cartlane_abandoned_email_failed', cartlane_i18n_text( 'Failed to send email. Check your mail configuration.', 'cartlane' ), [ 'status' => 500 ] );
        }

        $sent_at_column = "email_{$email_number}_sent_at";
        $now            = current_time( 'mysql', true );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'status'                => self::STATUS_ABANDONED,
                'emails_sent'           => max( (int) $cart->emails_sent, $email_number ),
                $sent_at_column         => $now,
                'failed_email_attempts' => 0,
                'last_email_error'      => '',
                'updated_at'            => $now,
            ],
            [ 'id' => $id ],
            [ '%s', '%d', '%s', '%d', '%s', '%s' ],
            [ '%d' ]
        );

        return [
            'sent'         => true,
            'cart_id'      => $id,
            'email_number' => $email_number,
            'sent_at'      => $now,
        ];
    }

    private function is_below_min_cart_value( object $cart ): bool {
        $minimum = max( 0, (float) get_option( 'cartlane_abandon_min_cart_value', 0 ) );
        if ( $minimum <= 0 ) {
            return false;
        }

        return (float) ( $cart->cart_total ?? 0 ) < $minimum;
    }

    private function build_admin_cart_filter( string $status, string $search, string $date_from, string $date_to ): array {
        global $wpdb;

        $where  = [];
        $params = [];
        $status = $this->normalize_admin_status( $status );

        $where[]  = '(source IS NULL OR source <> %s)';
        $params[] = 'privacy_erasure';

        if ( '' !== $status ) {
            $where[]  = 'status = %s';
            $params[] = $status;
        }

        $search = trim( sanitize_text_field( $search ) );
        if ( '' !== $search ) {
            $like    = '%' . $wpdb->esc_like( $search ) . '%';
            $where[] = '(email LIKE %s OR phone LIKE %s OR source LIKE %s)';
            array_push( $params, $like, $like, $like );
        }

        $from = $this->normalize_admin_date( $date_from, false );
        if ( '' !== $from ) {
            $where[]  = 'last_activity >= %s';
            $params[] = $from;
        }

        $to = $this->normalize_admin_date( $date_to, true );
        if ( '' !== $to ) {
            $where[]  = 'last_activity <= %s';
            $params[] = $to;
        }

        return [
            'where'  => empty( $where ) ? '' : 'WHERE ' . implode( ' AND ', $where ),
            'params' => $params,
        ];
    }

    private function normalize_admin_status( string $status ): string {
        $status = sanitize_key( $status );
        return in_array( $status, [ self::STATUS_ACTIVE, self::STATUS_ABANDONED, self::STATUS_RECOVERED, self::STATUS_UNSUBSCRIBED ], true ) ? $status : '';
    }

    private function normalize_admin_date( string $value, bool $end_of_day ): string {
        $value = trim( sanitize_text_field( $value ) );
        if ( '' === $value ) {
            return '';
        }

        $timestamp = strtotime( $value );
        if ( false === $timestamp ) {
            return '';
        }

        return gmdate( $end_of_day ? 'Y-m-d 23:59:59' : 'Y-m-d 00:00:00', $timestamp );
    }

    private function get_admin_view_label( string $date_from, string $date_to ): string {
        $from = $this->normalize_admin_date( $date_from, false );
        $to   = $this->normalize_admin_date( $date_to, true );

        if ( '' === $from && '' === $to ) {
            return cartlane_i18n_text( 'All time', 'cartlane' );
        }

        if ( '' !== $from && '' !== $to ) {
            return sprintf(
                /* translators: 1: start date, 2: end date. */
                cartlane_i18n_context( '%1$s to %2$s', 'abandoned cart date range', 'cartlane' ),
                gmdate( 'M j', strtotime( $from ) ),
                gmdate( 'M j', strtotime( $to ) )
            );
        }

        if ( '' !== $from ) {
            return sprintf(
                /* translators: %s: start date. */
                cartlane_i18n_text( 'Since %s', 'cartlane' ),
                gmdate( 'M j', strtotime( $from ) )
            );
        }

        return sprintf(
            /* translators: %s: end date. */
            cartlane_i18n_context( 'Until %s', 'abandoned cart date range end', 'cartlane' ),
            gmdate( 'M j', strtotime( $to ) )
        );
    }

    private function summarize_cart_contents( string $cart_contents ): array {
        $decoded = json_decode( $cart_contents, true );
        if ( ! is_array( $decoded ) ) {
            return [];
        }

        $items = [];
        foreach ( $decoded as $item_key => $item ) {
            if ( ! is_array( $item ) ) {
                continue;
            }

            $product_id          = absint( $item['product_id'] ?? 0 );
            $variation_id        = absint( $item['variation_id'] ?? 0 );
            $quantity            = max( 1, absint( $item['quantity'] ?? 1 ) );
            $resolved_product_id = $variation_id > 0 ? $variation_id : $product_id;
            $product             = null;

            if ( function_exists( 'wc_get_product' ) ) {
                $product = wc_get_product( $resolved_product_id );
            }

            $items[] = [
                'key'              => sanitize_key( (string) $item_key ),
                'product_id'       => $product_id,
                'variation_id'     => $variation_id,
                'quantity'         => $quantity,
                'name'             => $product ? wp_strip_all_tags( $product->get_name() ) : cartlane_i18n_text( 'Unavailable product', 'cartlane' ),
                'sku'              => $product ? (string) $product->get_sku() : '',
                'price'            => isset( $item['line_subtotal'] ) ? (float) $item['line_subtotal'] : 0.0,
                'line_total'       => isset( $item['line_total'] ) ? (float) $item['line_total'] : 0.0,
                'is_available'     => (bool) $product,
            ];
        }

        return $items;
    }

    public function get_stats( string $date_from = '', string $date_to = '' ): array {
        global $wpdb;

        $filter_for = function( string $status = '' ) use ( $date_from, $date_to ): array {
            return $this->build_admin_cart_filter( $status, '', $date_from, $date_to );
        };
        $get_var = static function( string $sql, array $params = [] ) use ( $wpdb ) {
            // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table and internally generated WHERE fragments; values remain prepared when placeholders exist.
            return empty( $params ) ? $wpdb->get_var( $sql ) : $wpdb->get_var( $wpdb->prepare( $sql, ...$params ) );
            // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter
        };
        $all_filter           = $filter_for();
        $abandoned_filter     = $filter_for( self::STATUS_ABANDONED );
        $recovered_filter     = $filter_for( self::STATUS_RECOVERED );
        $normalized_date_from = $this->normalize_admin_date( $date_from, false );
        $normalized_date_to   = $this->normalize_admin_date( $date_to, true );
        $query_date_from      = $normalized_date_from ? $normalized_date_from : '1970-01-01 00:00:00';
        $query_date_to        = $normalized_date_to ? $normalized_date_to : '9999-12-31 23:59:59';

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $total_captured = (int) $get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_abandoned_carts {$all_filter['where']}", $all_filter['params'] );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $emails_sent = (int) $get_var( "SELECT SUM(emails_sent) FROM {$wpdb->prefix}wcf_abandoned_carts {$all_filter['where']}", $all_filter['params'] );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $email_failures  = (int) $get_var( "SELECT SUM(failed_email_attempts) FROM {$wpdb->prefix}wcf_abandoned_carts {$all_filter['where']}", $all_filter['params'] );
        $total_abandoned = (int) $get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_abandoned_carts {$abandoned_filter['where']}", $abandoned_filter['params'] );
        $total_recovered = (int) $get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_abandoned_carts {$recovered_filter['where']}", $recovered_filter['params'] );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $top_recovering_email = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT emails_sent AS email_number,
                        COUNT(*) AS recovered_count,
                        SUM(CASE WHEN recovered_revenue > 0 THEN recovered_revenue ELSE cart_total END) AS recovered_revenue
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE status = %s
                   AND emails_sent BETWEEN 1 AND 3
                   AND (source IS NULL OR source <> %s)
                   AND last_activity >= %s
                   AND last_activity <= %s
                 GROUP BY emails_sent
                 ORDER BY recovered_count DESC, recovered_revenue DESC, email_number ASC
                 LIMIT 1",
                self::STATUS_RECOVERED,
                'privacy_erasure',
                $query_date_from,
                $query_date_to
            ),
            ARRAY_A
        );
        $top_email_number = is_array( $top_recovering_email ) ? absint( $top_recovering_email['email_number'] ?? 0 ) : 0;
        $email_delays     = [
            1 => (int) get_option( 'cartlane_abandon_email_1_delay', 60 ),
            2 => (int) get_option( 'cartlane_abandon_email_2_delay', 1440 ),
            3 => (int) get_option( 'cartlane_abandon_email_3_delay', 4320 ),
        ];

        return [
            'total_captured' => $total_captured,
            'total_abandoned' => $total_abandoned,
            'total_recovered' => $total_recovered,
            'recovery_rate'   => $total_abandoned > 0 ? round( ( $total_recovered / $total_abandoned ) * 100, 2 ) : 0.0,
            'emails_sent'     => $emails_sent,
            'email_failures'  => $email_failures,
            'revenue_recovered' => (float) $get_var(
                "SELECT SUM(CASE WHEN recovered_revenue > 0 THEN recovered_revenue ELSE cart_total END) FROM {$wpdb->prefix}wcf_abandoned_carts {$recovered_filter['where']}",
                $recovered_filter['params']
            ),
            'view_label' => $this->get_admin_view_label( $date_from, $date_to ),
            'top_recovering_email' => $top_email_number > 0
                ? [
                    'email_number'      => $top_email_number,
                    'label'             => sprintf(
                        /* translators: %d: recovery email sequence number. */
                        cartlane_i18n_text( 'No. %d', 'cartlane' ),
                        $top_email_number
                    ),
                    'recovered_count'   => absint( $top_recovering_email['recovered_count'] ?? 0 ),
                    'recovered_revenue' => (float) ( $top_recovering_email['recovered_revenue'] ?? 0 ),
                    'delay_minutes'     => max( 0, $email_delays[ $top_email_number ] ?? 0 ),
                ]
                : null,
        ];
    }
}
