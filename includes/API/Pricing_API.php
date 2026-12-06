<?php
namespace CartLane\API;

use CartLane\Core\Feature_Access;
use CartLane\Modules\Pricing\Pricing_Manager;

defined( 'ABSPATH' ) || exit;

class Pricing_API extends REST_Controller {

    private Pricing_Manager $manager;

    public function __construct() {
        $this->manager = new Pricing_Manager();
    }

    public function register_routes(): void {
        register_rest_route(
            $this->namespace,
            '/pricing/rules',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'list_rules' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => array_merge(
                        $this->pagination_args( 50 ),
                        [
                            'status'    => $this->status_arg( [ '', 'draft', 'active', 'archived' ] ),
                            'rule_type' => $this->status_arg( [ '', 'percentage', 'fixed', 'bogo', 'role_based', 'quantity_tier' ] ),
                            'search'    => $this->search_arg(),
                        ]
                    ),
                ],
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'create_rule' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/pricing/rules/(?P<id>\d+)',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_rule' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
                [
                    'methods'             => \WP_REST_Server::EDITABLE,
                    'callback'            => [ $this, 'update_rule' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
                [
                    'methods'             => \WP_REST_Server::DELETABLE,
                    'callback'            => [ $this, 'delete_rule' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/pricing/rules/(?P<id>\d+)/duplicate',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'duplicate_rule' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/pricing/rules/(?P<id>\d+)/archive',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'archive_rule' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
            ]
        );
    }

    public function list_rules( \WP_REST_Request $request ): \WP_REST_Response {
        $page = max( 1, absint( $request->get_param( 'page' ) ) );

        $per_page = absint( $request->get_param( 'per_page' ) );
        if ( $per_page < 1 ) {
            $per_page = 50;
        }
        $per_page = min( 100, $per_page );

        $args = [
            'status'    => sanitize_key( (string) $request->get_param( 'status' ) ),
            'rule_type' => sanitize_key( (string) $request->get_param( 'rule_type' ) ),
            'search'    => sanitize_text_field( (string) $request->get_param( 'search' ) ),
        ];

        $items = $this->manager->get_rules(
            array_merge(
                $args,
                [
                    'limit'  => $per_page,
                    'offset' => ( $page - 1 ) * $per_page,
                ]
            )
        );
        $active = $this->manager->count_effective_active_rules();

        return $this->success(
            $this->paginate( $items, $this->manager->count_rules( $args ), $page, $per_page ),
            200,
            [
                'access' => Feature_Access::access( 'pricing', [ 'active' => $active ] ),
            ]
        );
    }

    public function get_rule( \WP_REST_Request $request ): \WP_REST_Response {
        $rule = $this->manager->get_rule( absint( $request->get_param( 'id' ) ) );
        if ( ! $rule ) {
            return $this->error( cartlane_i18n_text( 'Pricing rule not found.', 'cartlane' ), 404, 'cartlane_pricing_not_found' );
        }

        return $this->success( $rule );
    }

    public function create_rule( \WP_REST_Request $request ): \WP_REST_Response {
        $rule_id = $this->manager->create_rule( $this->request_data( $request ) );
        if ( is_wp_error( $rule_id ) ) {
            return $this->wp_error_response( $rule_id );
        }
        if ( ! $rule_id ) {
            return $this->error( cartlane_i18n_text( 'Could not create pricing rule.', 'cartlane' ), 500, 'cartlane_pricing_create_failed' );
        }

        return $this->success( $this->manager->get_rule( $rule_id ), 201 );
    }

    public function update_rule( \WP_REST_Request $request ): \WP_REST_Response {
        $rule_id = absint( $request->get_param( 'id' ) );
        if ( ! $this->manager->get_rule( $rule_id ) ) {
            return $this->error( cartlane_i18n_text( 'Pricing rule not found.', 'cartlane' ), 404, 'cartlane_pricing_not_found' );
        }

        $updated = $this->manager->update_rule( $rule_id, $this->request_data( $request ) );
        if ( is_wp_error( $updated ) ) {
            return $this->wp_error_response( $updated );
        }
        if ( ! $updated ) {
            return $this->error( cartlane_i18n_text( 'Could not update pricing rule.', 'cartlane' ), 500, 'cartlane_pricing_update_failed' );
        }

        return $this->success( $this->manager->get_rule( $rule_id ) );
    }

    public function delete_rule( \WP_REST_Request $request ): \WP_REST_Response {
        if ( ! $this->manager->delete_rule( absint( $request->get_param( 'id' ) ) ) ) {
            return $this->error( cartlane_i18n_text( 'Could not delete pricing rule.', 'cartlane' ), 404, 'cartlane_pricing_delete_failed' );
        }

        return $this->success( [ 'deleted' => true ] );
    }

    public function duplicate_rule( \WP_REST_Request $request ): \WP_REST_Response {
        $rule_id = $this->manager->duplicate_rule( absint( $request->get_param( 'id' ) ) );
        if ( is_wp_error( $rule_id ) ) {
            return $this->wp_error_response( $rule_id );
        }
        if ( ! $rule_id ) {
            return $this->error( cartlane_i18n_text( 'Could not duplicate pricing rule.', 'cartlane' ), 404, 'cartlane_pricing_duplicate_failed' );
        }

        return $this->success( $this->manager->get_rule( $rule_id ), 201 );
    }

    public function archive_rule( \WP_REST_Request $request ): \WP_REST_Response {
        $rule_id  = absint( $request->get_param( 'id' ) );
        $archived = $this->manager->archive_rule( $rule_id );
        if ( is_wp_error( $archived ) ) {
            return $this->wp_error_response( $archived );
        }
        if ( ! $archived ) {
            return $this->error( cartlane_i18n_text( 'Could not archive pricing rule.', 'cartlane' ), 404, 'cartlane_pricing_archive_failed' );
        }

        return $this->success( $this->manager->get_rule( $rule_id ) );
    }
}
