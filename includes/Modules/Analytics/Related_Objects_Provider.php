<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds a deduplicated object graph from already-loaded investigation context.
 */
final class Related_Objects_Provider {

    private const OBJECT_LIMIT = 8;

    /**
     * Build related objects without additional database queries.
     */
    public function get( array $event, array $meta, array $context ): array {
        $objects  = [];
        $actions  = $this->action_map( $context['actions'] ?? [] );
        $order    = is_array( $context['order'] ?? null ) ? $context['order'] : [];
        $customer = is_array( $context['customer'] ?? null ) ? $context['customer'] : [];
        $offer    = is_array( $context['offer'] ?? null ) ? $context['offer'] : [];
        $session  = is_array( $context['session'] ?? null ) ? $context['session'] : [];

        if ( ! empty( $order['available'] ) ) {
            $this->add_object(
                $objects,
                [
                    'type'      => 'order',
                    'id'        => absint( $order['id'] ?? 0 ),
                    'label'     => '#' . sanitize_text_field( (string) ( $order['number'] ?? $order['id'] ?? '' ) ),
                    'secondary' => sanitize_text_field( (string) ( $order['status_label'] ?? $order['status'] ?? '' ) ),
                    'url'       => (string) ( $actions['order'] ?? '' ),
                ]
            );
        }

        if ( ! empty( $customer['available'] ) && absint( $customer['user_id'] ?? 0 ) > 0 ) {
            $this->add_object(
                $objects,
                [
                    'type'      => 'customer',
                    'id'        => absint( $customer['user_id'] ?? 0 ),
                    'label'     => sanitize_text_field( (string) ( $customer['name'] ?? '' ) ),
                    'secondary' => sanitize_text_field( (string) ( $customer['segment'] ?? '' ) ),
                    'url'       => (string) ( $actions['customer'] ?? '' ),
                ]
            );
        }

        if ( ! empty( $offer['available'] ) ) {
            $this->add_object(
                $objects,
                [
                    'type'      => sanitize_key( (string) ( $offer['type'] ?? 'offer' ) ),
                    'id'        => absint( $offer['id'] ?? 0 ),
                    'label'     => sanitize_text_field( (string) ( $offer['title'] ?? '' ) ),
                    'secondary' => sanitize_text_field( (string) ( $offer['status'] ?? '' ) ),
                    'url'       => $this->offer_url( $offer ),
                ]
            );
        }

        $funnel_id = absint( $event['funnel_id'] ?? $meta['funnel_id'] ?? 0 );
        if ( $funnel_id > 0 && ( 'funnel' !== ( $offer['type'] ?? '' ) || absint( $offer['id'] ?? 0 ) !== $funnel_id ) ) {
            // translators: %d is a CartLane funnel ID.
            $funnel_label = sprintf( cartlane_i18n_text( 'Funnel #%d', 'cartlane' ), absint( $funnel_id ) );
            $this->add_object(
                $objects,
                [
                    'type'      => 'funnel',
                    'id'        => $funnel_id,
                    'label'     => $funnel_label,
                    'secondary' => '',
                    'url'       => admin_url( 'admin.php?page=cartlane-funnels#/funnels/' . $funnel_id ),
                ]
            );
        }

        $product_id = absint( $meta['product_id'] ?? $meta['variation_id'] ?? 0 );
        if ( $product_id > 0 ) {
            $this->add_product( $objects, $product_id, $this->product_name( $product_id, $order, $session ), (string) ( $actions['product'] ?? '' ) );
        }

        foreach ( is_array( $order['items'] ?? null ) ? $order['items'] : [] as $item ) {
            if ( count( $objects ) >= self::OBJECT_LIMIT ) {
                break;
            }
            $item_id = absint( $item['variation_id'] ?? 0 );
            $item_id = $item_id > 0 ? $item_id : absint( $item['product_id'] ?? 0 );
            $this->add_product( $objects, $item_id, (string) ( $item['name'] ?? '' ) );
        }

        foreach ( is_array( $session['cart_snapshot']['items'] ?? null ) ? $session['cart_snapshot']['items'] : [] as $item ) {
            if ( count( $objects ) >= self::OBJECT_LIMIT ) {
                break;
            }
            $item_id = absint( $item['variation_id'] ?? 0 );
            $item_id = $item_id > 0 ? $item_id : absint( $item['product_id'] ?? 0 );
            $this->add_product( $objects, $item_id, (string) ( $item['name'] ?? '' ) );
        }

        return [
            'available' => [] !== $objects,
            'items'     => array_values( array_slice( $objects, 0, self::OBJECT_LIMIT, true ) ),
        ];
    }

    private function add_product( array &$objects, int $product_id, string $name, string $url = '' ): void {
        if ( $product_id <= 0 ) {
            return;
        }

        if ( '' === $name ) {
            // translators: %d is a WooCommerce product ID.
            $name = sprintf( cartlane_i18n_text( 'Product #%d', 'cartlane' ), absint( $product_id ) );
        }

        $this->add_object(
            $objects,
            [
                'type'      => 'product',
                'id'        => $product_id,
                'label'     => sanitize_text_field( $name ),
                'secondary' => '#' . $product_id,
                'url'       => '' !== $url ? $url : admin_url( 'post.php?post=' . $product_id . '&action=edit' ),
            ]
        );
    }

    private function add_object( array &$objects, array $related_object ): void {
        $type = sanitize_key( (string) ( $related_object['type'] ?? '' ) );
        $id   = absint( $related_object['id'] ?? 0 );
        if ( '' === $type || $id <= 0 ) {
            return;
        }

        $key = $type . ':' . $id;
        if ( isset( $objects[ $key ] ) ) {
            return;
        }

        $objects[ $key ] = [
            'key'       => $key,
            'type'      => $type,
            'id'        => $id,
            'label'     => substr( sanitize_text_field( (string) ( $related_object['label'] ?? '' ) ), 0, 160 ),
            'secondary' => substr( sanitize_text_field( (string) ( $related_object['secondary'] ?? '' ) ), 0, 120 ),
            'url'       => esc_url_raw( (string) ( $related_object['url'] ?? '' ) ),
        ];
    }

    private function action_map( mixed $actions ): array {
        $map = [];
        foreach ( is_array( $actions ) ? $actions : [] as $action ) {
            if ( ! is_array( $action ) ) {
                continue;
            }
            $key = sanitize_key( (string) ( $action['key'] ?? '' ) );
            if ( '' !== $key ) {
                $map[ $key ] = esc_url_raw( (string) ( $action['url'] ?? '' ) );
            }
        }
        return $map;
    }

    private function offer_url( array $offer ): string {
        $type = sanitize_key( (string) ( $offer['type'] ?? '' ) );
        $id   = absint( $offer['id'] ?? 0 );

        $routes = [
            'order_bump'     => 'admin.php?page=cartlane-order-bumps#/order-bumps/' . $id,
            'upsell'         => 'admin.php?page=cartlane-upsells#/upsells',
            'recommendation' => 'admin.php?page=cartlane-recommendations#/recommendations',
            'funnel'         => 'admin.php?page=cartlane-funnels#/funnels/' . $id,
        ];

        return isset( $routes[ $type ] ) ? admin_url( $routes[ $type ] ) : '';
    }

    private function product_name( int $product_id, array $order, array $session ): string {
        $collections = [
            is_array( $order['items'] ?? null ) ? $order['items'] : [],
            is_array( $session['cart_snapshot']['items'] ?? null ) ? $session['cart_snapshot']['items'] : [],
        ];

        foreach ( $collections as $items ) {
            foreach ( $items as $item ) {
                $ids = [ absint( $item['product_id'] ?? 0 ), absint( $item['variation_id'] ?? 0 ) ];
                if ( in_array( $product_id, $ids, true ) ) {
                    return sanitize_text_field( (string) ( $item['name'] ?? '' ) );
                }
            }
        }

        return '';
    }
}
