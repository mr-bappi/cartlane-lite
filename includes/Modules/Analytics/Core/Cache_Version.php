<?php
namespace CartLane\Modules\Analytics\Core;

defined( 'ABSPATH' ) || exit;

/**
 * Provides a request-coalesced cache epoch for analytics reads.
 *
 * One request may record several related events. The first successful write
 * advances the persistent epoch atomically; later writes in the same request
 * reuse that epoch instead of scanning and deleting transient rows.
 */
final class Cache_Version {

    private const OPTION_NAME = 'cartlane_analytics_cache_version';
    private const MIN_VERSION = 1;

    /** @var array<int,int> */
    private static array $versions = [];

    /** @var array<int,bool> */
    private static array $bumped = [];

    public static function current(): int {
        $blog_id = self::blog_id();
        if ( ! isset( self::$versions[ $blog_id ] ) ) {
            self::$versions[ $blog_id ] = max(
                self::MIN_VERSION,
                absint( get_option( self::OPTION_NAME, self::MIN_VERSION ) )
            );
        }

        return self::$versions[ $blog_id ];
    }

    /**
     * Advance the analytics cache epoch at most once during this request.
     */
    public static function bump(): int {
        $blog_id = self::blog_id();
        if ( ! empty( self::$bumped[ $blog_id ] ) ) {
            return self::current();
        }

        self::$bumped[ $blog_id ] = true;
        add_option( self::OPTION_NAME, self::MIN_VERSION, '', false );

        self::$versions[ $blog_id ] = self::increment_existing_option();
        return self::$versions[ $blog_id ];
    }

    public static function key( string $prefix ): string {
        return sanitize_key( $prefix ) . '_v' . self::current();
    }

    /**
     * Reset request-local state for isolated unit tests.
     *
     * @internal
     */
    public static function reset_runtime_state(): void {
        self::$versions = [];
        self::$bumped = [];
    }

    private static function blog_id(): int {
        return function_exists( 'get_current_blog_id' )
            ? max( 1, absint( get_current_blog_id() ) )
            : 1;
    }

    private static function increment_existing_option(): int {
        global $wpdb;

        $fallback = self::current() + 1;
        if ( ! isset( $wpdb->options ) || ! method_exists( $wpdb, 'query' ) ) {
            update_option( self::OPTION_NAME, $fallback, false );
            return $fallback;
        }

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- One atomic epoch update replaces unbounded transient DELETE scans; the table identifier is the trusted core options table.
        $updated = $wpdb->query(
            $wpdb->prepare(
                "UPDATE {$wpdb->options}
                 SET option_value = CAST(option_value AS UNSIGNED) + 1
                 WHERE option_name = %s",
                self::OPTION_NAME
            )
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared

        if ( false === $updated ) {
            update_option( self::OPTION_NAME, $fallback, false );
            return $fallback;
        }

        wp_cache_delete( self::OPTION_NAME, 'options' );
        $persisted = max(
            self::MIN_VERSION,
            absint( get_option( self::OPTION_NAME, $fallback ) )
        );

        return $persisted;
    }

    private function __construct() {}
}
