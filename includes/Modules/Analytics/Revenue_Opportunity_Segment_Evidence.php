<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Adds aggregate customer-segment evidence to opportunities without changing identity or rank.
 */
final class Revenue_Opportunity_Segment_Evidence {

    public const SCHEMA_VERSION = '1.1';

    /**
     * @param array<string,mixed> $intelligence
     * @param array<string,mixed> $segments
     *
     * @return array<string,mixed>
     */
    public function apply( array $intelligence, array $segments, string $segment_key, int $days ): array {
        $segment_key = Customer_Segment_Definitions::normalize_key( $segment_key );
        if ( '' === $segment_key ) {
            $intelligence['segment_context'] = null;
            return $intelligence;
        }

        $selection = is_array( $segments['selection'] ?? null ) ? $segments['selection'] : [];
        $trend     = is_array( $selection['trend'] ?? null ) ? $selection['trend'] : [];
        $context   = [
            'schema_version' => self::SCHEMA_VERSION,
            'key'            => $segment_key,
            'label'          => sanitize_text_field( (string) ( $selection['label'] ?? $segment_key ) ),
            'status'         => sanitize_key( (string) ( $selection['status'] ?? 'collecting' ) ),
            'days'           => min( 365, max( 1, $days ) ),
            'trend_status'    => sanitize_key( (string) ( $trend['status'] ?? 'collecting' ) ),
            'trend_direction' => sanitize_key( (string) ( $trend['direction'] ?? 'collecting' ) ),
            'privacy'        => [
                'aggregate_only'               => true,
                'small_populations_suppressed' => true,
                'customer_identity_exposed'    => false,
            ],
            'events_route'   => '/analytics/events?days='
                . min( 365, max( 1, $days ) )
                . '&segment='
                . rawurlencode( $segment_key ),
        ];

        $intelligence['segment_context'] = $context;
        if ( 'ready' !== $context['status'] ) {
            return $intelligence;
        }

        $opportunities = is_array( $intelligence['opportunities'] ?? null )
            ? $intelligence['opportunities']
            : [];
        foreach ( $opportunities as &$opportunity ) {
            if ( ! is_array( $opportunity ) ) {
                continue;
            }
            $opportunity['segment_evidence'] = $this->evidence_for_opportunity(
                $opportunity,
                $selection,
                $context
            );
        }
        unset( $opportunity );

        $intelligence['opportunities'] = $opportunities;
        return $intelligence;
    }

    /**
     * @param array<string,mixed> $opportunity
     * @param array<string,mixed> $selection
     * @param array<string,mixed> $context
     *
     * @return array<string,mixed>
     */
    private function evidence_for_opportunity(
        array $opportunity,
        array $selection,
        array $context
    ): array {
        $metrics    = is_array( $selection['metrics'] ?? null ) ? $selection['metrics'] : [];
        $comparison = is_array( $selection['comparison'] ?? null ) ? $selection['comparison'] : [];
        $dimension  = sanitize_key( (string) ( $opportunity['dimension'] ?? '' ) );
        $metric     = 'revenue_share';
        $value      = $comparison['revenue_share'] ?? null;
        $baseline   = 100.0;
        $unit       = 'percent';

        if ( 'checkout' === $dimension ) {
            $metric   = 'checkout_conversion_rate';
            $value    = $metrics['conversion_rate'] ?? null;
            $baseline = null === ( $comparison['conversion_delta'] ?? null )
                || null === $value
                ? null
                : (float) $value - (float) $comparison['conversion_delta'];
        } elseif ( 'recovery' === $dimension ) {
            $metric   = 'recovered_revenue';
            $value    = $metrics['recovered_revenue'] ?? null;
            $baseline = null;
            $unit     = 'currency';
        } elseif ( 'order_bump' === $dimension ) {
            $metric   = 'order_share';
            $value    = $comparison['order_share'] ?? null;
            $baseline = 100.0;
        } elseif ( 'operations' === $dimension ) {
            $metric   = 'segment_population';
            $value    = $selection['population'] ?? null;
            $baseline = null;
            $unit     = 'count';
        }

        $trend          = is_array( $selection['trend'] ?? null ) ? $selection['trend'] : [];
        $revenue_change = is_array( $trend['change']['revenue'] ?? null )
            ? $trend['change']['revenue']
            : [];

        return [
            'schema_version' => self::SCHEMA_VERSION,
            'status'         => null === $value ? 'unavailable' : 'ready',
            'segment_key'    => $context['key'],
            'segment_label'  => $context['label'],
            'metric'         => $metric,
            'value'          => is_numeric( $value ) ? (float) $value : null,
            'baseline'       => is_numeric( $baseline ) ? (float) $baseline : null,
            'unit'           => $unit,
            'sample_size'    => max( 0, absint( $selection['population'] ?? 0 ) ),
            'confidence'     => sanitize_key( (string) ( $opportunity['confidence'] ?? 'none' ) ),
            'events_route'   => $context['events_route'],
            'trend'          => [
                'status'                => sanitize_key( (string) ( $trend['status'] ?? 'collecting' ) ),
                'direction'             => sanitize_key( (string) ( $trend['direction'] ?? 'collecting' ) ),
                'revenue_change_percent' => is_numeric( $revenue_change['percent'] ?? null )
                    ? (float) $revenue_change['percent']
                    : null,
                'aggregate_only'        => true,
            ],
            'identity_stable' => true,
        ];
    }
}
