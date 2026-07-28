<?php
namespace CartLane\API;

use CartLane\Core\Integration_Settings;

defined( 'ABSPATH' ) || exit;

/**
 * Read-only Free bridge for the shared Integrations admin screen.
 *
 * CartLane Pro owns all integration writes, tests, and adapter readiness routes.
 */
class Integrations_API extends REST_Controller {

    public function register_routes(): void {
        register_rest_route(
            $this->namespace,
            '/integrations',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_integrations' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                ],
            ]
        );
    }

    public function get_integrations( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->success( Integration_Settings::public_payload() );
    }
}
