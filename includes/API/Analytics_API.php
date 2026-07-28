<?php
namespace CartLane\API;

defined( 'ABSPATH' ) || exit;

class Analytics_API extends REST_Controller {

    private const MAX_DAYS = 365;

    public function register_routes(): void {
        register_rest_route( $this->namespace, '/dashboard/overview', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_dashboard_overview' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $v ) {
                            return (int) $v >= 1 && (int) $v <= self::MAX_DAYS;
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/overview', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_overview' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $v ) {
                            return (int) $v >= 1 && (int) $v <= self::MAX_DAYS;
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/overview/comparison', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_overview_comparison' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $v ) {
                            return (int) $v >= 1 && (int) $v <= self::MAX_DAYS;
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/offer-performance', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_offer_performance' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 30,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ): bool {
                            return (int) $value >= 1 && (int) $value <= self::MAX_DAYS;
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/forecast', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_revenue_forecast' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 30,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return \CartLane\Modules\Analytics\Revenue_Forecast_Contract::supports_period(
                                (int) $value
                            );
                        },
                    ],
                    'checkout_conversion_points' => $this->forecast_adjustment_arg(
                        'checkout_conversion_points'
                    ),
                    'order_bump_acceptance_points' => $this->forecast_adjustment_arg(
                        'order_bump_acceptance_points'
                    ),
                    'recovery_rate_points' => $this->forecast_adjustment_arg(
                        'recovery_rate_points'
                    ),
                    'aov_percent' => $this->forecast_adjustment_arg( 'aov_percent' ),
                    'offer_coverage_percent' => $this->forecast_adjustment_arg(
                        'offer_coverage_percent'
                    ),
                    'combine' => [
                        'default'           => false,
                        'sanitize_callback' => 'rest_sanitize_boolean',
                        'validate_callback' => 'rest_validate_boolean_value_from_schema',
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/timeline', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_store_timeline' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 30,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ): bool {
                            return (int) $value >= 1 && (int) $value <= self::MAX_DAYS;
                        },
                    ],
                    'page' => [
                        'default'           => 1,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return (int) $value >= 1 && (int) $value <= 100;
                        },
                    ],
                    'per_page' => [
                        'default'           => 5,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return (int) $value >= 1 && (int) $value <= 50;
                        },
                    ],
                    'category' => [
                        'default'           => 'all',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return \CartLane\Modules\Analytics\Store_Timeline_Contract::is_category( $value );
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/intelligence', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_revenue_intelligence' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $v ) {
                            return (int) $v >= 1 && (int) $v <= self::MAX_DAYS;
                        },
                    ],
                    'segment' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return '' === (string) $value
                                || \CartLane\Modules\Analytics\Customer_Segment_Definitions::is_valid_key( $value );
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/segments', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_customer_segments' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 30,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ): bool {
                            return (int) $value >= 1 && (int) $value <= self::MAX_DAYS;
                        },
                    ],
                    'segment' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return '' === (string) $value
                                || \CartLane\Modules\Analytics\Customer_Segment_Definitions::is_valid_key( $value );
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/opportunities/(?P<id>op_[a-f0-9]{16})/telemetry', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'record_opportunity_telemetry' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return 1 === preg_match( '/^op_[a-f0-9]{16}$/', (string) $value );
                        },
                    ],
                    'event' => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (string) $value, [ 'viewed', 'actioned' ], true );
                        },
                    ],
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ): bool {
                            return (int) $value >= 1 && (int) $value <= self::MAX_DAYS;
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/opportunities/history', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_opportunity_history' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ): bool {
                            return in_array( (int) $value, [ 7, 30, 90, 365 ], true );
                        },
                    ],
                    'state' => [
                        'default'           => 'all',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array(
                                (string) $value,
                                [ 'all', 'open', 'viewed', 'actioned', 'dismissed', 'resolved', 'reopened' ],
                                true
                            );
                        },
                    ],
                    'page' => [
                        'default'           => 1,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return (int) $value >= 1;
                        },
                    ],
                    'per_page' => [
                        'default'           => 20,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return (int) $value >= 1 && (int) $value <= 50;
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/opportunities/(?P<id>op_[a-f0-9]{16})/lifecycle', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'update_opportunity_lifecycle' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return 1 === preg_match( '/^op_[a-f0-9]{16}$/', (string) $value );
                        },
                    ],
                    'action' => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (string) $value, [ 'dismiss', 'restore' ], true );
                        },
                    ],
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (int) $value, [ 7, 30, 90, 365 ], true );
                        },
                    ],
                    'duration_days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (int) $value, [ 7, 14, 30 ], true );
                        },
                    ],
                    'reason' => [
                        'default'           => 'planned_later',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array(
                                (string) $value,
                                [ 'planned_later', 'not_relevant', 'already_handled', 'false_positive' ],
                                true
                            );
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/revenue', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_revenue_chart' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $v ) {
                            return (int) $v >= 1 && (int) $v <= self::MAX_DAYS;
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/events/(?P<id>\d+)/context', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_event_context' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => $this->id_arg(),
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/analytics/events', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_events' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'mode' => [
                        'default'           => 'preview',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (string) $value, [ 'preview', 'list' ], true );
                        },
                    ],
                    'days' => [
                        'default'           => 7,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return (int) $value >= 1 && (int) $value <= self::MAX_DAYS;
                        },
                    ],
                    'segment' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return '' === (string) $value
                                || \CartLane\Modules\Analytics\Customer_Segment_Definitions::is_valid_key( $value );
                        },
                    ],
                    'page' => [
                        'default'           => 1,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return (int) $value >= 1;
                        },
                    ],
                    'per_page' => [
                        'default'           => 25,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (int) $value, [ 25, 50, 100 ], true );
                        },
                    ],
                    'event_type' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return '' === $value || (bool) preg_match( '/^[a-z0-9_]{1,50}$/', (string) $value );
                        },
                    ],
                    'module' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array(
                                (string) $value,
                                [
                                    '',
                                    'checkout',
                                    'order_bump',
                                    'recovery',
                                    'storefront',
                                    'recommendations',
                                    'funnels',
                                    'upsells',
                                    'analytics',
                                ],
                                true
                            );
                        },
                    ],
                    'search' => $this->search_arg(),
                    'date_from' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_text_field',
                        'validate_callback' => [ $this, 'validate_date_arg' ],
                    ],
                    'date_to' => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_text_field',
                        'validate_callback' => [ $this, 'validate_date_arg' ],
                    ],
                    'revenue' => [
                        'default'           => 'all',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (string) $value, [ 'all', 'with', 'without' ], true );
                        },
                    ],
                    'sort' => [
                        'default'           => 'desc',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => static function ( $value ): bool {
                            return in_array( (string) $value, [ 'asc', 'desc' ], true );
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/abandoned', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_abandoned_carts' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'page'     => [
                        'default'           => 1,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return (int) $value >= 1;
                        },
                    ],
                    'per_page' => [
                        'default'           => 20,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return (int) $value >= 1 && (int) $value <= 100;
                        },
                    ],
                    'status'   => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => function( $value ) {
                            return in_array( (string) $value, [ '', 'all', 'active', 'abandoned', 'recovered', 'unsubscribed' ], true );
                        },
                    ],
                    'search'   => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_text_field',
                    ],
                    'date_from'=> [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_text_field',
                        'validate_callback' => [ $this, 'validate_date_arg' ],
                    ],
                    'date_to'  => [
                        'default'           => '',
                        'sanitize_callback' => 'sanitize_text_field',
                        'validate_callback' => [ $this, 'validate_date_arg' ],
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/abandoned/(?P<id>\d+)', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_abandoned_cart' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => $this->id_arg(),
                ],
            ],
            [
                'methods'             => \WP_REST_Server::DELETABLE,
                'callback'            => [ $this, 'delete_abandoned_cart' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => $this->id_arg(),
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/abandoned/test-email', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'send_test_email' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'email'        => [
                        'required'          => true,
                        'sanitize_callback' => 'sanitize_email',
                        'validate_callback' => static function ( $value ): bool {
                            return is_email( (string) $value );
                        },
                    ],
                    'email_number' => [
                        'default'           => 1,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return in_array( (int) $value, [ 1, 2, 3 ], true );
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/abandoned/preview-email', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'preview_email' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'email_number' => [
                        'default'           => 1,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return in_array( (int) $value, [ 1, 2, 3 ], true );
                        },
                    ],
                ],
            ],
        ] );

        register_rest_route( $this->namespace, '/abandoned/(?P<id>\d+)/resend', [
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'resend_abandoned_email' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => $this->id_arg(),
                    'email_number' => [
                        'default'           => 0,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return in_array( (int) $value, [ 0, 1, 2, 3 ], true );
                        },
                    ],
                ],
            ],
        ] );
    }

    /**
     * @return array<string,mixed>
     */
    private function forecast_adjustment_arg( string $key ): array {
        return [
            'default'           => 0,
            'sanitize_callback' => static function ( $value ): float {
                return round( (float) $value, 1 );
            },
            'validate_callback' => static function ( $value ) use ( $key ): bool {
                return \CartLane\Modules\Analytics\Revenue_Forecast_Contract::is_valid_adjustment(
                    $key,
                    $value
                );
            },
        ];
    }

    public function get_overview( \WP_REST_Request $request ): \WP_REST_Response {
        $days = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $query = new \CartLane\Modules\Analytics\Analytics_Query();
        return $this->success( $query->get_overview( $days ), 200, [
            'days'     => $days,
            'currency' => $this->currency_meta(),
        ] );
    }

    public function get_dashboard_overview( \WP_REST_Request $request ): \WP_REST_Response {
        $requested_days = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $days           = cartlane_is_pro() ? $requested_days : 7;
        $data = ( new \CartLane\Modules\Analytics\Dashboard\Overview_Provider() )->get( $days );

        return $this->success( $data, 200, [
            'days'         => $days,
            'requested_days' => $requested_days,
            'currency'     => $this->currency_meta(),
            'generated_at' => current_time( 'mysql' ),
            'cache_status' => 'not_cached',
        ] );
    }

    public function get_overview_comparison( \WP_REST_Request $request ): \WP_REST_Response {
        $days  = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $query = new \CartLane\Modules\Analytics\Analytics_Query();

        return $this->success(
            $query->get_overview_comparison( $days ),
            200,
            [
                'days'     => $days,
                'currency' => $this->currency_meta(),
            ]
        );
    }

    public function get_revenue_intelligence( \WP_REST_Request $request ): \WP_REST_Response {
        $days         = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $segment_key  = \CartLane\Modules\Analytics\Customer_Segment_Definitions::normalize_key(
            $request->get_param( 'segment' )
        );
        $intelligence = ( new \CartLane\Modules\Analytics\Revenue_Intelligence_Service() )->get(
            $days,
            $segment_key
        );
        $history      = new \CartLane\Modules\Analytics\Revenue_Health_History();

        $history->record( $intelligence, $days );
        $intelligence['history'] = $history->get_trend( $intelligence, $days );

        return $this->success( $intelligence, 200, [
            'days'     => $days,
            'segment'  => $segment_key,
            'currency' => $this->currency_meta(),
        ] );
    }

    public function get_offer_performance( \WP_REST_Request $request ): \WP_REST_Response {
        $days = min( self::MAX_DAYS, max( 1, absint( $request->get_param( 'days' ) ) ) );
        $data = ( new \CartLane\Modules\Analytics\Offer_Performance_Provider() )->get( $days );

        return $this->success( $data, 200, [ 'currency' => $this->currency_meta() ] );
    }

    public function get_revenue_forecast( \WP_REST_Request $request ): \WP_REST_Response {
        $adjustments = [
            'checkout_conversion_points'  => (float) $request->get_param( 'checkout_conversion_points' ),
            'order_bump_acceptance_points' => (float) $request->get_param( 'order_bump_acceptance_points' ),
            'recovery_rate_points'         => (float) $request->get_param( 'recovery_rate_points' ),
            'aov_percent'                  => (float) $request->get_param( 'aov_percent' ),
            'offer_coverage_percent'       => (float) $request->get_param( 'offer_coverage_percent' ),
        ];
        $data = ( new \CartLane\Modules\Analytics\Revenue_Forecast_Provider() )->get(
            (int) $request->get_param( 'days' ),
            $adjustments,
            rest_sanitize_boolean( $request->get_param( 'combine' ) )
        );

        return $this->success( $data, 200, [ 'currency' => $this->currency_meta() ] );
    }

    public function get_store_timeline( \WP_REST_Request $request ): \WP_REST_Response {
        $data = ( new \CartLane\Modules\Analytics\Store_Timeline_Provider() )->get(
            (int) $request->get_param( 'days' ),
            (int) $request->get_param( 'page' ),
            (int) $request->get_param( 'per_page' ),
            sanitize_key( (string) $request->get_param( 'category' ) )
        );

        return $this->success( $data );
    }

    public function get_customer_segments( \WP_REST_Request $request ): \WP_REST_Response {
        $days        = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $segment_key = \CartLane\Modules\Analytics\Customer_Segment_Definitions::normalize_key(
            $request->get_param( 'segment' )
        );
        $segments    = ( new \CartLane\Modules\Analytics\Customer_Segment_Query() )->get(
            $days,
            $segment_key
        );

        return $this->success(
            $segments,
            200,
            [
                'days'     => $days,
                'segment'  => $segment_key,
                'currency' => $this->currency_meta(),
            ]
        );
    }

    public function record_opportunity_telemetry( \WP_REST_Request $request ): \WP_REST_Response {
        $id           = sanitize_key( (string) $request->get_param( 'id' ) );
        $event        = sanitize_key( (string) $request->get_param( 'event' ) );
        $days         = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $intelligence = ( new \CartLane\Modules\Analytics\Revenue_Intelligence_Service() )->get( $days );
        $opportunities = is_array( $intelligence['opportunities'] ?? null )
            ? $intelligence['opportunities']
            : [];
        $opportunity = null;

        foreach ( $opportunities as $candidate ) {
            if ( is_array( $candidate ) && $id === (string) ( $candidate['id'] ?? '' ) ) {
                $opportunity = $candidate;
                break;
            }
        }

        if ( null === $opportunity ) {
            return $this->error(
                cartlane_i18n_text( 'This revenue opportunity is no longer active.', 'cartlane' ),
                404,
                'cartlane_opportunity_not_active'
            );
        }

        $result = ( new \CartLane\Modules\Analytics\Revenue_Opportunity_Telemetry() )->record(
            $opportunity,
            $event,
            $days
        );

        if ( empty( $result['recorded'] ) && empty( $result['deduped'] ) ) {
            return $this->error(
                cartlane_i18n_text( 'The opportunity interaction could not be recorded.', 'cartlane' ),
                500,
                'cartlane_opportunity_telemetry_failed'
            );
        }

        return $this->success( $result );
    }

    public function get_opportunity_history( \WP_REST_Request $request ): \WP_REST_Response {
        $history = ( new \CartLane\Modules\Analytics\Revenue_Opportunity_Persistence() )->history(
            (int) $request->get_param( 'days' ),
            (string) $request->get_param( 'state' ),
            (int) $request->get_param( 'page' ),
            (int) $request->get_param( 'per_page' )
        );

        return $this->success( $history );
    }

    public function update_opportunity_lifecycle( \WP_REST_Request $request ): \WP_REST_Response {
        $result = ( new \CartLane\Modules\Analytics\Revenue_Opportunity_Persistence() )->mutate(
            sanitize_key( (string) $request->get_param( 'id' ) ),
            (int) $request->get_param( 'days' ),
            sanitize_key( (string) $request->get_param( 'action' ) ),
            (int) $request->get_param( 'duration_days' ),
            sanitize_key( (string) $request->get_param( 'reason' ) ),
            get_current_user_id()
        );

        if ( is_wp_error( $result ) ) {
            return $this->wp_error_response( $result );
        }

        return $this->success( $result );
    }

    public function get_revenue_chart( \WP_REST_Request $request ): \WP_REST_Response {
        $days = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $query = new \CartLane\Modules\Analytics\Analytics_Query();
        return $this->success( $query->get_revenue_chart( $days ), 200, [
            'days'     => $days,
            'currency' => $this->currency_meta(),
        ] );
    }

    public function get_events( \WP_REST_Request $request ): \WP_REST_Response {
        $days        = min( self::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $segment_key = \CartLane\Modules\Analytics\Customer_Segment_Definitions::normalize_key(
            $request->get_param( 'segment' )
        );
        $query       = new \CartLane\Modules\Analytics\Analytics_Query();

        if ( 'list' !== (string) $request->get_param( 'mode' ) ) {
            return $this->success( $query->get_events_log( 50, 0, $days, $segment_key ) );
        }

        $filters = [
            'page'       => max( 1, (int) $request->get_param( 'page' ) ),
            'per_page'   => (int) $request->get_param( 'per_page' ),
            'event_type' => (string) $request->get_param( 'event_type' ),
            'module'     => (string) $request->get_param( 'module' ),
            'search'     => (string) $request->get_param( 'search' ),
            'date_from'  => (string) $request->get_param( 'date_from' ),
            'date_to'    => (string) $request->get_param( 'date_to' ),
            'revenue'    => (string) $request->get_param( 'revenue' ),
            'sort'       => (string) $request->get_param( 'sort' ),
            'days'       => $days,
            'segment'    => $segment_key,
        ];

        return $this->success( $query->get_events_page( $filters ) );
    }

    public function get_event_context( \WP_REST_Request $request ): \WP_REST_Response {
        $context = ( new \CartLane\Modules\Analytics\Analytics_Event_Context() )->get( (int) $request->get_param( 'id' ) );

        if ( is_wp_error( $context ) ) {
            return $this->wp_error_response( $context );
        }

        return $this->success( $context, 200, [ 'currency' => $this->currency_meta() ] );
    }

    public function get_abandoned_carts( \WP_REST_Request $request ): \WP_REST_Response {
        $tracker = new \CartLane\Modules\AbandonedCart\Cart_Tracker();
        $page     = max( 1, (int) $request->get_param( 'page' ) );
        $per_page = min( 100, max( 1, (int) $request->get_param( 'per_page' ) ) );
        $status   = (string) $request->get_param( 'status' );
        $search   = (string) $request->get_param( 'search' );
        $date_from= (string) $request->get_param( 'date_from' );
        $date_to  = (string) $request->get_param( 'date_to' );
        $offset   = ( $page - 1 ) * $per_page;
        $total    = $tracker->count_abandoned_carts( $status, $search, $date_from, $date_to );
        $carts    = $tracker->get_abandoned_carts( $per_page, $offset, $status, $search, $date_from, $date_to );
        $stats    = $tracker->get_stats( $date_from, $date_to );

        return $this->success(
            [
                'items'      => $carts,
                'carts'      => $carts,
                'stats'      => $stats,
                'currency'   => $this->currency_meta(),
                'pagination' => [
                    'page'        => $page,
                    'per_page'    => $per_page,
                    'total'       => $total,
                    'total_pages' => (int) ceil( $total / $per_page ),
                ],
            ],
            200,
            [
                'page'        => $page,
                'per_page'    => $per_page,
                'total'       => $total,
                'total_pages' => (int) ceil( $total / $per_page ),
                'currency'    => $this->currency_meta(),
            ]
        );
    }

    public function get_abandoned_cart( \WP_REST_Request $request ): \WP_REST_Response {
        $tracker = new \CartLane\Modules\AbandonedCart\Cart_Tracker();
        $cart    = $tracker->get_abandoned_cart( (int) $request->get_param( 'id' ) );

        if ( ! $cart ) {
            return $this->error( cartlane_i18n_text( 'Abandoned cart not found.', 'cartlane' ), 404, 'cartlane_abandoned_not_found' );
        }

        return $this->success( $cart, 200, [ 'currency' => $this->currency_meta() ] );
    }

    public function delete_abandoned_cart( \WP_REST_Request $request ): \WP_REST_Response {
        $tracker = new \CartLane\Modules\AbandonedCart\Cart_Tracker();
        $deleted = $tracker->delete_abandoned_cart( (int) $request->get_param( 'id' ) );

        if ( ! $deleted ) {
            return $this->error( cartlane_i18n_text( 'Abandoned cart not found.', 'cartlane' ), 404, 'cartlane_abandoned_not_found' );
        }

        return $this->success( [ 'deleted' => true ] );
    }

    public function send_test_email( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        $email  = $request->get_param( 'email' );
        $num    = (int) $request->get_param( 'email_number' );

        if ( ! \is_email( $email ) ) {
            return $this->error( cartlane_i18n_text( 'Invalid email address.', 'cartlane' ), 400 );
        }

        $recovery = new \CartLane\Modules\AbandonedCart\Email_Recovery();
        $sent     = $recovery->send_test_email( $email, $num );

        return $sent
            ? $this->success( [ 'sent' => true ] )
            : $this->error( cartlane_i18n_text( 'Failed to send email. Check your mail configuration.', 'cartlane' ), 500 );
    }

    public function preview_email( \WP_REST_Request $request ): \WP_REST_Response {
        $num      = (int) $request->get_param( 'email_number' );
        $recovery = new \CartLane\Modules\AbandonedCart\Email_Recovery();

        return $this->success( $recovery->render_preview( $num ) );
    }

    public function resend_abandoned_email( \WP_REST_Request $request ): \WP_REST_Response {
        $tracker = new \CartLane\Modules\AbandonedCart\Cart_Tracker();
        $result  = $tracker->send_recovery_email_now(
            (int) $request->get_param( 'id' ),
            (int) $request->get_param( 'email_number' )
        );

        if ( $result instanceof \WP_Error ) {
            return $this->error(
                $result->get_error_message(),
                (int) ( $result->get_error_data()['status'] ?? 400 ),
                $result->get_error_code()
            );
        }

        return $this->success( $result );
    }

    public function validate_date_arg( mixed $value ): bool {
        $value = trim( (string) $value );
        if ( '' === $value ) {
            return true;
        }

        return 1 === preg_match( '/^\d{4}-\d{2}-\d{2}$/', $value );
    }

    private function currency_meta(): array {
        return \CartLane\Core\Currency::meta();
    }
}
