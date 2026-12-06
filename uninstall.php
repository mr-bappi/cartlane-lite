<?php
/**
 * CartLane Uninstall
 * Fired when the plugin is deleted.
 */

defined( 'ABSPATH' ) || exit;
defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

$cartlane_pro_installed = false;
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}

if ( function_exists( 'get_plugins' ) ) {
	foreach ( get_plugins() as $cartlane_plugin_headers ) {
		if ( 'cartlane-pro' === sanitize_key( (string) ( $cartlane_plugin_headers['TextDomain'] ?? '' ) ) ) {
			$cartlane_pro_installed = true;
			break;
		}
	}
}

$cartlane_uninstall_site = static function () use ( $cartlane_pro_installed ): void {
	global $wpdb;

	$cartlane_keep_data = 'yes' === get_option( 'cartlane_keep_data_on_uninstall', 'yes' );

	wp_clear_scheduled_hook( 'cartlane_check_abandoned_carts' );
	wp_clear_scheduled_hook( 'cartlane_cleanup_analytics' );
	wp_clear_scheduled_hook( 'cartlane_cleanup_abandoned_carts' );

	$cartlane_action_scheduler_ready = false;
	if ( class_exists( 'ActionScheduler' ) && method_exists( 'ActionScheduler', 'is_initialized' ) ) {
		$cartlane_action_scheduler_ready = ActionScheduler::is_initialized();
	} elseif ( class_exists( 'Action_Scheduler' ) && method_exists( 'Action_Scheduler', 'is_initialized' ) ) {
		$cartlane_action_scheduler_ready = Action_Scheduler::is_initialized();
	}

	if ( $cartlane_action_scheduler_ready && function_exists( 'as_unschedule_all_actions' ) ) {
		as_unschedule_all_actions( 'cartlane_send_abandoned_cart_recovery_step' );
	}

	if ( ! $cartlane_keep_data && ! $cartlane_pro_installed ) {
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
		];

		// phpcs:disable WordPress.DB.DirectDatabaseQuery.SchemaChange,WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		foreach ( $cartlane_tables as $cartlane_table ) {
			$cartlane_table_name = esc_sql( $cartlane_table );
			$wpdb->query( "DROP TABLE IF EXISTS `{$cartlane_table_name}`" );
		}
		// phpcs:enable WordPress.DB.DirectDatabaseQuery.SchemaChange,WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared

		$cartlane_like = $wpdb->esc_like( 'cartlane_' ) . '%';
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
		$wpdb->query(
			$wpdb->prepare(
				"DELETE FROM {$wpdb->options} WHERE option_name LIKE %s",
				$cartlane_like
			)
		);
	}

	if ( ! $cartlane_pro_installed ) {
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
		$wpdb->query( "DELETE FROM {$wpdb->options} WHERE option_name LIKE '_transient_cartlane_%'" );
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
		$wpdb->query( "DELETE FROM {$wpdb->options} WHERE option_name LIKE '_transient_timeout_cartlane_%'" );
	}
};

$cartlane_uninstall_all_sites = static function ( callable $callback ): void {
	if ( ! is_multisite() || ! function_exists( 'get_sites' ) || ! function_exists( 'switch_to_blog' ) ) {
		$callback();
		return;
	}

	$offset     = 0;
	$batch_size = 100;

	do {
		$site_ids = get_sites(
			[
				'fields' => 'ids',
				'number' => $batch_size,
				'offset' => $offset,
			]
		);
		$site_ids = is_array( $site_ids ) ? $site_ids : [];

		foreach ( $site_ids as $cartlane_site_id ) {
			switch_to_blog( absint( $cartlane_site_id ) );
			$callback();
			restore_current_blog();
		}

		$count   = count( $site_ids );
		$offset += $count;
	} while ( $batch_size === $count );
};

$cartlane_uninstall_all_sites( $cartlane_uninstall_site );
