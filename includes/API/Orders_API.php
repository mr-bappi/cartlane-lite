<?php
namespace CartLane\API;

use CartLane\Modules\Orders\Order_Action_Service;
use CartLane\Modules\Orders\Order_Query;

defined( 'ABSPATH' ) || exit;

final class Orders_API extends REST_Controller {

    private const VIEWS = [ 'all', 'needs_action', 'processing', 'completed' ];
    private const ACTIONS = [ 'confirm_payment', 'mark_completed' ];

    private Order_Query $orders;

    public function __construct() {
        $this->orders = new Order_Query();
    }

    public function register_routes(): void {
        register_rest_route(
            $this->namespace,
            '/orders',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_orders' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => $this->collection_args(),
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/orders/(?P<id>\d+)',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_order' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [ 'id' => $this->id_arg() ],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/orders/(?P<id>\d+)/actions',
            [
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'run_action' ],
                    'permission_callback' => [ $this, 'mutation_permissions_check' ],
                    'args'                => [
                        'id'     => $this->id_arg(),
                        'action' => [
                            'required'          => true,
                            'sanitize_callback' => 'sanitize_key',
                            'validate_callback' => static fn( $value ): bool => in_array( sanitize_key( (string) $value ), self::ACTIONS, true ),
                        ],
                    ],
                ],
            ]
        );
    }

    public function get_orders( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->success( $this->orders->collection( $request->get_params() ) );
    }

    public function get_order( \WP_REST_Request $request ): \WP_REST_Response {
        $detail = $this->orders->detail( (int) $request->get_param( 'id' ) );
        if ( is_wp_error( $detail ) ) {
            return $this->wp_error_response( $detail );
        }

        return $this->success( $detail );
    }

    public function run_action( \WP_REST_Request $request ): \WP_REST_Response {
        $result = Order_Action_Service::execute(
            (int) $request->get_param( 'id' ),
            (string) $request->get_param( 'action' )
        );

        if ( is_wp_error( $result ) ) {
            return $this->wp_error_response( $result );
        }

        return $this->success( $result );
    }

    public function mutation_permissions_check( \WP_REST_Request $request ): bool|\WP_Error {
        $base = $this->get_permissions_check( $request );
        if ( is_wp_error( $base ) ) {
            return $base;
        }
        $order_id = absint( $request->get_param( 'id' ) );
        // phpcs:ignore WordPress.WP.Capabilities.Unknown -- WooCommerce registers the edit_shop_orders capability.
        if ( ! $order_id || ! current_user_can( 'edit_shop_orders', $order_id ) ) {
            return new \WP_Error(
                'cartlane_order_edit_forbidden',
                cartlane_i18n_text( 'You do not have permission to update this order.', 'cartlane' ),
                [ 'status' => 403 ]
            );
        }

        return true;
    }

    /** @return array<string,array<string,mixed>> */
    private function collection_args(): array {
        return array_merge(
            $this->pagination_args(),
            [
                'search' => $this->search_arg(),
                'view'   => [
                    'default'           => 'all',
                    'sanitize_callback' => 'sanitize_key',
                    'validate_callback' => static fn( $value ): bool => in_array( sanitize_key( (string) $value ), self::VIEWS, true ),
                ],
                'status' => [
                    'default'           => '',
                    'sanitize_callback' => 'sanitize_key',
                    'validate_callback' => [ $this, 'validate_status' ],
                ],
                'payment_method' => [
                    'default'           => '',
                    'sanitize_callback' => 'sanitize_key',
                ],
                'date_from' => $this->date_arg(),
                'date_to'   => $this->date_arg(),
                'min_total' => $this->money_arg(),
                'max_total' => $this->money_arg(),
            ]
        );
    }

    /** @return array<string,mixed> */
    private function date_arg(): array {
        return [
            'default'           => '',
            'sanitize_callback' => 'sanitize_text_field',
            'validate_callback' => static function( $value ): bool {
                return '' === $value || 1 === preg_match( '/^\d{4}-\d{2}-\d{2}$/', (string) $value );
            },
        ];
    }

    /** @return array<string,mixed> */
    private function money_arg(): array {
        return [
            'default'           => '',
            'sanitize_callback' => static function( $value ) {
                if ( '' === $value || null === $value ) {
                    return '';
                }
                return max( 0.0, (float) $value );
            },
            'validate_callback' => static fn( $value ): bool => '' === $value || ( is_numeric( $value ) && (float) $value >= 0 ),
        ];
    }

    public function validate_status( $value ): bool {
        $status = sanitize_key( (string) $value );
        if ( '' === $status ) {
            return true;
        }

        $statuses = wc_get_order_statuses();
        return isset( $statuses[ 'wc-' . $status ] ) || isset( $statuses[ $status ] );
    }
}
