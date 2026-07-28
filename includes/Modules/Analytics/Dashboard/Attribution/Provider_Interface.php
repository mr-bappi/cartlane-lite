<?php
namespace CartLane\Modules\Analytics\Dashboard\Attribution;

defined( 'ABSPATH' ) || exit;

interface Provider_Interface {

    public function get_key(): string;

    /**
     * @param array<string,mixed> $period Dashboard period window.
     * @return array<string,mixed>
     */
    public function get_contribution( array $period ): array;
}
