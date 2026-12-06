<?php
namespace CartLane\Modules\Pricing;

defined( 'ABSPATH' ) || exit;

class Pricing_Runtime {

    private const ORIGINAL_PRICE_KEY = 'cartlane_original_price';
    private const APPLIED_RULES_KEY  = 'cartlane_pricing_rule_ids';

    private Pricing_Manager $manager;

    public function __construct( ?Pricing_Manager $manager = null ) {
        $this->manager = $manager ? $manager : new Pricing_Manager();

        add_action( 'woocommerce_before_calculate_totals', [ $this, 'apply_pricing_rules' ], 20, 1 );
        add_action( 'woocommerce_checkout_create_order_line_item', [ $this, 'copy_rule_ids_to_order_item' ], 10, 4 );
    }

    public function apply_pricing_rules( mixed $cart ): void {
        if ( ! $this->should_apply( $cart ) ) {
            return;
        }

        $items = $cart->get_cart();
        if ( ! is_array( $items ) || empty( $items ) ) {
            return;
        }

        $rules = $this->manager->get_effective_rules( 100 );
        if ( empty( $rules ) ) {
            return;
        }

        $context = $this->build_context( $items );
        foreach ( $items as $cart_item_key => $cart_item ) {
            if ( ! $this->is_mutable_cart_item( $cart_item ) ) {
                continue;
            }

            $original_price = $this->get_original_price( $cart_item );
            $quantity       = max( 1, absint( $cart_item['quantity'] ?? 1 ) );

            $cart_item[ self::ORIGINAL_PRICE_KEY ] = $original_price;
            $cart_item[ self::APPLIED_RULES_KEY ]  = [];
            $cart_item['data']->set_price( $original_price );

            foreach ( $rules as $rule ) {
                if ( ! $this->manager->rule_matches_cart_item( $rule, $cart_item, $context ) ) {
                    continue;
                }

                $new_price = $this->manager->calculate_rule_price( $rule, $original_price, $quantity );
                if ( $new_price >= $original_price ) {
                    continue;
                }

                $cart_item['data']->set_price( $new_price );
                $cart_item[ self::APPLIED_RULES_KEY ] = [ absint( $rule['id'] ?? 0 ) ];
                do_action( 'cartlane_pricing_rule_applied', $rule, $cart_item, $new_price, $original_price );
                break;
            }

            $this->persist_cart_item( $cart, $cart_item_key, $cart_item );
        }
    }

    public function copy_rule_ids_to_order_item( \WC_Order_Item_Product $item, string $cart_item_key, array $values, \WC_Order $order ): void {
        unset( $cart_item_key, $order );

        $rule_ids = array_values( array_unique( array_filter( array_map( 'absint', (array) ( $values[ self::APPLIED_RULES_KEY ] ?? [] ) ) ) ) );
        if ( ! empty( $rule_ids ) ) {
            $item->add_meta_data( '_' . self::APPLIED_RULES_KEY, $rule_ids, true );
        }
    }

    private function should_apply( mixed $cart ): bool {
        if ( function_exists( 'is_admin' ) && is_admin() && ! ( function_exists( 'wp_doing_ajax' ) && wp_doing_ajax() ) ) {
            return false;
        }
        return is_object( $cart ) && method_exists( $cart, 'get_cart' );
    }

    private function build_context( array $items ): array {
        return [
            'roles'        => $this->get_current_roles(),
            'subtotal'     => $this->get_cart_subtotal( $items ),
            'customer_key' => $this->get_current_customer_key(),
        ];
    }

    private function get_current_roles(): array {
        if ( ! function_exists( 'wp_get_current_user' ) ) {
            return [];
        }
        $user = wp_get_current_user();
        return is_object( $user ) && isset( $user->roles ) ? (array) $user->roles : [];
    }

    private function get_cart_subtotal( array $items ): float {
        $subtotal = 0.0;
        foreach ( $items as $item ) {
            if ( $this->is_mutable_cart_item( $item ) ) {
                $subtotal += $this->get_original_price( $item ) * max( 1, absint( $item['quantity'] ?? 1 ) );
            }
        }
        return $subtotal;
    }

    private function get_current_customer_key(): string {
        $user_id = function_exists( 'get_current_user_id' ) ? get_current_user_id() : 0;
        if ( $user_id > 0 ) {
            return 'user:' . absint( $user_id );
        }
        if ( ! function_exists( 'WC' ) ) {
            return '';
        }

        $woocommerce = WC();
        if ( is_object( $woocommerce ) && isset( $woocommerce->customer ) && is_object( $woocommerce->customer ) && method_exists( $woocommerce->customer, 'get_billing_email' ) ) {
            $email = sanitize_email( (string) $woocommerce->customer->get_billing_email() );
            if ( is_email( $email ) ) {
                return 'email:' . hash( 'sha256', strtolower( $email ) );
            }
        }
        if ( is_object( $woocommerce ) && isset( $woocommerce->session ) && is_object( $woocommerce->session ) && method_exists( $woocommerce->session, 'get_customer_id' ) ) {
            $session_customer_id = sanitize_text_field( (string) $woocommerce->session->get_customer_id() );
            if ( '' !== $session_customer_id ) {
                return 'session:' . hash( 'sha256', $session_customer_id );
            }
        }
        return '';
    }

    private function is_mutable_cart_item( mixed $cart_item ): bool {
        return is_array( $cart_item )
            && isset( $cart_item['data'] )
            && is_object( $cart_item['data'] )
            && method_exists( $cart_item['data'], 'get_price' )
            && method_exists( $cart_item['data'], 'set_price' );
    }

    private function get_original_price( array $cart_item ): float {
        if ( isset( $cart_item[ self::ORIGINAL_PRICE_KEY ] ) ) {
            return max( 0, (float) $cart_item[ self::ORIGINAL_PRICE_KEY ] );
        }
        return max( 0, (float) $cart_item['data']->get_price() );
    }

    private function persist_cart_item( mixed $cart, string|int $cart_item_key, array $cart_item ): void {
        if ( isset( $cart->cart_contents ) && is_array( $cart->cart_contents ) ) {
            $cart->cart_contents[ $cart_item_key ] = $cart_item;
        }
    }
}
