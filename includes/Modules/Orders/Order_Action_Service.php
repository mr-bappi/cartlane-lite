<?php
namespace CartLane\Modules\Orders;

defined( 'ABSPATH' ) || exit;

final class Order_Action_Service {

    private const ALLOWED_ACTIONS = [ 'confirm_payment', 'mark_completed' ];

    /**
     * Execute one server-approved order action against fresh WooCommerce state.
     *
     * @return array<string,mixed>|\WP_Error
     */
    public static function execute( int $order_id, string $action ): array|\WP_Error {
        $order_id = absint( $order_id );
        $action   = sanitize_key( $action );

        if ( ! in_array( $action, self::ALLOWED_ACTIONS, true ) ) {
            return new \WP_Error(
                'cartlane_order_action_invalid',
                cartlane_i18n_text( 'This order action is not supported.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        $order = wc_get_order( $order_id );
        if ( ! $order instanceof \WC_Order ) {
            return new \WP_Error(
                'cartlane_order_not_found',
                cartlane_i18n_text( 'Order not found.', 'cartlane' ),
                [ 'status' => 404 ]
            );
        }

        $policy = Order_Action_Policy::describe( $order );
        $keys   = array_values( array_filter( array_map(
            static fn( array $descriptor ): string => sanitize_key( (string) ( $descriptor['key'] ?? '' ) ),
            $policy['available_actions'] ?? []
        ) ) );

        if ( ! in_array( $action, $keys, true ) ) {
            return new \WP_Error(
                'cartlane_order_action_unavailable',
                cartlane_i18n_text( 'This action is no longer available for the current order state.', 'cartlane' ),
                [
                    'status' => 409,
                    'action' => $action,
                ]
            );
        }

        if ( 'confirm_payment' === $action ) {
            $completed = $order->payment_complete();
            if ( false === $completed ) {
                return new \WP_Error(
                    'cartlane_order_payment_not_completed',
                    cartlane_i18n_text( 'WooCommerce could not complete the payment flow.', 'cartlane' ),
                    [ 'status' => 409 ]
                );
            }
        } else {
            $order->update_status(
                'completed',
                cartlane_i18n_text( 'Order marked completed from CartLane.', 'cartlane' ),
                true
            );
        }

        $refreshed = wc_get_order( $order_id );
        if ( $refreshed instanceof \WC_Order ) {
            $order = $refreshed;
        }

        $next_policy = Order_Action_Policy::describe( $order );

        return [
            'order_id'          => (int) $order->get_id(),
            'action'            => $action,
            'status'            => sanitize_key( (string) $order->get_status() ),
            'payment_state'     => $next_policy['payment_state'],
            'available_actions' => $next_policy['available_actions'],
            'primary_action'    => $next_policy['primary_action'],
            'attention_reason'  => $next_policy['attention_reason'],
        ];
    }
}
