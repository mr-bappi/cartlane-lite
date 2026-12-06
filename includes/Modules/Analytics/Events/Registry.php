<?php
namespace CartLane\Modules\Analytics\Events;

defined( 'ABSPATH' ) || exit;

/**
 * Canonical analytics vocabulary shared by Free and Pro runtimes.
 */
final class Registry {

    private const ALIASES = [
        'upsell_impression'     => 'upsell_viewed',
        'upsell_rejected'       => 'upsell_declined',
        'downsell_impression'   => 'downsell_viewed',
        'downsell_rejected'     => 'downsell_declined',
        'recommendation_accept'    => 'recommendation_accepted',
        'abandon_recovery_clicked' => 'abandoned_cart_recovery_clicked',
    ];

    private const MODULE_EVENTS = [
        'checkout'        => [ 'checkout_view', 'order_placed', 'order_completed' ],
        'order_bump'      => [ 'bump_impression', 'bump_accepted', 'bump_converted' ],
        'recovery'        => [
            'abandon_email_sent',
            'abandon_email_failed',
            'abandoned_cart_recovery_clicked',
            'abandon_recovery_clicked',
            'cart_abandoned',
            'cart_recovered',
        ],
        'storefront'      => [ 'add_to_cart', 'side_cart_open', 'remove_from_cart', 'coupon_applied' ],
        'recommendations' => [ 'recommendation_impression', 'recommendation_click', 'recommendation_accepted', 'recommendation_revenue', 'recommendation_accept' ],
        'funnels'         => [ 'funnel_view', 'funnel_step_view', 'funnel_completed' ],
        'upsells'         => [
            'upsell_viewed',
            'upsell_accepted',
            'upsell_declined',
            'upsell_payment_failed',
            'upsell_revenue',
            'downsell_viewed',
            'downsell_accepted',
            'downsell_declined',
            'downsell_payment_failed',
            'downsell_revenue',
            // Legacy rows remain filterable after canonical writes are introduced.
            'upsell_impression',
            'upsell_rejected',
            'downsell_impression',
            'downsell_rejected',
        ],
        'analytics'       => [
            'analytics_event',
            'revenue_opportunity_viewed',
            'revenue_opportunity_actioned',
            'revenue_opportunity_dismissed',
            'revenue_opportunity_restored',
            'revenue_opportunity_resolved',
            'revenue_opportunity_reopened',
        ],
        'configuration'   => [
            'configuration_changed',
            'revenue_rescue_viewed',
            'revenue_rescue_enabled',
            'recovery_test_passed',
        ],
        'operations'      => [ 'plugin_release_completed', 'plugin_migration_completed' ],
        'experiments'     => [ 'experiment_started', 'experiment_paused', 'experiment_completed' ],
    ];

    /**
     * Terminal events may carry an authoritative order-level total.
     * These values must never be added to component revenue from the same order.
     */
    private const TERMINAL_REVENUE_EVENTS = [
        'order_completed',
        'cart_recovered',
        'funnel_completed',
    ];

    /**
     * Incremental events represent revenue added by a CartLane offer component.
     */
    private const INCREMENTAL_REVENUE_EVENTS = [
        'bump_converted',
        'recommendation_revenue',
        'upsell_accepted',
        'upsell_revenue',
        'downsell_accepted',
        'downsell_revenue',
    ];

    public static function normalize( string $event_type ): string {
        $event_type = sanitize_key( $event_type );
        return self::ALIASES[ $event_type ] ?? $event_type;
    }

    public static function module_event_types( string $module ): array {
        return self::MODULE_EVENTS[ sanitize_key( $module ) ] ?? [];
    }

    public static function terminal_revenue_event_types(): array {
        return self::TERMINAL_REVENUE_EVENTS;
    }

    public static function incremental_revenue_event_types(): array {
        return self::INCREMENTAL_REVENUE_EVENTS;
    }

    public static function is_terminal_revenue_event( string $event_type ): bool {
        return in_array( self::normalize( $event_type ), self::TERMINAL_REVENUE_EVENTS, true );
    }

    public static function is_incremental_revenue_event( string $event_type ): bool {
        return in_array( self::normalize( $event_type ), self::INCREMENTAL_REVENUE_EVENTS, true );
    }

    private function __construct() {}
}
