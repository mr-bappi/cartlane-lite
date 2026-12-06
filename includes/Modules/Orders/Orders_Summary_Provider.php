<?php
namespace CartLane\Modules\Orders;

defined( 'ABSPATH' ) || exit;

final class Orders_Summary_Provider {

    private const ITEM_LIMIT = 3;

    /**
     * Build the compact dashboard order summary.
     *
     * @return array<string,mixed>
     */
    public function get(): array {
        if ( ! function_exists( 'wc_get_orders' ) || ! function_exists( 'wc_orders_count' ) ) {
            return $this->unavailable();
        }

        try {
            $needs_action_count = (int) wc_orders_count( 'on-hold', 'shop_order' );
            $items              = $this->fetch_status( 'on-hold', self::ITEM_LIMIT );
            $remaining          = self::ITEM_LIMIT - count( $items );

            if ( $remaining > 0 ) {
                $items = array_merge( $items, $this->fetch_status( 'processing', $remaining ) );
            }

            return [
                'status'             => 'ready',
                'needs_action_count' => $needs_action_count,
                'items'              => array_values( array_map( [ $this, 'serialize_order' ], array_slice( $items, 0, self::ITEM_LIMIT ) ) ),
                'routes'             => $this->routes(),
            ];
        } catch ( \Throwable $throwable ) {
            return $this->unavailable();
        }
    }

    /**
     * @return \WC_Order[]
     */
    private function fetch_status( string $status, int $limit ): array {
        if ( $limit <= 0 ) {
            return [];
        }

        $orders = wc_get_orders( [
            'type'    => 'shop_order',
            'status'  => $status,
            'limit'   => $limit,
            'orderby' => 'date',
            'order'   => 'DESC',
        ] );

        return array_values( array_filter(
            is_array( $orders ) ? $orders : [],
            static fn( $order ): bool => $order instanceof \WC_Order
        ) );
    }

    /** @return array<string,mixed> */
    private function serialize_order( \WC_Order $order ): array {
        $id         = (int) $order->get_id();
        $number     = method_exists( $order, 'get_order_number' ) ? (string) $order->get_order_number() : (string) $id;
        $first_name = method_exists( $order, 'get_billing_first_name' ) ? (string) $order->get_billing_first_name() : '';
        $last_name  = method_exists( $order, 'get_billing_last_name' ) ? (string) $order->get_billing_last_name() : '';
        $email      = method_exists( $order, 'get_billing_email' ) ? (string) $order->get_billing_email() : '';
        $name       = trim( $first_name . ' ' . $last_name );
        $status     = sanitize_key( (string) $order->get_status() );

        return [
            'id'            => $id,
            'number'        => $number,
            'customer_name' => '' !== $name ? $name : $email,
            'total'         => (float) $order->get_total(),
            'currency'      => (string) $order->get_currency(),
            'status'        => $status,
            'status_label'  => function_exists( 'wc_get_order_status_name' ) ? wc_get_order_status_name( $status ) : ucfirst( $status ),
            'route'         => '/orders?order=' . $id,
        ];
    }

    /** @return array<string,string> */
    private function routes(): array {
        return [
            'needs_action' => '/orders?view=needs-action',
            'view_all'     => '/orders',
        ];
    }

    /** @return array<string,mixed> */
    private function unavailable(): array {
        return [
            'status'             => 'unavailable',
            'needs_action_count' => 0,
            'items'              => [],
            'routes'             => $this->routes(),
        ];
    }
}
