<?php
namespace CartLane\Modules\Funnel;

defined( 'ABSPATH' ) || exit;

final class Funnel_Module {
    public function register(): void {
        new Funnel_Runtime();
    }
}
