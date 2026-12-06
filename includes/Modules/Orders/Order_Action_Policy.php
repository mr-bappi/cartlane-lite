<?php
namespace CartLane\Modules\Orders;

defined( 'ABSPATH' ) || exit;

final class Order_Action_Policy {

    private const DEFAULT_MANUAL_PAYMENT_GATEWAYS = [ 'bacs', 'cheque' ];

    /**
     * Describe the safe order actions available for the current WooCommerce state.
     *
     * @return array<string,mixed>
     */
    public static function describe( \WC_Order $order ): array {
        $status          = sanitize_key( (string) $order->get_status() );
        $payment_method  = sanitize_key( (string) $order->get_payment_method() );
        $is_paid         = (bool) $order->is_paid();
        $manual_gateways = self::manual_payment_gateways( $order );
        $is_manual       = in_array( $payment_method, $manual_gateways, true );
        $actions         = [];

        if ( 'on-hold' === $status && ! $is_paid && $is_manual ) {
            $actions[] = self::action( 'confirm_payment', 'payment' );
        } elseif ( 'processing' === $status ) {
            $actions[] = self::action( 'mark_completed', 'fulfilment' );
        }

        return [
            'available_actions' => $actions,
            'primary_action'    => $actions[0] ?? null,
            'payment_state'     => self::payment_state( $status, $is_paid, $is_manual ),
            'attention_reason'  => self::attention_reason( $status, $is_paid, $is_manual ),
        ];
    }

    /**
     * @return string[]
     */
    private static function manual_payment_gateways( \WC_Order $order ): array {
        /**
         * Filters gateways that CartLane may treat as merchant-confirmed offline payments.
         *
         * @param string[] $gateways Default compatible gateway ids.
         * @param \WC_Order $order   Current order.
         */
        $gateways = apply_filters(
            'cartlane_order_manual_payment_gateways',
            self::DEFAULT_MANUAL_PAYMENT_GATEWAYS,
            $order
        );

        if ( ! is_array( $gateways ) ) {
            $gateways = self::DEFAULT_MANUAL_PAYMENT_GATEWAYS;
        }

        $gateways = array_map( 'sanitize_key', $gateways );
        $gateways = array_filter( $gateways );
        return array_values( array_unique( $gateways ) );
    }

    /**
     * @return array{key:string,requires_confirmation:bool,confirmation_intent:string}
     */
    private static function action( string $key, string $confirmation_intent ): array {
        return [
            'key'                   => $key,
            'requires_confirmation' => true,
            'confirmation_intent'   => $confirmation_intent,
        ];
    }

    private static function payment_state( string $status, bool $is_paid, bool $is_manual ): string {
        if ( $is_paid ) {
            return 'paid';
        }

        if ( 'on-hold' === $status && $is_manual ) {
            return 'awaiting_manual_confirmation';
        }

        if ( 'pending' === $status ) {
            return 'pending';
        }

        if ( 'failed' === $status ) {
            return 'failed';
        }

        return 'unpaid';
    }

    private static function attention_reason( string $status, bool $is_paid, bool $is_manual ): ?string {
        if ( 'on-hold' !== $status || $is_paid ) {
            return null;
        }

        return $is_manual ? 'manual_payment_confirmation' : 'on_hold_review';
    }
}
