<?php
namespace CartLane\Core\Rules;

defined( 'ABSPATH' ) || exit;

class Rule_Context {

    private array $data;

    public function __construct( array $data = [] ) {
        $this->data = $data;
    }

    public static function from_array( array $data = [] ): self {
        return new self( $data );
    }

    public function cart_subtotal(): float {
        return (float) ( $this->data['cartSubtotal'] ?? $this->data['cart_subtotal'] ?? 0 );
    }

    public function cart_item_count(): int {
        if ( isset( $this->data['cartItemCount'] ) || isset( $this->data['cart_item_count'] ) ) {
            return absint( $this->data['cartItemCount'] ?? $this->data['cart_item_count'] ?? 0 );
        }

        return count( $this->cart_product_ids() );
    }

    public function cart_product_ids(): array {
        $ids = $this->data['cartProductIds'] ?? $this->data['cart_product_ids'] ?? [];

        foreach ( (array) ( $this->data['cartItems'] ?? $this->data['cart_items'] ?? [] ) as $item ) {
            if ( is_array( $item ) ) {
                $ids[] = $item['product_id'] ?? $item['productId'] ?? $item['id'] ?? 0;
                $ids[] = $item['variation_id'] ?? $item['variationId'] ?? 0;
                continue;
            }

            if ( is_object( $item ) && method_exists( $item, 'get_product_id' ) ) {
                $ids[] = $item->get_product_id();
                continue;
            }

            $ids[] = $item;
        }

        return $this->normalize_int_list( $ids );
    }

    public function cart_category_ids(): array {
        return $this->normalize_int_list( $this->data['cartCategoryIds'] ?? $this->data['cart_category_ids'] ?? [] );
    }

    public function customer_logged_in(): bool {
        if ( array_key_exists( 'customerLoggedIn', $this->data ) ) {
            return (bool) $this->data['customerLoggedIn'];
        }

        if ( array_key_exists( 'customer_logged_in', $this->data ) ) {
            return (bool) $this->data['customer_logged_in'];
        }

        return function_exists( 'is_user_logged_in' ) ? (bool) is_user_logged_in() : false;
    }

    public function customer_roles(): array {
        $roles = $this->data['customerRoles'] ?? $this->data['customer_roles'] ?? [];

        if ( is_string( $roles ) ) {
            $decoded = json_decode( $roles, true );
            $roles   = is_array( $decoded ) ? $decoded : preg_split( '/[,\s]+/', $roles );
        }

        if ( ! is_array( $roles ) ) {
            $roles = [ $roles ];
        }

        return array_values(
            array_filter(
                array_unique(
                    array_map(
                        static function( mixed $role ): string {
                            return sanitize_key( (string) $role );
                        },
                        $roles
                    )
                )
            )
        );
    }

    public function now(): int {
        $now = $this->data['now'] ?? $this->data['current_time'] ?? 0;
        if ( is_numeric( $now ) && (int) $now > 0 ) {
            return (int) $now;
        }

        if ( is_string( $now ) && '' !== $now ) {
            $timestamp = strtotime( $now );
            if ( false !== $timestamp ) {
                return $timestamp;
            }
        }

        return time();
    }

    private function normalize_int_list( mixed $value ): array {
        if ( is_string( $value ) ) {
            $decoded = json_decode( $value, true );
            $value   = is_array( $decoded ) ? $decoded : preg_split( '/[,\s]+/', $value );
        }

        if ( ! is_array( $value ) ) {
            $value = [ $value ];
        }

        return array_values(
            array_unique(
                array_filter(
                    array_map( 'absint', $value )
                )
            )
        );
    }
}
