<?php
namespace CartLane\Modules\AbandonedCart;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Rule_Provider_Interface;
use CartLane\Modules\AbandonedCart\Providers\Free_Rule_Provider;

defined( 'ABSPATH' ) || exit;

final class Recovery_Rule_Registry {
    private static ?self $instance = null;

    /**
     * @var array<string, array{provider:Recovery_Rule_Provider_Interface,priority:int}>
     */
    private array $providers = [];

    public static function instance(): self {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    public function register_provider( Recovery_Rule_Provider_Interface $provider, int $priority = 10 ): void {
        $key = sanitize_key( $provider->get_key() );
        if ( '' === $key ) {
            return;
        }

        $this->providers[ $key ] = [ 'provider' => $provider, 'priority' => $priority ];
        $this->sort_providers();
    }

    public function evaluate( object $cart, array $step ): bool|\WP_Error {
        foreach ( $this->providers as $entry ) {
            $provider = $entry['provider'];
            if ( ! $provider->supports( $cart, $step ) ) {
                continue;
            }

            return $provider->evaluate( $cart, $step );
        }

        return true;
    }

    private function __construct() {
        $this->register_provider( new Free_Rule_Provider(), -1000 );
    }

    private function sort_providers(): void {
        uksort(
            $this->providers,
            function ( string $left, string $right ): int {
                $priority_compare = $this->providers[ $right ]['priority'] <=> $this->providers[ $left ]['priority'];
                return 0 !== $priority_compare ? $priority_compare : strcmp( $left, $right );
            }
        );
    }
}
