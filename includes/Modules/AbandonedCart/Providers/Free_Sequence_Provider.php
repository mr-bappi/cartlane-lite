<?php
namespace CartLane\Modules\AbandonedCart\Providers;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Sequence_Provider_Interface;

defined( 'ABSPATH' ) || exit;

final class Free_Sequence_Provider implements Recovery_Sequence_Provider_Interface {
    public function get_key(): string {
        return 'free';
    }

    public function supports( object $cart ): bool {
        return true;
    }

    public function resolve( object $cart, string $sequence_key = '' ): array {
        if ( '' !== $sequence_key && 'free-default' !== sanitize_key( $sequence_key ) ) {
            return [];
        }

        $defaults = [ 1 => 60, 2 => 1440, 3 => 4320 ];
        $steps    = [];

        foreach ( $defaults as $position => $fallback_delay ) {
            $steps[] = [
                'position'       => $position,
                'step_order'     => $position,
                'provider_key'   => $this->get_key(),
                'sequence_key'   => 'free-default',
                'campaign_id'    => 0,
                'step_id'        => 0,
                'delay_minutes'  => max( 0, (int) get_option( "cartlane_abandon_email_{$position}_delay", $fallback_delay ) ),
                'coupon_strategy' => 'free_setting',
            ];
        }

        return $steps;
    }
}
