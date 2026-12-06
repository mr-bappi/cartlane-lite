<?php
namespace CartLane\API;

use CartLane\Core\Feature_Access;
use CartLane\Modules\Funnel\Funnel_Manager;

defined( 'ABSPATH' ) || exit;

final class Funnel_API extends REST_Controller {
    private Funnel_Manager $manager;

    public function __construct() {
        $this->manager = new Funnel_Manager();
    }

    public function register_routes(): void {
        register_rest_route( $this->namespace, '/funnels', [
            [ 'methods' => \WP_REST_Server::READABLE, 'callback' => [ $this, 'list_funnels' ], 'permission_callback' => [ $this, 'get_permissions_check' ], 'args' => array_merge( $this->pagination_args( 50 ), [ 'status' => $this->status_arg( [ '', 'draft', 'active', 'archived' ] ) ] ) ],
            [ 'methods' => \WP_REST_Server::CREATABLE, 'callback' => [ $this, 'create_funnel' ], 'permission_callback' => [ $this, 'get_permissions_check' ] ],
        ] );
        register_rest_route( $this->namespace, '/funnels/(?P<id>\d+)', [
            [ 'methods' => \WP_REST_Server::READABLE, 'callback' => [ $this, 'get_funnel' ], 'permission_callback' => [ $this, 'get_permissions_check' ], 'args' => [ 'id' => $this->id_arg() ] ],
            [ 'methods' => \WP_REST_Server::EDITABLE, 'callback' => [ $this, 'update_funnel' ], 'permission_callback' => [ $this, 'get_permissions_check' ], 'args' => [ 'id' => $this->id_arg() ] ],
            [ 'methods' => \WP_REST_Server::DELETABLE, 'callback' => [ $this, 'delete_funnel' ], 'permission_callback' => [ $this, 'get_permissions_check' ], 'args' => [ 'id' => $this->id_arg() ] ],
        ] );
        register_rest_route( $this->namespace, '/funnels/(?P<id>\d+)/duplicate', [ [ 'methods' => \WP_REST_Server::CREATABLE, 'callback' => [ $this, 'duplicate_funnel' ], 'permission_callback' => [ $this, 'get_permissions_check' ], 'args' => [ 'id' => $this->id_arg() ] ] ] );
        register_rest_route( $this->namespace, '/funnels/(?P<id>\d+)/archive', [ [ 'methods' => \WP_REST_Server::CREATABLE, 'callback' => [ $this, 'archive_funnel' ], 'permission_callback' => [ $this, 'get_permissions_check' ], 'args' => [ 'id' => $this->id_arg() ] ] ] );
    }

    public function list_funnels( \WP_REST_Request $request ): \WP_REST_Response {
        $page = max( 1, absint( $request->get_param( 'page' ) ) );
        $per_page = absint( $request->get_param( 'per_page' ) );
        $per_page = min( 100, max( 1, $per_page > 0 ? $per_page : 50 ) );
        $args = [ 'status' => sanitize_key( (string) $request->get_param( 'status' ) ) ];
        $items = $this->manager->get_funnels( [ 'status' => $args['status'], 'limit' => $per_page, 'offset' => ( $page - 1 ) * $per_page ] );
        return $this->success( $this->paginate( $items, $this->manager->count_funnels( $args ), $page, $per_page ), 200, [ 'access' => Feature_Access::access( 'funnels', [ 'active' => $this->manager->count_effective_active() ] ) ] );
    }

    public function get_funnel( \WP_REST_Request $request ): \WP_REST_Response {
        $funnel = $this->manager->get_funnel( absint( $request->get_param( 'id' ) ) );
        return $funnel ? $this->success( $funnel ) : $this->error( cartlane_i18n_text( 'Funnel not found.', 'cartlane' ), 404, 'cartlane_funnel_not_found' );
    }

    public function create_funnel( \WP_REST_Request $request ): \WP_REST_Response {
        $id = $this->manager->create_funnel( $this->request_data( $request ) );
        if ( is_wp_error( $id ) ) {
            return $this->wp_error_response( $id );
        }
        return $id ? $this->success( $this->manager->get_funnel( $id ), 201 ) : $this->error( cartlane_i18n_text( 'Could not create funnel.', 'cartlane' ), 500, 'cartlane_funnel_create_failed' );
    }

    public function update_funnel( \WP_REST_Request $request ): \WP_REST_Response {
        $id = absint( $request->get_param( 'id' ) );
        if ( ! $this->manager->get_funnel( $id ) ) {
            return $this->error( cartlane_i18n_text( 'Funnel not found.', 'cartlane' ), 404, 'cartlane_funnel_not_found' );
        }
        $updated = $this->manager->update_funnel( $id, $this->request_data( $request ) );
        if ( is_wp_error( $updated ) ) {
            return $this->wp_error_response( $updated );
        }
        return $updated ? $this->success( $this->manager->get_funnel( $id ) ) : $this->error( cartlane_i18n_text( 'Could not update funnel.', 'cartlane' ), 500, 'cartlane_funnel_update_failed' );
    }

    public function delete_funnel( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->manager->delete_funnel( absint( $request->get_param( 'id' ) ) ) ? $this->success( [ 'deleted' => true ] ) : $this->error( cartlane_i18n_text( 'Could not delete funnel.', 'cartlane' ), 404, 'cartlane_funnel_delete_failed' );
    }

    public function duplicate_funnel( \WP_REST_Request $request ): \WP_REST_Response {
        $id = $this->manager->duplicate_funnel( absint( $request->get_param( 'id' ) ) );
        if ( is_wp_error( $id ) ) {
            return $this->wp_error_response( $id );
        }
        return $id ? $this->success( $this->manager->get_funnel( $id ), 201 ) : $this->error( cartlane_i18n_text( 'Could not duplicate funnel.', 'cartlane' ), 404, 'cartlane_funnel_duplicate_failed' );
    }

    public function archive_funnel( \WP_REST_Request $request ): \WP_REST_Response {
        $id = absint( $request->get_param( 'id' ) );
        $ok = $this->manager->archive_funnel( $id );
        if ( is_wp_error( $ok ) ) {
            return $this->wp_error_response( $ok );
        }
        return $ok ? $this->success( $this->manager->get_funnel( $id ) ) : $this->error( cartlane_i18n_text( 'Could not archive funnel.', 'cartlane' ), 404, 'cartlane_funnel_archive_failed' );
    }
}
