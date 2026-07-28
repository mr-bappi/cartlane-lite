<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Short-lived cache for expensive Event Intelligence payloads.
 *
 * Cache entries are namespaced by the shared analytics epoch. New analytics
 * writes and order changes advance that epoch once per request, which makes
 * older entries unreachable without issuing relation scans or transient
 * deletion loops on the storefront write path.
 */
final class Analytics_Context_Cache {

    private const CACHE_GROUP      = 'cartlane_analytics_context';
    private const TRANSIENT_PREFIX = 'cartlane_event_context_';
    private const CACHE_TTL        = 2 * MINUTE_IN_SECONDS;

    private static bool $hooks_registered = false;

    public static function register_hooks(): void {
        if ( self::$hooks_registered ) {
            return;
        }

        self::$hooks_registered = true;
        add_action( 'woocommerce_update_order', [ self::class, 'invalidate_order' ], 10, 1 );
        add_action( 'woocommerce_delete_order', [ self::class, 'invalidate_order' ], 10, 1 );
    }

    public static function get( int $event_id ): array|false {
        if ( $event_id <= 0 ) {
            return false;
        }

        $cache_key = self::cache_key( $event_id );
        $found     = false;
        $cached    = wp_cache_get( $cache_key, self::CACHE_GROUP, false, $found );

        if ( $found && is_array( $cached ) ) {
            return $cached;
        }

        $cached = get_transient( self::transient_key( $event_id ) );
        if ( ! is_array( $cached ) ) {
            return false;
        }

        wp_cache_set( $cache_key, $cached, self::CACHE_GROUP, self::CACHE_TTL );
        return $cached;
    }

    public static function set( int $event_id, array $context ): void {
        if ( $event_id <= 0 ) {
            return;
        }

        wp_cache_set( self::cache_key( $event_id ), $context, self::CACHE_GROUP, self::CACHE_TTL );
        set_transient( self::transient_key( $event_id ), $context, self::CACHE_TTL );
    }

    public static function delete( int $event_id ): void {
        if ( $event_id <= 0 ) {
            return;
        }

        wp_cache_delete( self::cache_key( $event_id ), self::CACHE_GROUP );
        delete_transient( self::transient_key( $event_id ) );
    }

    public static function invalidate_related(
        int $event_id,
        int $order_id,
        string $session_id,
        int $user_id,
        string $created_at
    ): void {
        unset( $event_id, $order_id, $session_id, $user_id, $created_at );
        Analytics_Cache_Version::bump();
    }

    public static function invalidate_order( int $order_id ): void {
        if ( absint( $order_id ) <= 0 ) {
            return;
        }

        Analytics_Cache_Version::bump();
    }

    private static function cache_key( int $event_id ): string {
        return sprintf( 'event_%d_%d', Analytics_Cache_Version::current(), $event_id );
    }

    private static function transient_key( int $event_id ): string {
        return sprintf(
            '%s%d_%d',
            self::TRANSIENT_PREFIX,
            Analytics_Cache_Version::current(),
            $event_id
        );
    }
}
