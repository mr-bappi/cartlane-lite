<?php
namespace CartLane\Modules\Orders;

defined( 'ABSPATH' ) || exit;

final class Order_Query {

    private const DEFAULT_PER_PAGE = 20;
    private const MAX_PER_PAGE = 100;
    private const NAME_SEARCH_LIMIT = 50;
    private const ACTIVITY_LIMIT = 20;
    private const VIEWS = [ 'all', 'needs_action', 'processing', 'completed' ];

    /**
     * Build the paginated operational order queue.
     *
     * @param array<string,mixed> $filters Collection filters.
     * @return array<string,mixed>
     */
    public function collection( array $filters = [] ): array {
        $page     = max( 1, absint( $filters['page'] ?? 1 ) );
        $per_page = min( self::MAX_PER_PAGE, max( 1, absint( $filters['per_page'] ?? self::DEFAULT_PER_PAGE ) ) );
        $view     = sanitize_key( (string) ( $filters['view'] ?? 'all' ) );
        $view     = in_array( $view, self::VIEWS, true ) ? $view : 'all';

        $args = $this->base_query_args( $page, $per_page );
        $args = $this->apply_queue_filter( $args, $view, $filters );
        $args = $this->apply_filters( $args, $filters );

        $search = sanitize_text_field( (string) ( $filters['search'] ?? '' ) );
        if ( '' !== $search ) {
            $search_result = $this->apply_search( $args, $search );
            if ( is_wp_error( $search_result ) ) {
                return $this->empty_collection( $page, $per_page );
            }
            $args = $search_result;
        }

        $result = wc_get_orders( $args );
        $orders = is_object( $result ) && isset( $result->orders ) && is_array( $result->orders )
            ? $result->orders
            : [];
        $total = is_object( $result ) && isset( $result->total ) ? (int) $result->total : count( $orders );
        $pages = is_object( $result ) && isset( $result->max_num_pages ) ? (int) $result->max_num_pages : 0;

        return [
            'items'       => array_values( array_map( [ $this, 'serialize_list_order' ], $orders ) ),
            'total'       => $total,
            'page'        => $page,
            'per_page'    => $per_page,
            'total_pages' => $pages,
            'counts'      => $this->queue_counts(),
        ];
    }

    /**
     * Build the on-demand order drawer payload.
     *
     * @return array<string,mixed>|\WP_Error
     */
    public function detail( int $order_id ): array|\WP_Error {
        $order = wc_get_order( absint( $order_id ) );
        if ( ! $order instanceof \WC_Order ) {
            return new \WP_Error(
                'cartlane_order_not_found',
                cartlane_i18n_text( 'Order not found.', 'cartlane' ),
                [ 'status' => 404 ]
            );
        }

        $base = $this->serialize_list_order( $order );
        return array_merge(
            $base,
            [
                'customer'     => $this->customer_payload( $order ),
                'billing'      => $this->address_payload( $order, 'billing' ),
                'shipping'     => $this->address_payload( $order, 'shipping' ),
                'items'        => $this->item_payloads( $order ),
                'totals'       => $this->totals_payload( $order ),
                'payment'      => $this->payment_payload( $order ),
                'activity'     => $this->activity_payload( $order ),
                'edit_url'     => method_exists( $order, 'get_edit_order_url' ) ? esc_url_raw( (string) $order->get_edit_order_url() ) : '',
                'action_state' => Order_Action_Policy::describe( $order ),
            ]
        );
    }

    /** @return array<string,mixed> */
    private function base_query_args( int $page, int $per_page ): array {
        return [
            'type'     => 'shop_order',
            'paginate' => true,
            'limit'    => $per_page,
            'page'     => $page,
            'orderby'  => 'date',
            'order'    => 'DESC',
        ];
    }

    /**
     * @param array<string,mixed> $args
     * @param array<string,mixed> $filters
     * @return array<string,mixed>
     */
    private function apply_queue_filter( array $args, string $view, array $filters ): array {
        $view_status = [
            'needs_action' => 'on-hold',
            'processing'   => 'processing',
            'completed'    => 'completed',
        ];

        if ( isset( $view_status[ $view ] ) ) {
            $args['status'] = $view_status[ $view ];
            return $args;
        }

        $status = sanitize_key( (string) ( $filters['status'] ?? '' ) );
        if ( '' !== $status && $this->is_known_status( $status ) ) {
            $args['status'] = $status;
        }

        return $args;
    }

    /**
     * @param array<string,mixed> $args
     * @param array<string,mixed> $filters
     * @return array<string,mixed>
     */
    private function apply_filters( array $args, array $filters ): array {
        $payment_method = sanitize_key( (string) ( $filters['payment_method'] ?? '' ) );
        if ( '' !== $payment_method ) {
            $args['payment_method'] = $payment_method;
        }

        $date_from = $this->date_filter_value( $filters['date_from'] ?? '' );
        $date_to   = $this->date_filter_value( $filters['date_to'] ?? '' );
        if ( $date_from && $date_to ) {
            $args['date_created'] = $date_from . '...' . $date_to;
        } elseif ( $date_from ) {
            $args['date_created'] = '>=' . $date_from;
        } elseif ( $date_to ) {
            $args['date_created'] = '<=' . $date_to;
        }

        $min_total = $this->money_filter_value( $filters['min_total'] ?? null );
        $max_total = $this->money_filter_value( $filters['max_total'] ?? null );
        if ( null !== $min_total && null !== $max_total ) {
            $low           = min( $min_total, $max_total );
            $high          = max( $min_total, $max_total );
            $args['total'] = [ 'value' => [ $low, $high ], 'operator' => 'BETWEEN' ];
        } elseif ( null !== $min_total ) {
            $args['total'] = [ 'value' => $min_total, 'operator' => '>=' ];
        } elseif ( null !== $max_total ) {
            $args['total'] = [ 'value' => $max_total, 'operator' => '<=' ];
        }

        return $args;
    }

    /**
     * @param array<string,mixed> $args
     * @return array<string,mixed>|\WP_Error
     */
    private function apply_search( array $args, string $search ): array|\WP_Error {
        $numeric = ltrim( trim( $search ), '#' );
        if ( '' !== $numeric && ctype_digit( $numeric ) ) {
            $args['include'] = [ absint( $numeric ) ];
            return $args;
        }

        if ( is_email( $search ) ) {
            $args['billing_email'] = sanitize_email( $search );
            return $args;
        }

        $ids = $this->resolve_name_order_ids( $search );
        if ( empty( $ids ) ) {
            return new \WP_Error( 'cartlane_orders_search_empty' );
        }

        $args['include'] = $ids;
        return $args;
    }

    /** @return int[] */
    private function resolve_name_order_ids( string $search ): array {
        $parts = preg_split( '/\s+/', trim( $search ) );
        $parts = is_array( $parts ) ? $parts : [];
        $parts = array_values( array_filter( array_map( 'sanitize_text_field', $parts ) ) );
        if ( empty( $parts ) ) {
            return [];
        }

        $first_name = $parts[0];
        $last_name  = $parts[ count( $parts ) - 1 ];
        $base       = [
            'type'    => 'shop_order',
            'limit'   => self::NAME_SEARCH_LIMIT,
            'return'  => 'ids',
            'orderby' => 'date',
            'order'   => 'DESC',
        ];

        $first_ids = wc_get_orders( array_merge( $base, [ 'billing_first_name' => $first_name ] ) );
        $last_ids  = wc_get_orders( array_merge( $base, [ 'billing_last_name' => $last_name ] ) );
        $ids       = array_merge( is_array( $first_ids ) ? $first_ids : [], is_array( $last_ids ) ? $last_ids : [] );
        $ids       = array_map( 'absint', $ids );
        $ids       = array_values( array_unique( array_filter( $ids ) ) );

        return array_slice( $ids, 0, self::MAX_PER_PAGE );
    }

    /** @return array<string,int> */
    private function queue_counts(): array {
        $all = 0;
        foreach ( array_keys( wc_get_order_statuses() ) as $status ) {
            $all += (int) wc_orders_count( preg_replace( '/^wc-/', '', (string) $status ), 'shop_order' );
        }

        return [
            'all'          => $all,
            'needs_action' => (int) wc_orders_count( 'on-hold', 'shop_order' ),
            'processing'   => (int) wc_orders_count( 'processing', 'shop_order' ),
            'completed'    => (int) wc_orders_count( 'completed', 'shop_order' ),
        ];
    }

    /**
     * @param \WC_Order $order
     * @return array<string,mixed>
     */
    private function serialize_list_order( \WC_Order $order ): array {
        $first_name = method_exists( $order, 'get_billing_first_name' ) ? (string) $order->get_billing_first_name() : '';
        $last_name  = method_exists( $order, 'get_billing_last_name' ) ? (string) $order->get_billing_last_name() : '';
        $email      = (string) $order->get_billing_email();
        $name       = trim( $first_name . ' ' . $last_name );
        $name       = '' !== $name ? $name : $email;
        $payment    = method_exists( $order, 'get_payment_method_title' ) ? (string) $order->get_payment_method_title() : '';
        $payment    = '' !== $payment ? $payment : (string) $order->get_payment_method();
        $number     = method_exists( $order, 'get_order_number' ) ? (string) $order->get_order_number() : (string) $order->get_id();
        $item_count = method_exists( $order, 'get_item_count' ) ? (int) $order->get_item_count() : count( $order->get_items() );

        return [
            'id'             => (int) $order->get_id(),
            'number'         => $number,
            'date_created'   => $this->date_value( method_exists( $order, 'get_date_created' ) ? $order->get_date_created() : null ),
            'customer_name'  => $name,
            'customer_email' => $email,
            'payment_method' => (string) $order->get_payment_method(),
            'payment_title'  => $payment,
            'total'          => (float) $order->get_total(),
            'currency'       => (string) $order->get_currency(),
            'status'         => sanitize_key( (string) $order->get_status() ),
            'status_label'   => wc_get_order_status_name( (string) $order->get_status() ),
            'item_count'     => $item_count,
            'action_state'   => Order_Action_Policy::describe( $order ),
        ];
    }

    /** @return array<string,mixed> */
    private function customer_payload( \WC_Order $order ): array {
        $first_name = method_exists( $order, 'get_billing_first_name' ) ? (string) $order->get_billing_first_name() : '';
        $last_name  = method_exists( $order, 'get_billing_last_name' ) ? (string) $order->get_billing_last_name() : '';
        return [
            'name'  => trim( $first_name . ' ' . $last_name ),
            'email' => (string) $order->get_billing_email(),
            'phone' => method_exists( $order, 'get_billing_phone' ) ? (string) $order->get_billing_phone() : '',
        ];
    }

    /** @return array<string,mixed> */
    private function address_payload( \WC_Order $order, string $type ): array {
        if ( ! method_exists( $order, 'get_address' ) ) {
            return [];
        }

        $address = $order->get_address( $type );
        return is_array( $address ) ? $address : [];
    }

    /** @return array<int,array<string,mixed>> */
    private function item_payloads( \WC_Order $order ): array {
        $items = [];
        foreach ( $order->get_items() as $item ) {
            if ( ! is_object( $item ) ) {
                continue;
            }
            $product = method_exists( $item, 'get_product' ) ? $item->get_product() : null;
            $image   = '';
            if ( $product instanceof \WC_Product && method_exists( $product, 'get_image_id' ) ) {
                $image_url = wp_get_attachment_image_url( (int) $product->get_image_id(), 'thumbnail' );
                $image     = is_string( $image_url ) ? $image_url : '';
            }

            $items[] = [
                'id'           => method_exists( $item, 'get_id' ) ? (int) $item->get_id() : 0,
                'name'         => method_exists( $item, 'get_name' ) ? (string) $item->get_name() : '',
                'quantity'     => method_exists( $item, 'get_quantity' ) ? (int) $item->get_quantity() : 0,
                'subtotal'     => method_exists( $item, 'get_subtotal' ) ? (float) $item->get_subtotal() : 0.0,
                'total'        => method_exists( $item, 'get_total' ) ? (float) $item->get_total() : 0.0,
                'product_id'   => method_exists( $item, 'get_product_id' ) ? (int) $item->get_product_id() : 0,
                'variation_id' => method_exists( $item, 'get_variation_id' ) ? (int) $item->get_variation_id() : 0,
                'image'        => $image,
                'meta'         => $this->item_meta_payload( $item ),
            ];
        }

        return $items;
    }

    /** @return array<int,array<string,string>> */
    private function item_meta_payload( object $item ): array {
        if ( ! method_exists( $item, 'get_formatted_meta_data' ) ) {
            return [];
        }
        $meta = [];
        foreach ( (array) $item->get_formatted_meta_data() as $entry ) {
            if ( ! is_object( $entry ) ) {
                continue;
            }
            $meta[] = [
                'key'   => wp_strip_all_tags( (string) ( $entry->display_key ?? $entry->key ?? '' ) ),
                'value' => wp_strip_all_tags( (string) ( $entry->display_value ?? '' ) ),
            ];
        }
        return $meta;
    }

    /** @return array<string,float> */
    private function totals_payload( \WC_Order $order ): array {
        return [
            'subtotal'       => method_exists( $order, 'get_subtotal' ) ? (float) $order->get_subtotal() : 0.0,
            'discount_total' => method_exists( $order, 'get_discount_total' ) ? (float) $order->get_discount_total() : 0.0,
            'shipping_total' => method_exists( $order, 'get_shipping_total' ) ? (float) $order->get_shipping_total() : 0.0,
            'tax_total'      => method_exists( $order, 'get_total_tax' ) ? (float) $order->get_total_tax() : 0.0,
            'total'          => (float) $order->get_total(),
        ];
    }

    /** @return array<string,mixed> */
    private function payment_payload( \WC_Order $order ): array {
        return [
            'method'    => (string) $order->get_payment_method(),
            'title'     => method_exists( $order, 'get_payment_method_title' ) ? (string) $order->get_payment_method_title() : '',
            'paid'      => (bool) $order->is_paid(),
            'date_paid' => $this->date_value( method_exists( $order, 'get_date_paid' ) ? $order->get_date_paid() : null ),
        ];
    }

    /** @return array<int,array<string,mixed>> */
    private function activity_payload( \WC_Order $order ): array {
        if ( ! function_exists( 'wc_get_order_notes' ) ) {
            return [];
        }

        $notes = wc_get_order_notes( [
            'order_id' => $order->get_id(),
            'limit'    => self::ACTIVITY_LIMIT,
            'orderby'  => 'date_created',
            'order'    => 'DESC',
        ] );

        $activity = [];
        foreach ( (array) $notes as $note ) {
            if ( ! is_object( $note ) ) {
                continue;
            }
            $activity[] = [
                'id'            => (int) ( $note->id ?? 0 ),
                'content'       => wp_strip_all_tags( (string) ( $note->content ?? '' ) ),
                'customer_note' => (bool) ( $note->customer_note ?? false ),
                'date_created'  => $this->date_value( $note->date_created ?? null ),
            ];
        }
        return $activity;
    }

    /** @return array<string,mixed> */
    private function empty_collection( int $page, int $per_page ): array {
        return [
            'items'       => [],
            'total'       => 0,
            'page'        => $page,
            'per_page'    => $per_page,
            'total_pages' => 0,
            'counts'      => $this->queue_counts(),
        ];
    }

    private function is_known_status( string $status ): bool {
        $statuses = wc_get_order_statuses();
        return isset( $statuses[ 'wc-' . $status ] ) || isset( $statuses[ $status ] );
    }

    private function date_filter_value( mixed $value ): string {
        $value = sanitize_text_field( (string) $value );
        return preg_match( '/^\d{4}-\d{2}-\d{2}$/', $value ) ? $value : '';
    }

    private function money_filter_value( mixed $value ): ?float {
        if ( null === $value || '' === $value || ! is_numeric( $value ) ) {
            return null;
        }
        return max( 0.0, (float) $value );
    }

    private function date_value( mixed $date ): ?string {
        if ( is_object( $date ) && method_exists( $date, 'date' ) ) {
            return (string) $date->date( 'c' );
        }
        return null;
    }
}
