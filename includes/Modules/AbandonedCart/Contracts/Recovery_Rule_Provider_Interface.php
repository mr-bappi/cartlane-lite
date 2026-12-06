<?php
namespace CartLane\Modules\AbandonedCart\Contracts;

defined( 'ABSPATH' ) || exit;

interface Recovery_Rule_Provider_Interface {
    public function get_key(): string;

    public function supports( object $cart, array $step ): bool;

    public function evaluate( object $cart, array $step ): bool|\WP_Error;
}
