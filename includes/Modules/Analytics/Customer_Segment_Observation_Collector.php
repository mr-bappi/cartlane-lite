<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Converts bounded analytics rows into internal commerce observations.
 */
final class Customer_Segment_Observation_Collector {

    /**
     * @param array<int,array<string,mixed>|object> $period_rows
     * @param array<int,array<string,mixed>|object> $history_rows
     *
     * @return array<string,mixed>
     */
    public function collect( array $period_rows, array $history_rows ): array {
        $history_counts      = $this->history_order_counts( $history_rows );
        $identities          = [];
        $sessions            = [];
        $order_groups        = [
            'first_order'  => [],
            'repeat_order' => [],
        ];
        $period_order_counts = [];
        $product_audiences   = [];
        $period_rows         = $this->sort_rows( $period_rows );

        foreach ( $period_rows as $row_value ) {
            $row        = $this->normalize_row( $row_value );
            $event_type = sanitize_key( (string) ( $row['event_type'] ?? '' ) );
            if ( '' === $event_type ) {
                continue;
            }

            $meta         = $this->decode_meta( $row['meta'] ?? [] );
            $identity_key = $this->identity_key( $row );
            $session_key  = $this->session_key( $row, $identity_key );

            if ( '' !== $identity_key ) {
                $this->ensure_identity( $identities, $identity_key, $row );
            }
            if ( '' !== $session_key ) {
                $this->ensure_session( $sessions, $session_key, $identity_key );
            }

            $this->collect_checkout( $identities, $sessions, $event_type, $identity_key, $session_key );
            $this->collect_order(
                $identities,
                $sessions,
                $order_groups,
                $period_order_counts,
                $history_counts,
                $row,
                $event_type,
                $identity_key,
                $session_key
            );
            $this->collect_recovery( $identities, $sessions, $row, $event_type, $identity_key, $session_key );
            $this->collect_discount_signal( $identities, $event_type, $identity_key, $meta );
            $this->collect_cart_value( $identities, $sessions, $identity_key, $session_key, $meta );
            $this->collect_products( $identities, $product_audiences, $identity_key, $meta );
        }

        $memberships = $this->memberships( $identities, $history_counts );

        return [
            'period_rows'       => $period_rows,
            'history_rows'      => $history_rows,
            'identities'        => $identities,
            'sessions'          => $sessions,
            'memberships'       => $memberships,
            'order_groups'      => $order_groups,
            'registered_spend'  => $this->registered_spend( $memberships, $identities ),
            'session_values'    => $this->session_values( $sessions ),
            'product_audiences' => $product_audiences,
        ];
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<string,array<string,mixed>> $sessions
     */
    private function collect_checkout(
        array &$identities,
        array &$sessions,
        string $event_type,
        string $identity_key,
        string $session_key
    ): void {
        if ( 'checkout_view' !== $event_type ) {
            return;
        }

        if ( '' !== $identity_key && '' !== $session_key ) {
            $identities[ $identity_key ]['checkout_sessions'][ $session_key ] = true;
        }
        if ( '' !== $session_key ) {
            $sessions[ $session_key ]['checkout'] = true;
        }
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<string,array<string,mixed>> $sessions
     * @param array<string,array<string,array<string,mixed>>> $order_groups
     * @param array<int,int>                    $period_order_counts
     * @param array<int,int>                    $history_counts
     * @param array<string,mixed>               $row
     */
    private function collect_order(
        array &$identities,
        array &$sessions,
        array &$order_groups,
        array &$period_order_counts,
        array $history_counts,
        array $row,
        string $event_type,
        string $identity_key,
        string $session_key
    ): void {
        if ( 'order_completed' !== $event_type || '' === $identity_key ) {
            return;
        }

        $order_key = $this->order_key( $row );
        if ( isset( $identities[ $identity_key ]['orders'][ $order_key ] ) ) {
            return;
        }

        $order = [
            'key'        => $order_key,
            'identity'   => $identity_key,
            'session'    => $session_key,
            'revenue'    => max( 0.0, (float) ( $row['revenue'] ?? 0 ) ),
            'created_at' => sanitize_text_field( (string) ( $row['created_at'] ?? '' ) ),
        ];
        $identities[ $identity_key ]['orders'][ $order_key ] = $order;

        if ( '' !== $session_key ) {
            $sessions[ $session_key ]['orders'][ $order_key ] = $order;
        }

        $user_id = absint( $row['user_id'] ?? 0 );
        if ( $user_id <= 0 ) {
            return;
        }

        $prior_count = (int) ( $history_counts[ $user_id ] ?? 0 )
            + (int) ( $period_order_counts[ $user_id ] ?? 0 );
        $group = $prior_count > 0 ? 'repeat_order' : 'first_order';
        $order_groups[ $group ][ $order_key ] = $order;
        $period_order_counts[ $user_id ] = (int) ( $period_order_counts[ $user_id ] ?? 0 ) + 1;
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<string,array<string,mixed>> $sessions
     * @param array<string,mixed>               $row
     */
    private function collect_recovery(
        array &$identities,
        array &$sessions,
        array $row,
        string $event_type,
        string $identity_key,
        string $session_key
    ): void {
        if ( 'cart_recovered' !== $event_type || '' === $identity_key ) {
            return;
        }

        $order_key = $this->order_key( $row );
        if ( isset( $identities[ $identity_key ]['recovered_orders'][ $order_key ] ) ) {
            return;
        }

        $recovery = [
            'key'     => $order_key,
            'revenue' => max( 0.0, (float) ( $row['revenue'] ?? 0 ) ),
        ];
        $identities[ $identity_key ]['recovered_orders'][ $order_key ] = $recovery;
        if ( '' !== $session_key ) {
            $sessions[ $session_key ]['recovered_orders'][ $order_key ] = $recovery;
        }
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<string,mixed>               $meta
     */
    private function collect_discount_signal(
        array &$identities,
        string $event_type,
        string $identity_key,
        array $meta
    ): void {
        $discount_observed = 'coupon_applied' === $event_type
            || ( 'abandoned_cart_recovery_clicked' === $event_type && ! empty( $meta['coupon_applied'] ) );

        if ( $discount_observed && '' !== $identity_key ) {
            $identities[ $identity_key ]['discount_sensitive'] = true;
        }
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<string,array<string,mixed>> $sessions
     * @param array<string,mixed>               $meta
     */
    private function collect_cart_value(
        array &$identities,
        array &$sessions,
        string $identity_key,
        string $session_key,
        array $meta
    ): void {
        $cart_total = $this->cart_total( $meta );
        if ( $cart_total <= 0 || '' === $session_key ) {
            return;
        }

        $sessions[ $session_key ]['cart_total'] = max(
            (float) $sessions[ $session_key ]['cart_total'],
            $cart_total
        );
        if ( '' !== $identity_key ) {
            $identities[ $identity_key ]['cart_totals'][ $session_key ] = max(
                (float) ( $identities[ $identity_key ]['cart_totals'][ $session_key ] ?? 0 ),
                $cart_total
            );
        }
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<int,array<string,bool>>      $product_audiences
     * @param array<string,mixed>               $meta
     */
    private function collect_products(
        array &$identities,
        array &$product_audiences,
        string $identity_key,
        array $meta
    ): void {
        if ( '' === $identity_key ) {
            return;
        }

        foreach ( $this->product_ids( $meta ) as $product_id ) {
            $product_audiences[ $product_id ][ $identity_key ] = true;
            $identities[ $identity_key ]['products'][ $product_id ] = true;
        }
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<int,int>                    $history_counts
     *
     * @return array<string,array<string,bool>>
     */
    private function memberships( array $identities, array $history_counts ): array {
        $memberships = [
            'new_customer'                => [],
            'returning_customer'          => [],
            'guest_customer'              => [],
            'registered_customer'         => [],
            'discount_sensitive_customer' => [],
            'recovered_customer'          => [],
        ];

        foreach ( $identities as $identity_key => $identity ) {
            if ( 'registered' === $identity['type'] ) {
                $memberships['registered_customer'][ $identity_key ] = true;
                if ( ! empty( $identity['orders'] ) ) {
                    $user_id = (int) $identity['user_id'];
                    $recency = (int) ( $history_counts[ $user_id ] ?? 0 ) > 0
                        ? 'returning_customer'
                        : 'new_customer';
                    $memberships[ $recency ][ $identity_key ] = true;
                }
            } else {
                $memberships['guest_customer'][ $identity_key ] = true;
            }

            if ( ! empty( $identity['discount_sensitive'] ) ) {
                $memberships['discount_sensitive_customer'][ $identity_key ] = true;
            }
            if ( ! empty( $identity['recovered_orders'] ) ) {
                $memberships['recovered_customer'][ $identity_key ] = true;
            }
        }

        return $memberships;
    }

    /**
     * @param array<string,array<string,bool>>  $memberships
     * @param array<string,array<string,mixed>> $identities
     *
     * @return array<string,float>
     */
    private function registered_spend( array $memberships, array $identities ): array {
        $registered_spend = [];
        foreach ( $memberships['registered_customer'] as $identity_key => $_included ) {
            $revenue = $this->identity_revenue( $identities[ $identity_key ] );
            if ( $revenue > 0 ) {
                $registered_spend[ $identity_key ] = $revenue;
            }
        }
        return $registered_spend;
    }

    /**
     * @param array<string,array<string,mixed>> $sessions
     *
     * @return array<string,float>
     */
    private function session_values( array $sessions ): array {
        $session_values = [];
        foreach ( $sessions as $session_key => $session ) {
            if ( (float) $session['cart_total'] > 0 ) {
                $session_values[ $session_key ] = (float) $session['cart_total'];
            }
        }
        return $session_values;
    }

    /**
     * @param array<int,array<string,mixed>|object> $rows
     *
     * @return array<int,int>
     */
    private function history_order_counts( array $rows ): array {
        $orders = [];
        foreach ( $rows as $row_value ) {
            $row = $this->normalize_row( $row_value );
            if ( 'order_completed' !== sanitize_key( (string) ( $row['event_type'] ?? '' ) ) ) {
                continue;
            }
            $user_id = absint( $row['user_id'] ?? 0 );
            if ( $user_id <= 0 ) {
                continue;
            }
            $orders[ $user_id ][ $this->order_key( $row ) ] = true;
        }

        $counts = [];
        foreach ( $orders as $user_id => $user_orders ) {
            $counts[ (int) $user_id ] = count( $user_orders );
        }
        return $counts;
    }

    /**
     * @param array<string,array<string,mixed>> $identities
     * @param array<string,mixed>               $row
     */
    private function ensure_identity( array &$identities, string $identity_key, array $row ): void {
        if ( isset( $identities[ $identity_key ] ) ) {
            return;
        }

        $user_id = absint( $row['user_id'] ?? 0 );
        $identities[ $identity_key ] = [
            'type'               => $user_id > 0 ? 'registered' : 'guest',
            'user_id'            => $user_id,
            'checkout_sessions'  => [],
            'orders'             => [],
            'recovered_orders'   => [],
            'discount_sensitive' => false,
            'cart_totals'        => [],
            'products'           => [],
        ];
    }

    /**
     * @param array<string,array<string,mixed>> $sessions
     */
    private function ensure_session( array &$sessions, string $session_key, string $identity_key ): void {
        if ( isset( $sessions[ $session_key ] ) ) {
            return;
        }

        $sessions[ $session_key ] = [
            'identity'         => $identity_key,
            'checkout'         => false,
            'cart_total'       => 0.0,
            'orders'           => [],
            'recovered_orders' => [],
        ];
    }

    /**
     * @param array<string,mixed> $row
     */
    private function identity_key( array $row ): string {
        $user_id = absint( $row['user_id'] ?? 0 );
        if ( $user_id > 0 ) {
            return 'user:' . $user_id;
        }

        $session_id = sanitize_text_field( (string) ( $row['session_id'] ?? '' ) );
        if ( '' !== $session_id ) {
            return 'session:' . substr( $session_id, 0, 100 );
        }

        $order_id = absint( $row['order_id'] ?? 0 );
        return $order_id > 0 ? 'guest-order:' . $order_id : '';
    }

    /**
     * @param array<string,mixed> $row
     */
    private function session_key( array $row, string $identity_key ): string {
        $session_id = sanitize_text_field( (string) ( $row['session_id'] ?? '' ) );
        if ( '' !== $session_id ) {
            return 'session:' . substr( $session_id, 0, 100 );
        }

        $order_id = absint( $row['order_id'] ?? 0 );
        if ( $order_id > 0 ) {
            return 'order:' . $order_id;
        }

        if ( '' !== $identity_key ) {
            return $identity_key . ':event:' . absint( $row['id'] ?? 0 );
        }

        return '';
    }

    /**
     * @param array<string,mixed> $row
     */
    private function order_key( array $row ): string {
        $order_id = absint( $row['order_id'] ?? 0 );
        return $order_id > 0 ? 'order:' . $order_id : 'event:' . absint( $row['id'] ?? 0 );
    }

    /**
     * @param array<string,mixed> $meta
     */
    private function cart_total( array $meta ): float {
        $context = is_array( $meta['session_context'] ?? null ) ? $meta['session_context'] : [];
        $cart    = is_array( $context['cart_snapshot'] ?? null ) ? $context['cart_snapshot'] : [];
        return max( 0.0, (float) ( $cart['total'] ?? $cart['subtotal'] ?? $meta['cart_total'] ?? 0 ) );
    }

    /**
     * @param array<string,mixed> $meta
     *
     * @return array<int,int>
     */
    private function product_ids( array $meta ): array {
        $ids = [];
        foreach ( [ $meta['product_id'] ?? 0, $meta['variation_id'] ?? 0 ] as $candidate ) {
            $product_id = absint( $candidate );
            if ( $product_id > 0 ) {
                $ids[ $product_id ] = $product_id;
            }
        }

        $context = is_array( $meta['session_context'] ?? null ) ? $meta['session_context'] : [];
        $cart    = is_array( $context['cart_snapshot'] ?? null ) ? $context['cart_snapshot'] : [];
        $items   = is_array( $cart['items'] ?? null ) ? $cart['items'] : [];
        foreach ( array_slice( $items, 0, 10 ) as $item ) {
            if ( ! is_array( $item ) ) {
                continue;
            }
            $product_id = absint( $item['product_id'] ?? $item['variation_id'] ?? 0 );
            if ( $product_id > 0 ) {
                $ids[ $product_id ] = $product_id;
            }
        }

        return array_values( $ids );
    }

    /**
     * @param array<int,array<string,mixed>|object> $rows
     *
     * @return array<int,array<string,mixed>|object>
     */
    private function sort_rows( array $rows ): array {
        usort(
            $rows,
            static function ( array|object $left_value, array|object $right_value ): int {
                $left  = is_object( $left_value ) ? get_object_vars( $left_value ) : $left_value;
                $right = is_object( $right_value ) ? get_object_vars( $right_value ) : $right_value;
                $date_compare = strcmp(
                    (string) ( $left['created_at'] ?? '' ),
                    (string) ( $right['created_at'] ?? '' )
                );
                return 0 !== $date_compare
                    ? $date_compare
                    : absint( $left['id'] ?? 0 ) <=> absint( $right['id'] ?? 0 );
            }
        );
        return $rows;
    }

    /**
     * @return array<string,mixed>
     */
    private function normalize_row( array|object $row ): array {
        return is_object( $row ) ? get_object_vars( $row ) : $row;
    }

    /**
     * @return array<string,mixed>
     */
    private function decode_meta( mixed $meta ): array {
        if ( is_array( $meta ) ) {
            return $meta;
        }
        if ( is_object( $meta ) ) {
            return get_object_vars( $meta );
        }
        if ( ! is_string( $meta ) || '' === trim( $meta ) ) {
            return [];
        }

        $decoded = json_decode( $meta, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    /**
     * @param array<string,mixed> $identity
     */
    private function identity_revenue( array $identity ): float {
        return array_reduce(
            $identity['orders'],
            static fn( float $sum, array $order ): float => $sum + (float) $order['revenue'],
            0.0
        );
    }
}
