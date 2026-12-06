<?php
namespace CartLane\Modules\RevenueRescue;

use CartLane\Modules\RevenueRescue\Contracts\Health_Provider_Interface;

defined( 'ABSPATH' ) || exit;

final class Health_Registry {
    private static ?self $instance = null;

    /** @var array<string,Health_Provider_Interface> */
    private array $providers = [];

    public static function instance(): self {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function register_provider( Health_Provider_Interface $provider ): bool {
        $key = sanitize_key( $provider->get_key() );
        if ( '' === $key || isset( $this->providers[ $key ] ) ) {
            return false;
        }
        $this->providers[ $key ] = $provider;
        return true;
    }

    /**
     * @param array<string,mixed> $context
     * @return array<int,array<string,mixed>>
     */
    public function extensions( array $context ): array {
        $extensions = [];
        foreach ( $this->providers as $key => $provider ) {
            try {
                $extension = $provider->get_health_extension( $context );
            } catch ( \Throwable $exception ) {
                $extension = [ 'key' => $key, 'checks' => [], 'actions' => [], 'capabilities' => [] ];
            }
            if ( ! is_array( $extension ) ) {
                continue;
            }
            $extension['key'] = sanitize_key( (string) ( $extension['key'] ?? $key ) );
            $extensions[] = $extension;
        }
        return $extensions;
    }
}
