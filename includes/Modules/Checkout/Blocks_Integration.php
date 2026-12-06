<?php
namespace CartLane\Modules\Checkout;

defined( 'ABSPATH' ) || exit;

final class Blocks_Integration {
    private static ?self $instance = null;

    /** @var array<string, callable> */
    private array $actions = [];

    /** @var array<string, callable> */
    private array $providers = [];

    private bool $registered = false;
    private bool $store_api_registered = false;

    public static function instance(): self {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    public function register(): void {
        if ( $this->registered ) {
            return;
        }

        $this->registered = true;
        $this->register_action( 'add_bump', [ $this, 'add_bump' ] );
        $this->register_action( 'remove_bump', [ $this, 'remove_bump' ] );
        $this->register_provider( 'checkout', [ $this, 'checkout_context' ] );

        if ( did_action( 'woocommerce_blocks_loaded' ) > 0 ) {
            $this->register_store_api();
            return;
        }

        add_action( 'woocommerce_blocks_loaded', [ $this, 'register_store_api' ] );
    }

    public function register_store_api(): void {
        if ( $this->store_api_registered ) {
            return;
        }

        if (
            ! function_exists( 'woocommerce_store_api_register_endpoint_data' )
            || ! function_exists( 'woocommerce_store_api_register_update_callback' )
        ) {
            return;
        }

        $this->store_api_registered = true;

        woocommerce_store_api_register_endpoint_data(
            [
                'endpoint'        => 'cart',
                'namespace'       => 'cartlane',
                'data_callback'   => [ $this, 'store_api_data' ],
                'schema_callback' => [ $this, 'store_api_schema' ],
                'schema_type'     => ARRAY_A,
            ]
        );

        woocommerce_store_api_register_update_callback(
            [
                'namespace' => 'cartlane',
                'callback'  => [ $this, 'handle_cart_update' ],
            ]
        );
    }

    public function store_api_data(): array {
        return $this->data();
    }

    public function store_api_schema(): array {
        $readonly = [ 'view', 'edit' ];
        $object_items = [
            'type'                 => 'object',
            'additionalProperties' => true,
        ];

        return [
            'enabled' => [
                'description' => cartlane_i18n_text( 'Whether CartLane checkout enhancements are enabled.', 'cartlane' ),
                'type'        => 'boolean',
                'context'     => $readonly,
                'readonly'    => true,
            ],
            'trustBadges' => [
                'description' => cartlane_i18n_text( 'CartLane checkout trust signals.', 'cartlane' ),
                'type'        => 'array',
                'context'     => $readonly,
                'readonly'    => true,
                'items'       => $object_items,
            ],
            'countdown' => [
                'description'          => cartlane_i18n_text( 'CartLane checkout countdown configuration.', 'cartlane' ),
                'type'                 => 'object',
                'context'              => $readonly,
                'readonly'             => true,
                'additionalProperties' => true,
            ],
            'stockScarcity' => [
                'description' => cartlane_i18n_text( 'Low stock messages for products in the current cart.', 'cartlane' ),
                'type'        => 'array',
                'context'     => $readonly,
                'readonly'    => true,
                'items'       => $object_items,
            ],
            'bumps' => [
                'description' => cartlane_i18n_text( 'Eligible CartLane order bump offers.', 'cartlane' ),
                'type'        => 'array',
                'context'     => $readonly,
                'readonly'    => true,
                'items'       => $object_items,
            ],
            'checkoutAddons' => [
                'description' => cartlane_i18n_text( 'Eligible CartLane checkout add-on offers.', 'cartlane' ),
                'type'        => 'array',
                'context'     => $readonly,
                'readonly'    => true,
                'items'       => $object_items,
            ],
            'i18n' => [
                'description'          => cartlane_i18n_text( 'Translated CartLane checkout interface strings.', 'cartlane' ),
                'type'                 => 'object',
                'context'              => $readonly,
                'readonly'             => true,
                'additionalProperties' => [ 'type' => 'string' ],
            ],
        ];
    }

    public function register_action( string $action, callable $callback ): void {
        $action = sanitize_key( $action );
        if ( '' !== $action ) {
            $this->actions[ $action ] = $callback;
        }
    }

    public function register_provider( string $key, callable $callback ): void {
        $key = preg_replace( '/[^A-Za-z0-9_-]/', '', $key ) ?? '';
        if ( '' !== $key ) {
            $this->providers[ $key ] = $callback;
        }
    }

    public function data(): array {
        $data = ( new Blocks_Context() )->data();

        foreach ( $this->providers as $key => $provider ) {
            if ( 'checkout' === $key ) {
                continue;
            }

            $provided = $provider();
            if ( is_array( $provided ) ) {
                $data[ $key ] = $provided;
            }
        }

        return $data;
    }

    public function checkout_context(): array {
        return ( new Blocks_Context() )->data();
    }

    public function handle_cart_update( array $data ): void {
        $action = sanitize_key( (string) ( $data['action'] ?? '' ) );

        if ( '' === $action || ! isset( $this->actions[ $action ] ) ) {
            $this->throw_route_exception(
                'cartlane_invalid_action',
                cartlane_i18n_text( 'Invalid CartLane checkout action.', 'cartlane' ),
                400
            );
        }

        $result = ( $this->actions[ $action ] )( $data );
        if ( is_wp_error( $result ) ) {
            $error_data = $result->get_error_data();
            $status = is_array( $error_data ) ? (int) ( $error_data['status'] ?? 400 ) : 400;

            $this->throw_route_exception(
                $result->get_error_code(),
                $result->get_error_message(),
                $status
            );
        }
    }

    public function add_bump( array $data ): array|\WP_Error {
        $bump_id = absint( $data['bump_id'] ?? 0 );
        $module = new \CartLane\Modules\OrderBump\Order_Bump( false );

        return $module->add_bump_to_cart( $bump_id );
    }

    public function remove_bump( array $data ): array|\WP_Error {
        $bump_id = absint( $data['bump_id'] ?? 0 );
        $module = new \CartLane\Modules\OrderBump\Order_Bump( false );

        return $module->remove_bump_from_cart( $bump_id );
    }

    private function throw_route_exception( string $code, string $message, int $status ): void {
        $class = '\Automattic\WooCommerce\StoreApi\Exceptions\RouteException';
        if ( class_exists( $class ) ) {
            // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- Store API serializes the exception.
            throw new $class( $code, $message, $status );
        }

        // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- Fallback exception is not rendered directly.
        throw new \InvalidArgumentException( $message, $status );
    }
}
