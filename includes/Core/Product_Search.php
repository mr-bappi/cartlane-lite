<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

/**
 * Bounded WooCommerce product lookup shared by Free and Pro selectors.
 *
 * Product names use WP_Query's `s` argument through WC_Product_Query. SKU
 * lookups use WooCommerce's supported `sku` argument; `search` is not a
 * WC_Product_Query argument and silently returns unrelated products.
 */
final class Product_Search {
    public const PAGE_SIZE = 20;
    private const MAX_PAGE_SIZE = 50;

    /**
     * @return array{products: array, has_more: bool, page: int}
     */
    public static function find( string $term, int $page = 1, int $per_page = self::PAGE_SIZE, array $statuses = [ 'publish' ] ): array {
        $term     = trim( sanitize_text_field( $term ) );
        $page     = max( 1, $page );
        $per_page = max( 1, min( self::MAX_PAGE_SIZE, $per_page ) );
        $types    = function_exists( 'wc_get_product_types' ) ? array_keys( wc_get_product_types() ) : [ 'simple', 'variable', 'grouped', 'external' ];

        $args = [
            'status'   => $statuses,
            'limit'    => $per_page,
            'page'     => $page,
            'paginate' => true,
            'orderby'  => 'name',
            'order'    => 'ASC',
            'return'   => 'objects',
        ];

        if ( '' === $term ) {
            return self::run_query( $args );
        }

        // Include variations in targeted searches, but not in the catalog listing.
        $args['type'] = array_values( array_unique( array_merge( $types, [ 'variation' ] ) ) );

        // Query independently: combining `s` and `sku` would mean AND, not OR.
        $by_name = self::run_query( array_merge( $args, [ 's' => $term ] ) );
        $by_sku  = self::run_query( array_merge( $args, [ 'sku' => $term ] ) );
        $products = [];

        foreach ( array_merge( $by_name['products'], $by_sku['products'] ) as $product ) {
            if ( $product instanceof \WC_Product && self::is_visible_variation( $product, $statuses ) ) {
                $products[ $product->get_id() ] = $product;
            }
        }

        return [
            'products' => array_values( $products ),
            'has_more' => $by_name['has_more'] || $by_sku['has_more'],
            'page'     => $page,
        ];
    }

    /**
     * Exclude variations with unpublished parents from public selectors.
     * Pro editing searches can explicitly include other parent statuses.
     */
    private static function is_visible_variation( \WC_Product $product, array $statuses ): bool {
        if ( ! $product instanceof \WC_Product_Variation || [ 'publish' ] !== array_values( $statuses ) ) {
            return true;
        }

        $parent_id = $product->get_parent_id();
        if ( ! $parent_id || ! function_exists( 'wc_get_product' ) ) {
            return false;
        }

        $parent = wc_get_product( $parent_id );
        return $parent instanceof \WC_Product
            && ( ! method_exists( $parent, 'get_status' ) || 'publish' === $parent->get_status() );
    }

    private static function run_query( array $args ): array {
        $result   = function_exists( 'wc_get_products' ) ? wc_get_products( $args ) : [];
        $products = is_object( $result ) && isset( $result->products ) ? $result->products : ( is_array( $result ) ? $result : [] );
        $pages    = is_object( $result ) && isset( $result->max_num_pages ) ? (int) $result->max_num_pages : 0;

        return [
            'products' => is_array( $products ) ? $products : [],
            'has_more' => $pages > (int) $args['page'],
            'page'     => (int) $args['page'],
        ];
    }
}
