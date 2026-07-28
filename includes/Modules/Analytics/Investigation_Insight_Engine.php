<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Produces deterministic investigation insights from verified context signals.
 */
final class Investigation_Insight_Engine {

    private const INSIGHT_LIMIT = 3;

    /**
     * Evaluate rule-based insights and return the highest-priority signals.
     */
    public function get( array $event, array $context, array $similar, array $revenue, array $health ): array {
        $insights = [];
        $journey  = is_array( $context['journey'] ?? null ) ? $context['journey'] : [];
        $session  = is_array( $context['session'] ?? null ) ? $context['session'] : [];
        $offer    = is_array( $context['offer'] ?? null ) ? $context['offer'] : [];

        if ( (int) ( $health['score'] ?? 100 ) < 65 ) {
            $this->add( $insights, 'event_health_issue', 'danger', 100, (float) ( $health['score'] ?? 0 ) );
        }

        if ( 'at_risk' === ( $revenue['status'] ?? '' ) ) {
            $this->add( $insights, 'cart_value_at_risk', 'warning', 95, (float) ( $revenue['primary_value'] ?? 0 ) );
        }

        $event_type = sanitize_key( (string) ( $event['event_type'] ?? '' ) );
        if ( 'checkout_view' === $event_type && empty( $session['summary']['converted'] ) ) {
            $this->add( $insights, 'checkout_without_completion', 'warning', 90 );
        }

        if ( ! empty( $offer['available'] ) && 'viewed' === ( $offer['outcome'] ?? '' ) && empty( $journey['summary']['completed'] ) ) {
            $this->add( $insights, 'offer_viewed_without_conversion', 'warning', 85, 0, (string) ( $offer['type'] ?? 'offer' ) );
        }

        $duplicates = max( 0, absint( $journey['summary']['duplicate_events_suppressed'] ?? 0 ) );
        if ( $duplicates > 0 ) {
            $this->add( $insights, 'duplicate_signals_suppressed', 'warning', 80, $duplicates );
        }

        $similar_count  = max( 0, absint( $similar['population_count'] ?? $similar['count'] ?? 0 ) );
        $similar_rate   = max( 0, min( 100, (float) ( $similar['population_conversion_rate'] ?? $similar['conversion_rate'] ?? 0 ) ) );
        $minimum_sample = max( 20, absint( $similar['minimum_sample_size'] ?? 20 ) );
        $sample_ready   = array_key_exists( 'sample_sufficient', $similar )
            ? ! empty( $similar['sample_sufficient'] )
            : $similar_count >= $minimum_sample;
        if ( $sample_ready && $similar_rate < 40 ) {
            $this->add( $insights, 'similar_sessions_low_conversion', 'warning', 75, $similar_rate );
        }

        if ( ! empty( $journey['summary']['is_truncated'] ) || ! empty( $session['summary']['is_truncated'] ) ) {
            $this->add( $insights, 'investigation_window_truncated', 'info', 65 );
        }

        if ( 'realized' === ( $revenue['status'] ?? '' ) ) {
            $this->add( $insights, 'revenue_realized', 'success', 50, (float) ( $revenue['primary_value'] ?? 0 ) );
        }

        if ( $sample_ready && $similar_rate >= 60 ) {
            $this->add( $insights, 'similar_sessions_convert_well', 'success', 45, $similar_rate );
        }

        if ( ! empty( $journey['summary']['completed'] ) ) {
            $this->add( $insights, 'journey_completed', 'success', 35 );
        }

        if ( empty( $session['summary']['available'] ) ) {
            $this->add( $insights, 'session_context_missing', 'info', 20 );
        }

        usort(
            $insights,
            static fn( array $left, array $right ): int => $right['priority'] <=> $left['priority']
        );

        return array_slice( $insights, 0, self::INSIGHT_LIMIT );
    }

    private function add( array &$insights, string $key, string $tone, int $priority, float $value = 0, string $subject = '' ): void {
        $insights[] = [
            'key'      => $key,
            'tone'     => $tone,
            'priority' => $priority,
            'value'    => $value,
            'subject'  => sanitize_key( $subject ),
        ];
    }
}
