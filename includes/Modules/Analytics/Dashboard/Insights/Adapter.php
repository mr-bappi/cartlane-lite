<?php
namespace CartLane\Modules\Analytics\Dashboard\Insights;

// Prevent direct access.
defined( 'ABSPATH' ) || exit;

/**
 * Adapts extension-provided revenue opportunities to Dashboard-safe actions.
 *
 * CartLane Free owns only the validation and presentation boundary. Premium
 * intelligence generation remains physically owned by CartLane Pro.
 */
final class Adapter {

    private const MAX_ATTENTION_ITEMS = 3;

    private const ACTION_ROUTES = [
        'configure_recovery'  => '/abandoned-cart',
        'review_recovery'     => '/abandoned-cart',
        'create_order_bump'   => '/order-bumps',
        'review_order_bumps'  => '/order-bumps',
        'review_checkout'     => '/checkout',
        'review_settings'     => '/settings',
        'create_smart_offer'  => '/recommendations',
        'review_smart_offers' => '/recommendations',
        'create_funnel'       => '/funnels',
        'review_funnels'      => '/funnels',
        'create_upsell'       => '/upsells',
        'review_upsells'      => '/upsells',
        'create_pricing_rule' => '/pricing',
        'review_pricing'      => '/pricing',
        'create_experiment'   => '/ab-tests',
        'review_experiments'  => '/ab-tests',
    ];

    /**
     * @param array<string,mixed>      $current      Dashboard current-period snapshot.
     * @param array<string,mixed>|null $intelligence Preloaded intelligence payload for tests.
     * @return array<string,array<string,mixed>>
     */
    public function get( array $current, int $days = 7, ?array $intelligence = null ): array {
        $overview = $this->overview_for_intelligence( $current );

        if ( null === $intelligence ) {
            $seed = [
                'schema_version' => '1.0',
                'overall'        => [],
                'dimensions'     => [],
                'opportunities'  => [],
                'coverage'       => [],
            ];
            $filtered = apply_filters( 'cartlane_analytics_revenue_intelligence', $seed, $overview, $days );
            $intelligence = is_array( $filtered ) ? $filtered : $seed;
        }

        return [
            'attention_items' => $this->attention_items( $intelligence ),
            'recent_outcomes' => [
                'status'      => 'unavailable',
                'reason_code' => 'dashboard_recent_outcome_enrichment_unavailable',
                'items'       => [],
            ],
        ];
    }

    /**
     * @param array<string,mixed> $intelligence
     * @return array<string,mixed>
     */
    private function attention_items( array $intelligence ): array {
        $items = [];
        foreach ( (array) ( $intelligence['opportunities'] ?? [] ) as $candidate ) {
            $item = $this->attention_item( $candidate );
            if ( null === $item ) {
                continue;
            }

            $items[] = $item;
            if ( count( $items ) >= self::MAX_ATTENTION_ITEMS ) {
                break;
            }
        }

        return [
            'status'      => 'ready',
            'reason_code' => [] === $items ? 'no_actionable_items' : 'actionable_items_detected',
            'items'       => $items,
        ];
    }

    /**
     * @param mixed $candidate
     * @return array<string,mixed>|null
     */
    private function attention_item( mixed $candidate ): ?array {
        if ( ! is_array( $candidate ) ) {
            return null;
        }

        $key      = sanitize_key( (string) ( $candidate['key'] ?? '' ) );
        $severity = sanitize_key( (string) ( $candidate['severity'] ?? '' ) );
        $metric   = sanitize_key( (string) ( $candidate['metric'] ?? '' ) );
        $action   = sanitize_key( (string) ( $candidate['action_key'] ?? $candidate['action'] ?? '' ) );
        $route    = $this->route_for_action( $action, (string) ( $candidate['action_route'] ?? '' ) );
        $priority = $candidate['priority'] ?? null;
        $value    = $candidate['value'] ?? null;
        $sample   = $candidate['sample_size'] ?? null;
        $affected = $candidate['affected_count'] ?? null;
        $id       = $this->stable_id( $candidate, $key, $action );

        if ( '' === $key
            || '' === $id
            || '' === $metric
            || '' === $action
            || '' === $route
            || ! in_array( $severity, [ 'info', 'warning', 'critical' ], true )
            || ! is_numeric( $priority )
            || ! is_numeric( $value )
            || ! is_numeric( $sample )
            || ! is_numeric( $affected ) ) {
            return null;
        }

        $confidence = $this->confidence( $candidate );

        return [
            'id'             => $id,
            'reason_code'    => $key,
            'severity'       => $severity,
            'priority'       => max( 0, min( 100, (int) round( (float) $priority ) ) ),
            'title_key'      => $key . '_title',
            'summary_key'    => $key . '_summary',
            'metric'         => $metric,
            'value'          => (float) $value,
            'sample_size'    => max( 0, absint( $sample ) ),
            'affected_count' => max( 0, absint( $affected ) ),
            'status'         => 'ready',
            'action'         => $action,
            'route'          => $route,
            'source'         => 'revenue_intelligence',
            'confidence'     => $confidence,
            'evidence'       => [
                'metric'         => $metric,
                'value'          => (float) $value,
                'sample_size'    => max( 0, absint( $sample ) ),
                'affected_count' => max( 0, absint( $affected ) ),
                'confidence'     => $confidence,
            ],
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    private function overview_for_intelligence( array $current ): array {
        return [
            'checkout_sessions'       => $current['checkout_sessions'] ?? $current['matched_sessions'] ?? null,
            'checkout_views'          => $current['checkout_views'] ?? $current['matched_sessions'] ?? null,
            'matched_orders'          => $current['matched_orders'] ?? null,
            'conversion_status'       => $current['conversion_status'] ?? null,
            'conversion_rate'         => $current['conversion_rate'] ?? null,
            'active_order_bumps'      => $current['active_order_bumps'] ?? null,
            'bump_impressions'        => $current['bump_impressions'] ?? null,
            'bump_accepted'           => $current['bump_accepted'] ?? null,
            'bump_rate'               => $current['bump_rate'] ?? null,
            'abandoned_carts'         => $current['abandoned_carts'] ?? null,
            'recovered_carts'         => $current['recovered_carts'] ?? null,
            'recovery_rate'           => $current['recovery_rate'] ?? null,
            'recovery_enabled'        => $current['recovery_enabled'] ?? null,
            'recovery_email_failures' => $current['recovery_email_failures'] ?? null,
            'cron_analytics_cleanup'  => $current['cron_analytics_cleanup'] ?? null,
            'cron_abandoned_check'    => $current['cron_abandoned_check'] ?? null,
            'cron_abandoned_cleanup'  => $current['cron_abandoned_cleanup'] ?? null,
        ];
    }

    private function route_for_action( string $action, string $route ): string {
        $expected = self::ACTION_ROUTES[ $action ] ?? '';

        return $expected === $route || '' === $route ? $expected : '';
    }

    /**
     * @param array<string,mixed> $candidate
     */
    private function stable_id( array $candidate, string $key, string $action ): string {
        $id = sanitize_key( (string) ( $candidate['id'] ?? '' ) );
        if ( 1 === preg_match( '/^op_[a-f0-9]{16}$/', $id ) ) {
            return $id;
        }

        if ( '' === $key || '' === $action ) {
            return '';
        }

        return 'op_' . substr( hash( 'sha256', 'dashboard|' . $key . '|' . $action ), 0, 16 );
    }

    /**
     * @param array<string,mixed> $candidate
     */
    private function confidence( array $candidate ): string {
        $confidence = sanitize_key( (string) ( $candidate['confidence'] ?? $candidate['evidence']['confidence'] ?? '' ) );

        return in_array( $confidence, [ 'none', 'low', 'medium', 'high' ], true ) ? $confidence : 'none';
    }
}
