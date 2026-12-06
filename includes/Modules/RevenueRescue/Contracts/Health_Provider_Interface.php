<?php
namespace CartLane\Modules\RevenueRescue\Contracts;

defined( 'ABSPATH' ) || exit;

interface Health_Provider_Interface {
    public function get_key(): string;

    /**
     * @param array<string,mixed> $context Free-owned health context.
     * @return array<string,mixed>
     */
    public function get_health_extension( array $context ): array;
}
