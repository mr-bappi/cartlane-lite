<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds deterministic store-level revenue intelligence from verified analytics aggregates.
 */
final class Revenue_Intelligence_Provider {

    private const SCHEMA_VERSION          = '1.0';
    private const MAX_OPPORTUNITIES       = 5;
    private const MIN_CHECKOUT_SAMPLE     = 20;
    private const MIN_OFFER_SAMPLE        = 20;
    private const MIN_RECOVERY_SAMPLE     = 10;
    private const CHECKOUT_HEALTHY_TARGET = 40.0;
    private const BUMP_HEALTHY_TARGET     = 12.5;
    private const RECOVERY_HEALTHY_TARGET = 15.0;

    /**
     * Build the additive revenue intelligence envelope.
     */
    public function get( array $overview, int $days = 7 ): array {
        $days       = min( 365, max( 1, $days ) );
        $dimensions = [
            $this->checkout_dimension( $overview ),
            $this->order_bump_dimension( $overview ),
            $this->recovery_dimension( $overview ),
            $this->operations_dimension( $overview ),
        ];

        $opportunities = $this->opportunities( $overview );

        return $this->finalize( [
            'schema_version' => self::SCHEMA_VERSION,
            'days'           => $days,
            'overall'        => [],
            'dimensions'     => $dimensions,
            'opportunities'  => $opportunities,
            'coverage'       => [
                'observed_events'  => max(
                    0,
                    absint( $overview['checkout_sessions'] ?? $overview['checkout_views'] ?? 0 )
                    + absint( $overview['bump_impressions'] ?? 0 )
                    + absint( $overview['abandoned_carts'] ?? 0 )
                ),
                'has_checkout_data' => absint( $overview['checkout_sessions'] ?? $overview['checkout_views'] ?? 0 ) > 0,
                'checkout_tracking_complete' => 'complete' === sanitize_key( (string) ( $overview['conversion_status'] ?? '' ) ),
                'has_offer_data'    => absint( $overview['bump_impressions'] ?? 0 ) > 0,
                'has_recovery_data' => absint( $overview['abandoned_carts'] ?? 0 ) > 0,
            ],
        ] );
    }

    /**
     * Recompose a filtered intelligence envelope with the Free-owned score profile.
     *
     * @param array<string,mixed> $intelligence Intelligence envelope.
     * @return array<string,mixed>
     */
    public function finalize( array $intelligence ): array {
        $intelligence['schema_version'] = self::SCHEMA_VERSION;
        $intelligence                   = ( new Revenue_Health_Score_Composer() )->compose( $intelligence );

        return ( new Revenue_Opportunity_Engine() )->compose( $intelligence );
    }

    private function checkout_dimension( array $overview ): array {
        $sample = max( 0, absint( $overview['checkout_sessions'] ?? $overview['checkout_views'] ?? 0 ) );
        $value  = $this->percent( $overview['conversion_rate'] ?? 0 );

        if ( 'incomplete' === sanitize_key( (string) ( $overview['conversion_status'] ?? '' ) ) ) {
            return $this->dimension( 'checkout', 0, 'unmeasured', 'none', 'checkout_conversion_rate', 0, $sample, 'checkout_tracking_incomplete' );
        }

        if ( $sample < self::MIN_CHECKOUT_SAMPLE ) {
            return $this->dimension( 'checkout', 70, 'collecting', $sample > 0 ? 'low' : 'none', 'checkout_conversion_rate', $value, $sample, 'checkout_collecting' );
        }

        $score = $this->score_against_target( $value, self::CHECKOUT_HEALTHY_TARGET );

        return $this->dimension( 'checkout', $score, $this->status( $score ), $this->confidence( $sample, 100, 300 ), 'checkout_conversion_rate', $value, $sample, $score >= 80 ? 'checkout_on_target' : 'checkout_below_target' );
    }

    private function order_bump_dimension( array $overview ): array {
        $active_bumps = max( 0, absint( $overview['active_order_bumps'] ?? 0 ) );
        $checkout     = max( 0, absint( $overview['checkout_sessions'] ?? $overview['checkout_views'] ?? 0 ) );
        $sample       = max( 0, absint( $overview['bump_impressions'] ?? 0 ) );
        $value        = $this->percent( $overview['bump_rate'] ?? 0 );

        if ( 0 === $active_bumps ) {
            $score      = $checkout >= self::MIN_CHECKOUT_SAMPLE ? 35 : 60;
            $status     = $checkout >= self::MIN_CHECKOUT_SAMPLE ? 'issue' : 'attention';
            $confidence = $checkout > 0 ? $this->confidence( $checkout, 50, 200 ) : 'none';

            return $this->dimension( 'order_bump', $score, $status, $confidence, 'active_order_bumps', 0, $checkout, 'order_bump_not_configured' );
        }

        if ( $sample < self::MIN_OFFER_SAMPLE ) {
            return $this->dimension( 'order_bump', 70, 'collecting', $sample > 0 ? 'low' : 'none', 'order_bump_acceptance_rate', $value, $sample, 'order_bump_collecting' );
        }

        $score = $this->score_against_target( $value, self::BUMP_HEALTHY_TARGET );

        return $this->dimension( 'order_bump', $score, $this->status( $score ), $this->confidence( $sample, 100, 300 ), 'order_bump_acceptance_rate', $value, $sample, $score >= 80 ? 'order_bump_on_target' : 'order_bump_below_target' );
    }

    private function recovery_dimension( array $overview ): array {
        $enabled = ! empty( $overview['recovery_enabled'] );
        $sample  = max( 0, absint( $overview['abandoned_carts'] ?? 0 ) );
        $value   = $this->percent( $overview['recovery_rate'] ?? 0 );

        if ( ! $enabled ) {
            $score      = $sample > 0 ? 20 : 50;
            $status     = $sample > 0 ? 'issue' : 'attention';
            $confidence = $sample > 0 ? $this->confidence( $sample, 20, 75 ) : 'none';

            return $this->dimension( 'recovery', $score, $status, $confidence, 'recovery_enabled', 0, $sample, 'recovery_disabled' );
        }

        if ( $sample < self::MIN_RECOVERY_SAMPLE ) {
            return $this->dimension( 'recovery', 70, 'collecting', $sample > 0 ? 'low' : 'none', 'recovery_rate', $value, $sample, 'recovery_collecting' );
        }

        $score = $this->score_against_target( $value, self::RECOVERY_HEALTHY_TARGET );

        return $this->dimension( 'recovery', $score, $this->status( $score ), $this->confidence( $sample, 40, 100 ), 'recovery_rate', $value, $sample, $score >= 80 ? 'recovery_on_target' : 'recovery_below_target' );
    }

    private function operations_dimension( array $overview ): array {
        $recovery_enabled = ! empty( $overview['recovery_enabled'] );
        $checks            = [ ! empty( $overview['cron_analytics_cleanup'] ) ];

        if ( $recovery_enabled ) {
            $checks[] = ! empty( $overview['cron_abandoned_check'] );
            $checks[] = ! empty( $overview['cron_abandoned_cleanup'] );
        }

        $passing = count( array_filter( $checks ) );
        $total   = max( 1, count( $checks ) );
        $score   = (int) round( ( $passing / $total ) * 100 );

        return $this->dimension( 'operations', $score, $this->status( $score ), 'high', 'scheduled_jobs_ready', $passing, $total, $score >= 100 ? 'operations_ready' : 'operations_jobs_missing' );
    }

    private function opportunities( array $overview ): array {
        $opportunities     = [];
        $checkout          = max( 0, absint( $overview['checkout_sessions'] ?? $overview['checkout_views'] ?? 0 ) );
        $orders            = max( 0, absint( $overview['matched_orders'] ?? 0 ) );
        $checkout_complete = 'complete' === sanitize_key( (string) ( $overview['conversion_status'] ?? '' ) );
        $conversion        = $this->percent( $overview['conversion_rate'] ?? 0 );
        $active_bumps      = max( 0, absint( $overview['active_order_bumps'] ?? 0 ) );
        $impressions       = max( 0, absint( $overview['bump_impressions'] ?? 0 ) );
        $accepted          = max( 0, absint( $overview['bump_accepted'] ?? 0 ) );
        $bump_rate         = $this->percent( $overview['bump_rate'] ?? 0 );
        $abandoned         = max( 0, absint( $overview['abandoned_carts'] ?? 0 ) );
        $recovery_rate     = $this->percent( $overview['recovery_rate'] ?? 0 );
        $email_failures    = max( 0, absint( $overview['recovery_email_failures'] ?? 0 ) );

        if ( empty( $overview['recovery_enabled'] ) && $abandoned > 0 ) {
            $this->add_opportunity( $opportunities, 'recovery_disabled', 'recovery', 'critical', 100, 'abandoned_carts', $abandoned, $abandoned, $abandoned, 'configure_recovery' );
        }

        if ( $email_failures > 0 ) {
            $this->add_opportunity( $opportunities, 'recovery_email_failures', 'recovery', 'critical', 95, 'recovery_email_failures', $email_failures, $email_failures, $email_failures, 'review_recovery' );
        }

        if ( 0 === $active_bumps && $checkout >= self::MIN_CHECKOUT_SAMPLE ) {
            $this->add_opportunity( $opportunities, 'order_bump_missing', 'order_bump', 'warning', 90, 'active_order_bumps', 0, $checkout, $checkout, 'create_order_bump' );
        }

        if ( $checkout_complete && $checkout >= self::MIN_CHECKOUT_SAMPLE && $conversion < 25.0 ) {
            $severity = $conversion < 15.0 ? 'critical' : 'warning';
            $priority = $conversion < 15.0 ? 88 : 80;
            $this->add_opportunity( $opportunities, 'checkout_conversion_low', 'checkout', $severity, $priority, 'checkout_conversion_rate', $conversion, $checkout, max( 0, $checkout - $orders ), 'review_checkout' );
        }

        if ( $active_bumps > 0 && $impressions >= self::MIN_OFFER_SAMPLE && $bump_rate < 5.0 ) {
            $this->add_opportunity( $opportunities, 'order_bump_acceptance_low', 'order_bump', 'warning', 75, 'order_bump_acceptance_rate', $bump_rate, $impressions, max( 0, $impressions - $accepted ), 'review_order_bumps' );
        }

        if ( ! empty( $overview['recovery_enabled'] ) && $abandoned >= self::MIN_RECOVERY_SAMPLE && $recovery_rate < 8.0 ) {
            $this->add_opportunity( $opportunities, 'recovery_rate_low', 'recovery', 'warning', 70, 'recovery_rate', $recovery_rate, $abandoned, max( 0, $abandoned - absint( $overview['recovered_carts'] ?? 0 ) ), 'review_recovery' );
        }

        $missing_jobs = $this->missing_background_jobs( $overview );
        if ( $missing_jobs > 0 ) {
            $this->add_opportunity( $opportunities, 'background_jobs_missing', 'operations', 'critical', 92, 'missing_background_jobs', $missing_jobs, $missing_jobs, $missing_jobs, 'review_settings' );
        }

        usort(
            $opportunities,
            static function( array $left, array $right ): int {
                $priority_order = ( $right['priority'] ?? 0 ) <=> ( $left['priority'] ?? 0 );

                return 0 !== $priority_order
                    ? $priority_order
                    : strcmp( (string) ( $left['key'] ?? '' ), (string) ( $right['key'] ?? '' ) );
            }
        );

        return array_slice( $opportunities, 0, self::MAX_OPPORTUNITIES );
    }

    private function missing_background_jobs( array $overview ): int {
        $missing = empty( $overview['cron_analytics_cleanup'] ) ? 1 : 0;

        if ( ! empty( $overview['recovery_enabled'] ) ) {
            $missing += empty( $overview['cron_abandoned_check'] ) ? 1 : 0;
            $missing += empty( $overview['cron_abandoned_cleanup'] ) ? 1 : 0;
        }

        return $missing;
    }

    private function dimension( string $key, int $score, string $status, string $confidence, string $metric, float|int $value, int $sample_size, string $reason_code ): array {
        return [
            'key'         => sanitize_key( $key ),
            'score'       => max( 0, min( 100, $score ) ),
            'status'      => sanitize_key( $status ),
            'confidence'  => sanitize_key( $confidence ),
            'reason_code' => sanitize_key( $reason_code ),
            'metric'      => sanitize_key( $metric ),
            'value'       => $value,
            'sample_size' => max( 0, $sample_size ),
            'weight'      => 0,
        ];
    }

    private function add_opportunity( array &$opportunities, string $key, string $dimension, string $severity, int $priority, string $metric, float|int $value, int $sample_size, int $affected_count, string $action ): void {
        $opportunities[] = [
            'key'            => sanitize_key( $key ),
            'dimension'      => sanitize_key( $dimension ),
            'severity'       => sanitize_key( $severity ),
            'priority'       => max( 0, min( 100, $priority ) ),
            'metric'         => sanitize_key( $metric ),
            'value'          => $value,
            'sample_size'    => max( 0, $sample_size ),
            'affected_count' => max( 0, $affected_count ),
            'action'         => sanitize_key( $action ),
        ];
    }

    private function score_against_target( float $value, float $target ): int {
        if ( $target <= 0 ) {
            return 0;
        }

        return (int) round( max( 0, min( 100, ( $value / $target ) * 100 ) ) );
    }

    private function percent( mixed $value ): float {
        return round( max( 0, min( 100, (float) $value ) ), 1 );
    }

    private function confidence( int $sample, int $medium_threshold, int $high_threshold ): string {
        if ( $sample >= $high_threshold ) {
            return 'high';
        }

        if ( $sample >= $medium_threshold ) {
            return 'medium';
        }

        return $sample > 0 ? 'low' : 'none';
    }

    private function status( int $score ): string {
        if ( $score >= 80 ) {
            return 'healthy';
        }

        if ( $score >= 60 ) {
            return 'attention';
        }

        return 'issue';
    }
}
