<?php
namespace CartLane\Modules\Recommendations;

use CartLane\Core\Currency;
use CartLane\Core\Rules\Rule_Matcher;

defined( 'ABSPATH' ) || exit;

class Side_Cart_Recommendations {

    private Recommendation_Manager $manager;

    private Rule_Matcher $matcher;

    public function __construct( ?Recommendation_Manager $manager = null, ?Rule_Matcher $matcher = null ) {
        $this->manager = $manager ?? new Recommendation_Manager();
        $this->matcher = $matcher ?? new Rule_Matcher();
    }

    public function resolve( int $limit = 3 ): array {
        if ( ! function_exists( 'WC' ) || ! WC()->cart || ! method_exists( WC()->cart, 'get_cart' ) ) {
            return [];
        }

        $cart_items = WC()->cart->get_cart();
        if ( empty( $cart_items ) ) {
            return [];
        }

        $campaigns = $this->manager->get_effective_campaigns( 'side_cart', 1 );
        if ( empty( $campaigns ) ) {
            return [];
        }

        return $this->resolve_campaign( $campaigns[0], $limit );
    }

    public function resolve_campaign( array $campaign, int $limit = 3, ?array $context = null ): array {
        if ( ! $this->manager->is_free_compatible_campaign( $campaign ) ) {
            return [];
        }

        $context = null === $context ? $this->context() : $context;
        if ( ! $this->matcher->matches( $campaign['conditions'] ?? [], $context ) ) {
            return [];
        }

        $limit       = min( 6, max( 1, absint( $limit ) ) );
        $cart_ids    = $this->context_product_ids( $context );
        $product_ids = array_values( array_unique( array_filter( array_map( 'absint', (array) ( $campaign['productIds'] ?? [] ) ) ) ) );
        $products    = [];

        foreach ( $product_ids as $product_id ) {
            if ( in_array( $product_id, $cart_ids, true ) ) {
                continue;
            }

            $product = $this->format_product( $product_id, absint( $campaign['id'] ?? 0 ) );
            if ( ! $product ) {
                continue;
            }

            $products[] = $product;
            if ( count( $products ) >= $limit ) {
                break;
            }
        }

        return $products;
    }

    public function find_available_product( int $product_id, int $campaign_id = 0 ): ?array {
        if ( $product_id <= 0 ) {
            return null;
        }

        foreach ( $this->manager->get_effective_campaigns( 'side_cart', 1 ) as $campaign ) {
            if ( $campaign_id > 0 && absint( $campaign['id'] ?? 0 ) !== $campaign_id ) {
                continue;
            }

            foreach ( $this->resolve_campaign( $campaign, 6 ) as $product ) {
                if ( $product_id === absint( $product['id'] ?? 0 ) ) {
                    return $product;
                }
            }
        }

        return null;
    }

    private function context(): array {
        $product_ids   = [];
        $variation_ids = [];
        $category_ids  = [];
        $woocommerce   = function_exists( 'WC' ) ? WC() : null;
        $cart          = is_object( $woocommerce ) ? ( $woocommerce->cart ?? null ) : null;

        if ( ! is_object( $cart ) || ! method_exists( $cart, 'get_cart' ) ) {
            return [
                'cartProductIds'   => [],
                'cartVariationIds' => [],
                'cartCategoryIds'  => [],
                'cartSubtotal'     => 0.0,
                'cartItemCount'    => 0,
            ];
        }

        foreach ( (array) $cart->get_cart() as $item ) {
            $product_id   = absint( $item['product_id'] ?? 0 );
            $variation_id = absint( $item['variation_id'] ?? 0 );
            if ( $product_id > 0 ) {
                $product_ids[] = $product_id;
            }
            if ( $variation_id > 0 ) {
                $variation_ids[] = $variation_id;
            }

            if ( $product_id > 0 && function_exists( 'wc_get_product' ) ) {
                $product = wc_get_product( $product_id );
                if ( $product instanceof \WC_Product ) {
                    $category_ids = array_merge( $category_ids, array_map( 'absint', (array) $product->get_category_ids() ) );
                }
            }
        }

        return [
            'cartProductIds'   => array_values( array_unique( array_filter( $product_ids ) ) ),
            'cartVariationIds' => array_values( array_unique( array_filter( $variation_ids ) ) ),
            'cartCategoryIds'  => array_values( array_unique( array_filter( $category_ids ) ) ),
            'cartSubtotal'     => method_exists( $cart, 'get_cart_contents_total' ) ? (float) $cart->get_cart_contents_total() : 0.0,
            'cartItemCount'    => method_exists( $cart, 'get_cart_contents_count' ) ? absint( $cart->get_cart_contents_count() ) : count( $product_ids ),
        ];
    }


    private function context_product_ids( array $context ): array {
        $ids = array_merge(
            (array) ( $context['cartProductIds'] ?? $context['cart_product_ids'] ?? [] ),
            (array) ( $context['cartVariationIds'] ?? $context['cart_variation_ids'] ?? [] )
        );

        foreach ( (array) ( $context['cartItems'] ?? $context['cart_items'] ?? [] ) as $item ) {
            if ( ! is_array( $item ) ) {
                continue;
            }

            $ids[] = $item['product_id'] ?? $item['productId'] ?? $item['id'] ?? 0;
            $ids[] = $item['variation_id'] ?? $item['variationId'] ?? 0;
        }

        return array_values(
            array_unique(
                array_filter(
                    array_map( 'absint', $ids )
                )
            )
        );
    }

    private function format_product( int $product_id, int $campaign_id ): ?array {
        if ( ! $this->is_addable_product( $product_id ) ) {
            return null;
        }

        $product = wc_get_product( $product_id );
        if ( ! $product instanceof \WC_Product ) {
            return null;
        }

        $image_id      = $product->get_image_id();
        $image_url     = $image_id ? wp_get_attachment_image_url( $image_id, 'thumbnail' ) : wc_placeholder_img_src( 'thumbnail' );
        $price          = Currency::product_display_price( $product );
        $regular_price  = Currency::product_regular_display_price( $product );
        $permalink      = get_permalink( $product_id );

        return [
            'id'                  => $product_id,
            'campaign_id'         => $campaign_id,
            'placement'           => 'side_cart',
            'recommendation_type' => 'cart_recommendation',
            'name'                => (string) $product->get_name(),
            'image'               => $image_url ? (string) $image_url : '',
            'permalink'           => $permalink ? (string) $permalink : '',
            'price_value'         => $price,
            'regular_price_value' => $regular_price,
            'price_text'          => Currency::format_plain( $price ),
            'regular_price_text'  => $regular_price > $price ? Currency::format_plain( $regular_price ) : '',
            'currency'            => Currency::meta(),
            'is_on_sale'          => $regular_price > 0 && $price > 0 && $regular_price > $price,
        ];
    }

    private function is_addable_product( int $product_id ): bool {
        if ( $product_id <= 0 || ! function_exists( 'wc_get_product' ) ) {
            return false;
        }

        $product = wc_get_product( $product_id );
        if ( ! $product instanceof \WC_Product ) {
            return false;
        }

        if ( method_exists( $product, 'is_type' ) && ! $product->is_type( 'simple' ) ) {
            return false;
        }
        if ( method_exists( $product, 'is_purchasable' ) && ! $product->is_purchasable() ) {
            return false;
        }
        if ( method_exists( $product, 'is_in_stock' ) && ! $product->is_in_stock() ) {
            return false;
        }

        return true;
    }
}
