<?php
namespace CartLane\API;

use CartLane\Core\Currency;
use CartLane\Core\Feature_Access;
use CartLane\Modules\Analytics\Core\Query;
use CartLane\Modules\Recommendations\Recommendation_Manager;
use CartLane\Modules\Recommendations\Side_Cart_Recommendations;

defined( 'ABSPATH' ) || exit;

class Recommendations_API extends REST_Controller {

    private Recommendation_Manager $manager;

    public function __construct() {
        $this->manager = new Recommendation_Manager();
    }

    public function register_routes(): void {
        register_rest_route(
            $this->namespace,
            '/recommendations',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'list_campaigns' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => array_merge(
                        $this->pagination_args( 50 ),
                        [
                            'status'    => $this->status_arg( [ '', 'draft', 'active', 'archived' ] ),
                            'placement' => $this->status_arg( [ '', 'product_page', 'side_cart', 'checkout', 'post_purchase' ] ),
                            'search'    => $this->search_arg(),
                        ]
                    ),
                ],
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'create_campaign' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/recommendations/preview',
            [
                [
                    'methods'             => [ \WP_REST_Server::READABLE, \WP_REST_Server::CREATABLE ],
                    'callback'            => [ $this, 'preview_campaign' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/recommendations/analytics',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_analytics' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [
                        'days' => [
                            'default'           => 30,
                            'sanitize_callback' => 'absint',
                            'validate_callback' => static function( $value ): bool {
                                return (int) $value >= 1 && (int) $value <= 365;
                            },
                        ],
                    ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/recommendations/(?P<id>\d+)',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_campaign' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
                [
                    'methods'             => \WP_REST_Server::EDITABLE,
                    'callback'            => [ $this, 'update_campaign' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
                [
                    'methods'             => \WP_REST_Server::DELETABLE,
                    'callback'            => [ $this, 'delete_campaign' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/recommendations/(?P<id>\d+)/duplicate',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'duplicate_campaign' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/recommendations/(?P<id>\d+)/archive',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'archive_campaign' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
            ]
        );
    }

    public function list_campaigns( \WP_REST_Request $request ): \WP_REST_Response {
        $page = max( 1, absint( $request->get_param( 'page' ) ) );

        $per_page = absint( $request->get_param( 'per_page' ) );
        if ( $per_page < 1 ) {
            $per_page = 50;
        }
        $per_page = min( 100, $per_page );

        $status    = sanitize_key( (string) $request->get_param( 'status' ) );
        $placement = sanitize_key( (string) $request->get_param( 'placement' ) );
        $search    = sanitize_text_field( (string) $request->get_param( 'search' ) );
        $args      = [
            'status'    => $status,
            'placement' => $placement,
            'search'    => $search,
        ];

        $items = $this->manager->get_campaigns(
            array_merge(
                $args,
                [
                    'limit'  => $per_page,
                    'offset' => ( $page - 1 ) * $per_page,
                ]
            )
        );

        $active = $this->manager->count_effective_active_campaigns();

        return $this->success(
            $this->paginate( $items, $this->manager->count_campaigns( $args ), $page, $per_page ),
            200,
            [
                'access' => Feature_Access::access( 'smart_offers', [ 'active' => $active ] ),
            ]
        );
    }

    public function get_campaign( \WP_REST_Request $request ): \WP_REST_Response {
        $campaign = $this->manager->get_campaign( absint( $request->get_param( 'id' ) ) );
        if ( ! $campaign ) {
            return $this->error( cartlane_i18n_text( 'Smart Offer campaign not found.', 'cartlane' ), 404, 'cartlane_recommendation_not_found' );
        }

        return $this->success( $campaign );
    }

    public function create_campaign( \WP_REST_Request $request ): \WP_REST_Response {
        $campaign_id = $this->manager->create_campaign( $this->request_data( $request ) );
        if ( is_wp_error( $campaign_id ) ) {
            return $this->wp_error_response( $campaign_id );
        }
        if ( ! $campaign_id ) {
            return $this->error( cartlane_i18n_text( 'Could not create Smart Offer campaign.', 'cartlane' ), 500, 'cartlane_recommendation_create_failed' );
        }

        return $this->success( $this->manager->get_campaign( $campaign_id ), 201 );
    }

    public function update_campaign( \WP_REST_Request $request ): \WP_REST_Response {
        $campaign_id = absint( $request->get_param( 'id' ) );
        if ( ! $this->manager->get_campaign( $campaign_id ) ) {
            return $this->error( cartlane_i18n_text( 'Smart Offer campaign not found.', 'cartlane' ), 404, 'cartlane_recommendation_not_found' );
        }

        $updated = $this->manager->update_campaign( $campaign_id, $this->request_data( $request ) );
        if ( is_wp_error( $updated ) ) {
            return $this->wp_error_response( $updated );
        }
        if ( ! $updated ) {
            return $this->error( cartlane_i18n_text( 'Could not update Smart Offer campaign.', 'cartlane' ), 500, 'cartlane_recommendation_update_failed' );
        }

        return $this->success( $this->manager->get_campaign( $campaign_id ) );
    }

    public function delete_campaign( \WP_REST_Request $request ): \WP_REST_Response {
        if ( ! $this->manager->delete_campaign( absint( $request->get_param( 'id' ) ) ) ) {
            return $this->error( cartlane_i18n_text( 'Could not delete Smart Offer campaign.', 'cartlane' ), 404, 'cartlane_recommendation_delete_failed' );
        }

        return $this->success( [ 'deleted' => true ] );
    }

    public function duplicate_campaign( \WP_REST_Request $request ): \WP_REST_Response {
        $campaign_id = $this->manager->duplicate_campaign( absint( $request->get_param( 'id' ) ) );
        if ( is_wp_error( $campaign_id ) ) {
            return $this->wp_error_response( $campaign_id );
        }
        if ( ! $campaign_id ) {
            return $this->error( cartlane_i18n_text( 'Could not duplicate Smart Offer campaign.', 'cartlane' ), 404, 'cartlane_recommendation_duplicate_failed' );
        }

        return $this->success( $this->manager->get_campaign( $campaign_id ), 201 );
    }

    public function archive_campaign( \WP_REST_Request $request ): \WP_REST_Response {
        $campaign_id = absint( $request->get_param( 'id' ) );
        $archived    = $this->manager->archive_campaign( $campaign_id );
        if ( is_wp_error( $archived ) ) {
            return $this->wp_error_response( $archived );
        }
        if ( ! $archived ) {
            return $this->error( cartlane_i18n_text( 'Could not archive Smart Offer campaign.', 'cartlane' ), 404, 'cartlane_recommendation_archive_failed' );
        }

        return $this->success( $this->manager->get_campaign( $campaign_id ) );
    }

    public function get_analytics( \WP_REST_Request $request ): \WP_REST_Response {
        $max_days = Feature_Access::capability( 'smart_offers', 'analytics_intelligence' ) ? 365 : 90;
        $days     = absint( $request->get_param( 'days' ) );
        if ( $days < 1 ) {
            $days = 30;
        }
        $days = min( $max_days, $days );
        $summary  = ( new Query() )->get_recommendation_summary( $days );

        return $this->success( array_merge( $summary, [ 'currency' => Currency::meta() ] ) );
    }

    public function preview_campaign( \WP_REST_Request $request ): \WP_REST_Response {
        $data        = $this->request_data( $request );
        $campaign_id = absint( $data['id'] ?? $data['campaignId'] ?? $request->get_param( 'id' ) ?? 0 );
        $campaign    = $campaign_id > 0 ? $this->manager->get_campaign( $campaign_id ) : $data;

        if ( empty( $campaign ) ) {
            return $this->error( cartlane_i18n_text( 'Smart Offer campaign not found.', 'cartlane' ), 404, 'cartlane_recommendation_not_found' );
        }

        $limit = min( 12, max( 1, absint( $data['limit'] ?? $data['maxProducts'] ?? 3 ) ) );
        if ( $this->manager->is_free_compatible_campaign( $campaign ) ) {
            $products = ( new Side_Cart_Recommendations() )->resolve_campaign( $campaign, $limit, $data );
            return $this->success(
                [
                    'campaign'   => $campaign,
                    'productIds' => array_values( array_map( 'absint', wp_list_pluck( $products, 'id' ) ) ),
                    'products'   => $products,
                    'currency'   => Currency::meta(),
                ]
            );
        }

        /**
         * Filters a Pro-only Smart Offer preview payload.
         *
         * Pro can resolve advanced recommendation algorithms without Free importing
         * commercial implementation classes.
         *
         * @param array $preview  Preview payload. Empty means unresolved.
         * @param array $campaign Stored or draft campaign payload.
         * @param array $data     Sanitized REST request data.
         */
        $preview = apply_filters( 'cartlane_smart_offers_advanced_preview', [], $campaign, $data );
        if ( ! is_array( $preview ) || empty( $preview ) ) {
            return $this->error(
                cartlane_i18n_text( 'This Smart Offer preview requires an active CartLane Pro entitlement.', 'cartlane' ),
                403,
                'cartlane_pro_capability_required',
                [
                    'feature'    => 'smart_offers',
                    'capability' => 'recommendation_scoring',
                    'upgradeUrl' => Feature_Access::upgrade_url(),
                ]
            );
        }

        return $this->success( $preview );
    }
}
