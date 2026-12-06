<?php
namespace CartLane\Modules\AbandonedCart;

use CartLane\Core\Currency;
use CartLane\Modules\Analytics\Core\Recorder;

defined( 'ABSPATH' ) || exit;

/**
 * Resolves authoritative paid orders to one exact abandoned-cart record.
 */
final class Recovery_Attribution {

    private Recovery_Context $context;
    private Recovery_Event_Registry $events;
    private Recovery_Sequence_Registry $sequences;

    public function __construct(
        ?Recovery_Context $context = null,
        ?Recovery_Event_Registry $events = null,
        ?Recovery_Sequence_Registry $sequences = null
    ) {
        $this->context   = $context ?? new Recovery_Context();
        $this->events    = $events ?? Recovery_Event_Registry::instance();
        $this->sequences = $sequences ?? Recovery_Sequence_Registry::instance();
    }

    public function mark_order_recovered( $order, bool $payment_confirmed = false ): void {
        if ( ! $order instanceof \WC_Order || ! $this->is_authoritative_order( $order, $payment_confirmed ) ) {
            return;
        }

        $order_context = $this->context->from_order( $order );
        if ( $order_context['recorded'] ) {
            return;
        }

        if ( $order_context['cart_id'] > 0 ) {
            if ( Recovery_Context::SOURCE_EXACT !== $order_context['attribution_source'] ) {
                return;
            }

            $result = $this->recover_exact_cart( $order, $order_context );
        } else {
            if ( ! $this->is_customer_checkout_order( $order ) ) {
                return;
            }

            $result = $this->recover_legacy_cart( $order );
        }

        if ( empty( $result ) ) {
            return;
        }

        $this->context->mark_recorded( $order, $result );

        if ( ! empty( $result['already_recovered'] ) ) {
            return;
        }

        $currency = Currency::order_currency( $order );
        $revenue  = max( 0, (float) $order->get_total() );

        Recorder::record(
            'cart_recovered',
            [
                'order_id'            => absint( $order->get_id() ),
                'user_id'             => absint( $order->get_customer_id() ),
                'revenue'             => $revenue,
                'order_status'        => method_exists( $order, 'get_status' ) ? sanitize_key( (string) $order->get_status() ) : '',
                'currency'            => $currency,
                'cart_id'             => absint( $result['cart_id'] ?? 0 ),
                'recovery_email_step' => absint( $result['email_step'] ?? 0 ),
                'attribution_source'  => sanitize_key( (string) ( $result['attribution_source'] ?? '' ) ),
                'recovery_clicked_at' => sanitize_text_field( (string) ( $result['clicked_at'] ?? '' ) ),
            ]
        );

        $this->events->record(
            'recovery_order_paid',
            [
                'cart_id'            => absint( $result['cart_id'] ?? 0 ),
                'campaign_id'        => absint( $result['campaign_id'] ?? 0 ),
                'step_id'            => absint( $result['step_id'] ?? 0 ),
                'order_id'           => absint( $order->get_id() ),
                'email_step'         => absint( $result['email_step'] ?? 0 ),
                'step_order'         => absint( $result['step_order'] ?? $result['email_step'] ?? 0 ),
                'recovery_cycle'     => max( 1, absint( $result['recovery_cycle'] ?? 1 ) ),
                'provider_key'       => sanitize_key( (string) ( $result['provider_key'] ?? '' ) ),
                'sequence_key'       => sanitize_key( (string) ( $result['sequence_key'] ?? '' ) ),
                'status'             => 'paid',
                'source'             => 'order',
                'attribution_source' => sanitize_key( (string) ( $result['attribution_source'] ?? '' ) ),
                'currency'           => $currency,
                'revenue'            => $revenue,
                'clicked_at'         => sanitize_text_field( (string) ( $result['clicked_at'] ?? '' ) ),
            ]
        );
    }

    /**
     * @return array<string,mixed>|array{}
     */
    private function recover_exact_cart( \WC_Order $order, array $context ): array {
        global $wpdb;

        $cart_id = absint( $context['cart_id'] ?? 0 );
        if ( $cart_id <= 0 ) {
            return [];
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact attribution validates one internal cart row by primary key.
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, status, recovered_at, order_id, recovery_token_version, recovery_clicked_at, recovery_email_step, recovery_cycle, recovery_provider_key, recovery_sequence_key, expires_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $cart_id
            )
        );

        if ( ! is_object( $cart ) ) {
            return [];
        }

        if ( ! empty( $cart->recovered_at ) ) {
            if ( absint( $cart->order_id ?? 0 ) !== absint( $order->get_id() ) ) {
                return [];
            }

            return $this->result_context( $context, true, $cart );
        }

        if ( ! in_array( sanitize_key( (string) $cart->status ), [ 'active', 'abandoned' ], true ) ) {
            return [];
        }

        if ( (int) ( $context['token_version'] ?? 0 ) > 0
            && absint( $cart->recovery_token_version ?? 0 ) !== absint( $context['token_version'] ) ) {
            return [];
        }

        $clicked_at = sanitize_text_field( (string) ( $context['clicked_at'] ?? '' ) );
        if ( '' === $clicked_at || ! hash_equals( (string) $cart->recovery_clicked_at, $clicked_at ) ) {
            return [];
        }

        $email_step = absint( $context['email_step'] ?? 0 );
        if ( $email_step !== absint( $cart->recovery_email_step ?? 0 ) ) {
            return [];
        }

        if ( $this->is_expired( (string) ( $cart->expires_at ?? '' ) ) ) {
            return [];
        }

        if ( ! $this->update_cart( $order, $cart_id, $email_step, Recovery_Context::SOURCE_EXACT ) ) {
            return [];
        }

        ( new Recovery_Scheduler() )->cancel_cart( $cart_id );

        return $this->result_context( $context, false, $cart );
    }

    /**
     * @return array<string,mixed>|array{}
     */
    private function recover_legacy_cart( \WC_Order $order ): array {
        $email = sanitize_email( (string) $order->get_billing_email() );
        if ( ! is_email( $email ) ) {
            return [];
        }

        global $wpdb;

        // Recovery links created before exact session context remain eligible through
        // the previous latest-cart fallback. New V2 orders never enter this branch.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Compatibility lookup is bounded to one cached-style result.
        $cart_id = absint(
            $wpdb->get_var(
                $wpdb->prepare(
                    "SELECT id
                     FROM {$wpdb->prefix}wcf_abandoned_carts
                     WHERE email = %s
                       AND recovered_at IS NULL
                       AND recovery_clicked_at IS NOT NULL
                       AND recovery_clicked_at <> ''
                       AND (
                            status = %s
                            OR ( status = %s AND emails_sent > 0 )
                       )
                     ORDER BY CASE WHEN status = %s THEN 0 ELSE 1 END,
                              last_activity DESC,
                              id DESC
                     LIMIT 1",
                    $email,
                    'abandoned',
                    'active',
                    'active'
                )
            )
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

        if ( $cart_id <= 0 || ! $this->update_cart( $order, $cart_id, 0, Recovery_Context::SOURCE_LEGACY ) ) {
            return [];
        }

        ( new Recovery_Scheduler() )->cancel_cart( $cart_id );

        return [
            'cart_id'            => $cart_id,
            'token_version'      => 0,
            'email_step'         => 0,
            'clicked_at'         => '',
            'attribution_source' => Recovery_Context::SOURCE_LEGACY,
            'already_recovered'  => false,
        ];
    }

    private function update_cart( \WC_Order $order, int $cart_id, int $email_step, string $source ): bool {
        global $wpdb;

        $recovered_at = current_time( 'mysql', true );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Idempotent mutation of one plugin-owned cart row.
        $updated = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->prefix}wcf_abandoned_carts
                 SET status = %s,
                     recovered_at = %s,
                     order_id = %d,
                     recovered_revenue = %f,
                     recovery_email_step = %d,
                     recovery_attribution_source = %s,
                     recovery_token = '',
                     recovery_token_hash = NULL,
                     legacy_recovery_token_hash = NULL,
                     updated_at = %s
                 WHERE id = %d
                   AND recovered_at IS NULL",
                'recovered',
                $recovered_at,
                absint( $order->get_id() ),
                (float) $order->get_total(),
                $email_step,
                $source,
                $recovered_at,
                $cart_id
            )
        );

        return $updated > 0;
    }

    private function result_context( array $context, bool $already_recovered, object $cart ): array {
        $email_step   = absint( $context['email_step'] ?? 0 );
        $provider_key = sanitize_key( (string) ( $cart->recovery_provider_key ?? '' ) );
        $sequence_key = sanitize_key( (string) ( $cart->recovery_sequence_key ?? '' ) );
        $step         = $this->sequences->get_step( $cart, $email_step, $provider_key, $sequence_key );
        $step         = is_array( $step ) ? $step : [];

        return [
            'cart_id'            => absint( $context['cart_id'] ?? 0 ),
            'token_version'      => max( 0, (int) ( $context['token_version'] ?? 0 ) ),
            'email_step'         => $email_step,
            'step_order'         => absint( $step['step_order'] ?? $email_step ),
            'campaign_id'        => absint( $step['campaign_id'] ?? 0 ),
            'step_id'            => absint( $step['step_id'] ?? 0 ),
            'recovery_cycle'     => max( 1, absint( $cart->recovery_cycle ?? 1 ) ),
            'provider_key'       => sanitize_key( (string) ( $step['provider_key'] ?? $provider_key ) ),
            'sequence_key'       => sanitize_key( (string) ( $step['sequence_key'] ?? $sequence_key ) ),
            'clicked_at'         => sanitize_text_field( (string) ( $context['clicked_at'] ?? '' ) ),
            'attribution_source' => Recovery_Context::SOURCE_EXACT,
            'already_recovered'  => $already_recovered,
        ];
    }

    private function is_customer_checkout_order( \WC_Order $order ): bool {
        if ( ! method_exists( $order, 'get_created_via' ) ) {
            return true;
        }

        return in_array(
            sanitize_key( (string) $order->get_created_via() ),
            [ 'checkout', 'store-api' ],
            true
        );
    }

    private function is_authoritative_order( \WC_Order $order, bool $payment_confirmed ): bool {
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

    private function is_expired( string $expires_at ): bool {
        $expires_at = sanitize_text_field( $expires_at );
        if ( '' === $expires_at ) {
            return false;
        }

        $timestamp = strtotime( $expires_at . ' UTC' );
        return false === $timestamp || $timestamp < time();
    }
}
