<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Allows combined forecasts only when adjusted scenarios prove distinct attribution.
 */
final class Revenue_Forecast_Aggregation_Policy {

    public const POLICY_VERSION = '1.0';

    /**
     * @param array<string,array<string,mixed>> $scenarios Finalized independent scenarios.
     * @return array<string,mixed>
     */
    public function evaluate( array $scenarios, float $baseline_revenue, bool $requested ): array {
        if ( ! $requested ) {
            return $this->blocked( 'not_requested', 'merchant_did_not_request_combination', [] );
        }

        $adjusted = array_filter(
            $scenarios,
            static fn( array $scenario ): bool => 0.0 !== (float) ( $scenario['adjustment'] ?? 0 )
        );

        if ( count( $adjusted ) < 2 ) {
            return $this->blocked( 'not_aggregated', 'requires_two_adjusted_scenarios', array_keys( $adjusted ) );
        }

        $groups = [];
        $ranges = [];

        foreach ( $adjusted as $key => $scenario ) {
            $aggregation = is_array( $scenario['aggregation'] ?? null ) ? $scenario['aggregation'] : [];
            $estimate    = is_array( $scenario['estimate'] ?? null ) ? $scenario['estimate'] : [];
            $change      = is_array( $estimate['change'] ?? null ) ? $estimate['change'] : [];
            $group       = sanitize_key( (string) ( $aggregation['overlap_group'] ?? '' ) );

            if ( 'ready' !== (string) ( $scenario['status'] ?? '' ) || [] === $change ) {
                return $this->blocked( 'blocked', 'insufficient_scenario_evidence', array_keys( $adjusted ) );
            }

            if ( empty( $aggregation['eligible'] ) || empty( $aggregation['non_overlapping'] ) || '' === $group ) {
                return $this->blocked( 'blocked', 'attribution_not_proven_distinct', array_keys( $adjusted ) );
            }

            if ( isset( $groups[ $group ] ) ) {
                return $this->blocked( 'blocked', 'overlap_group_conflict', array_keys( $adjusted ) );
            }

            $groups[ $group ] = true;
            $ranges[]         = $change;
        }

        $combined = [ 'low' => 0.0, 'base' => 0.0, 'high' => 0.0 ];
        foreach ( $ranges as $range ) {
            foreach ( array_keys( $combined ) as $key ) {
                $combined[ $key ] += (float) ( $range[ $key ] ?? 0 );
            }
        }

        foreach ( $combined as $key => $value ) {
            $combined[ $key ] = round( $value, 2 );
        }

        return [
            'policy_version' => self::POLICY_VERSION,
            'status'         => 'aggregated',
            'reason_code'    => 'distinct_attribution_scopes_verified',
            'requested'      => true,
            'scenario_keys'  => array_keys( $adjusted ),
            'combined'       => [
                'change'            => $combined,
                'projected_revenue' => [
                    'low'  => round( max( 0.0, $baseline_revenue + $combined['low'] ), 2 ),
                    'base' => round( max( 0.0, $baseline_revenue + $combined['base'] ), 2 ),
                    'high' => round( max( 0.0, $baseline_revenue + $combined['high'] ), 2 ),
                ],
                'guaranteed'        => false,
                'causation'         => 'not_claimed',
            ],
        ];
    }

    /**
     * @param array<int,string> $scenario_keys Adjusted scenario keys.
     * @return array<string,mixed>
     */
    private function blocked( string $status, string $reason_code, array $scenario_keys ): array {
        return [
            'policy_version' => self::POLICY_VERSION,
            'status'         => $status,
            'reason_code'    => $reason_code,
            'requested'      => 'not_requested' !== $status,
            'scenario_keys'  => $scenario_keys,
            'combined'       => null,
        ];
    }
}
