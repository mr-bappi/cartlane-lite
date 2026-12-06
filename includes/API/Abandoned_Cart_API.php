<?php
namespace CartLane\API;

defined( 'ABSPATH' ) || exit;

class Abandoned_Cart_API extends REST_Controller {

    public function register_routes(): void {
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
        $stats     = $tracker->get_stats( $date_from, $date_to );
        $scheduler = ( new \CartLane\Modules\AbandonedCart\Recovery_Scheduler() )->diagnostics();

        return $this->success(
            [
                'items'      => $carts,
                'carts'      => $carts,
                'stats'      => $stats,
                'scheduler'  => $scheduler,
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

        if ( $sent ) {
            update_option( 'cartlane_recovery_email_verified_at', current_time( 'mysql', true ), false );
            delete_option( 'cartlane_recovery_email_last_failed_at' );
        } else {
            update_option( 'cartlane_recovery_email_last_failed_at', current_time( 'mysql', true ), false );
        }
        \CartLane\Modules\RevenueRescue\Health_Orchestrator::invalidate_cache();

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
