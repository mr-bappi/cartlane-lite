<?php
/**
 * CartLane Uninstall
 * Fired when the plugin is deleted.
 */

defined( 'ABSPATH' ) || exit;
defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

global $wpdb;

$cartlane_keep_data = 'yes' === get_option( 'cartlane_keep_data_on_uninstall', 'yes' );

// Clear scheduled crons
wp_clear_scheduled_hook( 'cartlane_check_abandoned_carts' );
wp_clear_scheduled_hook( 'cartlane_cleanup_analytics' );
wp_clear_scheduled_hook( 'cartlane_cleanup_abandoned_carts' );
wp_clear_scheduled_hook( 'cartlane_capture_revenue_health_snapshot' );

if ( ! $cartlane_keep_data ) {
    // Drop custom tables
    $cartlane_tables = [
        $wpdb->prefix . 'wcf_order_bumps',
        $wpdb->prefix . 'wcf_analytics',
        $wpdb->prefix . 'wcf_abandoned_carts',
        $wpdb->prefix . 'wcf_funnels',
        $wpdb->prefix . 'wcf_funnel_steps',
        $wpdb->prefix . 'wcf_upsell_offers',
        $wpdb->prefix . 'wcf_upsell_sessions',
        $wpdb->prefix . 'wcf_ab_tests',
        $wpdb->prefix . 'wcf_pricing_rules',
        $wpdb->prefix . 'wcf_recommendation_campaigns',
        $wpdb->prefix . 'wcf_revenue_health_snapshots',
        $wpdb->prefix . 'wcf_revenue_opportunities',
    ];

    // phpcs:disable WordPress.DB.DirectDatabaseQuery.SchemaChange,WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared
    foreach ( $cartlane_tables as $cartlane_table ) {
        $cartlane_table_name = esc_sql( $cartlane_table );
        $wpdb->query( "DROP TABLE IF EXISTS `{$cartlane_table_name}`" );
    }
    // phpcs:enable WordPress.DB.DirectDatabaseQuery.SchemaChange,WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared

    // Remove all plugin options
    $cartlane_like = $wpdb->esc_like( 'cartlane_' ) . '%';
    // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
    $wpdb->query(
        $wpdb->prepare(
            "DELETE FROM {$wpdb->options} WHERE option_name LIKE %s",
            $cartlane_like
        )
    );
}

// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
$wpdb->query( "DELETE FROM {$wpdb->options} WHERE option_name LIKE '_transient_cartlane_%'" );
// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
$wpdb->query( "DELETE FROM {$wpdb->options} WHERE option_name LIKE '_transient_timeout_cartlane_%'" );
