<?php
namespace CartLane\API\Analytics;

use CartLane\API\REST_Controller;

// Prevent direct access.
defined( 'ABSPATH' ) || exit;

/**
 * Registers the Free-owned Analytics REST surface.
 *
 * Advanced intelligence, forecasting, segmentation, event investigation,
 * offer attribution, and full timeline routes are registered by CartLane Pro.
 */
final class Routes extends REST_Controller {

    public const MAX_DAYS = 365;

    public function register_routes(): void {
        $overview_controller = new Overview_Controller();
        $events_controller   = new Events_Controller();
        $revenue_controller  = new Revenue_Controller();
        $timeline_controller = new Timeline_Controller();

        register_rest_route(
            $this->namespace,
            '/dashboard/overview',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $overview_controller, 'get_dashboard_overview' ],
                    'permission_callback' => [ $overview_controller, 'get_permissions_check' ],
                    'args'                => [ 'days' => $this->days_arg( 7 ) ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/analytics/overview',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $overview_controller, 'get_overview' ],
                    'permission_callback' => [ $overview_controller, 'get_permissions_check' ],
                    'args'                => [ 'days' => $this->days_arg( 7 ) ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/analytics/overview/comparison',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $overview_controller, 'get_overview_comparison' ],
                    'permission_callback' => [ $overview_controller, 'get_permissions_check' ],
                    'args'                => [ 'days' => $this->days_arg( 7 ) ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/analytics/revenue',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $revenue_controller, 'get_revenue_chart' ],
                    'permission_callback' => [ $revenue_controller, 'get_permissions_check' ],
                    'args'                => [ 'days' => $this->days_arg( 7 ) ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/analytics/timeline',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $timeline_controller, 'get_store_timeline' ],
                    'permission_callback' => [ $timeline_controller, 'get_permissions_check' ],
                    'args'                => [ 'days' => $this->days_arg( 30 ) ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/analytics/events',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $events_controller, 'get_events' ],
                    'permission_callback' => [ $events_controller, 'get_permissions_check' ],
                    'args'                => [
                        'mode' => [
                            'default'           => 'preview',
                            'sanitize_callback' => 'sanitize_key',
                            'validate_callback' => static function ( $value ): bool {
                                return in_array( (string) $value, [ 'preview', 'list' ], true );
                            },
                        ],
                        'days'   => $this->days_arg( 7 ),
                        'search' => $this->search_arg(),
                    ],
                ],
            ]
        );
    }

    private function days_arg( int $default_days ): array {
        return [
            'default'           => $default_days,
            'sanitize_callback' => 'absint',
            'validate_callback' => static function ( $value ): bool {
                return (int) $value >= 1 && (int) $value <= self::MAX_DAYS;
            },
        ];
    }
}
