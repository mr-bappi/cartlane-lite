<?php
namespace CartLane\Modules\AbandonedCart\Contracts;

defined( 'ABSPATH' ) || exit;

interface Recovery_Coupon_Provider_Interface {
    public function get_key(): string;

    public function supports( object $cart, array $step ): bool;

    /**
     * @return array{code:string,strategy:string,expires_at:string,required:bool,error:string}
     */
    public function resolve( object $cart, array $step ): array;
}
