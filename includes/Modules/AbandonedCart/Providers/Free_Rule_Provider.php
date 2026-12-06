<?php
namespace CartLane\Modules\AbandonedCart\Providers;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Rule_Provider_Interface;

defined( 'ABSPATH' ) || exit;

final class Free_Rule_Provider implements Recovery_Rule_Provider_Interface {
    public function get_key(): string {
        return 'free';
    }

    public function supports( object $cart, array $step ): bool {
        return true;
    }

    public function evaluate( object $cart, array $step ): bool|\WP_Error {
        return true;
    }
}
