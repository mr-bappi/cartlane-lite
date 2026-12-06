<?php
namespace CartLane\Modules\AbandonedCart\Providers;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Coupon_Provider_Interface;

defined( 'ABSPATH' ) || exit;

final class Free_Coupon_Provider implements Recovery_Coupon_Provider_Interface {
    public function get_key(): string {
        return 'free';
    }

    public function supports( object $cart, array $step ): bool {
        $provider = sanitize_key( (string) ( $step['provider_key'] ?? 'free' ) );
        $strategy = sanitize_key( (string) ( $step['coupon_strategy'] ?? 'free_setting' ) );

        return 'free' === $provider || in_array( $strategy, [ '', 'free_setting' ], true );
    }

    public function resolve( object $cart, array $step ): array {
        $position = max( 1, min( 3, absint( $step['position'] ?? 1 ) ) );

        return [
            'code'       => sanitize_text_field( (string) get_option( "cartlane_abandon_coupon_{$position}", '' ) ),
            'strategy'   => 'free_setting',
            'expires_at' => '',
            'required'   => false,
            'error'      => '',
        ];
    }
}
