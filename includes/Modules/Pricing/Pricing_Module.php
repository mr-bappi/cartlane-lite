<?php
namespace CartLane\Modules\Pricing;

defined( 'ABSPATH' ) || exit;

final class Pricing_Module {

    private ?Pricing_Runtime $runtime = null;

    public function register(): void {
        $this->runtime = new Pricing_Runtime();
    }
}
