<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Validates append-only commercial evidence for the Free-owned forecast engine.
 */
final class Revenue_Forecast_Evidence_Registry {

    public const SCHEMA_VERSION = '1.0';

    private const MAX_INPUTS = 12;

    /**
     * @param array<string,mixed> $baseline Normalized Free baseline.
     * @return array<string,mixed>
     */
    public function collect( int $days, array $baseline ): array {
        $days       = Revenue_Forecast_Contract::supports_period( $days ) ? $days : 30;
        $candidates = apply_filters(
            'cartlane_analytics_revenue_forecast_inputs',
            [],
            $days,
            $baseline
        );
        $candidates = is_array( $candidates ) ? array_slice( $candidates, 0, self::MAX_INPUTS * 3 ) : [];
        $items      = [];
        $seen       = [];
        $rejected   = 0;

        foreach ( $candidates as $candidate ) {
            $item = $this->normalize( $candidate, $days );
            if ( null === $item ) {
                ++$rejected;
                continue;
            }

            $identity = $item['provider_key'] . ':' . $item['input_key'];
            if ( isset( $seen[ $identity ] ) ) {
                ++$rejected;
                continue;
            }

            $seen[ $identity ] = true;
            $items[]           = $item;
            if ( count( $items ) >= self::MAX_INPUTS ) {
                break;
            }
        }

        usort(
            $items,
            static function( array $left, array $right ): int {
                $confidence = [ 'none' => 0, 'low' => 1, 'medium' => 2, 'high' => 3 ];
                $comparison = ( $confidence[ $right['confidence'] ] ?? 0 )
                    <=> ( $confidence[ $left['confidence'] ] ?? 0 );

                return 0 !== $comparison
                    ? $comparison
                    : (int) $right['sample_size'] <=> (int) $left['sample_size'];
            }
        );

        $selected = null;
        foreach ( $items as $item ) {
            if ( 'offer_coverage' === $item['lever'] ) {
                $selected = $item;
                break;
            }
        }

        return [
            'schema_version' => self::SCHEMA_VERSION,
            'status'         => [] === $items ? 'empty' : 'available',
            'items'          => $items,
            'selected'       => $selected,
            'summary'        => [
                'accepted' => count( $items ),
                'rejected' => $rejected,
                'limit'    => self::MAX_INPUTS,
            ],
            'policy'         => [
                'append_only'             => true,
                'free_final_composition'  => true,
                'provider_replacement'    => false,
                'customer_level_evidence' => false,
            ],
        ];
    }

    /**
     * @return array<string,mixed>|null
     */
    private function normalize( mixed $candidate, int $days ): ?array {
        if ( ! is_array( $candidate ) ) {
            return null;
        }

        $contract_version = sanitize_text_field( (string) ( $candidate['contract_version'] ?? '' ) );
        $provider_key     = sanitize_key( (string) ( $candidate['provider_key'] ?? '' ) );
        $input_key        = sanitize_key( (string) ( $candidate['input_key'] ?? '' ) );
        $lever            = sanitize_key( (string) ( $candidate['lever'] ?? '' ) );
        $unit             = sanitize_key( (string) ( $candidate['unit'] ?? '' ) );
        $confidence       = sanitize_key( (string) ( $candidate['confidence'] ?? '' ) );
        $window_days      = absint( $candidate['window_days'] ?? 0 );
        $attribution      = sanitize_key( (string) ( $candidate['attribution_scope'] ?? '' ) );
        $overlap_group    = sanitize_key( (string) ( $candidate['overlap_group'] ?? '' ) );
        $source_key       = sanitize_key( (string) ( $candidate['source_key'] ?? '' ) );
        $action_url       = $this->action_url( $candidate['action_url'] ?? '' );

        if ( self::SCHEMA_VERSION !== $contract_version
            || 1 !== preg_match( '/^cartlane_pro_[a-z0-9_-]+$/', $provider_key )
            || '' === $input_key
            || 'offer_coverage' !== $lever
            || 'percent' !== $unit
            || $days !== $window_days
            || ! in_array( $confidence, [ 'none', 'low', 'medium', 'high' ], true )
            || '' === $attribution
            || '' === $overlap_group
            || '' === $source_key ) {
            return null;
        }

        $sample_size          = max( 0, absint( $candidate['sample_size'] ?? 0 ) );
        $eligible_population  = max( 0, absint( $candidate['eligible_population'] ?? 0 ) );
        $accepted_conversions = max( 0, absint( $candidate['accepted_conversions'] ?? 0 ) );
        $attributed_orders    = max( 0, absint( $candidate['attributed_orders'] ?? 0 ) );
        $baseline_value       = $this->rate( $candidate['baseline_value'] ?? 0 );
        $conversion_rate      = $this->rate( $candidate['conversion_rate'] ?? 0 );
        $value_per_conversion = $this->money( $candidate['value_per_conversion'] ?? 0 );
        $attributed_revenue   = $this->money( $candidate['attributed_revenue'] ?? 0 );

        if ( $sample_size < $accepted_conversions || $eligible_population < 1 ) {
            return null;
        }

        return [
            'contract_version'    => self::SCHEMA_VERSION,
            'provider_key'        => $provider_key,
            'input_key'           => $input_key,
            'lever'               => $lever,
            'unit'                => $unit,
            'window_days'         => $days,
            'confidence'          => $confidence,
            'sample_size'         => $sample_size,
            'eligible_population' => $eligible_population,
            'accepted_conversions' => $accepted_conversions,
            'attributed_orders'   => $attributed_orders,
            'baseline_value'      => $baseline_value,
            'conversion_rate'     => $conversion_rate,
            'value_per_conversion' => $value_per_conversion,
            'attributed_revenue'  => $attributed_revenue,
            'attribution_scope'   => $attribution,
            'overlap_group'       => $overlap_group,
            'non_overlapping'     => true === ( $candidate['non_overlapping'] ?? false ),
            'source_key'          => $source_key,
            'action_url'          => $action_url,
        ];
    }

    private function rate( mixed $value ): float {
        return round( max( 0.0, min( 100.0, (float) $value ) ), 1 );
    }

    private function money( mixed $value ): float {
        return round( max( 0.0, (float) $value ), 2 );
    }

    private function action_url( mixed $value ): string {
        $url = sanitize_text_field( (string) $value );
        if ( '' === $url || '/' !== $url[0] || str_contains( $url, '://' ) ) {
            return '/analytics';
        }

        return $url;
    }
}
