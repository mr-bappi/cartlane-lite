<?php
namespace CartLane\Modules\AbandonedCart\Contracts;

defined( 'ABSPATH' ) || exit;

interface Recovery_Event_Sink_Interface {
    public function get_key(): string;

    public function record( string $event_type, array $context ): void;
}
