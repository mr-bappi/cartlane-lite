<?php
namespace CartLane\API;

use CartLane\Modules\RevenueRescue\Autopilot_Service;
use CartLane\Modules\RevenueRescue\Health_Orchestrator;
use CartLane\Modules\RevenueRescue\Recovery_Test_Service;
use CartLane\Modules\RevenueRescue\Safe_Action_Executor;

defined( 'ABSPATH' ) || exit;

final class Revenue_Rescue_API extends REST_Controller {
    public function register_routes(): void {
        register_rest_route(
            $this->namespace,
            '/revenue-rescue/health',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_health' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/revenue-rescue/action',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'run_action' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [
                        'action' => [
                            'required'          => true,
                            'sanitize_callback' => 'sanitize_key',
                            'validate_callback' => static fn ( $value ): bool => in_array( (string) $value, [ 'enable_recovery', 'repair_scheduler', 'enable_payment_rescue' ], true ),
                        ],
                    ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/revenue-rescue/autopilot',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'apply_autopilot' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/revenue-rescue/test',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'run_test' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [
                        'email' => [
                            'required'          => false,
                            'sanitize_callback' => 'sanitize_email',
                        ],
                    ],
                ],
            ]
        );
    }

    public function get_health( \WP_REST_Request $request ): \WP_REST_Response {
        unset( $request );
        return $this->success( ( new Health_Orchestrator() )->get() );
    }

    public function run_action( \WP_REST_Request $request ): \WP_REST_Response {
        $result = ( new Safe_Action_Executor() )->execute( (string) $request->get_param( 'action' ) );
        if ( is_wp_error( $result ) ) {
            return $this->wp_error_response( $result );
        }

        return $this->success(
            [
                'result' => $result,
                'health' => ( new Health_Orchestrator() )->get( [], true ),
            ]
        );
    }

    public function apply_autopilot( \WP_REST_Request $request ): \WP_REST_Response {
        unset( $request );
        $result = ( new Autopilot_Service() )->apply();

        return $this->success(
            [
                'result' => $result,
                'health' => ( new Health_Orchestrator() )->get( [], true ),
            ]
        );
    }

    public function run_test( \WP_REST_Request $request ): \WP_REST_Response {
        $result = ( new Recovery_Test_Service() )->run( (string) $request->get_param( 'email' ) );
        if ( is_wp_error( $result ) ) {
            return $this->wp_error_response( $result );
        }

        return $this->success(
            [
                'test'   => $result,
                'health' => ( new Health_Orchestrator() )->get( [], true ),
            ]
        );
    }
}
