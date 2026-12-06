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

    private static bool $scheduler_callback_registered = false;

    private Recovery_Token_Service $token_service;
    private Recovery_Context $recovery_context;
    private Recovery_Attribution $recovery_attribution;
    private Recovery_Scheduler $recovery_scheduler;
    private Recovery_Sequence_Registry $sequence_registry;
    private Recovery_Rule_Registry $rule_registry;
    private Recovery_Event_Registry $event_registry;
    private Cart_Restore_Service $restore_service;

    public function __construct() {
        $this->token_service        = new Recovery_Token_Service();
        $this->recovery_context      = new Recovery_Context();
        $this->recovery_attribution = new Recovery_Attribution( $this->recovery_context );
        $this->sequence_registry    = Recovery_Sequence_Registry::instance();
        $this->rule_registry        = Recovery_Rule_Registry::instance();
        $this->event_registry       = Recovery_Event_Registry::instance();
        $this->recovery_scheduler   = new Recovery_Scheduler( $this->sequence_registry, $this->event_registry );
        $this->restore_service      = new Cart_Restore_Service();

        if ( ! self::$scheduler_callback_registered ) {
            $this->recovery_scheduler->register( [ $this, 'send_scheduled_recovery_email' ] );
            self::$scheduler_callback_registered = true;
        }

        // Capture cart on email entry
        add_action( 'wp_ajax_cartlane_capture_cart',        [ $this, 'ajax_capture_cart' ] );
        add_action( 'wp_ajax_nopriv_cartlane_capture_cart', [ $this, 'ajax_capture_cart' ] );

        // Recovery link handler
        add_action( 'template_redirect', [ $this, 'handle_recovery_link' ] );
        add_action( 'init', [ $this, 'handle_unsubscribe_link' ] );

        // Persist verified recovery context for classic and Checkout Block orders.
        add_action( 'woocommerce_checkout_create_order', [ $this, 'persist_recovery_context_to_order' ], 20, 1 );
        add_action( 'woocommerce_checkout_order_created', [ $this, 'persist_recovery_context_to_saved_order' ], 20, 1 );
        add_action( 'woocommerce_store_api_checkout_order_processed', [ $this, 'persist_recovery_context_to_saved_order' ], 20, 1 );

        // Mark a cart recovered only after authoritative payment/order status hooks.
        add_action( 'woocommerce_payment_complete', [ $this, 'mark_recovered_payment_complete' ], 10, 1 );
        add_action( 'woocommerce_order_status_processing', [ $this, 'mark_recovered_by_order_id' ], 10, 1 );
        add_action( 'woocommerce_order_status_completed', [ $this, 'mark_recovered_by_order_id' ], 10, 1 );
    }

    private function is_enabled(): bool {
        return 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' );
    }

    private function session_key(): string {
        return \CartLane\Modules\Analytics\Sessions\Resolver::resolve();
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
        $targeting_context = wp_json_encode( $this->capture_targeting_context( $user_id ) );
        $now           = current_time( 'mysql', true );
        $source        = in_array( $source, [ 'checkout', 'cart', 'side_cart', 'account' ], true ) ? $source : 'checkout';
        $consent_status = $this->normalize_consent_status( $consent_status );
        $session_key   = $this->session_key();
        $retention     = Recovery_Retention::effective_days();
        $expires_at    = gmdate( 'Y-m-d H:i:s', strtotime( "+{$retention} days" ) );

        // Check existing active cart for this session or email.
        if ( '' !== $session_key ) {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Plugin-owned custom table lookup during cart capture.
            $existing = $wpdb->get_row(
                $wpdb->prepare(
                    "SELECT id, recovery_token_version, recovery_cycle, expires_at FROM {$wpdb->prefix}wcf_abandoned_carts WHERE status = %s AND session_key = %s ORDER BY last_activity DESC LIMIT 1",
                    self::STATUS_ACTIVE,
                    $session_key
                )
            );
        } else {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Plugin-owned custom table lookup during cart capture.
            $existing = $wpdb->get_row(
                $wpdb->prepare(
                    "SELECT id, recovery_token_version, recovery_cycle, expires_at FROM {$wpdb->prefix}wcf_abandoned_carts WHERE email = %s AND status = %s ORDER BY last_activity DESC LIMIT 1",
                    $email,
                    self::STATUS_ACTIVE
                )
            );
        }

        if ( $existing ) {
            $existing_expiry = sanitize_text_field( (string) ( $existing->expires_at ?? '' ) );
            if ( absint( $existing->recovery_token_version ?? 0 ) >= Recovery_Token_Service::VERSION
                && 1 === preg_match( '/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $existing_expiry ) ) {
                $existing_expiry_timestamp = strtotime( $existing_expiry . ' UTC' );
                if ( false !== $existing_expiry_timestamp && $existing_expiry_timestamp > time() ) {
                    $expires_at = $existing_expiry;
                }
            }

            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $wpdb->update(
                $wpdb->prefix . 'wcf_abandoned_carts',
                [
                    'user_id'       => $user_id,
                    'cart_contents' => wp_json_encode( $cart_contents ),
                    'cart_total'    => $cart_total,
                    'targeting_context' => $targeting_context,
                    'phone'         => $phone,
                    'source'        => $source,
                    'consent_status'=> $consent_status,
                    'session_key'   => $session_key,
                    'last_activity' => $now,
                    'updated_at'    => $now,
                    'expires_at'    => $expires_at,
                ],
                [ 'id' => (int) $existing->id ],
                [ '%d', '%s', '%f', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s' ],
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
                    'targeting_context' => $targeting_context,
                    'currency'      => $currency,
                    'status'        => self::STATUS_ACTIVE,
                    'recovery_token'=> '',
                    'recovery_token_hash'=> null,
                    'unsubscribe_token_hash'=> null,
                    'recovery_cycle'=> 1,
                    'recovery_provider_key'=> null,
                    'recovery_sequence_key'=> null,
                    'recovery_schedule_status'=> 'idle',
                    'emails_sent'   => 0,
                    'last_activity' => $now,
                    'consent_status'=> $consent_status,
                    'source'        => $source,
                    'session_key'   => $session_key,
                    'expires_at'    => $expires_at,
                    'created_at'    => $now,
                    'updated_at'    => $now,
                ],
                [ '%d', '%s', '%s', '%s', '%f', '%s', '%s', '%s', '%s', '%s', '%s', '%d', '%s', '%s', '%s', '%d', '%s', '%s', '%s', '%s', '%s', '%s', '%s' ]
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

        $scheduler_available = $this->recovery_scheduler->is_available();

        // Get abandoned carts that still need scheduling or fallback delivery.
        if ( $scheduler_available ) {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Bounded recovery work queue; scheduler state excludes already claimed rows.
            $abandoned = $wpdb->get_results(
                $wpdb->prepare(
                    "SELECT id, user_id, email, phone, cart_contents, cart_total, targeting_context, currency, status, recovery_token, recovery_token_hash, legacy_recovery_token_hash, recovery_token_version, recovery_token_issued_at, recovery_clicked_at, recovery_email_step, recovery_attribution_source, unsubscribe_token_hash, recovery_cycle, recovery_provider_key, recovery_sequence_key, recovery_schedule_status, recovery_next_step, recovery_next_scheduled_at, emails_sent, last_activity, consent_status, failed_email_attempts, updated_at, unsubscribed_at, expires_at
                     FROM {$wpdb->prefix}wcf_abandoned_carts
                     WHERE status = %s AND emails_sent < %d AND failed_email_attempts < %d AND unsubscribed_at IS NULL
                       AND recovery_schedule_status IN ('idle', 'complete', 'retrying')
                     ORDER BY last_activity ASC
                     LIMIT 50",
                    self::STATUS_ABANDONED,
                    Recovery_Sequence_Registry::MAX_STEPS,
                    self::MAX_EMAIL_FAILURES
                )
            );
        } else {
            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Bounded fallback recovery work queue; due timestamp is prepared below.
            $abandoned = $wpdb->get_results(
                $wpdb->prepare(
                    "SELECT id, user_id, email, phone, cart_contents, cart_total, targeting_context, currency, status, recovery_token, recovery_token_hash, legacy_recovery_token_hash, recovery_token_version, recovery_token_issued_at, recovery_clicked_at, recovery_email_step, recovery_attribution_source, unsubscribe_token_hash, recovery_cycle, recovery_provider_key, recovery_sequence_key, recovery_schedule_status, recovery_next_step, recovery_next_scheduled_at, emails_sent, last_activity, consent_status, failed_email_attempts, updated_at, unsubscribed_at, expires_at
                     FROM {$wpdb->prefix}wcf_abandoned_carts
                     WHERE status = %s AND emails_sent < %d AND failed_email_attempts < %d AND unsubscribed_at IS NULL
                       AND recovery_schedule_status IN ('idle', 'complete', 'retrying')
                       AND (recovery_next_scheduled_at IS NULL OR recovery_next_scheduled_at <= %s)
                     ORDER BY last_activity ASC
                     LIMIT 50",
                    self::STATUS_ABANDONED,
                    Recovery_Sequence_Registry::MAX_STEPS,
                    self::MAX_EMAIL_FAILURES,
                    current_time( 'mysql', true )
                )
            );
        }

        foreach ( $abandoned as $cart ) {
            if ( $scheduler_available ) {
                $this->recovery_scheduler->ensure_next_step( $cart );
                continue;
            }

            $this->maybe_send_recovery_email( $cart );
        }
    }

    private function issue_email_tokens( object $cart, int $email_number ): bool {
        $recovery_token = $this->token_service->issue_or_reuse( $cart );
        if ( '' === $recovery_token ) {
            return false;
        }

        $unsubscribe_token = $this->stable_unsubscribe_token( $cart );
        $email_number       = $this->token_service->normalize_email_step( $email_number );

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Stable unsubscribe state belongs to the plugin-owned cart row.
        $updated = $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'unsubscribe_token_hash' => cartlane_hash_token( $unsubscribe_token ),
                'updated_at'             => current_time( 'mysql', true ),
            ],
            [ 'id' => (int) $cart->id ],
            [ '%s', '%s' ],
            [ '%d' ]
        );

        if ( false === $updated ) {
            return false;
        }

        $cart->recovery_url_token          = $recovery_token;
        $cart->recovery_url_email_step     = $email_number;
        $cart->recovery_url_step_signature = $this->token_service->sign_email_step( $recovery_token, $email_number );
        $cart->unsubscribe_url_token       = $unsubscribe_token;

        return true;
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
            $this->recovery_scheduler->cancel_cart( (int) $cart->id, max( 1, absint( $cart->recovery_cycle ?? 1 ) ) );
            return;
        }

        if ( $this->is_email_suppressed( (string) $cart->email ) ) {
            $this->mark_email_blocked( (int) $cart->id, cartlane_i18n_text( 'Customer unsubscribed from cart reminders.', 'cartlane' ) );
            $this->recovery_scheduler->cancel_cart( (int) $cart->id, max( 1, absint( $cart->recovery_cycle ?? 1 ) ) );
            return;
        }

        if ( $this->is_below_min_cart_value( $cart ) ) {
            $this->mark_email_blocked( (int) $cart->id, cartlane_i18n_text( 'Cart total is below the minimum recovery value.', 'cartlane' ) );
            $this->recovery_scheduler->cancel_cart( (int) $cart->id, max( 1, absint( $cart->recovery_cycle ?? 1 ) ) );
            return;
        }

        $emails_sent = max( 0, absint( $cart->emails_sent ?? 0 ) );
        $step        = $this->sequence_registry->next_step( $cart, $emails_sent );
        if ( ! is_array( $step ) ) {
            $this->recovery_scheduler->mark_finished( (int) $cart->id );
            return;
        }

        $eligibility = $this->rule_registry->evaluate( $cart, $step );
        if ( is_wp_error( $eligibility ) && $this->is_rule_deferred( $eligibility ) ) {
            $retry_at = $this->rule_retry_timestamp( $eligibility );
            $position = absint( $step['position'] ?? 0 );
            if ( $position > 0 && $retry_at > time() ) {
                $this->mark_fallback_waiting( (int) $cart->id, $position, $retry_at );
            }
            return;
        }
        if ( is_wp_error( $eligibility ) || true !== $eligibility ) {
            $message = is_wp_error( $eligibility )
                ? $eligibility->get_error_message()
                : cartlane_i18n_text( 'This cart is not eligible for the selected recovery sequence.', 'cartlane' );
            $this->mark_email_blocked( (int) $cart->id, $message );
            $this->recovery_scheduler->cancel_cart( (int) $cart->id, max( 1, absint( $cart->recovery_cycle ?? 1 ) ) );
            return;
        }

        $last_activity = strtotime( sanitize_text_field( (string) ( $cart->last_activity ?? '' ) ) . ' UTC' );
        if ( false === $last_activity ) {
            $last_activity = time();
        }

        $next_email = absint( $step['position'] ?? 0 );
        $send_after = max(
            $last_activity + ( max( 0, (int) ( $step['delay_minutes'] ?? 0 ) ) * MINUTE_IN_SECONDS ),
            $this->email_backoff_until( $cart )
        );
        if ( $next_email <= 0 ) {
            return;
        }
        if ( time() < $send_after ) {
            $this->mark_fallback_waiting( (int) $cart->id, $next_email, $send_after );
            return;
        }

        $cart->recovery_sequence_step = $step;
        $cart->recovery_provider_key  = sanitize_key( (string) ( $step['provider_key'] ?? 'free' ) );
        $cart->recovery_sequence_key  = sanitize_key( (string) ( $step['sequence_key'] ?? 'free-default' ) );
        $this->persist_recovery_sequence_identity( $cart );

        if ( ! $this->claim_fallback_send( (int) $cart->id, max( 1, absint( $cart->recovery_cycle ?? 1 ) ), $next_email ) ) {
            return;
        }

        if ( ! $this->issue_email_tokens( $cart, $next_email ) ) {
            $this->record_email_failure( (int) $cart->id, cartlane_i18n_text( 'A secure recovery link could not be issued.', 'cartlane' ) );
            return;
        }
        $this->event_registry->record(
            'recovery_step_send_attempted',
            $this->recovery_event_context( $cart, $step, 0, 'attempted', '', 'legacy' )
        );
        $sent = ( new Email_Recovery() )->send_email( $cart, $next_email );
        if ( $sent ) {
            global $wpdb;
            $now     = current_time( 'mysql', true );
            $data    = [
                'emails_sent'           => $next_email,
                'failed_email_attempts' => 0,
                'last_email_error'      => '',
                'updated_at'            => $now,
            ];
            $formats = [ '%d', '%d', '%s', '%s' ];

            if ( $next_email <= 3 ) {
                $data[ "email_{$next_email}_sent_at" ] = $now;
                $formats[] = '%s';
            }

            $cart->emails_sent = $next_email;
            $next_step         = $this->sequence_registry->next_step(
                $cart,
                $next_email,
                sanitize_key( (string) ( $cart->recovery_provider_key ?? '' ) ),
                sanitize_key( (string) ( $cart->recovery_sequence_key ?? '' ) )
            );
            if ( is_array( $next_step ) ) {
                $next_position = absint( $next_step['position'] ?? 0 );
                $next_delay    = max( 0, (int) ( $next_step['delay_minutes'] ?? 0 ) );
                $next_due      = $last_activity + ( $next_delay * MINUTE_IN_SECONDS );

                $data['recovery_schedule_status']   = 'complete';
                $data['recovery_next_step']         = $next_position > 0 ? $next_position : null;
                $data['recovery_next_scheduled_at'] = $next_position > 0 ? gmdate( 'Y-m-d H:i:s', $next_due ) : null;
            } else {
                $data['recovery_schedule_status']   = 'finished';
                $data['recovery_next_step']         = null;
                $data['recovery_next_scheduled_at'] = null;
            }
            $formats[] = '%s';
            $formats[] = '%d';
            $formats[] = '%s';

            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Successful fallback delivery advances the exact claimed recovery row.
            $updated = $wpdb->update(
                $wpdb->prefix . 'wcf_abandoned_carts',
                $data,
                [
                    'id'                       => (int) $cart->id,
                    'recovery_schedule_status' => 'running',
                ],
                $formats,
                [ '%d', '%s' ]
            );
            if ( 1 !== $updated ) {
                return;
            }

            $this->event_registry->record(
                'recovery_step_sent',
                $this->recovery_event_context( $cart, $step, 0, 'sent' )
            );
            return;
        }

        $this->record_email_failure( (int) $cart->id, cartlane_i18n_text( 'Email send failed.', 'cartlane' ) );
        $this->event_registry->record(
            'recovery_step_failed',
            $this->recovery_event_context( $cart, $step, 0, 'failed', 'email_send_failed' )
        );
    }

    public function send_scheduled_recovery_email(
        int $cart_id,
        int $recovery_cycle,
        int $email_step,
        int $attempt = 0,
        string $provider_key = '',
        string $sequence_key = ''
    ): void {
        if ( $cart_id <= 0
            || $recovery_cycle <= 0
            || $email_step <= 0
            || $email_step > Recovery_Sequence_Registry::MAX_STEPS ) {
            return;
        }

        if ( ! $this->is_enabled() ) {
            $this->recovery_scheduler->cancel_cart( $cart_id, $recovery_cycle );
            return;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact Action Scheduler job lookup against the plugin-owned cart table.
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, user_id, email, phone, cart_contents, cart_total, targeting_context, currency, status, recovery_token, recovery_token_hash, legacy_recovery_token_hash, recovery_token_version, recovery_token_issued_at, recovery_clicked_at, recovery_email_step, recovery_attribution_source, unsubscribe_token_hash, recovery_cycle, recovery_provider_key, recovery_sequence_key, recovery_schedule_status, recovery_next_step, recovery_next_scheduled_at, emails_sent, last_activity, consent_status, failed_email_attempts, updated_at, recovered_at, unsubscribed_at, expires_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $cart_id
            )
        );

        if ( ! is_object( $cart )
            || self::STATUS_ABANDONED !== sanitize_key( (string) ( $cart->status ?? '' ) )
            || ! empty( $cart->recovered_at )
            || ! empty( $cart->unsubscribed_at )
            || absint( $cart->recovery_cycle ?? 1 ) !== $recovery_cycle ) {
            $this->recovery_scheduler->cancel_cart( $cart_id, $recovery_cycle );
            return;
        }

        $step = $this->sequence_registry->get_step(
            $cart,
            $email_step,
            sanitize_key( $provider_key ),
            sanitize_key( $sequence_key )
        );
        if ( ! is_array( $step ) ) {
            $this->event_registry->record(
                'recovery_step_skipped',
                [
                    'cart_id'      => $cart_id,
                    'email_step'   => $email_step,
                    'attempt'      => $attempt,
                    'provider_key' => sanitize_key( $provider_key ),
                    'sequence_key' => sanitize_key( $sequence_key ),
                    'status'       => 'cancelled',
                    'reason'       => 'sequence_unavailable',
                ]
            );
            $this->recovery_scheduler->cancel_cart( $cart_id, $recovery_cycle );
            return;
        }

        $provider_key = sanitize_key( (string) ( $step['provider_key'] ?? $provider_key ) );
        $sequence_key = sanitize_key( (string) ( $step['sequence_key'] ?? $sequence_key ) );
        $cart->recovery_sequence_step = $step;
        $cart->recovery_provider_key  = $provider_key;
        $cart->recovery_sequence_key  = $sequence_key;

        $emails_sent = max( 0, absint( $cart->emails_sent ?? 0 ) );
        if ( $emails_sent >= $email_step || ( $emails_sent + 1 ) !== $email_step ) {
            $this->recovery_scheduler->mark_complete( $cart_id );
            $cart->emails_sent = $emails_sent;
            $this->recovery_scheduler->ensure_next_step( $cart );
            return;
        }

        $last_activity = strtotime( sanitize_text_field( (string) $cart->last_activity ) . ' UTC' );
        $delay_minutes = max( 0, (int) ( $step['delay_minutes'] ?? 0 ) );
        if ( false !== $last_activity && time() < ( $last_activity + ( $delay_minutes * MINUTE_IN_SECONDS ) ) ) {
            $this->recovery_scheduler->mark_complete( $cart_id );
            $this->recovery_scheduler->defer_next_step( $cart );
            return;
        }

        if ( 'yes' === get_option( 'cartlane_abandon_require_marketing_consent', 'no' )
            && 'accepted' !== (string) ( $cart->consent_status ?? 'unknown' ) ) {
            $this->mark_email_blocked( $cart_id, cartlane_i18n_text( 'Marketing consent is required.', 'cartlane' ) );
            $this->recovery_scheduler->cancel_cart( $cart_id, $recovery_cycle );
            return;
        }

        if ( $this->is_email_suppressed( (string) $cart->email ) ) {
            $this->mark_email_blocked( $cart_id, cartlane_i18n_text( 'Customer unsubscribed from cart reminders.', 'cartlane' ) );
            $this->recovery_scheduler->cancel_cart( $cart_id, $recovery_cycle );
            return;
        }

        if ( $this->is_below_min_cart_value( $cart ) ) {
            $this->mark_email_blocked( $cart_id, cartlane_i18n_text( 'Cart total is below the minimum recovery value.', 'cartlane' ) );
            $this->recovery_scheduler->cancel_cart( $cart_id, $recovery_cycle );
            return;
        }

        $eligibility = $this->rule_registry->evaluate( $cart, $step );
        if ( is_wp_error( $eligibility ) && $this->is_rule_deferred( $eligibility ) ) {
            $retry_at = $this->rule_retry_timestamp( $eligibility );
            $error_data = $eligibility->get_error_data();
            $defer_reason = is_array( $error_data )
                ? sanitize_key( (string) ( $error_data['reason_code'] ?? 'rule_deferred' ) )
                : 'rule_deferred';

            if ( $retry_at > time() && $this->recovery_scheduler->defer_step( $cart, $step, $attempt, $retry_at ) ) {
                $this->event_registry->record(
                    'recovery_step_deferred',
                    $this->recovery_event_context( $cart, $step, $attempt, 'deferred', $defer_reason )
                );
                return;
            }
        }
        if ( is_wp_error( $eligibility ) || true !== $eligibility ) {
            $message = is_wp_error( $eligibility )
                ? $eligibility->get_error_message()
                : cartlane_i18n_text( 'This cart is not eligible for the selected recovery sequence.', 'cartlane' );
            $error_data = is_wp_error( $eligibility ) ? $eligibility->get_error_data() : [];
            $reason = is_array( $error_data )
                ? sanitize_key( (string) ( $error_data['reason_code'] ?? 'rule_rejected' ) )
                : 'rule_rejected';
            $this->mark_email_blocked( $cart_id, $message );
            $this->event_registry->record(
                'recovery_step_skipped',
                $this->recovery_event_context( $cart, $step, $attempt, 'blocked', $reason )
            );
            $this->recovery_scheduler->cancel_cart( $cart_id, $recovery_cycle );
            return;
        }

        if ( max( 0, absint( $cart->failed_email_attempts ?? 0 ) ) >= self::MAX_EMAIL_FAILURES ) {
            $this->recovery_scheduler->schedule_retry(
                $cart_id,
                $recovery_cycle,
                $email_step,
                self::MAX_EMAIL_FAILURES,
                $provider_key,
                $sequence_key
            );
            return;
        }

        if ( $this->is_in_email_backoff( $cart ) ) {
            $this->recovery_scheduler->schedule_retry(
                $cart_id,
                $recovery_cycle,
                $email_step,
                max( 1, $attempt + 1 ),
                $provider_key,
                $sequence_key
            );
            return;
        }

        if ( ! $this->claim_scheduled_send( $cart_id, $recovery_cycle, $email_step ) ) {
            return;
        }

        if ( ! $this->issue_email_tokens( $cart, $email_step ) ) {
            if ( $this->record_email_failure( $cart_id, cartlane_i18n_text( 'A secure recovery link could not be issued.', 'cartlane' ) ) ) {
                $this->recovery_scheduler->schedule_retry(
                    $cart_id,
                    $recovery_cycle,
                    $email_step,
                    $attempt + 1,
                    $provider_key,
                    $sequence_key
                );
            }
            return;
        }

        $this->event_registry->record(
            'recovery_step_send_attempted',
            $this->recovery_event_context( $cart, $step, $attempt, 'attempted', '', 'scheduled' )
        );
        $sent = ( new Email_Recovery() )->send_email( $cart, $email_step );
        if ( ! $sent ) {
            $this->event_registry->record(
                'recovery_step_failed',
                $this->recovery_event_context( $cart, $step, $attempt, 'failed', 'email_send_failed' )
            );
            if ( $this->record_email_failure( $cart_id, cartlane_i18n_text( 'Email send failed.', 'cartlane' ) ) ) {
                $this->recovery_scheduler->schedule_retry(
                    $cart_id,
                    $recovery_cycle,
                    $email_step,
                    $attempt + 1,
                    $provider_key,
                    $sequence_key
                );
            }
            return;
        }

        $now     = current_time( 'mysql', true );
        $data    = [
            'emails_sent'                => $email_step,
            'failed_email_attempts'      => 0,
            'last_email_error'           => '',
            'recovery_schedule_status'   => 'complete',
            'recovery_next_step'         => null,
            'recovery_next_scheduled_at' => null,
            'updated_at'                 => $now,
        ];
        $formats = [ '%d', '%d', '%s', '%s', '%d', '%s', '%s' ];

        if ( $email_step <= 3 ) {
            $data[ "email_{$email_step}_sent_at" ] = $now;
            $formats[] = '%s';
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact successful send mutation against the plugin-owned cart row.
        $updated = $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            $data,
            [
                'id'                       => $cart_id,
                'recovery_cycle'           => $recovery_cycle,
                'status'                   => self::STATUS_ABANDONED,
                'recovery_schedule_status' => 'running',
            ],
            $formats,
            [ '%d', '%d', '%s', '%s' ]
        );

        if ( 1 !== $updated ) {
            return;
        }

        $this->event_registry->record(
            'recovery_step_sent',
            $this->recovery_event_context( $cart, $step, $attempt, 'sent' )
        );
        $cart->emails_sent = $email_step;
        $cart->updated_at  = $now;
        $this->recovery_scheduler->ensure_next_step( $cart );
    }

    private function mark_fallback_waiting( int $cart_id, int $email_step, int $send_after ): void {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Conditional state update never overwrites a concurrently claimed running delivery.
        $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET recovery_schedule_status = %s,
                     recovery_next_step = %d,
                     recovery_next_scheduled_at = %s,
                     updated_at = %s
                 WHERE id = %d
                   AND status = %s
                   AND recovery_schedule_status IN (%s, %s, %s)",
                'complete',
                $email_step,
                gmdate( 'Y-m-d H:i:s', $send_after ),
                current_time( 'mysql', true ),
                $cart_id,
                self::STATUS_ABANDONED,
                'idle',
                'complete',
                'retrying'
            )
        );
    }

    private function claim_fallback_send( int $cart_id, int $recovery_cycle, int $email_step ): bool {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Atomic fallback claim prevents overlapping WP-Cron requests from sending the same step twice.
        $claimed = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET recovery_schedule_status = %s,
                     recovery_next_step = NULL,
                     recovery_next_scheduled_at = NULL,
                     updated_at = %s
                 WHERE id = %d
                   AND recovery_cycle = %d
                   AND status = %s
                   AND emails_sent = %d
                   AND recovery_schedule_status IN (%s, %s, %s)",
                'running',
                current_time( 'mysql', true ),
                $cart_id,
                $recovery_cycle,
                self::STATUS_ABANDONED,
                $email_step - 1,
                'idle',
                'complete',
                'retrying'
            )
        );

        return 1 === $claimed;
    }

    private function claim_scheduled_send( int $cart_id, int $recovery_cycle, int $email_step ): bool {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Atomic queue claim prevents concurrent workers from sending the same recovery step twice.
        $claimed = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET recovery_schedule_status = %s,
                     recovery_next_step = NULL,
                     recovery_next_scheduled_at = NULL,
                     updated_at = %s
                 WHERE id = %d
                   AND recovery_cycle = %d
                   AND status = %s
                   AND emails_sent = %d
                   AND recovery_schedule_status IN (%s, %s)",
                'running',
                current_time( 'mysql', true ),
                $cart_id,
                $recovery_cycle,
                self::STATUS_ABANDONED,
                $email_step - 1,
                'pending',
                'retrying'
            )
        );

        return 1 === $claimed;
    }

    private function record_email_failure( int $cart_id, string $message ): bool {
        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Failure state belongs to the exact claimed recovery row.
        $updated = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET failed_email_attempts = failed_email_attempts + 1,
                     last_email_error = %s,
                     recovery_schedule_status = %s,
                     recovery_next_step = NULL,
                     recovery_next_scheduled_at = NULL,
                     updated_at = %s
                 WHERE id = %d
                   AND status = %s
                   AND recovery_schedule_status = %s",
                sanitize_text_field( $message ),
                'retrying',
                current_time( 'mysql', true ),
                $cart_id,
                self::STATUS_ABANDONED,
                'running'
            )
        );

        return 1 === $updated;
    }

    private function is_in_email_backoff( object $cart ): bool {
        $failures = max( 0, (int) ( $cart->failed_email_attempts ?? 0 ) );
        if ( $failures >= self::MAX_EMAIL_FAILURES ) {
            return true;
        }

        $backoff_until = $this->email_backoff_until( $cart );
        return $backoff_until > time();
    }

    private function email_backoff_until( object $cart ): int {
        $failures = max( 0, (int) ( $cart->failed_email_attempts ?? 0 ) );
        if ( 0 === $failures ) {
            return 0;
        }

        $updated_at = strtotime( sanitize_text_field( (string) ( $cart->updated_at ?? '' ) ) . ' UTC' );
        if ( false === $updated_at ) {
            return 0;
        }

        $backoff_minutes = min( 240, 15 * ( 2 ** max( 0, $failures - 1 ) ) );
        return $updated_at + ( $backoff_minutes * MINUTE_IN_SECONDS );
    }

    private function is_email_suppressed( string $email ): bool {
        return self::is_email_suppressed_for_recovery( $email );
    }

    public static function is_email_suppressed_for_recovery( string $email ): bool {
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
        $token = $this->recovery_request_value( 'cartlane_recover' );
        if ( '' === $token ) {
            return;
        }

        $cart = $this->token_service->find_cart_by_token( $token );
        if ( ! $cart || ! function_exists( 'WC' ) || ! WC()->cart ) {
            return;
        }

        $email_step      = $this->recovery_email_step_from_request( $cart, $token );
        $recovery_coupon = $this->recovery_coupon_from_request( $token, $email_step );
        $clicked_at      = current_time( 'mysql', true );
        $step            = $this->recovery_step_for_event( $cart, $email_step );
        $event_context   = $this->recovery_event_context( $cart, $step, 0, 'recorded', '', 'recovery_link' );
        $event_context['clicked_at'] = $clicked_at;
        $this->event_registry->record( 'recovery_link_clicked', $event_context );

        $policy = $this->restore_service->normalize_policy(
            (string) get_option( 'cartlane_abandon_restore_policy', Cart_Restore_Service::POLICY_ASK )
        );
        $choice            = sanitize_key( $this->recovery_request_value( 'cartlane_restore_choice' ) );
        $has_current_items = $this->restore_service->has_current_items();

        if ( Cart_Restore_Service::POLICY_ASK === $policy && $has_current_items ) {
            if ( '' === $choice ) {
                $this->render_restore_choice( $cart, $token, $email_step, '', $recovery_coupon );
            }

            $nonce = $this->recovery_request_value( 'cartlane_restore_nonce' );
            if ( ! wp_verify_nonce( $nonce, 'cartlane_restore_' . cartlane_hash_token( $token ) ) ) {
                $this->render_restore_choice(
                    $cart,
                    $token,
                    $email_step,
                    cartlane_i18n_text( 'The restore choice expired. Please choose again.', 'cartlane' ),
                    $recovery_coupon
                );
            }

            if ( ! in_array( $choice, [ Cart_Restore_Service::POLICY_MERGE, Cart_Restore_Service::POLICY_REPLACE, Cart_Restore_Service::POLICY_CURRENT ], true ) ) {
                $this->render_restore_choice(
                    $cart,
                    $token,
                    $email_step,
                    cartlane_i18n_text( 'Choose how you want to continue.', 'cartlane' ),
                    $recovery_coupon
                );
            }
        } elseif ( Cart_Restore_Service::POLICY_ASK === $policy ) {
            $choice = Cart_Restore_Service::POLICY_MERGE;
        } else {
            $choice = $policy;
        }

        $restore_result = $this->restore_service->restore( $cart, $choice );
        $coupon_applied = false;
        if ( (int) $restore_result['restored'] > 0 ) {
            $provider_key = sanitize_key( (string) ( $cart->recovery_provider_key ?? 'free' ) );
            $coupon       = $recovery_coupon;
            if ( '' === $coupon && in_array( $provider_key, [ '', 'free' ], true ) ) {
                $coupon_key = "cartlane_abandon_coupon_{$email_step}";
                $coupon     = sanitize_text_field( (string) get_option( $coupon_key, '' ) );
            }
            $coupon_applied = $this->maybe_apply_recovery_coupon( $coupon );
        }

        if ( ! $this->record_recovery_choice( $cart, $email_step, $clicked_at, $restore_result ) ) {
            return;
        }

        $this->recovery_scheduler->cancel_cart(
            absint( $cart->id ?? 0 ),
            max( 1, absint( $cart->recovery_cycle ?? 1 ) )
        );

        $cart->status                  = self::STATUS_ACTIVE;
        $cart->recovery_clicked_at     = $clicked_at;
        $cart->recovery_email_step     = $email_step;
        $cart->validated_token_version = absint( $cart->validated_token_version ?? 0 );

        if ( (int) $restore_result['restored'] > 0 ) {
            $this->recovery_context->store(
                $cart,
                (int) $cart->validated_token_version,
                $email_step,
                $clicked_at
            );
            \CartLane\Modules\Analytics\Checkout\Cohort::restart();
        }

        if ( (int) $restore_result['restored'] > 0 ) {
            $this->event_registry->record( 'recovery_cart_restored', $event_context );
        }

        if ( $coupon_applied ) {
            $this->event_registry->record( 'recovery_coupon_applied', $event_context );
        }

        $this->track_recovery_click( $cart, $restore_result, $coupon_applied );
        $this->add_restore_notices( $restore_result, $coupon_applied );

        $redirect_url = (int) $restore_result['restored'] > 0
            ? wc_get_checkout_url()
            : wc_get_cart_url();
        $redirect_url = add_query_arg( 'cartlane_recovery_result', '1', $redirect_url );
        wp_safe_redirect( $redirect_url );
        exit;
    }

    private function recovery_request_value( string $key ): string {
        // phpcs:disable WordPress.Security.NonceVerification.Missing,WordPress.Security.NonceVerification.Recommended -- The signed recovery token is validated before the request value is trusted, and restore form nonces are verified after the cart is resolved.
        if ( isset( $_POST[ $key ] ) ) {
            $value = sanitize_text_field( wp_unslash( $_POST[ $key ] ) );
        } elseif ( isset( $_GET[ $key ] ) ) {
            $value = sanitize_text_field( wp_unslash( $_GET[ $key ] ) );
        } else {
            $value = '';
        }
        // phpcs:enable WordPress.Security.NonceVerification.Missing,WordPress.Security.NonceVerification.Recommended

        return $value;
    }

    private function render_restore_choice(
        object $cart,
        string $token,
        int $email_step,
        string $error = '',
        string $recovery_coupon = ''
    ): void {
        $cart_contents = json_decode( (string) ( $cart->cart_contents ?? '' ), true );
        $saved_count   = is_array( $cart_contents ) ? count( $cart_contents ) : 0;
        $current_count = method_exists( WC()->cart, 'get_cart' ) ? count( (array) WC()->cart->get_cart() ) : 0;
        $cartlane_restore_context = [
            'token'            => $token,
            'email_step'       => $email_step,
            'step_signature'   => $this->recovery_request_value( 'cartlane_recovery_step_sig' ),
            'coupon_code'       => sanitize_text_field( $recovery_coupon ),
            'coupon_signature' => $this->recovery_request_value( 'cartlane_recovery_coupon_sig' ),
            'nonce'            => wp_create_nonce( 'cartlane_restore_' . cartlane_hash_token( $token ) ),
            'saved_count'      => $saved_count,
            'current_count'    => $current_count,
            'error'            => sanitize_text_field( $error ),
            'cart_url'         => wc_get_cart_url(),
        ];

        nocache_headers();
        require CARTLANE_PATH . 'templates/recovery/restore-choice.php';
        exit;
    }

    private function record_recovery_choice( object $cart, int $email_step, string $clicked_at, array $restore_result ): bool {
        global $wpdb;
        $error_message = ! empty( $restore_result['errors'] )
            ? implode( ' ', array_slice( (array) $restore_result['errors'], 0, 3 ) )
            : '';

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Recovery choice state belongs to the exact plugin-owned cart row.
        $updated = $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'status'                         => self::STATUS_ACTIVE,
                'recovery_clicked_at'            => $clicked_at,
                'recovery_email_step'            => $email_step,
                'recovery_schedule_status'       => 'cancelled',
                'recovery_next_step'             => null,
                'recovery_next_scheduled_at'     => null,
                'last_activity'                  => $clicked_at,
                'updated_at'                     => $clicked_at,
                'last_email_error'               => sanitize_text_field( $error_message ),
            ],
            [ 'id' => absint( $cart->id ?? 0 ) ],
            [ '%s', '%s', '%d', '%s', '%d', '%s', '%s', '%s', '%s' ],
            [ '%d' ]
        );

        return false !== $updated;
    }

    private function add_restore_notices( array $restore_result, bool $coupon_applied ): void {
        if ( ! function_exists( 'wc_add_notice' ) ) {
            return;
        }

        $policy   = sanitize_key( (string) ( $restore_result['policy'] ?? '' ) );
        $restored = max( 0, (int) ( $restore_result['restored'] ?? 0 ) );
        $skipped  = max( 0, (int) ( $restore_result['skipped'] ?? 0 ) );

        if ( Cart_Restore_Service::POLICY_CURRENT === $policy ) {
            wc_add_notice( cartlane_i18n_text( 'Your current cart was kept unchanged.', 'cartlane' ), 'notice' );
            return;
        }

        if ( $restored > 0 ) {
            wc_add_notice( cartlane_i18n_text( 'Your saved cart items were restored.', 'cartlane' ), 'success' );
        } else {
            wc_add_notice( cartlane_i18n_text( 'No saved items could be restored.', 'cartlane' ), 'error' );
        }

        if ( $skipped > 0 ) {
            wc_add_notice( cartlane_i18n_text( 'Some saved items were unavailable and were skipped.', 'cartlane' ), 'notice' );
        }

        if ( $coupon_applied ) {
            wc_add_notice( cartlane_i18n_text( 'The recovery coupon was applied.', 'cartlane' ), 'success' );
        }
    }

    private function recovery_email_step_from_request( object $cart, string $token ): int {
        $requested_step = absint( $this->recovery_request_value( 'cartlane_recovery_step' ) );
        $signature      = $this->recovery_request_value( 'cartlane_recovery_step_sig' );

        if ( $this->token_service->verify_email_step( $token, $requested_step, $signature ) ) {
            return $requested_step;
        }

        $fallback = $this->token_service->normalize_email_step( (int) ( $cart->emails_sent ?? 0 ) );
        return $fallback > 0 ? $fallback : 1;
    }

    private function recovery_coupon_from_request( string $token, int $email_step ): string {
        $coupon_code = $this->recovery_request_value( 'cartlane_recovery_coupon' );
        $signature   = $this->recovery_request_value( 'cartlane_recovery_coupon_sig' );

        return $this->token_service->verify_coupon( $token, $email_step, $coupon_code, $signature )
            ? sanitize_text_field( $coupon_code )
            : '';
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
        \CartLane\Modules\Analytics\Core\Recorder::record(
            'abandoned_cart_recovery_clicked',
            [
                'analytics_session_id' => sanitize_text_field( (string) ( $cart->session_key ?? '' ) ),
                'revenue'              => 0,
                'cart_id'                => (int) $cart->id,
                'email_hash'          => is_email( $cart->email ?? '' ) ? hash( 'sha256', strtolower( (string) $cart->email ) ) : '',
                'emails_sent'            => (int) ( $cart->emails_sent ?? 0 ),
                'recovery_email_step'    => (int) ( $cart->recovery_email_step ?? 0 ),
                'recovery_token_version' => (int) ( $cart->validated_token_version ?? $cart->recovery_token_version ?? 0 ),
                'recovery_clicked_at'    => sanitize_text_field( (string) ( $cart->recovery_clicked_at ?? '' ) ),
                'items_restored'         => (int) ( $restore_result['restored'] ?? 0 ),
                'items_skipped'          => (int) ( $restore_result['skipped'] ?? 0 ),
                'coupon_applied'         => $coupon_applied,
                'restore_policy'         => sanitize_key( (string) ( $restore_result['policy'] ?? '' ) ),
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
                "SELECT id, email, recovery_token, recovery_token_hash, legacy_recovery_token_hash, unsubscribe_token_hash, recovery_cycle, recovery_provider_key, recovery_sequence_key, recovery_email_step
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
        $this->recovery_scheduler->cancel_email( (string) $cart->email );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET unsubscribed_at = %s,
                     updated_at = %s,
                     last_email_error = %s,
                     recovery_token = '',
                     recovery_token_hash = NULL,
                     legacy_recovery_token_hash = NULL,
                     recovery_token_version = NULL,
                     recovery_token_issued_at = NULL,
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

        $email_step = absint( $cart->recovery_email_step ?? 0 );
        $step       = $this->recovery_step_for_event( $cart, $email_step );
        $this->event_registry->record(
            'recovery_unsubscribed',
            $this->recovery_event_context( $cart, $step, 0, 'unsubscribed', 'customer_unsubscribed', 'unsubscribe_link' )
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
        $this->recovery_attribution->mark_order_recovered( $order, $payment_confirmed );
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

    public function persist_recovery_context_to_order( $order ): void {
        if ( $order instanceof \WC_Order ) {
            $this->recovery_context->persist_to_order( $order, false );
        }
    }

    public function persist_recovery_context_to_saved_order( $order ): void {
        if ( ! $order instanceof \WC_Order ) {
            return;
        }

        if ( ! $this->recovery_context->persist_to_order( $order, true ) ) {
            return;
        }

        $this->record_order_created_event( $order );
    }

    // ── Admin Data Methods ────────────────────────────────────────────────────

    public function get_abandoned_carts( int $limit = 50, int $offset = 0, string $status = '', string $search = '', string $date_from = '', string $date_to = '' ): array {
        global $wpdb;

        $limit  = max( 1, $limit );
        $offset = max( 0, $offset );
        $filter = $this->build_admin_cart_filter( $status, $search, $date_from, $date_to );
        $params = array_merge( $filter['params'], [ $limit, $offset ] );

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table and internally generated WHERE fragments; values remain prepared.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, email, phone, cart_total, recovered_revenue, currency, status, emails_sent, last_activity, recovered_at, consent_status, source, order_id, failed_email_attempts, recovery_schedule_status, recovery_next_step, recovery_next_scheduled_at, created_at, updated_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 {$filter['where']}
                 ORDER BY last_activity DESC
                 LIMIT %d OFFSET %d",
                ...$params
            )
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return array_map( [ $this, 'prepare_admin_cart_row' ], is_array( $rows ) ? $rows : [] );
    }

    private function prepare_admin_cart_row( object $row ): object {
        $email = is_email( $row->email ?? '' ) ? (string) $row->email : '';

        $row->avatar_url = '' !== $email
            ? esc_url_raw(
                get_avatar_url(
                    $email,
                    [
                        'size'    => 64,
                        'default' => '404',
                        'rating'  => 'g',
                    ]
                )
            )
            : '';

        return $row;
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
                "SELECT id, user_id, email, phone, cart_contents, cart_total, recovered_revenue, currency, status, recovery_token, emails_sent, last_activity, recovered_at, consent_status, source, session_key, order_id, email_1_sent_at, email_2_sent_at, email_3_sent_at, last_email_error, failed_email_attempts, recovery_schedule_status, recovery_next_step, recovery_next_scheduled_at, unsubscribed_at, expires_at, created_at, updated_at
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
        $cart['recovery_next_step']    = (int) ( $cart['recovery_next_step'] ?? 0 );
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
            'captured_at'              => $cart['created_at'],
            'last_activity'            => $cart['last_activity'],
            'email_1_sent_at'          => $cart['email_1_sent_at'],
            'email_2_sent_at'          => $cart['email_2_sent_at'],
            'email_3_sent_at'          => $cart['email_3_sent_at'],
            'next_scheduled_at'        => $cart['recovery_next_scheduled_at'],
            'recovered_at'             => $cart['recovered_at'],
        ];
        $cart['delivery']              = [
            'status'            => sanitize_key( (string) ( $cart['recovery_schedule_status'] ?? '' ) ),
            'next_email_step'   => (int) ( $cart['recovery_next_step'] ?? 0 ),
            'next_scheduled_at' => $cart['recovery_next_scheduled_at'],
            'failed_attempts'   => (int) $cart['failed_email_attempts'],
            'last_error'        => (string) $cart['last_email_error'],
        ];
        unset( $cart['cart_contents'], $cart['recovery_token'], $cart['session_key'] );

        return $cart;
    }

    public function delete_abandoned_cart( int $id ): bool {
        global $wpdb;

        if ( $id <= 0 ) {
            return false;
        }

        $this->recovery_scheduler->cancel_cart( $id );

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
                "SELECT id, user_id, email, phone, cart_contents, cart_total, targeting_context, currency, status, recovery_token, recovery_token_hash, legacy_recovery_token_hash, recovery_token_version, recovery_token_issued_at, recovery_clicked_at, recovery_email_step, recovery_attribution_source, unsubscribe_token_hash, recovery_cycle, recovery_provider_key, recovery_sequence_key, recovery_schedule_status, recovery_next_step, recovery_next_scheduled_at, emails_sent, last_activity, consent_status, failed_email_attempts, updated_at, unsubscribed_at, expires_at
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

        $provider_key = sanitize_key( (string) ( $cart->recovery_provider_key ?? '' ) );
        $sequence_key = sanitize_key( (string) ( $cart->recovery_sequence_key ?? '' ) );
        $step = $email_number > 0
            ? $this->sequence_registry->get_step( $cart, $email_number, $provider_key, $sequence_key )
            : $this->sequence_registry->next_step( $cart, max( 0, absint( $cart->emails_sent ?? 0 ) ), $provider_key, $sequence_key );

        if ( ! is_array( $step ) ) {
            return new \WP_Error( 'cartlane_abandoned_step_not_found', cartlane_i18n_text( 'Recovery email step not found.', 'cartlane' ), [ 'status' => 404 ] );
        }

        $eligibility = $this->rule_registry->evaluate( $cart, $step );
        if ( is_wp_error( $eligibility ) ) {
            return $eligibility;
        }
        if ( true !== $eligibility ) {
            return new \WP_Error( 'cartlane_abandoned_email_blocked', cartlane_i18n_text( 'This cart is not eligible for the selected recovery sequence.', 'cartlane' ), [ 'status' => 403 ] );
        }

        $email_number = absint( $step['position'] ?? 0 );
        $cart->recovery_sequence_step = $step;
        $cart->recovery_provider_key  = sanitize_key( (string) ( $step['provider_key'] ?? 'free' ) );
        $cart->recovery_sequence_key  = sanitize_key( (string) ( $step['sequence_key'] ?? 'free-default' ) );
        $this->persist_recovery_sequence_identity( $cart );

        $this->recovery_scheduler->cancel_cart( $id, max( 1, absint( $cart->recovery_cycle ?? 1 ) ) );

        if ( ! $this->issue_email_tokens( $cart, $email_number ) ) {
            return new \WP_Error( 'cartlane_abandoned_token_failed', cartlane_i18n_text( 'A secure recovery link could not be issued.', 'cartlane' ), [ 'status' => 500 ] );
        }

        $this->event_registry->record(
            'recovery_step_send_attempted',
            $this->recovery_event_context( $cart, $step, 0, 'attempted', '', 'manual' )
        );
        $sent = ( new Email_Recovery() )->send_email( $cart, $email_number );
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

            $this->event_registry->record(
                'recovery_step_failed',
                $this->recovery_event_context( $cart, $step, 0, 'failed', 'manual_send_failed' )
            );
            $this->recovery_scheduler->ensure_next_step( $cart );

            return new \WP_Error( 'cartlane_abandoned_email_failed', cartlane_i18n_text( 'Failed to send email. Check your mail configuration.', 'cartlane' ), [ 'status' => 500 ] );
        }

        $now     = current_time( 'mysql', true );
        $data    = [
            'status'                => self::STATUS_ABANDONED,
            'emails_sent'           => max( (int) $cart->emails_sent, $email_number ),
            'failed_email_attempts' => 0,
            'last_email_error'      => '',
            'updated_at'            => $now,
        ];
        $formats = [ '%s', '%d', '%d', '%s', '%s' ];

        if ( $email_number <= 3 ) {
            $data[ "email_{$email_number}_sent_at" ] = $now;
            $formats[] = '%s';
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            $data,
            [ 'id' => $id ],
            $formats,
            [ '%d' ]
        );

        $this->event_registry->record(
            'recovery_step_sent',
            $this->recovery_event_context( $cart, $step, 0, 'sent' )
        );
        $cart->status      = self::STATUS_ABANDONED;
        $cart->emails_sent = max( (int) $cart->emails_sent, $email_number );
        $cart->updated_at  = $now;
        $this->recovery_scheduler->ensure_next_step( $cart );

        return [
            'sent'         => true,
            'cart_id'      => $id,
            'email_number' => $email_number,
            'sent_at'      => $now,
        ];
    }

    private function persist_recovery_sequence_identity( object $cart ): void {
        $cart_id      = absint( $cart->id ?? 0 );
        $provider_key = sanitize_key( (string) ( $cart->recovery_provider_key ?? '' ) );
        $sequence_key = sanitize_key( (string) ( $cart->recovery_sequence_key ?? '' ) );

        if ( $cart_id <= 0 || '' === $provider_key || '' === $sequence_key ) {
            return;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Sequence identity belongs to the plugin-owned recovery row.
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'recovery_provider_key' => $provider_key,
                'recovery_sequence_key' => $sequence_key,
                'updated_at'            => current_time( 'mysql', true ),
            ],
            [ 'id' => $cart_id ],
            [ '%s', '%s', '%s' ],
            [ '%d' ]
        );
    }

    private function recovery_event_context(
        object $cart,
        array $step,
        int $attempt,
        string $status,
        string $reason = '',
        string $source = ''
    ): array {
        return [
            'cart_id'        => absint( $cart->id ?? 0 ),
            'campaign_id'    => absint( $step['campaign_id'] ?? 0 ),
            'step_id'        => absint( $step['step_id'] ?? 0 ),
            'email_step'     => absint( $step['position'] ?? 0 ),
            'step_order'     => absint( $step['step_order'] ?? $step['position'] ?? 0 ),
            'recovery_cycle' => max( 1, absint( $cart->recovery_cycle ?? 1 ) ),
            'attempt'        => max( 0, $attempt ),
            'provider_key'   => sanitize_key( (string) ( $step['provider_key'] ?? 'free' ) ),
            'sequence_key'   => sanitize_key( (string) ( $step['sequence_key'] ?? 'free-default' ) ),
            'status'         => sanitize_key( $status ),
            'reason'         => sanitize_key( $reason ),
            'source'         => sanitize_key( $source ),
        ];
    }

    private function recovery_step_for_event( object $cart, int $email_step ): array {
        $provider_key = sanitize_key( (string) ( $cart->recovery_provider_key ?? '' ) );
        $sequence_key = sanitize_key( (string) ( $cart->recovery_sequence_key ?? '' ) );
        $step = $this->sequence_registry->get_step( $cart, $email_step, $provider_key, $sequence_key );

        if ( is_array( $step ) ) {
            return $step;
        }

        return [
            'position'     => $email_step,
            'step_order'   => $email_step,
            'provider_key' => $provider_key,
            'sequence_key' => $sequence_key,
            'campaign_id'  => 0,
            'step_id'      => 0,
        ];
    }

    private function record_order_created_event( \WC_Order $order ): void {
        $context = $this->recovery_context->from_order( $order );
        $cart_id = absint( $context['cart_id'] ?? 0 );
        if ( $cart_id <= 0 || Recovery_Context::SOURCE_EXACT !== ( $context['attribution_source'] ?? '' ) ) {
            return;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact recovery analytics lookup for one plugin-owned cart row.
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, recovery_cycle, recovery_provider_key, recovery_sequence_key FROM {$wpdb->prefix}wcf_abandoned_carts WHERE id = %d LIMIT 1",
                $cart_id
            )
        );
        if ( ! is_object( $cart ) ) {
            return;
        }

        $step          = $this->recovery_step_for_event( $cart, absint( $context['email_step'] ?? 0 ) );
        $event_context = $this->recovery_event_context( $cart, $step, 0, 'created', '', 'checkout' );
        $event_context['order_id'] = absint( $order->get_id() );
        $event_context['attribution_source'] = Recovery_Context::SOURCE_EXACT;
        $event_context['currency'] = method_exists( $order, 'get_currency' )
            ? sanitize_text_field( (string) $order->get_currency() )
            : '';
        $event_context['clicked_at'] = sanitize_text_field( (string) ( $context['clicked_at'] ?? '' ) );
        $this->event_registry->record( 'recovery_order_created', $event_context );
    }

    private function capture_targeting_context( ?int $user_id ): array {
        $coupon_applied = false;
        $billing_country = '';
        $shipping_country = '';

        if ( function_exists( 'WC' ) && WC() ) {
            if ( WC()->cart && method_exists( WC()->cart, 'get_applied_coupons' ) ) {
                $coupon_applied = ! empty( WC()->cart->get_applied_coupons() );
            }

            if ( WC()->customer ) {
                $billing_country = method_exists( WC()->customer, 'get_billing_country' )
                    ? strtoupper( sanitize_text_field( (string) WC()->customer->get_billing_country() ) )
                    : '';
                $shipping_country = method_exists( WC()->customer, 'get_shipping_country' )
                    ? strtoupper( sanitize_text_field( (string) WC()->customer->get_shipping_country() ) )
                    : '';
            }
        }

        return [
            'user_id'          => max( 0, absint( $user_id ) ),
            'coupon_applied'   => $coupon_applied,
            'billing_country'  => 2 === strlen( $billing_country ) ? $billing_country : '',
            'shipping_country' => 2 === strlen( $shipping_country ) ? $shipping_country : '',
        ];
    }

    private function is_rule_deferred( \WP_Error $error ): bool {
        return 'cartlane_recovery_rule_deferred' === $error->get_error_code();
    }

    private function rule_retry_timestamp( \WP_Error $error ): int {
        $data = $error->get_error_data();
        return is_array( $data ) ? absint( $data['retry_at'] ?? 0 ) : 0;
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
                "SELECT recovery_email_step AS email_number,
                        COUNT(*) AS recovered_count
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE status = %s
                   AND recovery_email_step BETWEEN 1 AND 3
                   AND (source IS NULL OR source <> %s)
                   AND last_activity >= %s
                   AND last_activity <= %s
                 GROUP BY recovery_email_step
                 ORDER BY recovered_count DESC, email_number ASC
                 LIMIT 1",
                self::STATUS_RECOVERED,
                'privacy_erasure',
                $query_date_from,
                $query_date_to
            ),
            ARRAY_A
        );
        $top_email_number = is_array( $top_recovering_email ) ? absint( $top_recovering_email['email_number'] ?? 0 ) : 0;
        $top_email_revenue_by_currency = $top_email_number > 0
            ? $this->recovered_revenue_for_step_by_currency( $top_email_number, $query_date_from, $query_date_to )
            : [];
        $email_delays     = [
            1 => (int) get_option( 'cartlane_abandon_email_1_delay', 60 ),
            2 => (int) get_option( 'cartlane_abandon_email_2_delay', 1440 ),
            3 => (int) get_option( 'cartlane_abandon_email_3_delay', 4320 ),
        ];

        $total_recoverable = $total_abandoned + $total_recovered;
        $revenue_by_currency = $this->recovered_revenue_by_currency( $recovered_filter );
        $store_currency      = \CartLane\Core\Currency::code();
        $recovered_revenue   = (float) ( $revenue_by_currency[ $store_currency ] ?? 0 );

        return [
            'total_captured' => $total_captured,
            'total_abandoned' => $total_abandoned,
            'total_recovered' => $total_recovered,
            'recovery_eligible' => $total_recoverable,
            'recovery_rate'   => $total_recoverable > 0 ? min( 100.0, round( ( $total_recovered / $total_recoverable ) * 100, 2 ) ) : 0.0,
            'emails_sent'     => $emails_sent,
            'email_failures'  => $email_failures,
            'revenue_recovered' => $recovered_revenue,
            'revenue_recovered_by_currency' => $revenue_by_currency,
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
                    'recovered_revenue' => (float) ( $top_email_revenue_by_currency[ $store_currency ] ?? 0 ),
                    'recovered_revenue_by_currency' => $top_email_revenue_by_currency,
                    'delay_minutes'     => max( 0, $email_delays[ $top_email_number ] ?? 0 ),
                ]
                : null,
        ];
    }

    /**
     * @return array<string,float>
     */
    private function recovered_revenue_for_step_by_currency( int $step, string $date_from, string $date_to ): array {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Bounded aggregate over exact recovered step and currency.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT currency, SUM(COALESCE(recovered_revenue, cart_total, 0)) AS revenue
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE status = %s
                   AND recovery_email_step = %d
                   AND (source IS NULL OR source <> %s)
                   AND last_activity >= %s
                   AND last_activity <= %s
                 GROUP BY currency",
                self::STATUS_RECOVERED,
                $step,
                'privacy_erasure',
                $date_from,
                $date_to
            ),
            ARRAY_A
        );

        $totals = [];
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $currency = \CartLane\Core\Currency::code( (string) ( $row['currency'] ?? '' ) );
            $totals[ $currency ] = (float) ( $row['revenue'] ?? 0 );
        }
        ksort( $totals );
        return $totals;
    }

    /**
     * @param array{where:string,params:array<int,mixed>} $filter
     * @return array<string,float>
     */
    private function recovered_revenue_by_currency( array $filter ): array {
        global $wpdb;

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table; dynamic WHERE is internally generated and values remain prepared.
        $sql = "SELECT currency, SUM(COALESCE(recovered_revenue, cart_total, 0)) AS revenue
                FROM {$wpdb->prefix}wcf_abandoned_carts
                {$filter['where']}
                GROUP BY currency";
        $rows = empty( $filter['params'] )
            ? $wpdb->get_results( $sql, ARRAY_A )
            : $wpdb->get_results( $wpdb->prepare( $sql, ...$filter['params'] ), ARRAY_A );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

        $totals = [];
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $currency = \CartLane\Core\Currency::code( (string) ( $row['currency'] ?? '' ) );
            $totals[ $currency ] = (float) ( $row['revenue'] ?? 0 );
        }
        ksort( $totals );
        return $totals;
    }
}
