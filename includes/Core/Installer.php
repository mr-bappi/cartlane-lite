<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

class Installer {

    private const DB_VERSION = '1.1.8';
    private const LEGACY_TOKEN_MIGRATION_HOOK = 'cartlane_migrate_legacy_abandoned_cart_tokens';
    private const LEGACY_TOKEN_MIGRATION_LOCK = 'cartlane_legacy_token_migration_lock';
    private const LEGACY_TOKEN_MIGRATION_COMPLETE = 'cartlane_legacy_token_migration_complete';
    private const LEGACY_TOKEN_MIGRATION_BATCH_SIZE = 250;
    private const ABANDONED_EMAIL_COPY_VERSION = '2';

    public static function activate( bool $network_wide = false ): void {
        if ( is_multisite() && $network_wide ) {
            self::for_each_site( [ self::class, 'activate_site' ] );
            return;
        }

        self::activate_site();
    }

    public static function deactivate( bool $network_wide = false ): void {
        if ( is_multisite() && $network_wide ) {
            self::for_each_site( [ self::class, 'deactivate_site' ] );
            return;
        }

        self::deactivate_site();
    }

    public static function initialize_site( \WP_Site $site ): void {
        if ( ! is_multisite() || ! self::is_network_active() ) {
            return;
        }

        self::run_for_site( absint( $site->blog_id ), [ self::class, 'activate_site' ] );
    }

    private static function activate_site(): void {
        $fresh_install = false === get_option( 'cartlane_db_version', false );

        self::create_tables();
        self::backfill_recovery_sequence_identity();
        self::set_default_options();
        Onboarding_State::initialize( $fresh_install );
        self::migrate_abandoned_cart_email_defaults();
        self::schedule_crons();
        update_option( 'cartlane_version', CARTLANE_VERSION );
        update_option( 'cartlane_db_version', self::DB_VERSION );
        flush_rewrite_rules();
    }

    private static function deactivate_site(): void {
        wp_clear_scheduled_hook( 'cartlane_check_abandoned_carts' );
        wp_clear_scheduled_hook( 'cartlane_cleanup_analytics' );
        wp_clear_scheduled_hook( 'cartlane_cleanup_abandoned_carts' );
        wp_clear_scheduled_hook( self::LEGACY_TOKEN_MIGRATION_HOOK );
        delete_option( self::LEGACY_TOKEN_MIGRATION_LOCK );
        ( new \CartLane\Modules\AbandonedCart\Recovery_Scheduler() )->cancel_all();
        flush_rewrite_rules();
    }

    public static function maybe_upgrade(): void {
        $installed_db      = sanitize_text_field( (string) get_option( 'cartlane_db_version', '0' ) );
        $installed_version = sanitize_text_field( (string) get_option( 'cartlane_version', '' ) );

        if ( '0' !== $installed_db
            && version_compare( $installed_db, '1.1.5', '<' )
            && false === get_option( 'cartlane_abandon_restore_policy', false ) ) {
            update_option( 'cartlane_abandon_restore_policy', 'replace', false );
        }

        self::set_default_options();
        Onboarding_State::initialize( false );
        self::migrate_abandoned_cart_email_defaults();
        self::schedule_crons();

        $recorder          = new \CartLane\Modules\Analytics\Timeline\Recorder();

        if ( version_compare( $installed_db, self::DB_VERSION, '<' ) ) {
            self::create_tables();
            if ( version_compare( $installed_db, '1.1.6', '<' ) ) {
                self::backfill_recovery_sequence_identity();
            }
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
            event_key    CHAR(64) DEFAULT NULL,
            revenue      DECIMAL(20,8) DEFAULT 0.00000000,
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
            KEY user_created (user_id, created_at, id),
            UNIQUE KEY event_key (event_key)
        ) $charset;" );

        // 3. Abandoned Carts
        dbDelta( "CREATE TABLE {$wpdb->prefix}wcf_abandoned_carts (
            id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            user_id         BIGINT UNSIGNED DEFAULT NULL,
            email           VARCHAR(200),
            phone           VARCHAR(30),
            cart_contents   LONGTEXT,
            cart_total      DECIMAL(20,8),
            targeting_context LONGTEXT,
            recovered_revenue DECIMAL(20,8) DEFAULT NULL,
            currency        VARCHAR(10) DEFAULT 'USD',
            status          VARCHAR(20) DEFAULT 'active',
            recovery_token  VARCHAR(100),
            recovery_token_hash VARCHAR(64) DEFAULT NULL,
            legacy_recovery_token_hash VARCHAR(64) DEFAULT NULL,
            recovery_token_version TINYINT UNSIGNED DEFAULT NULL,
            recovery_token_issued_at DATETIME DEFAULT NULL,
            recovery_clicked_at DATETIME DEFAULT NULL,
            recovery_email_step TINYINT UNSIGNED DEFAULT NULL,
            recovery_attribution_source VARCHAR(32) DEFAULT NULL,
            unsubscribe_token_hash VARCHAR(64) DEFAULT NULL,
            recovery_cycle BIGINT UNSIGNED NOT NULL DEFAULT 1,
            recovery_provider_key VARCHAR(50) DEFAULT NULL,
            recovery_sequence_key VARCHAR(100) DEFAULT NULL,
            recovery_schedule_status VARCHAR(20) NOT NULL DEFAULT 'idle',
            recovery_next_step TINYINT UNSIGNED DEFAULT NULL,
            recovery_next_scheduled_at DATETIME DEFAULT NULL,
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
            KEY legacy_recovery_token_hash (legacy_recovery_token_hash),
            KEY unsubscribe_token_hash (unsubscribe_token_hash),
            KEY recovery_schedule (recovery_schedule_status, recovery_next_scheduled_at),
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
            discount_value    DECIMAL(20,8) NOT NULL DEFAULT 0.00000000,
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
            offered_total  DECIMAL(20,8) NOT NULL DEFAULT 0.00000000,
            accepted_total DECIMAL(20,8) NOT NULL DEFAULT 0.00000000,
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
            discount_value    DECIMAL(20,8) NOT NULL DEFAULT 0.00000000,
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
                "SELECT id, recovery_token, recovery_token_hash, legacy_recovery_token_hash, recovery_token_version FROM %i WHERE recovery_token IS NOT NULL AND recovery_token != '' ORDER BY id ASC LIMIT %d",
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
                $is_v2      = absint( $row['recovery_token_version'] ?? 0 ) >= 1;

                if ( $is_v2 ) {
                    $legacy_hash = sanitize_text_field( (string) ( $row['legacy_recovery_token_hash'] ?? '' ) );
                    $data['legacy_recovery_token_hash'] = '' !== $legacy_hash ? $legacy_hash : $token_hash;
                    $formats[] = '%s';
                } else {
                    $data['recovery_token_hash'] = $token_hash;
                    $formats[] = '%s';
                }

                $data['unsubscribe_token_hash'] = $token_hash;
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

    private static function backfill_recovery_sequence_identity(): void {
        global $wpdb;

        // Existing carts and queued Phase 3 actions belong to the fixed Free sequence.
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- One-time migration of the plugin-owned recovery table.
        $wpdb->query(
            "UPDATE {$wpdb->prefix}wcf_abandoned_carts
             SET recovery_provider_key = 'free',
                 recovery_sequence_key = 'free-default'
             WHERE recovery_provider_key IS NULL
                OR recovery_provider_key = ''
                OR recovery_sequence_key IS NULL
                OR recovery_sequence_key = ''"
        );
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
            'cartlane_side_cart_position'        => 'right',
            'cartlane_side_cart_width'           => 'standard',
            'cartlane_side_cart_show_reward'     => 'yes',
            'cartlane_side_cart_show_coupon'     => 'yes',
            'cartlane_side_cart_show_view_cart'  => 'yes',
            'cartlane_checkout_optimized'        => 'yes',
            'cartlane_checkout_multistep'        => 'no',
            'cartlane_checkout_countdown'        => 'no',
            'cartlane_checkout_countdown_mins'   => 15,
            'cartlane_checkout_trust_badges'     => 'yes',
            'cartlane_checkout_trust_items'      => [ 'secure', 'ssl', 'payment' ],
            'cartlane_checkout_stock_scarcity'   => 'yes',
            'cartlane_checkout_stock_threshold'  => 5,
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
            'cartlane_abandon_brand_color'        => '#B85C28',
            'cartlane_abandon_retention_days'    => 90,
            'cartlane_abandon_require_marketing_consent' => 'no',
            'cartlane_abandon_capture_phone'     => 'yes',
            'cartlane_abandon_restore_policy'     => 'ask',
            'cartlane_analytics_retention_days'  => 0,
            'cartlane_keep_data_on_uninstall'    => 'yes',
        ];

        foreach ( $defaults as $key => $value ) {
            if ( false === get_option( $key ) ) {
                add_option( $key, $value );
            }
        }
    }

    private static function migrate_abandoned_cart_email_defaults(): void {
        if ( self::ABANDONED_EMAIL_COPY_VERSION === (string) get_option( 'cartlane_abandon_email_copy_version', '' ) ) {
            return;
        }

        $old_step_2_body = implode( "\n", [
            cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
            '',
            cartlane_i18n_text( "We noticed you didn't complete your purchase. We want to make it easier with a discount for your cart.", 'cartlane' ),
            '',
            '[Cart Items Summary]',
            '',
            '[Coupon Code]',
            '',
            '[Button: Return to checkout]',
            '',
            cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
        ] );
        $new_step_2_body = implode( "\n", [
            cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
            '',
            cartlane_i18n_text( 'Your saved items are still available when stock permits. Return to your cart whenever you are ready to continue checkout.', 'cartlane' ),
            '',
            '[Cart Items Summary]',
            '',
            '[Coupon Code]',
            '',
            '[Button: Return to checkout]',
            '',
            cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
        ] );
        $old_step_3_body = implode( "\n", [
            cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
            '',
            cartlane_i18n_text( "Your cart is about to expire. After tonight, we can't guarantee these items will still be available.", 'cartlane' ),
            '',
            '[Cart Items Summary]',
            '',
            '[Coupon Code]',
            '',
            '[Button: Return to checkout]',
            '',
            cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
        ] );
        $new_step_3_body = implode( "\n", [
            cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
            '',
            cartlane_i18n_text( 'This is a final reminder about the items you saved at [Store Name]. Availability can change, so return to your cart when you are ready.', 'cartlane' ),
            '',
            '[Cart Items Summary]',
            '',
            '[Coupon Code]',
            '',
            '[Button: Return to checkout]',
            '',
            cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
        ] );
        $migrations = [
            'cartlane_abandon_email_2_subject' => [
                'known'       => [
                    "Still thinking? Here's a little discount for you",
                    cartlane_i18n_text( "Still thinking? Here's a little discount for you", 'cartlane' ),
                ],
                'replacement' => cartlane_i18n_text( 'A reminder about your saved cart', 'cartlane' ),
            ],
            'cartlane_abandon_email_2_preheader' => [
                'known'       => [
                    'A saved cart and a small offer are waiting for you.',
                    cartlane_i18n_text( 'A saved cart and a small offer are waiting for you.', 'cartlane' ),
                ],
                'replacement' => cartlane_i18n_text( 'Your saved items are ready when you are.', 'cartlane' ),
            ],
            'cartlane_abandon_email_2_body' => [
                'known'       => [ $old_step_2_body ],
                'replacement' => $new_step_2_body,
            ],
            'cartlane_abandon_email_2_cta' => [
                'known'       => [
                    'Claim My Discount Now',
                    cartlane_i18n_text( 'Claim My Discount Now', 'cartlane' ),
                ],
                'replacement' => cartlane_i18n_text( 'Return to My Cart', 'cartlane' ),
            ],
            'cartlane_abandon_email_3_subject' => [
                'known'       => [
                    'Last chance - your cart expires soon!',
                    cartlane_i18n_text( 'Last chance - your cart expires soon!', 'cartlane' ),
                ],
                'replacement' => cartlane_i18n_text( 'A final reminder about your saved cart', 'cartlane' ),
            ],
            'cartlane_abandon_email_3_preheader' => [
                'known'       => [
                    'Your saved cart may not be available much longer.',
                    cartlane_i18n_text( 'Your saved cart may not be available much longer.', 'cartlane' ),
                ],
                'replacement' => cartlane_i18n_text( 'Your saved items are still available when stock permits.', 'cartlane' ),
            ],
            'cartlane_abandon_email_3_headline' => [
                'known'       => [
                    'This is your final reminder.',
                    cartlane_i18n_text( 'This is your final reminder.', 'cartlane' ),
                ],
                'replacement' => cartlane_i18n_text( 'Your saved cart is waiting.', 'cartlane' ),
            ],
            'cartlane_abandon_email_3_body' => [
                'known'       => [ $old_step_3_body ],
                'replacement' => $new_step_3_body,
            ],
            'cartlane_abandon_email_3_cta' => [
                'known'       => [
                    'Complete My Order Now',
                    cartlane_i18n_text( 'Complete My Order Now', 'cartlane' ),
                ],
                'replacement' => cartlane_i18n_text( 'Return to My Cart', 'cartlane' ),
            ],
        ];

        foreach ( $migrations as $key => $migration ) {
            $current = get_option( $key, false );
            if ( false === $current ) {
                continue;
            }

            $known_values = array_unique( array_map( 'strval', $migration['known'] ) );
            if ( in_array( (string) $current, $known_values, true ) ) {
                update_option( $key, $migration['replacement'], false );
            }
        }

        update_option( 'cartlane_abandon_email_copy_version', self::ABANDONED_EMAIL_COPY_VERSION, false );
    }

    private static function for_each_site( callable $callback ): void {
        $site_ids = get_sites(
            [
                'fields' => 'ids',
                'number' => 0,
            ]
        );

        foreach ( is_array( $site_ids ) ? $site_ids : [] as $site_id ) {
            self::run_for_site( absint( $site_id ), $callback );
        }
    }

    private static function run_for_site( int $site_id, callable $callback ): void {
        if ( $site_id <= 0 ) {
            return;
        }

        $current_site_id = get_current_blog_id();
        if ( $current_site_id === $site_id ) {
            $callback();
            return;
        }

        switch_to_blog( $site_id );
        try {
            $callback();
        } finally {
            restore_current_blog();
        }
    }

    private static function is_network_active(): bool {
        if ( ! function_exists( 'is_plugin_active_for_network' ) ) {
            require_once ABSPATH . 'wp-admin/includes/plugin.php';
        }

        return is_plugin_active_for_network( CARTLANE_BASENAME );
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
    }
}
