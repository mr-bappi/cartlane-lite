<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

class Installer {

    private const DB_VERSION = '1.1.3';
    private const LEGACY_TOKEN_MIGRATION_HOOK = 'cartlane_migrate_legacy_abandoned_cart_tokens';
    private const LEGACY_TOKEN_MIGRATION_LOCK = 'cartlane_legacy_token_migration_lock';
    private const LEGACY_TOKEN_MIGRATION_COMPLETE = 'cartlane_legacy_token_migration_complete';
    private const LEGACY_TOKEN_MIGRATION_BATCH_SIZE = 250;

    public static function activate(): void {
        self::create_tables();
        self::set_default_options();
        self::schedule_crons();
        update_option( 'cartlane_version', CARTLANE_VERSION );
        update_option( 'cartlane_db_version', self::DB_VERSION );
        flush_rewrite_rules();
    }

    public static function deactivate(): void {
        wp_clear_scheduled_hook( 'cartlane_check_abandoned_carts' );
        wp_clear_scheduled_hook( 'cartlane_cleanup_analytics' );
        wp_clear_scheduled_hook( 'cartlane_cleanup_abandoned_carts' );
        wp_clear_scheduled_hook( 'cartlane_capture_revenue_health_snapshot' );
        wp_clear_scheduled_hook( self::LEGACY_TOKEN_MIGRATION_HOOK );
        delete_option( self::LEGACY_TOKEN_MIGRATION_LOCK );
        flush_rewrite_rules();
    }

    public static function maybe_upgrade(): void {
        self::set_default_options();
        self::schedule_crons();

        $installed_db      = sanitize_text_field( (string) get_option( 'cartlane_db_version', '0' ) );
        $installed_version = sanitize_text_field( (string) get_option( 'cartlane_version', '' ) );
        $recorder          = new \CartLane\Modules\Analytics\Store_Timeline_Event_Recorder();

        if ( version_compare( $installed_db, self::DB_VERSION, '<' ) ) {
            self::create_tables();
            update_option( 'cartlane_db_version', self::DB_VERSION );
            $recorder->record_internal(
                'plugin_migration_completed',
                [
                    'from_version' => $installed_db,
                    'to_version'   => self::DB_VERSION,
                    'source'       => 'database_upgrade',
                ],
                'database_' . $installed_db . '_' . self::DB_VERSION
            );
        }

        if ( CARTLANE_VERSION !== $installed_version ) {
            update_option( 'cartlane_version', CARTLANE_VERSION );

            if ( '' !== $installed_version && '0' !== $installed_version ) {
                $recorder->record_internal(
                    'plugin_release_completed',
                    [
                        'from_version' => $installed_version,
                        'to_version'   => CARTLANE_VERSION,
                        'source'       => 'plugin_upgrade',
                    ],
                    'release_' . $installed_version . '_' . CARTLANE_VERSION
                );
            }
        }

        self::maybe_schedule_legacy_abandoned_cart_token_migration();
    }

    private static function create_tables(): void {
        global $wpdb;
        $charset = $wpdb->get_charset_collate();

        if ( ! function_exists( 'dbDelta' ) ) {
            require_once ABSPATH . 'wp-admin/includes/upgrade.php';
        }

        // 1. Order Bumps
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_order_bumps (
            id               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            title            VARCHAR(255) NOT NULL DEFAULT '',
            product_id       BIGINT UNSIGNED NOT NULL,
            condition_type   VARCHAR(50) DEFAULT 'all',
            condition_value  TEXT,
            display_settings LONGTEXT,
            template         VARCHAR(50) DEFAULT 'classic',
            status           TINYINT(1) DEFAULT 1,
            priority         INT DEFAULT 0,
            created_at       DATETIME DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY status (status),
            KEY product_id (product_id),
            KEY priority (priority),
            KEY status_priority (status, priority)
        ) $charset;" );

        // 2. Analytics
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_analytics (
            id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            event_type   VARCHAR(50) NOT NULL,
            funnel_id    BIGINT UNSIGNED DEFAULT NULL,
            order_id     BIGINT UNSIGNED DEFAULT NULL,
            session_id   VARCHAR(100),
            user_id      BIGINT UNSIGNED DEFAULT NULL,
            revenue      DECIMAL(10,2) DEFAULT 0.00,
            meta         TEXT,
            created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY event_type (event_type),
            KEY created_at (created_at),
            KEY order_id (order_id),
            KEY event_created (event_type, created_at),
            KEY order_created (order_id, created_at, id),
            KEY session_event_created (session_id, event_type, created_at),
            KEY session_created (session_id, created_at, id),
            KEY user_created (user_id, created_at, id)
        ) $charset;" );

        // 3. Abandoned Carts
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_abandoned_carts (
            id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            user_id         BIGINT UNSIGNED DEFAULT NULL,
            email           VARCHAR(200),
            phone           VARCHAR(30),
            cart_contents   LONGTEXT,
            cart_total      DECIMAL(10,2),
            recovered_revenue DECIMAL(10,2) DEFAULT 0.00,
            currency        VARCHAR(10) DEFAULT 'USD',
            status          VARCHAR(20) DEFAULT 'active',
            recovery_token  VARCHAR(100),
            recovery_token_hash VARCHAR(64) DEFAULT NULL,
            unsubscribe_token_hash VARCHAR(64) DEFAULT NULL,
            emails_sent     TINYINT DEFAULT 0,
            last_activity   DATETIME,
            recovered_at    DATETIME,
            consent_status  VARCHAR(20) DEFAULT 'unknown',
            source          VARCHAR(50) DEFAULT 'checkout',
            session_key     VARCHAR(100) DEFAULT NULL,
            order_id        BIGINT UNSIGNED DEFAULT NULL,
            email_1_sent_at DATETIME DEFAULT NULL,
            email_2_sent_at DATETIME DEFAULT NULL,
            email_3_sent_at DATETIME DEFAULT NULL,
            last_email_error TEXT,
            failed_email_attempts INT DEFAULT 0,
            unsubscribed_at DATETIME DEFAULT NULL,
            expires_at      DATETIME DEFAULT NULL,
            created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY status (status),
            KEY email (email),
            KEY recovery_token (recovery_token),
            KEY recovery_token_hash (recovery_token_hash),
            KEY unsubscribe_token_hash (unsubscribe_token_hash),
            KEY last_activity (last_activity),
            KEY session_status (session_key, status),
            KEY status_updated (status, updated_at),
            KEY consent_status (consent_status),
            KEY order_id (order_id),
            KEY recovered_revenue (recovered_revenue),
            KEY email_unsubscribed (email, unsubscribed_at),
            KEY status_last_activity (status, last_activity),
            KEY status_recovered_at (status, recovered_at),
            KEY status_emails_last (status, emails_sent, last_activity),
            KEY email_status (email, status),
            KEY recovery_status (recovery_token, status)
        ) $charset;" );

        // 4. Funnels
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_funnels (
            id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            title      VARCHAR(255) NOT NULL DEFAULT '',
            status     VARCHAR(20) DEFAULT 'draft',
            settings   LONGTEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY status (status),
            KEY created_at (created_at),
            KEY updated_at (updated_at)
        ) $charset;" );

        // 5. Funnel Steps
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_funnel_steps (
            id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            funnel_id  BIGINT UNSIGNED NOT NULL,
            step_type  VARCHAR(50) DEFAULT 'landing',
            step_order INT DEFAULT 0,
            page_id    BIGINT UNSIGNED DEFAULT NULL,
            settings   LONGTEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY funnel_id (funnel_id),
            KEY step_type (step_type),
            KEY step_order (step_order),
            KEY funnel_step_order (funnel_id, step_order)
        ) $charset;" );

        // 6. Upsell Offers (legacy shared schema retained for Pro data compatibility).
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_upsell_offers (
            id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            title             VARCHAR(255) NOT NULL DEFAULT '',
            status            VARCHAR(20) NOT NULL DEFAULT 'draft',
            offer_type        VARCHAR(20) NOT NULL DEFAULT 'upsell',
            product_id        BIGINT UNSIGNED NOT NULL DEFAULT 0,
            discount_type     VARCHAR(20) NOT NULL DEFAULT 'none',
            discount_value    DECIMAL(10,2) NOT NULL DEFAULT 0.00,
            template          VARCHAR(50) NOT NULL DEFAULT 'classic',
            priority          INT NOT NULL DEFAULT 0,
            trigger_rules     LONGTEXT,
            display_settings  LONGTEXT,
            payment_settings  LONGTEXT,
            schedule_settings LONGTEXT,
            created_at        DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at        DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY status (status),
            KEY offer_type (offer_type),
            KEY product_id (product_id),
            KEY priority (priority),
            KEY status_priority (status, priority)
        ) $charset;" );

        // 7. Upsell Sessions (legacy shared schema retained for Pro data compatibility).
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_upsell_sessions (
            id             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            session_key    VARCHAR(100) NOT NULL,
            order_id       BIGINT UNSIGNED NOT NULL,
            funnel_id      BIGINT UNSIGNED DEFAULT NULL,
            step_id        BIGINT UNSIGNED DEFAULT NULL,
            offer_id       BIGINT UNSIGNED NOT NULL,
            customer_id    BIGINT UNSIGNED DEFAULT NULL,
            status         VARCHAR(30) NOT NULL DEFAULT 'viewed',
            currency       VARCHAR(10) NOT NULL DEFAULT '',
            offered_total  DECIMAL(10,2) NOT NULL DEFAULT 0.00,
            accepted_total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
            gateway_id     VARCHAR(100) DEFAULT NULL,
            expires_at     DATETIME NOT NULL,
            accepted_at    DATETIME DEFAULT NULL,
            declined_at    DATETIME DEFAULT NULL,
            meta           LONGTEXT,
            created_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY session_key (session_key),
            KEY order_id (order_id),
            KEY offer_id (offer_id),
            KEY status (status),
            KEY expires_at (expires_at)
        ) $charset;" );

        // 8. A/B Tests (currently coupled to the Pro Upsell manager contract).
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_ab_tests (
            id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            title       VARCHAR(255) NOT NULL DEFAULT '',
            test_type   VARCHAR(50) NOT NULL DEFAULT '',
            variant_a   LONGTEXT,
            variant_b   LONGTEXT,
            split_ratio INT NOT NULL DEFAULT 50,
            status      VARCHAR(20) NOT NULL DEFAULT 'paused',
            winner      VARCHAR(10) NOT NULL DEFAULT 'none',
            started_at  DATETIME DEFAULT NULL,
            ended_at    DATETIME DEFAULT NULL,
            created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY test_type (test_type),
            KEY status (status),
            KEY winner (winner)
        ) $charset;" );

        // 9. Pricing Rules (legacy shared schema retained for Pro data compatibility).
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_pricing_rules (
            id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            title             VARCHAR(255) NOT NULL DEFAULT '',
            status            VARCHAR(20) NOT NULL DEFAULT 'draft',
            rule_type         VARCHAR(50) NOT NULL DEFAULT 'percentage',
            discount_type     VARCHAR(20) NOT NULL DEFAULT 'percentage',
            discount_value    DECIMAL(10,2) NOT NULL DEFAULT 0.00,
            priority          INT NOT NULL DEFAULT 10,
            conditions        LONGTEXT,
            actions           LONGTEXT,
            schedule_settings LONGTEXT,
            usage_limits      LONGTEXT,
            created_at        DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at        DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY status (status),
            KEY rule_type (rule_type),
            KEY priority (priority),
            KEY status_priority (status, priority)
        ) $charset;" );

        // 10. Recommendation Campaigns (temporary Free-to-Pro data compatibility bridge).
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_recommendation_campaigns (
            id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            title               VARCHAR(255) NOT NULL DEFAULT '',
            status              VARCHAR(20) NOT NULL DEFAULT 'draft',
            placement           VARCHAR(50) NOT NULL DEFAULT 'side_cart',
            recommendation_type VARCHAR(50) NOT NULL DEFAULT 'cart_recommendation',
            source_type         VARCHAR(50) NOT NULL DEFAULT 'manual',
            source_value        LONGTEXT,
            product_ids         LONGTEXT,
            conditions          LONGTEXT,
            display_settings    LONGTEXT,
            template            VARCHAR(50) NOT NULL DEFAULT 'default',
            priority            INT NOT NULL DEFAULT 10,
            start_at            DATETIME DEFAULT NULL,
            end_at              DATETIME DEFAULT NULL,
            created_at          DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at          DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY status (status),
            KEY placement (placement),
            KEY recommendation_type (recommendation_type),
            KEY source_type (source_type),
            KEY priority (priority),
            KEY schedule (start_at, end_at),
            KEY status_placement_priority (status, placement, priority)
        ) $charset;" );

        // 11. Revenue Health Snapshots
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_revenue_health_snapshots (
            id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            snapshot_date       DATE NOT NULL,
            period_days         SMALLINT UNSIGNED NOT NULL,
            score_version       VARCHAR(20) NOT NULL DEFAULT '',
            overall_score       TINYINT UNSIGNED NOT NULL DEFAULT 0,
            status              VARCHAR(20) NOT NULL DEFAULT 'collecting',
            confidence          VARCHAR(20) NOT NULL DEFAULT 'none',
            weighted_coverage   TINYINT UNSIGNED NOT NULL DEFAULT 0,
            measured_dimensions SMALLINT UNSIGNED NOT NULL DEFAULT 0,
            total_dimensions    SMALLINT UNSIGNED NOT NULL DEFAULT 0,
            dimensions          LONGTEXT NOT NULL,
            created_at          DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at          DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY snapshot_period_version (snapshot_date, period_days, score_version),
            KEY period_date (period_days, snapshot_date),
            KEY score_version (score_version)
        ) $charset;" );

        // 12. Revenue Opportunities
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_revenue_opportunities (
            id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            opportunity_id    VARCHAR(24) NOT NULL,
            period_days       SMALLINT UNSIGNED NOT NULL,
            opportunity_key   VARCHAR(100) NOT NULL DEFAULT '',
            dimension         VARCHAR(50) NOT NULL DEFAULT '',
            severity          VARCHAR(20) NOT NULL DEFAULT 'info',
            priority          TINYINT UNSIGNED NOT NULL DEFAULT 0,
            action_key        VARCHAR(100) NOT NULL DEFAULT '',
            action_route      VARCHAR(255) NOT NULL DEFAULT '',
            state             VARCHAR(20) NOT NULL DEFAULT 'open',
            resolution_status VARCHAR(20) NOT NULL DEFAULT 'unresolved',
            evidence          LONGTEXT NOT NULL,
            first_seen_at     DATETIME NOT NULL,
            last_seen_at      DATETIME NOT NULL,
            viewed_at         DATETIME DEFAULT NULL,
            actioned_at       DATETIME DEFAULT NULL,
            dismissed_at      DATETIME DEFAULT NULL,
            dismissed_until   DATETIME DEFAULT NULL,
            dismissal_reason  VARCHAR(50) NOT NULL DEFAULT '',
            dismissed_by      BIGINT UNSIGNED DEFAULT NULL,
            resolved_at       DATETIME DEFAULT NULL,
            reopened_at       DATETIME DEFAULT NULL,
            created_at        DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at        DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY opportunity_period (opportunity_id, period_days),
            KEY period_state_updated (period_days, state, updated_at),
            KEY dismissed_until (dismissed_until),
            KEY resolution_updated (resolution_status, updated_at)
        ) $charset;" );

        self::run_legacy_abandoned_cart_token_migration();
    }

    public static function run_legacy_abandoned_cart_token_migration(): void {
        if ( 'yes' === get_option( self::LEGACY_TOKEN_MIGRATION_COMPLETE, 'no' ) ) {
            return;
        }

        if ( ! self::acquire_legacy_token_migration_lock() ) {
            return;
        }

        try {
            $has_remaining_rows = self::migrate_legacy_abandoned_cart_tokens();

            if ( null === $has_remaining_rows ) {
                self::maybe_schedule_legacy_abandoned_cart_token_migration();
                return;
            }

            if ( $has_remaining_rows ) {
                self::maybe_schedule_legacy_abandoned_cart_token_migration();
                return;
            }

            update_option( self::LEGACY_TOKEN_MIGRATION_COMPLETE, 'yes', false );
            wp_clear_scheduled_hook( self::LEGACY_TOKEN_MIGRATION_HOOK );
        } finally {
            delete_option( self::LEGACY_TOKEN_MIGRATION_LOCK );
        }
    }

    private static function maybe_schedule_legacy_abandoned_cart_token_migration(): void {
        if ( 'yes' === get_option( self::LEGACY_TOKEN_MIGRATION_COMPLETE, 'no' ) ) {
            return;
        }

        if ( wp_next_scheduled( self::LEGACY_TOKEN_MIGRATION_HOOK ) ) {
            return;
        }

        wp_schedule_single_event( time() + MINUTE_IN_SECONDS, self::LEGACY_TOKEN_MIGRATION_HOOK );
    }

    private static function acquire_legacy_token_migration_lock(): bool {
        $now = time();

        if ( add_option( self::LEGACY_TOKEN_MIGRATION_LOCK, $now, '', false ) ) {
            return true;
        }

        $locked_at = absint( get_option( self::LEGACY_TOKEN_MIGRATION_LOCK, 0 ) );
        if ( $locked_at > 0 && $locked_at < ( $now - ( 10 * MINUTE_IN_SECONDS ) ) ) {
            delete_option( self::LEGACY_TOKEN_MIGRATION_LOCK );
            return add_option( self::LEGACY_TOKEN_MIGRATION_LOCK, $now, '', false );
        }

        return false;
    }

    private static function migrate_legacy_abandoned_cart_tokens(): ?bool {
        global $wpdb;

        $table = $wpdb->prefix . 'wcf_abandoned_carts';

        if ( ! method_exists( $wpdb, 'get_results' ) || ! method_exists( $wpdb, 'get_var' ) ) {
            return null;
        }

        $wpdb->last_error = '';

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, recovery_token FROM %i WHERE recovery_token IS NOT NULL AND recovery_token != '' ORDER BY id ASC LIMIT %d",
                $table,
                self::LEGACY_TOKEN_MIGRATION_BATCH_SIZE
            ),
            ARRAY_A
        );

        if ( ! is_array( $rows ) || '' !== (string) $wpdb->last_error ) {
            return null;
        }

        foreach ( $rows as $row ) {
            $row_id = absint( $row['id'] ?? 0 );
            if ( $row_id <= 0 ) {
                continue;
            }

            $token = sanitize_text_field( (string) ( $row['recovery_token'] ?? '' ) );
            $data  = [
                'recovery_token' => '',
            ];
            $formats = [ '%s' ];

            if ( '' !== $token ) {
                $token_hash = cartlane_hash_token( $token );
                $data['recovery_token_hash']    = $token_hash;
                $data['unsubscribe_token_hash'] = $token_hash;
                $formats[] = '%s';
                $formats[] = '%s';
            }

            // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
            $wpdb->update(
                $table,
                $data,
                [ 'id' => $row_id ],
                $formats,
                [ '%d' ]
            );
        }

        $wpdb->last_error = '';

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $remaining_id = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM %i WHERE recovery_token IS NOT NULL AND recovery_token != '' ORDER BY id ASC LIMIT 1",
                $table
            )
        );

        if ( '' !== (string) $wpdb->last_error ) {
            return null;
        }

        return null !== $remaining_id;
    }

    private static function set_default_options(): void {
        $defaults = [
            'cartlane_side_cart_enabled'         => 'yes',
            'cartlane_side_cart_free_shipping'   => '',
            'cartlane_side_cart_layout'          => 'premium',
            'cartlane_side_cart_theme'           => 'light',
            'cartlane_side_cart_radius'          => 'balanced',
            'cartlane_side_cart_accent'          => 'emerald',
            'cartlane_side_cart_open_mode'       => 'always',
            'cartlane_side_cart_visibility'      => 'store_pages',
            'cartlane_checkout_optimized'        => 'yes',
            'cartlane_checkout_multistep'        => 'no',
            'cartlane_checkout_countdown'        => 'no',
            'cartlane_checkout_countdown_mins'   => 15,
            'cartlane_checkout_trust_badges'     => 'yes',
            'cartlane_checkout_color_preset'     => 'sky',
            'cartlane_abandon_enabled'           => 'yes',
            'cartlane_abandon_threshold'         => 30,
            'cartlane_abandon_email_1_delay'     => 60,
            'cartlane_abandon_email_2_delay'     => 1440,
            'cartlane_abandon_email_3_delay'     => 4320,
            'cartlane_abandon_coupon_2'          => '',
            'cartlane_abandon_coupon_3'          => '',
            'cartlane_abandon_email_from_name'   => '',
            'cartlane_abandon_email_from_email'  => '',
            'cartlane_abandon_retention_days'    => 90,
            'cartlane_abandon_require_marketing_consent' => 'no',
            'cartlane_abandon_capture_phone'     => 'yes',
            'cartlane_analytics_retention_days'  => 0,
            'cartlane_revenue_health_retention_days' => 400,
            'cartlane_revenue_opportunity_retention_days' => 400,
            'cartlane_keep_data_on_uninstall'    => 'yes',
        ];

        foreach ( $defaults as $key => $value ) {
            if ( false === get_option( $key ) ) {
                add_option( $key, $value );
            }
        }
    }

    private static function schedule_crons(): void {
        if ( ! wp_next_scheduled( 'cartlane_check_abandoned_carts' ) ) {
            wp_schedule_event( time(), 'every_15_minutes', 'cartlane_check_abandoned_carts' );
        }
        if ( ! wp_next_scheduled( 'cartlane_cleanup_analytics' ) ) {
            wp_schedule_event( time(), 'daily', 'cartlane_cleanup_analytics' );
        }
        if ( ! wp_next_scheduled( 'cartlane_cleanup_abandoned_carts' ) ) {
            wp_schedule_event( time(), 'daily', 'cartlane_cleanup_abandoned_carts' );
        }
        if ( ! wp_next_scheduled( 'cartlane_capture_revenue_health_snapshot' ) ) {
            wp_schedule_event( time(), 'daily', 'cartlane_capture_revenue_health_snapshot' );
        }
    }
}
