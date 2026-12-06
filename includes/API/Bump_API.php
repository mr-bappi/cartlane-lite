<?php
namespace CartLane\API;

defined( 'ABSPATH' ) || exit;

class Bump_API extends REST_Controller {

    private \CartLane\Modules\OrderBump\Order_Bump $bump_module;

    public function __construct() {
        $this->bump_module = new \CartLane\Modules\OrderBump\Order_Bump();
    }

    public function register_routes(): void {
        // GET/POST /cartlane/v1/bumps
        register_rest_route( $this->namespace, '/bumps', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_bumps' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => $this->pagination_args(),
            ],
            [
                'methods'             => \WP_REST_Server::CREATABLE,
                'callback'            => [ $this, 'create_bump' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'title' => [
                        'sanitize_callback' => 'sanitize_text_field',
                    ],
                    'product_id' => [
                        'required'          => true,
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return (int) $value > 0;
                        },
                    ],
                    'condition_type' => [
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => function( $value ) {
                            return in_array( (string) $value, [ 'all', 'product', 'category', 'cart_total' ], true );
                        },
                    ],
                    'template' => [
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => function( $value ) {
                            return in_array( (string) $value, [ 'classic', 'highlight', 'minimal' ], true );
                        },
                    ],
                    'status' => [
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return in_array( (int) $value, [ 0, 1 ], true );
                        },
                    ],
                    'priority' => [
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return (int) $value >= 0 && (int) $value <= 999;
                        },
                    ],
                ],
            ],
        ] );

        // GET/PUT/DELETE /cartlane/v1/bumps/{id}
        register_rest_route( $this->namespace, '/bumps/(?P<id>\d+)', [
            [
                'methods'             => \WP_REST_Server::READABLE,
                'callback'            => [ $this, 'get_bump' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [ 'id' => $this->id_arg() ],
            ],
            [
                'methods'             => \WP_REST_Server::EDITABLE,
                'callback'            => [ $this, 'update_bump' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => $this->id_arg(),
                    'title' => [
                        'sanitize_callback' => 'sanitize_text_field',
                    ],
                    'product_id' => [
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return '' === $value || (int) $value > 0;
                        },
                    ],
                    'condition_type' => [
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => function( $value ) {
                            return '' === $value || in_array( (string) $value, [ 'all', 'product', 'category', 'cart_total' ], true );
                        },
                    ],
                    'template' => [
                        'sanitize_callback' => 'sanitize_key',
                        'validate_callback' => function( $value ) {
                            return '' === $value || in_array( (string) $value, [ 'classic', 'highlight', 'minimal' ], true );
                        },
                    ],
                    'status' => [
                        'sanitize_callback' => 'absint',
                        'validate_callback' => function( $value ) {
                            return '' === $value || in_array( (int) $value, [ 0, 1 ], true );
                        },
                    ],
                ],
            ],
            [
                'methods'             => \WP_REST_Server::DELETABLE,
                'callback'            => [ $this, 'delete_bump' ],
                'permission_callback' => [ $this, 'get_permissions_check' ],
                'args'                => [
                    'id' => $this->id_arg(),
                ],
            ],
        ] );
    }

    public function get_bumps( \WP_REST_Request $request ): \WP_REST_Response {
        $page     = max( 1, (int) $request->get_param( 'page' ) );
        $per_page = min( 100, max( 1, (int) ( $request->get_param( 'per_page' ) ?? 20 ) ) );
        $offset   = ( $page - 1 ) * $per_page;

        $bumps         = $this->bump_module->get_bumps( $per_page, $offset );
        $effective_ids = $this->bump_module->get_effective_active_ids();
        $enriched      = array_map(
            fn ( object $bump ): object => $this->enrich_bump_response( $bump, $effective_ids ),
            $bumps
        );

        $active_count = $this->bump_module->count_bumps( 1 );
        $total_count  = $this->bump_module->count_bumps();
        $limit        = cartlane_bump_limit();
        $quota        = cartlane_feature_quota( 'order_bumps', [ 'active' => $active_count ] );

        return $this->success( [
            'items'        => $enriched,
            'limit'        => $limit,
            'active_count' => $active_count,
            'total_count'  => $total_count,
            'can_create'   => true,
            'can_activate' => (bool) $quota['canActivate'],
            'quota'        => $quota,
        ] );
    }

    public function get_bump( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        $bump = $this->bump_module->get_bump( (int) $request->get_param( 'id' ) );
        if ( ! $bump ) {
            return $this->error( cartlane_i18n_text( 'Bump not found.', 'cartlane' ), 404, 'cartlane_bump_not_found' );
        }
        return $this->success( $this->enrich_bump_response( $bump ) );
    }

    public function create_bump( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        $requested_status = (int) ( $request->get_param( 'status' ) ?? 1 );
        $active_count     = $this->bump_module->count_bumps( 1 );

        if ( 1 === $requested_status && ! \CartLane\Core\Feature_Access::can_activate( 'order_bumps', $active_count ) ) {
            return $this->plan_limit_error( $active_count, 'activate' );
        }

        $product_id = (int) $request->get_param( 'product_id' );
        if ( ! $product_id || ! wc_get_product( $product_id ) ) {
            return $this->error( cartlane_i18n_text( 'Valid product_id is required.', 'cartlane' ), 400, 'cartlane_bump_product_required' );
        }

        $id = $this->bump_module->create_bump( [
            'title'            => $request->get_param( 'title' ) ?? '',
            'product_id'       => $product_id,
            'condition_type'   => $request->get_param( 'condition_type' ) ?? 'all',
            'condition_value'  => $request->get_param( 'condition_value' ),
            'display_settings' => $request->get_param( 'display_settings' ) ?? [],
            'template'         => $request->get_param( 'template' ) ?? 'classic',
            'status'           => $request->get_param( 'status' ) ?? 1,
            'priority'         => $request->get_param( 'priority' ) ?? 0,
        ] );

        $bump = $this->bump_module->get_bump( $id );
        return $this->success( $this->enrich_bump_response( $bump ), 201 );
    }

    public function update_bump( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        $id = (int) $request->get_param( 'id' );
        $existing = $this->bump_module->get_bump( $id );
        if ( ! $existing ) {
            return $this->error( cartlane_i18n_text( 'Bump not found.', 'cartlane' ), 404, 'cartlane_bump_not_found' );
        }

        $next_product_id = $request->get_param( 'product_id' );
        if ( null !== $next_product_id && '' !== $next_product_id && ! wc_get_product( absint( $next_product_id ) ) ) {
            return $this->error( cartlane_i18n_text( 'Valid product_id is required.', 'cartlane' ), 400, 'cartlane_bump_product_required' );
        }

        $requested_status = $request->get_param( 'status' );
        $next_status      = null === $requested_status ? (int) $existing->status : (int) $requested_status;
        $was_inactive     = (int) $existing->status !== 1;
        $becomes_active   = 1 === $next_status;

        if ( $was_inactive && $becomes_active ) {
            $active_count = $this->bump_module->count_bumps( 1 );
            if ( ! \CartLane\Core\Feature_Access::can_activate( 'order_bumps', $active_count ) ) {
                return $this->plan_limit_error( $active_count, 'activate' );
            }
        }

        $this->bump_module->update_bump( $id, $request->get_params() );
        $bump = $this->bump_module->get_bump( $id );
        return $this->success( $this->enrich_bump_response( $bump ) );
    }

    public function delete_bump( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        $id = (int) $request->get_param( 'id' );
        if ( ! $this->bump_module->get_bump( $id ) ) {
            return $this->error( cartlane_i18n_text( 'Bump not found.', 'cartlane' ), 404, 'cartlane_bump_not_found' );
        }
        $this->bump_module->delete_bump( $id );
        return $this->success( [ 'deleted' => true ] );
    }

    private function normalize_template_response( string $template ): string {
        $template = sanitize_key( $template );
        if ( cartlane_feature_capability( 'order_bumps', 'highlight_template' ) || in_array( $template, [ 'classic', 'minimal' ], true ) ) {
            return in_array( $template, [ 'classic', 'minimal', 'highlight' ], true ) ? $template : 'classic';
        }

        return 'classic';
    }

    private function normalize_display_settings_response( $settings ): array {
        $settings = is_array( $settings ) ? $settings : [];

        if ( ! cartlane_feature_capability( 'order_bumps', 'countdown_timer' ) ) {
            $settings['timer_enabled'] = false;
            $settings['timer_mode'] = 'off';
            $settings['timer_minutes'] = 10;
            $settings['timer_expiry_behavior'] = 'hide';
        }

        if ( ! cartlane_feature_capability( 'order_bumps', 'custom_display_order' ) ) {
            $settings['display_order'] = [ 'headline', 'product_summary', 'timer', 'description', 'cta_button' ];
        }

        return $settings;
    }

    private function enrich_bump_response( object $bump, ?array $effective_ids = null ): object {
        $product = wc_get_product( $bump->product_id );

        $price_value                   = $product instanceof \WC_Product ? \CartLane\Core\Currency::product_display_price( $product ) : 0.0;
        $bump->product_name            = $product ? $product->get_name() : '';
        $bump->product_price_value     = $price_value;
        $bump->product_price_formatted = $product ? \CartLane\Core\Currency::format( $price_value ) : '';
        $bump->product_image           = $product ? wp_get_attachment_image_url( $product->get_image_id(), 'thumbnail' ) : '';
        $bump->display_settings        = $this->normalize_display_settings_response( json_decode( $bump->display_settings ?? '{}', true ) );
        $bump->condition_value         = json_decode( $bump->condition_value ?? 'null', true );
        $bump->template                = $this->normalize_template_response( (string) ( $bump->template ?? 'classic' ) );
        $bump->status                  = (int) $bump->status;

        $effective_active = 1 === $bump->status && (
            null === $effective_ids
                ? $this->bump_module->is_effectively_active( (int) $bump->id )
                : in_array( (int) $bump->id, $effective_ids, true )
        );
        $bump->effective_active = $effective_active;
        $bump->plan_blocked     = 1 === $bump->status && ! $effective_active;

        return $bump;
    }

    private function plan_limit_error( int $active_count, string $action ): \WP_REST_Response {
        $details = \CartLane\Core\Feature_Access::plan_limit_details( 'order_bumps', $active_count, $action );
        $limit   = (int) ( $details['limit'] ?? 0 );

        return $this->error(
            /* translators: %d: Maximum number of active order bumps allowed. */
            sprintf( cartlane_i18n_text( 'Active Order Bump limit reached (%d).', 'cartlane' ), $limit ),
            409,
            'cartlane_plan_limit_reached',
            $details
        );
    }
}
