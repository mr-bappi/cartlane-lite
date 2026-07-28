<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Deterministic, independent what-if estimates from store-specific evidence.
 */
final class Revenue_Forecast_Engine {

    private const RANGE_SPREAD = [
        'low'    => 0.40,
        'medium' => 0.25,
        'high'   => 0.15,
    ];

    /**
     * @param array<string,mixed> $baseline       Normalized baseline.
     * @param array<string,mixed> $adjustments    Requested bounded changes.
     * @param array<string,mixed> $offer_evidence Selected append-only commercial evidence.
     * @return array<string,mixed>
     */
    public function simulate(
        array $baseline,
        array $adjustments,
        array $offer_evidence = [],
        bool $combine_requested = false
    ): array {
        $adjustments = Revenue_Forecast_Contract::normalize_adjustments( $adjustments );
        $scenarios   = [
            'checkout_conversion' => $this->checkout_conversion(
                $baseline,
                $adjustments['checkout_conversion_points']
            ),
            'order_bump_acceptance' => $this->order_bump_acceptance(
                $baseline,
                $adjustments['order_bump_acceptance_points']
            ),
            'recovery_rate' => $this->recovery_rate(
                $baseline,
                $adjustments['recovery_rate_points']
            ),
            'average_order_value' => $this->average_order_value(
                $baseline,
                $adjustments['aov_percent']
            ),
            'offer_coverage' => $this->offer_coverage(
                $baseline,
                $adjustments['offer_coverage_percent'],
                $offer_evidence
            ),
        ];

        $summary = [
            'total'      => count( $scenarios ),
            'ready'      => 0,
            'collecting' => 0,
            'unchanged'  => 0,
        ];

        foreach ( $scenarios as $scenario ) {
            $status = (string) ( $scenario['status'] ?? 'collecting' );
            if ( isset( $summary[ $status ] ) ) {
                ++$summary[ $status ];
            }
        }

        return [
            'scenarios'   => $scenarios,
            'summary'     => $summary,
            'aggregation' => ( new Revenue_Forecast_Aggregation_Policy() )->evaluate(
                $scenarios,
                (float) ( $baseline['store_revenue'] ?? 0 ),
                $combine_requested
            ),
        ];
    }

    /**
     * @param array<string,mixed> $baseline Normalized baseline.
     * @return array<string,mixed>
     */
    private function checkout_conversion( array $baseline, float $adjustment ): array {
        $sessions      = (int) ( $baseline['checkout_sessions'] ?? 0 );
        $orders        = (int) ( $baseline['checkout_orders'] ?? 0 );
        $aov           = (float) ( $baseline['checkout_average_order_value'] ?? 0 );
        $rate          = (float) ( $baseline['conversion_rate'] ?? 0 );
        $cohort_status = sanitize_key( (string) ( $baseline['checkout_conversion_status'] ?? 'collecting' ) );
        $ready         = 'complete' === $cohort_status && $sessions >= 100 && $orders >= 10 && $aov > 0.0;
        $confidence    = $this->checkout_confidence( $sessions, $orders );
        $target        = round( max( 0.0, min( 100.0, $rate + $adjustment ) ), 1 );
        $applied       = round( $target - $rate, 1 );
        $delta         = ( $sessions * ( $applied / 100 ) ) * $aov;

        $scenario = $this->scenario(
            'checkout_conversion',
            'percentage_points',
            $rate,
            $applied,
            $target,
            $ready,
            $confidence,
            $delta,
            (float) ( $baseline['store_revenue'] ?? 0 ),
            [
                'sample_size'      => $sessions,
                'orders'           => $orders,
                'value_basis'      => round( $aov, 2 ),
                'cohort_status'    => $cohort_status,
                'unmatched_orders' => absint( $baseline['checkout_unmatched_orders'] ?? 0 ),
            ],
            'checkout_sessions_x_conversion_delta_x_aov',
            $this->aggregation_contract( 'store_order_revenue', 'checkout_conversion', false )
        );

        if ( 'incomplete' === $cohort_status ) {
            $scenario['reason_code'] = 'checkout_tracking_incomplete';
        }

        return $scenario;
    }

    /**
     * @param array<string,mixed> $baseline Normalized baseline.
     * @return array<string,mixed>
     */
    private function order_bump_acceptance( array $baseline, float $adjustment ): array {
        $impressions      = (int) ( $baseline['bump_impressions'] ?? 0 );
        $accepted         = (int) ( $baseline['bump_accepted'] ?? 0 );
        $revenue          = (float) ( $baseline['bump_revenue'] ?? 0 );
        $rate             = (float) ( $baseline['bump_acceptance_rate'] ?? 0 );
        $ready            = $impressions >= 100 && $accepted >= 5 && $revenue > 0.0;
        $confidence       = $this->offer_confidence( $impressions, $accepted );
        $target           = round( max( 0.0, min( 100.0, $rate + $adjustment ) ), 1 );
        $applied          = round( $target - $rate, 1 );
        $value_per_accept = $accepted > 0 ? $revenue / $accepted : 0.0;
        $delta            = ( $impressions * ( $applied / 100 ) ) * $value_per_accept;

        return $this->scenario(
            'order_bump_acceptance',
            'percentage_points',
            $rate,
            $applied,
            $target,
            $ready,
            $confidence,
            $delta,
            (float) ( $baseline['store_revenue'] ?? 0 ),
            [
                'sample_size' => $impressions,
                'accepts'     => $accepted,
                'value_basis' => round( $value_per_accept, 2 ),
            ],
            'bump_impressions_x_acceptance_delta_x_revenue_per_accept',
            $this->aggregation_contract( 'offer_revenue', 'order_bump_revenue', false )
        );
    }

    /**
     * @param array<string,mixed> $baseline Normalized baseline.
     * @return array<string,mixed>
     */
    private function recovery_rate( array $baseline, float $adjustment ): array {
        $abandoned          = (int) ( $baseline['abandoned_carts'] ?? 0 );
        $recovered          = (int) ( $baseline['recovered_carts'] ?? 0 );
        $revenue            = (float) ( $baseline['recovered_revenue'] ?? 0 );
        $rate               = (float) ( $baseline['recovery_rate'] ?? 0 );
        $ready              = $abandoned >= 20 && $recovered >= 3 && $revenue > 0.0;
        $confidence         = $this->recovery_confidence( $abandoned, $recovered );
        $target             = round( max( 0.0, min( 100.0, $rate + $adjustment ) ), 1 );
        $applied            = round( $target - $rate, 1 );
        $value_per_recovery = $recovered > 0 ? $revenue / $recovered : 0.0;
        $delta              = ( $abandoned * ( $applied / 100 ) ) * $value_per_recovery;

        return $this->scenario(
            'recovery_rate',
            'percentage_points',
            $rate,
            $applied,
            $target,
            $ready,
            $confidence,
            $delta,
            (float) ( $baseline['store_revenue'] ?? 0 ),
            [
                'sample_size' => $abandoned,
                'recoveries'  => $recovered,
                'value_basis' => round( $value_per_recovery, 2 ),
            ],
            'abandoned_carts_x_recovery_delta_x_recovered_value',
            $this->aggregation_contract( 'recovered_order_revenue', 'recovery_revenue', false )
        );
    }

    /**
     * @param array<string,mixed> $baseline Normalized baseline.
     * @return array<string,mixed>
     */
    private function average_order_value( array $baseline, float $adjustment ): array {
        $orders     = (int) ( $baseline['orders'] ?? 0 );
        $aov        = (float) ( $baseline['average_order_value'] ?? 0 );
        $revenue    = (float) ( $baseline['store_revenue'] ?? 0 );
        $ready      = $orders >= 10 && $aov > 0.0 && $revenue > 0.0;
        $confidence = $this->aov_confidence( $orders );
        $target     = round( max( 0.0, $aov * ( 1 + ( $adjustment / 100 ) ) ), 2 );
        $delta      = $revenue * ( $adjustment / 100 );

        return $this->scenario(
            'average_order_value',
            'percent',
            $aov,
            $adjustment,
            $target,
            $ready,
            $confidence,
            $delta,
            (float) ( $baseline['store_revenue'] ?? 0 ),
            [
                'sample_size' => $orders,
                'orders'      => $orders,
                'value_basis' => round( $revenue, 2 ),
            ],
            'observed_revenue_x_aov_percent_delta',
            $this->aggregation_contract( 'store_order_revenue', 'average_order_value', false )
        );
    }

    /**
     * @param array<string,mixed> $baseline Normalized baseline.
     * @param array<string,mixed> $evidence Selected commercial evidence.
     * @return array<string,mixed>
     */
    private function offer_coverage( array $baseline, float $adjustment, array $evidence ): array {
        $sample_size         = absint( $evidence['sample_size'] ?? 0 );
        $eligible_population = absint( $evidence['eligible_population'] ?? 0 );
        $accepted            = absint( $evidence['accepted_conversions'] ?? 0 );
        $coverage            = (float) ( $evidence['baseline_value'] ?? 0 );
        $conversion_rate     = (float) ( $evidence['conversion_rate'] ?? 0 );
        $value_per_conversion = (float) ( $evidence['value_per_conversion'] ?? 0 );
        $confidence          = sanitize_key( (string) ( $evidence['confidence'] ?? 'none' ) );
        $ready               = $sample_size >= 100
            && $eligible_population >= 100
            && $accepted >= 5
            && $conversion_rate > 0.0
            && $value_per_conversion > 0.0
            && in_array( $confidence, [ 'low', 'medium', 'high' ], true );
        $target              = round( max( 0.0, min( 100.0, $coverage * ( 1 + ( $adjustment / 100 ) ) ) ), 1 );
        $coverage_delta      = round( $target - $coverage, 1 );
        $additional_exposure = $eligible_population * ( $coverage_delta / 100 );
        $delta               = $additional_exposure * ( $conversion_rate / 100 ) * $value_per_conversion;

        return $this->scenario(
            'offer_coverage',
            'percent',
            $coverage,
            $adjustment,
            $target,
            $ready,
            $confidence,
            $delta,
            (float) ( $baseline['store_revenue'] ?? 0 ),
            [
                'sample_size'          => $sample_size,
                'eligible_population'  => $eligible_population,
                'accepts'              => $accepted,
                'conversion_rate'      => round( $conversion_rate, 1 ),
                'value_basis'          => round( $value_per_conversion, 2 ),
                'provider_key'         => sanitize_key( (string) ( $evidence['provider_key'] ?? '' ) ),
                'source_key'           => sanitize_key( (string) ( $evidence['source_key'] ?? '' ) ),
                'action_url'           => sanitize_text_field( (string) ( $evidence['action_url'] ?? '/analytics' ) ),
            ],
            'eligible_population_x_coverage_delta_x_conversion_rate_x_value',
            $this->aggregation_contract(
                sanitize_key( (string) ( $evidence['overlap_group'] ?? 'offer_revenue' ) ),
                sanitize_key( (string) ( $evidence['attribution_scope'] ?? 'commercial_offer_revenue' ) ),
                true === ( $evidence['non_overlapping'] ?? false )
            )
        );
    }

    /**
     * @param array<string,mixed> $evidence Evidence details.
     * @param array<string,mixed> $aggregation Aggregation eligibility.
     * @return array<string,mixed>
     */
    private function scenario(
        string $key,
        string $unit,
        float $baseline_value,
        float $adjustment,
        float $target_value,
        bool $ready,
        string $confidence,
        float $base_change,
        float $baseline_revenue,
        array $evidence,
        string $method_code,
        array $aggregation
    ): array {
        $status = $ready ? ( 0.0 === $adjustment ? 'unchanged' : 'ready' ) : 'collecting';
        $range  = $ready ? $this->range( $base_change, $confidence ) : null;

        return [
            'key'            => $key,
            'status'         => $status,
            'confidence'     => $ready ? $confidence : 'none',
            'unit'           => $unit,
            'baseline_value' => round( $baseline_value, 2 ),
            'adjustment'     => round( $adjustment, 1 ),
            'target_value'   => round( $target_value, 2 ),
            'estimate'       => null === $range
                ? null
                : [
                    'change'            => $range,
                    'projected_revenue' => $this->projected_revenue( $baseline_revenue, $range ),
                    'method_code'       => $method_code,
                    'independent'       => true,
                    'guaranteed'        => false,
                    'causation'         => 'not_claimed',
                ],
            'evidence'       => $evidence,
            'aggregation'    => $aggregation,
            'reason_code'    => $ready ? 'store_evidence_available' : 'insufficient_store_evidence',
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function aggregation_contract( string $overlap_group, string $attribution_scope, bool $eligible ): array {
        return [
            'eligible'          => $eligible,
            'non_overlapping'   => $eligible,
            'overlap_group'     => sanitize_key( $overlap_group ),
            'attribution_scope' => sanitize_key( $attribution_scope ),
        ];
    }

    /**
     * @return array<string,float>
     */
    private function range( float $base_change, string $confidence ): array {
        $spread = self::RANGE_SPREAD[ $confidence ] ?? self::RANGE_SPREAD['low'];
        $first  = $base_change * ( 1 - $spread );
        $second = $base_change * ( 1 + $spread );

        return [
            'low'  => round( min( $first, $second ), 2 ),
            'base' => round( $base_change, 2 ),
            'high' => round( max( $first, $second ), 2 ),
        ];
    }

    /**
     * @param array<string,float> $change Independent change range.
     * @return array<string,float>
     */
    private function projected_revenue( float $baseline_revenue, array $change ): array {
        return [
            'low'  => round( max( 0.0, $baseline_revenue + $change['low'] ), 2 ),
            'base' => round( max( 0.0, $baseline_revenue + $change['base'] ), 2 ),
            'high' => round( max( 0.0, $baseline_revenue + $change['high'] ), 2 ),
        ];
    }

    private function checkout_confidence( int $sessions, int $orders ): string {
        if ( $sessions >= 1000 && $orders >= 100 ) {
            return 'high';
        }
        if ( $sessions >= 300 && $orders >= 30 ) {
            return 'medium';
        }
        return $sessions >= 100 && $orders >= 10 ? 'low' : 'none';
    }

    private function offer_confidence( int $impressions, int $accepts ): string {
        if ( $impressions >= 1000 && $accepts >= 50 ) {
            return 'high';
        }
        if ( $impressions >= 300 && $accepts >= 15 ) {
            return 'medium';
        }
        return $impressions >= 100 && $accepts >= 5 ? 'low' : 'none';
    }

    private function recovery_confidence( int $abandoned, int $recovered ): string {
        if ( $abandoned >= 200 && $recovered >= 20 ) {
            return 'high';
        }
        if ( $abandoned >= 75 && $recovered >= 8 ) {
            return 'medium';
        }
        return $abandoned >= 20 && $recovered >= 3 ? 'low' : 'none';
    }

    private function aov_confidence( int $orders ): string {
        if ( $orders >= 100 ) {
            return 'high';
        }
        if ( $orders >= 30 ) {
            return 'medium';
        }
        return $orders >= 10 ? 'low' : 'none';
    }
}
