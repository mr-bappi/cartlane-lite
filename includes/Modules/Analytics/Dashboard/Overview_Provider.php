<?php
namespace CartLane\Modules\Analytics\Dashboard;

use CartLane\Core\Onboarding_Provider;
use CartLane\Modules\Analytics\Core\Query;
use CartLane\Modules\Analytics\Dashboard\Attribution\Registry;
use CartLane\Modules\Analytics\Dashboard\Insights\Adapter;
use CartLane\Modules\Analytics\Dashboard\Series\Revenue_Provider;
use CartLane\Modules\RevenueRescue\Health_Orchestrator;
use CartLane\Modules\Orders\Orders_Summary_Provider;

defined( 'ABSPATH' ) || exit;

/**
 * Builds the merchant-safe Dashboard V2 overview payload.
 */
final class Overview_Provider {

    public const SCHEMA_VERSION = '1.0';

    /**
     * @param array<string,mixed>|null $comparison         Preloaded comparison payload for tests or orchestration.
     * @param array<string,mixed>|null $attribution        Preloaded attribution payload for tests or orchestration.
     * @param array<string,mixed>|null $insights           Preloaded insight payload for tests or orchestration.
     * @param array<string,mixed>|null $revenue_series     Preloaded revenue-series payload for tests or orchestration.
     * @param array<string,mixed>|null $activation_journey Preloaded onboarding payload for tests or orchestration.
     * @param array<string,mixed>|null $orders_summary     Preloaded orders summary for tests or orchestration.
     * @return array<string,mixed>
     */
    public function get(
        int $days = 7,
        ?array $comparison = null,
        ?array $attribution = null,
        ?array $insights = null,
        ?array $revenue_series = null,
        ?array $activation_journey = null,
        ?array $orders_summary = null
    ): array {
        $comparison         = $comparison ?? ( new Query() )->get_overview_comparison( $days );
        $period             = is_array( $comparison['period'] ?? null ) ? $comparison['period'] : [];
        $current            = is_array( $comparison['current'] ?? null ) ? $comparison['current'] : [];
        $metrics            = is_array( $comparison['metrics'] ?? null ) ? $comparison['metrics'] : [];
        $attribution        = $attribution ?? ( new Registry() )->get( $period );
        $insights           = $insights ?? ( new Adapter() )->get( $current, $days );
        $revenue_series     = $revenue_series ?? ( new Revenue_Provider() )->get( $period, $comparison );
        $activation_journey = $activation_journey ?? ( new Onboarding_Provider() )->get_activation_journey();
        $orders_summary     = $orders_summary ?? ( new Orders_Summary_Provider() )->get();

        $metric_builder  = new Metric_Builder();
        $section_builder = new Section_Builder();
        $health_builder  = new Health_Builder();

        return [
            'schema_version'     => self::SCHEMA_VERSION,
            'period'             => $section_builder->period( $period ),
            'data_coverage'      => $section_builder->data_coverage( $period, $current ),
            'primary_metrics'    => $metric_builder->primary( $metrics, $current, $attribution ),
            'supporting_metrics' => $metric_builder->supporting( $metrics, $current ),
            'revenue_series'     => $revenue_series,
            'attribution'        => $attribution,
            'checkout_journey'   => $section_builder->checkout_journey( $current ),
            'cartlane_results'   => $section_builder->cartlane_results( $current ),
            'attention_items'    => $section_builder->insight_group( $insights, 'attention_items' ),
            'recent_outcomes'    => $section_builder->insight_group( $insights, 'recent_outcomes' ),
            'system_health'      => $health_builder->system_health( $current ),
            'setup_state'        => $health_builder->setup_state( $current ),
            'activation_journey' => $activation_journey,
            'orders_summary'     => $orders_summary,
            'revenue_rescue'     => ( new Health_Orchestrator() )->get( $current ),
        ];
    }
}
