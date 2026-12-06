<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

/**
 * Restores saved cart items without silently destroying a customer's current cart.
 */
final class Cart_Restore_Service {

    public const POLICY_ASK     = 'ask';
    public const POLICY_MERGE   = 'merge';
    public const POLICY_REPLACE = 'replace';
    public const POLICY_CURRENT = 'current';

    public function normalize_policy( string $policy ): string {
        $policy = sanitize_key( $policy );
        return in_array( $policy, [ self::POLICY_ASK, self::POLICY_MERGE, self::POLICY_REPLACE ], true )
            ? $policy
            : self::POLICY_ASK;
    }

    public function has_current_items(): bool {
        return function_exists( 'WC' )
            && WC()->cart
            && method_exists( WC()->cart, 'get_cart' )
            && ! empty( WC()->cart->get_cart() );
    }

    /**
     * @return array{policy:string,restored:int,skipped:int,errors:array<int,string>}
     */
    public function restore( object $saved_cart, string $policy ): array {
        $policy = $this->normalize_execution_policy( $policy );
        $result = [
            'policy'   => $policy,
            'restored' => 0,
            'skipped'  => 0,
            'errors'   => [],
        ];

        if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
            $result['errors'][] = cartlane_i18n_text( 'The cart could not be restored right now.', 'cartlane' );
            return $result;
        }

        if ( self::POLICY_CURRENT === $policy ) {
            return $result;
        }

        $items = json_decode( (string) ( $saved_cart->cart_contents ?? '' ), true );
        if ( ! is_array( $items ) || empty( $items ) ) {
            $result['errors'][] = cartlane_i18n_text( 'No saved items were available to restore.', 'cartlane' );
            return $result;
        }

        if ( self::POLICY_REPLACE === $policy ) {
            foreach ( $items as $item ) {
                if ( ! is_array( $item ) || null === $this->resolve_saved_item( $item, $result ) ) {
                    ++$result['skipped'];
                }
            }

            if ( $result['skipped'] > 0 ) {
                $result['errors'] = array_values( array_unique( array_filter( $result['errors'] ) ) );
                return $result;
            }

            if ( method_exists( WC()->cart, 'empty_cart' ) ) {
                WC()->cart->empty_cart();
            }
        }

        foreach ( $items as $item ) {
            if ( ! is_array( $item ) || ! $this->restore_item( $item, $policy, $result ) ) {
                ++$result['skipped'];
            }
        }

        $result['errors'] = array_values( array_unique( array_filter( $result['errors'] ) ) );
        return $result;
    }

    private function normalize_execution_policy( string $policy ): string {
        $policy = sanitize_key( $policy );
        return in_array( $policy, [ self::POLICY_MERGE, self::POLICY_REPLACE, self::POLICY_CURRENT ], true )
            ? $policy
            : self::POLICY_MERGE;
    }

    private function restore_item( array $item, string $policy, array &$result ): bool {
        $resolved = $this->resolve_saved_item( $item, $result );
        if ( null === $resolved ) {
            return false;
        }

        $product_id       = $resolved['product_id'];
        $variation_id     = $resolved['variation_id'];
        $quantity         = $resolved['quantity'];
        $variation        = $resolved['variation'];
        $product          = $resolved['product'];
        $sold_individually = $resolved['sold_individually'];

        $existing = self::POLICY_MERGE === $policy
            ? $this->find_matching_item( $product_id, $variation_id, $variation )
            : null;

        if ( is_array( $existing ) ) {
            if ( $sold_individually ) {
                ++$result['restored'];
                return true;
            }

            $target_quantity = max( 1, absint( $existing['quantity'] ?? 0 ) ) + $quantity;
            if ( ! $this->has_stock( $product, $target_quantity ) ) {
                $result['errors'][] = cartlane_i18n_text( 'An out-of-stock product was skipped.', 'cartlane' );
                return false;
            }

            $item_key = sanitize_text_field( (string) ( $existing['key'] ?? '' ) );
            if ( '' === $item_key || ! method_exists( WC()->cart, 'set_quantity' ) ) {
                $result['errors'][] = cartlane_i18n_text( 'A product quantity could not be updated.', 'cartlane' );
                return false;
            }

            $updated = WC()->cart->set_quantity( $item_key, $target_quantity, true );
            if ( false === $updated ) {
                $result['errors'][] = cartlane_i18n_text( 'A product quantity could not be updated.', 'cartlane' );
                return false;
            }

            ++$result['restored'];
            return true;
        }

        if ( ! method_exists( WC()->cart, 'add_to_cart' ) ) {
            $result['errors'][] = cartlane_i18n_text( 'A product could not be restored.', 'cartlane' );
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

    /**
     * @return array{product_id:int,variation_id:int,quantity:int,variation:array<string,string>,product:object,sold_individually:bool}|null
     */
    private function resolve_saved_item( array $item, array &$result ): ?array {
        $product_id   = absint( $item['product_id'] ?? 0 );
        $variation_id = absint( $item['variation_id'] ?? 0 );
        $quantity     = max( 1, absint( $item['quantity'] ?? 1 ) );
        $variation    = isset( $item['variation'] ) && is_array( $item['variation'] )
            ? $this->normalize_variation( $item['variation'] )
            : [];
        $product      = function_exists( 'wc_get_product' ) ? wc_get_product( $variation_id > 0 ? $variation_id : $product_id ) : null;

        if ( $product_id <= 0 || ! $product || ! method_exists( $product, 'is_purchasable' ) || ! $product->is_purchasable() ) {
            $result['errors'][] = cartlane_i18n_text( 'An unavailable product was skipped.', 'cartlane' );
            return null;
        }

        if ( $variation_id > 0 && ! $this->is_valid_variation( $product, $product_id ) ) {
            $result['errors'][] = cartlane_i18n_text( 'An invalid variation was skipped.', 'cartlane' );
            return null;
        }

        $sold_individually = method_exists( $product, 'is_sold_individually' ) && $product->is_sold_individually();
        if ( $sold_individually ) {
            $quantity = 1;
        }

        if ( ! $this->has_stock( $product, $quantity ) ) {
            $result['errors'][] = cartlane_i18n_text( 'An out-of-stock product was skipped.', 'cartlane' );
            return null;
        }

        return [
            'product_id'        => $product_id,
            'variation_id'      => $variation_id,
            'quantity'          => $quantity,
            'variation'         => $variation,
            'product'           => $product,
            'sold_individually' => $sold_individually,
        ];
    }

    private function is_valid_variation( object $product, int $product_id ): bool {
        if ( ! $product instanceof \WC_Product_Variation || ! method_exists( $product, 'get_parent_id' ) ) {
            return false;
        }

        return absint( $product->get_parent_id() ) === $product_id;
    }

    private function has_stock( object $product, int $quantity ): bool {
        if ( ! method_exists( $product, 'is_in_stock' ) || ! $product->is_in_stock() ) {
            return false;
        }

        return ! method_exists( $product, 'has_enough_stock' ) || $product->has_enough_stock( $quantity );
    }

    private function find_matching_item( int $product_id, int $variation_id, array $variation ): ?array {
        if ( ! method_exists( WC()->cart, 'get_cart' ) ) {
            return null;
        }

        $normalized_variation = $this->normalize_variation( $variation );
        foreach ( (array) WC()->cart->get_cart() as $key => $cart_item ) {
            if ( ! is_array( $cart_item ) ) {
                continue;
            }

            if ( absint( $cart_item['product_id'] ?? 0 ) !== $product_id
                || absint( $cart_item['variation_id'] ?? 0 ) !== $variation_id ) {
                continue;
            }

            $current_variation = isset( $cart_item['variation'] ) && is_array( $cart_item['variation'] )
                ? $this->normalize_variation( $cart_item['variation'] )
                : [];
            if ( $normalized_variation !== $current_variation ) {
                continue;
            }

            return [
                'key'      => (string) $key,
                'quantity' => absint( $cart_item['quantity'] ?? 0 ),
            ];
        }

        return null;
    }

    private function normalize_variation( array $variation ): array {
        $normalized = [];
        foreach ( $variation as $key => $value ) {
            $normalized[ sanitize_key( (string) $key ) ] = sanitize_text_field( (string) $value );
        }
        ksort( $normalized );
        return $normalized;
    }
}
