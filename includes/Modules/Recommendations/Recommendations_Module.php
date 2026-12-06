<?php
namespace CartLane\Modules\Recommendations;

defined( 'ABSPATH' ) || exit;

final class Recommendations_Module {

    public function register(): void {
        add_filter( 'cartlane_side_cart_recommendations', [ $this, 'filter_side_cart_recommendations' ], 5, 2 );
        add_filter( 'cartlane_side_cart_recommendation_product', [ $this, 'filter_side_cart_recommendation_product' ], 5, 3 );
        ( new Recommendation_Analytics() )->register_hooks();
    }

    public function filter_side_cart_recommendations( mixed $recommendations, int $limit ): array {
        if ( is_array( $recommendations ) && ! empty( $recommendations ) ) {
            return $recommendations;
        }

        return ( new Side_Cart_Recommendations() )->resolve( $limit );
    }

    public function filter_side_cart_recommendation_product( mixed $recommendation, int $product_id, int $campaign_id ): mixed {
        if ( is_array( $recommendation ) ) {
            return $recommendation;
        }

        return ( new Side_Cart_Recommendations() )->find_available_product( $product_id, $campaign_id );
    }
}
