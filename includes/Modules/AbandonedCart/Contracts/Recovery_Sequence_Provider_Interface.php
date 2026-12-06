<?php
namespace CartLane\Modules\AbandonedCart\Contracts;

defined( 'ABSPATH' ) || exit;

interface Recovery_Sequence_Provider_Interface {
    public function get_key(): string;

    public function supports( object $cart ): bool;

    /**
     * @return array<int, array<string, mixed>>
     */
    public function resolve( object $cart, string $sequence_key = '' ): array;
}
