<?php
namespace CartLane\Modules\AbandonedCart;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Coupon_Provider_Interface;
use CartLane\Modules\AbandonedCart\Providers\Free_Coupon_Provider;

defined( 'ABSPATH' ) || exit;

final class Recovery_Coupon_Registry {
    private static ?self $instance = null;

    /**
     * @var array<string, array{provider:Recovery_Coupon_Provider_Interface,priority:int}>
     */
    private array $providers = [];

    public static function instance(): self {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    public function register_provider( Recovery_Coupon_Provider_Interface $provider, int $priority = 10 ): void {
        $key = sanitize_key( $provider->get_key() );
        if ( '' === $key ) {
            return;
        }

        $this->providers[ $key ] = [ 'provider' => $provider, 'priority' => $priority ];
        $this->sort_providers();
    }

    /**
     * @return array{code:string,strategy:string,expires_at:string,required:bool,error:string}
     */
    public function resolve( object $cart, array $step ): array {
        foreach ( $this->providers as $entry ) {
            $provider = $entry['provider'];
            if ( ! $provider->supports( $cart, $step ) ) {
                continue;
            }

            $coupon = $provider->resolve( $cart, $step );
            return [
                'code'       => sanitize_text_field( (string) ( $coupon['code'] ?? '' ) ),
                'strategy'   => sanitize_key( (string) ( $coupon['strategy'] ?? 'none' ) ),
                'expires_at' => sanitize_text_field( (string) ( $coupon['expires_at'] ?? '' ) ),
                'required'   => ! empty( $coupon['required'] ),
                'error'      => sanitize_key( (string) ( $coupon['error'] ?? '' ) ),
            ];
        }

        return [ 'code' => '', 'strategy' => 'none', 'expires_at' => '', 'required' => false, 'error' => '' ];
    }

    private function __construct() {
        $this->register_provider( new Free_Coupon_Provider(), -1000 );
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
