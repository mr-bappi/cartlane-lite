<?php
namespace CartLane\API;

defined( 'ABSPATH' ) || exit;

abstract class REST_Controller extends \WP_REST_Controller {

    protected $namespace = 'cartlane/v1';

    public function get_permissions_check( \WP_REST_Request $request ): bool|\WP_Error {
        if ( ! current_user_can( 'manage_woocommerce' ) ) {
            return new \WP_Error(
                'cartlane_unauthorized',
                cartlane_i18n_text( 'You do not have permission to access this resource.', 'cartlane' ),
                [ 'status' => 403 ]
            );
        }
        return true;
    }

    protected function success( $data, int $status = 200, array $meta = [] ): \WP_REST_Response {
        $payload = [
            'success' => true,
            'data'    => $data,
        ];

        if ( ! empty( $meta ) ) {
            $payload['meta'] = $meta;
        }

        return new \WP_REST_Response( $payload, $status );
    }

    protected function error( string $message, int $status = 400, string $code = 'cartlane_error', array $details = [] ): \WP_REST_Response {
        $error = [
            'code'    => $code,
            'message' => $message,
            'status'  => $status,
        ];

        if ( ! empty( $details ) ) {
            $error['details'] = $details;
        }

        return new \WP_REST_Response( [
            'success' => false,
            'error'   => $error,
        ], $status );
    }


    protected function id_arg(): array {
        return [
            'required'          => true,
            'sanitize_callback' => 'absint',
            'validate_callback' => static function ( $value ): bool {
                return (int) $value > 0;
            },
        ];
    }

    protected function pagination_args( int $default_per_page = 20, int $max_per_page = 100 ): array {
        $default_per_page = min( $max_per_page, max( 1, $default_per_page ) );

        return [
            'page'     => [
                'default'           => 1,
                'sanitize_callback' => 'absint',
                'validate_callback' => static function ( $value ): bool {
                    return (int) $value >= 1;
                },
            ],
            'per_page' => [
                'default'           => $default_per_page,
                'sanitize_callback' => 'absint',
                'validate_callback' => static function ( $value ) use ( $max_per_page ): bool {
                    return (int) $value >= 1 && (int) $value <= $max_per_page;
                },
            ],
        ];
    }

    protected function search_arg(): array {
        return [
            'default'           => '',
            'sanitize_callback' => 'sanitize_text_field',
            'validate_callback' => static function ( $value ): bool {
                return strlen( (string) $value ) <= 120;
            },
        ];
    }

    protected function status_arg( array $allowed, string $default_value = '' ): array {
        return [
            'default'           => $default_value,
            'sanitize_callback' => 'sanitize_key',
            'validate_callback' => static function ( $value ) use ( $allowed ): bool {
                return in_array( (string) $value, $allowed, true );
            },
        ];
    }

    protected function request_data( \WP_REST_Request $request ): array {
        $data = $request->get_json_params();
        if ( ! is_array( $data ) ) {
            $data = $request->get_params();
        }

        return is_array( $data ) ? $data : [];
    }

    protected function wp_error_response( \WP_Error $error ): \WP_REST_Response {
        $data = $error->get_error_data();

        return $this->error(
            $error->get_error_message(),
            is_array( $data ) && isset( $data['status'] ) ? (int) $data['status'] : 400,
            $error->get_error_code(),
            is_array( $data ) ? $data : []
        );
    }

    protected function pro_permissions_check( \WP_REST_Request $request, string $message, string $feature = 'pro' ): bool|\WP_Error {
        $permission = $this->get_permissions_check( $request );
        if ( is_wp_error( $permission ) ) {
            return $permission;
        }

        if ( ! cartlane_feature_available( $feature ) ) {
            return new \WP_Error(
                'cartlane_pro_required',
                $message,
                array_merge(
                    [ 'status' => 403 ],
                    cartlane_feature_access( $feature )
                )
            );
        }

        return true;
    }

    protected function paginate( array $items, int $total, int $page, int $per_page ): array {
        return [
            'items'      => $items,
            'total'      => $total,
            'page'       => $page,
            'per_page'   => $per_page,
            'total_pages'=> (int) ceil( $total / $per_page ),
        ];
    }
}
