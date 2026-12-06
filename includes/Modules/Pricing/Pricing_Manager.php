<?php
namespace CartLane\Modules\Pricing;

use CartLane\Core\Feature_Access;
use CartLane\Core\Store_Time;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

class Pricing_Manager {

    private const STATUSES       = [ 'draft', 'active', 'archived' ];
    private const RULE_TYPES     = [ 'percentage', 'fixed', 'bogo', 'role_based', 'quantity_tier' ];
    private const DISCOUNT_TYPES = [ 'percentage', 'fixed', 'free' ];
    private const JSON_FIELDS    = [ 'conditions', 'actions', 'schedule_settings', 'usage_limits' ];
    private const SELECT_COLUMNS = 'id, title, status, rule_type, discount_type, discount_value, priority, conditions, actions, schedule_settings, usage_limits, created_at, updated_at';
    private const BASIC_RULE_TYPES = [ 'percentage', 'fixed', 'bogo' ];
    private const BASIC_CONDITION_KEYS = [ 'scope', 'productIds', 'products', 'categoryIds', 'categories', 'minQuantity', 'minimumQuantity', 'minSubtotal', 'minimumSubtotal' ];
    private const BASIC_ACTION_KEYS = [ 'buyQuantity', 'getQuantity', 'applyTo' ];

    private ?array $free_effective_rule_ids = null;

    public function get_rules( array $args = [] ): array {
        global $wpdb;

        $args = wp_parse_args(
            $args,
            [
                'status'    => '',
                'rule_type' => '',
                'search'    => '',
                'limit'     => 50,
                'offset'    => 0,
                'order_by'  => 'priority',
                'order'     => 'ASC',
            ]
        );

        $where  = [ '1=1' ];
        $params = [];

        $status = sanitize_key( (string) $args['status'] );
        if ( '' !== $status && in_array( $status, self::STATUSES, true ) ) {
            $where[]  = 'status = %s';
            $params[] = $status;
        }

        $rule_type = sanitize_key( (string) $args['rule_type'] );
        if ( '' !== $rule_type && in_array( $rule_type, self::RULE_TYPES, true ) ) {
            $where[]  = 'rule_type = %s';
            $params[] = $rule_type;
        }

        if ( '' !== $args['search'] ) {
            $where[]  = 'title LIKE %s';
            $params[] = '%' . $wpdb->esc_like( sanitize_text_field( (string) $args['search'] ) ) . '%';
        }

        $allowed_order_by = [ 'priority', 'created_at', 'updated_at', 'title' ];
        $order_by         = in_array( $args['order_by'], $allowed_order_by, true ) ? $args['order_by'] : 'priority';
        $order            = 'DESC' === strtoupper( (string) $args['order'] ) ? 'DESC' : 'ASC';
        $limit            = min( 100, max( 1, absint( $args['limit'] ) ) );
        $offset           = max( 0, absint( $args['offset'] ) );
        $table            = esc_sql( $wpdb->prefix . 'wcf_pricing_rules' );

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table/order fragments are plugin-owned and allowlisted; values remain prepared.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                'SELECT ' . self::SELECT_COLUMNS . " FROM {$table} WHERE " . implode( ' AND ', $where ) . " ORDER BY {$order_by} {$order}, id ASC LIMIT %d OFFSET %d",
                ...array_merge( $params, [ $limit, $offset ] )
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return $this->decorate_rules( array_map( [ $this, 'format_rule' ], is_array( $rows ) ? $rows : [] ) );
    }

    public function count_rules( array $args = [] ): int {
        global $wpdb;

        $args = wp_parse_args( $args, [ 'status' => '', 'rule_type' => '', 'search' => '' ] );

        $status        = sanitize_key( (string) $args['status'] );
        $rule_type     = sanitize_key( (string) $args['rule_type'] );
        $has_status    = '' !== $status && in_array( $status, self::STATUSES, true );
        $has_rule_type = '' !== $rule_type && in_array( $rule_type, self::RULE_TYPES, true );
        $has_search    = '' !== $args['search'];
        $search        = $has_search
            ? '%' . $wpdb->esc_like( sanitize_text_field( (string) $args['search'] ) ) . '%'
            : '';
        $table         = $wpdb->prefix . 'wcf_pricing_rules';
        $filter_mask   = ( $has_status ? 1 : 0 ) | ( $has_rule_type ? 2 : 0 ) | ( $has_search ? 4 : 0 );

        // Keep query templates static so Plugin Check can verify every database parameter is prepared.
        switch ( $filter_mask ) {
            case 1:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s', $table, $status )
                );
            case 2:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE rule_type = %s', $table, $rule_type )
                );
            case 3:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s AND rule_type = %s', $table, $status, $rule_type )
                );
            case 4:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE title LIKE %s', $table, $search )
                );
            case 5:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s AND title LIKE %s', $table, $status, $search )
                );
            case 6:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE rule_type = %s AND title LIKE %s', $table, $rule_type, $search )
                );
            case 7:
                return (int) $wpdb->get_var(
                    $wpdb->prepare(
                        'SELECT COUNT(*) FROM %i WHERE status = %s AND rule_type = %s AND title LIKE %s',
                        $table,
                        $status,
                        $rule_type,
                        $search
                    )
                );
            default:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i', $table )
                );
        }
    }

    public function get_rule( int $rule_id ): ?array {
        global $wpdb;

        if ( $rule_id <= 0 ) {
            return null;
        }

        // phpcs:disable WordPress.DB.PreparedSQL.NotPrepared -- Select columns are an internal constant allowlist.
        $row = $wpdb->get_row(
            $wpdb->prepare(
                'SELECT ' . self::SELECT_COLUMNS . " FROM {$wpdb->prefix}wcf_pricing_rules WHERE id = %d",
                $rule_id
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.PreparedSQL.NotPrepared

        if ( ! $row ) {
            return null;
        }

        $rules = $this->decorate_rules( [ $this->format_rule( $row ) ] );
        return $rules[0] ?? null;
    }

    public function count_effective_active_rules(): int {
        if ( cartlane_is_pro() ) {
            return $this->count_rules( [ 'status' => 'active' ] );
        }

        return count( $this->get_free_effective_rule_ids() );
    }

    public function get_effective_rules( int $limit = 100 ): array {
        $limit = min( 100, max( 1, absint( $limit ) ) );
        $rules = $this->get_rules(
            [
                'status'   => 'active',
                'limit'    => $limit,
                'order_by' => 'priority',
                'order'    => 'ASC',
            ]
        );

        return array_values( array_filter( $rules, static fn( array $rule ): bool => ! empty( $rule['effective'] ) ) );
    }

    public function create_rule( array $data ): int|\WP_Error {
        global $wpdb;

        $validation = $this->validate_rule_payload( $data, true );
        if ( is_wp_error( $validation ) ) {
            return $validation;
        }

        $clean      = $this->sanitize_rule_payload( $data );
        $activation = $this->validate_activation( $this->rule_from_storage_payload( $clean ), 0, false );
        if ( is_wp_error( $activation ) ) {
            return $activation;
        }

        $result = $wpdb->insert(
            $wpdb->prefix . 'wcf_pricing_rules',
            [
                'title'             => $clean['title'],
                'status'            => $clean['status'],
                'rule_type'         => $clean['rule_type'],
                'discount_type'     => $clean['discount_type'],
                'discount_value'    => $clean['discount_value'],
                'priority'          => $clean['priority'],
                'conditions'        => wp_json_encode( $clean['conditions'] ),
                'actions'           => wp_json_encode( $clean['actions'] ),
                'schedule_settings' => wp_json_encode( $clean['schedule_settings'] ),
                'usage_limits'      => wp_json_encode( $clean['usage_limits'] ),
            ],
            [ '%s', '%s', '%s', '%s', '%f', '%d', '%s', '%s', '%s', '%s' ]
        );

        if ( false === $result ) {
            return 0;
        }

        $rule_id = (int) $wpdb->insert_id;
        $this->reset_effective_cache();
        $this->record_configuration_change( 'created', $rule_id, $clean['status'] );
        return $rule_id;
    }

    public function update_rule( int $rule_id, array $data ): bool|\WP_Error {
        global $wpdb;

        $existing = $this->get_rule( $rule_id );
        if ( $rule_id <= 0 || ! $existing ) {
            return false;
        }

        $validation = $this->validate_rule_payload( $data, false );
        if ( is_wp_error( $validation ) ) {
            return $validation;
        }

        $clean = $this->sanitize_rule_payload( $data, false );
        if ( empty( $clean ) ) {
            return false;
        }

        $candidate  = array_merge( $existing, $this->rule_from_storage_payload( $clean ) );
        $activation = $this->validate_activation(
            $candidate,
            $rule_id,
            'active' === sanitize_key( (string) ( $existing['status'] ?? '' ) )
        );
        if ( is_wp_error( $activation ) ) {
            return $activation;
        }

        $update = [];
        $format = [];
        foreach ( $clean as $key => $value ) {
            if ( in_array( $key, self::JSON_FIELDS, true ) ) {
                $update[ $key ] = wp_json_encode( $value );
                $format[]       = '%s';
                continue;
            }

            $update[ $key ] = $value;
            $format[]       = 'priority' === $key ? '%d' : ( 'discount_value' === $key ? '%f' : '%s' );
        }

        $updated = false !== $wpdb->update(
            $wpdb->prefix . 'wcf_pricing_rules',
            $update,
            [ 'id' => $rule_id ],
            $format,
            [ '%d' ]
        );

        if ( $updated ) {
            $this->reset_effective_cache();
            $this->record_configuration_change( 'updated', $rule_id, (string) ( $clean['status'] ?? '' ) );
        }

        return $updated;
    }

    public function delete_rule( int $rule_id ): bool {
        global $wpdb;

        if ( $rule_id <= 0 || ! $this->get_rule( $rule_id ) ) {
            return false;
        }

        $deleted = false !== $wpdb->delete( $wpdb->prefix . 'wcf_pricing_rules', [ 'id' => $rule_id ], [ '%d' ] );
        if ( $deleted ) {
            $this->reset_effective_cache();
            $this->record_configuration_change( 'deleted', $rule_id );
        }

        return $deleted;
    }

    public function duplicate_rule( int $rule_id ): int|\WP_Error {
        $rule = $this->get_rule( $rule_id );
        if ( ! $rule ) {
            return 0;
        }

        $rule['title'] = sprintf(
            /* translators: %s: Pricing rule title. */
            cartlane_i18n_text( '%s (Copy)', 'cartlane' ),
            sanitize_text_field( (string) $rule['title'] )
        );
        $rule['status'] = 'draft';
        unset( $rule['id'], $rule['planBlocked'], $rule['effective'], $rule['freeCompatible'] );

        return $this->create_rule( $rule );
    }

    public function archive_rule( int $rule_id ): bool|\WP_Error {
        return $this->update_rule( $rule_id, [ 'status' => 'archived' ] );
    }

    public function validate_rule_payload( array $data, bool $creating ): bool|\WP_Error {
        $title = sanitize_text_field( (string) ( $data['title'] ?? '' ) );
        if ( $creating && '' === $title ) {
            return new \WP_Error( 'cartlane_pricing_title_required', cartlane_i18n_text( 'Rule title is required.', 'cartlane' ), [ 'status' => 400 ] );
        }

        if ( array_key_exists( 'status', $data ) ) {
            $status = sanitize_key( (string) $data['status'] );
            if ( ! in_array( $status, self::STATUSES, true ) ) {
                return new \WP_Error( 'cartlane_pricing_invalid_status', cartlane_i18n_text( 'Invalid pricing rule status.', 'cartlane' ), [ 'status' => 400 ] );
            }
        }

        $rule_type = sanitize_key( (string) ( $data['ruleType'] ?? $data['rule_type'] ?? '' ) );
        if ( '' !== $rule_type && ! in_array( $rule_type, self::RULE_TYPES, true ) ) {
            return new \WP_Error( 'cartlane_pricing_invalid_rule_type', cartlane_i18n_text( 'Invalid pricing rule type.', 'cartlane' ), [ 'status' => 400 ] );
        }
        if ( 'role_based' === $rule_type && ! Feature_Access::capability( 'pricing', 'role_targeting' ) ) {
            return $this->capability_error( 'role_targeting', cartlane_i18n_text( 'Role-based pricing requires CartLane Pro.', 'cartlane' ) );
        }
        if ( 'quantity_tier' === $rule_type && ! Feature_Access::capability( 'pricing', 'quantity_tiers' ) ) {
            return $this->capability_error( 'quantity_tiers', cartlane_i18n_text( 'Quantity-tier pricing requires CartLane Pro.', 'cartlane' ) );
        }

        $discount_type = sanitize_key( (string) ( $data['discountType'] ?? $data['discount_type'] ?? '' ) );
        if ( '' !== $discount_type && ! in_array( $discount_type, self::DISCOUNT_TYPES, true ) ) {
            return new \WP_Error( 'cartlane_pricing_invalid_discount_type', cartlane_i18n_text( 'Invalid discount type.', 'cartlane' ), [ 'status' => 400 ] );
        }

        $discount_value = (float) ( $data['discountValue'] ?? $data['discount_value'] ?? 0 );
        if ( $discount_value < 0 ) {
            return new \WP_Error( 'cartlane_pricing_invalid_discount_value', cartlane_i18n_text( 'Discount value cannot be negative.', 'cartlane' ), [ 'status' => 400 ] );
        }
        if ( 'percentage' === $discount_type && $discount_value > 100 ) {
            return new \WP_Error( 'cartlane_pricing_invalid_discount_value', cartlane_i18n_text( 'Percentage discount cannot exceed 100.', 'cartlane' ), [ 'status' => 400 ] );
        }

        if ( array_key_exists( 'conditions', $data ) ) {
            $conditions = $this->sanitize_deep( (array) $data['conditions'] );
            $roles      = $this->normalize_key_list( $conditions['customerRoles'] ?? $conditions['roles'] ?? [] );
            if ( ! empty( $roles ) && ! Feature_Access::capability( 'pricing', 'role_targeting' ) ) {
                return $this->capability_error( 'role_targeting', cartlane_i18n_text( 'Customer-role pricing requires CartLane Pro.', 'cartlane' ) );
            }
            if ( $this->has_unknown_meaningful_keys( $conditions, self::BASIC_CONDITION_KEYS ) && ! Feature_Access::capability( 'pricing', 'advanced_targeting' ) ) {
                return $this->capability_error( 'advanced_targeting', cartlane_i18n_text( 'Advanced pricing conditions require CartLane Pro.', 'cartlane' ) );
            }
        }

        $schedule = (array) ( $data['scheduleSettings'] ?? $data['schedule_settings'] ?? [] );
        if ( $this->has_meaningful_values( $schedule ) && ! Feature_Access::capability( 'pricing', 'schedules' ) ) {
            return $this->capability_error( 'schedules', cartlane_i18n_text( 'Pricing schedules require CartLane Pro.', 'cartlane' ) );
        }

        $usage_limits = (array) ( $data['usageLimits'] ?? $data['usage_limits'] ?? [] );
        if ( $this->has_positive_numeric_value( $usage_limits ) && ! Feature_Access::capability( 'pricing', 'usage_limits' ) ) {
            return $this->capability_error( 'usage_limits', cartlane_i18n_text( 'Pricing usage limits require CartLane Pro.', 'cartlane' ) );
        }

        if ( array_key_exists( 'actions', $data ) ) {
            $actions = $this->sanitize_deep( (array) $data['actions'] );
            if ( $this->has_unknown_meaningful_keys( $actions, self::BASIC_ACTION_KEYS ) && ! Feature_Access::capability( 'pricing', 'advanced_bogo' ) ) {
                return $this->capability_error( 'advanced_bogo', cartlane_i18n_text( 'Advanced BOGO actions require CartLane Pro.', 'cartlane' ) );
            }
        }

        return true;
    }

    public function is_free_compatible_rule( array $rule ): bool {
        $rule_type     = sanitize_key( (string) ( $rule['ruleType'] ?? $rule['rule_type'] ?? '' ) );
        $discount_type = sanitize_key( (string) ( $rule['discountType'] ?? $rule['discount_type'] ?? '' ) );
        $conditions    = is_array( $rule['conditions'] ?? null ) ? $rule['conditions'] : [];
        $actions       = is_array( $rule['actions'] ?? null ) ? $rule['actions'] : [];
        $schedule      = is_array( $rule['scheduleSettings'] ?? $rule['schedule_settings'] ?? null ) ? (array) ( $rule['scheduleSettings'] ?? $rule['schedule_settings'] ) : [];
        $usage         = is_array( $rule['usageLimits'] ?? $rule['usage_limits'] ?? null ) ? (array) ( $rule['usageLimits'] ?? $rule['usage_limits'] ) : [];

        if ( ! in_array( $rule_type, self::BASIC_RULE_TYPES, true ) ) {
            return false;
        }
        if ( 'percentage' === $rule_type && 'percentage' !== $discount_type ) {
            return false;
        }
        if ( 'fixed' === $rule_type && 'fixed' !== $discount_type ) {
            return false;
        }
        if ( 'bogo' === $rule_type && 'free' !== $discount_type ) {
            return false;
        }
        if ( $this->has_meaningful_values( $schedule ) || $this->has_positive_numeric_value( $usage ) ) {
            return false;
        }
        if ( ! empty( $this->normalize_key_list( $conditions['customerRoles'] ?? $conditions['roles'] ?? [] ) ) ) {
            return false;
        }
        if ( $this->has_unknown_meaningful_keys( $conditions, self::BASIC_CONDITION_KEYS ) ) {
            return false;
        }
        if ( $this->has_unknown_meaningful_keys( $actions, self::BASIC_ACTION_KEYS ) ) {
            return false;
        }

        $scope = sanitize_key( (string) ( $conditions['scope'] ?? 'all_products' ) );
        if ( ! in_array( $scope, [ '', 'all_products', 'product_ids', 'category_ids' ], true ) ) {
            return false;
        }

        if ( 'bogo' === $rule_type ) {
            $buy_qty  = absint( $actions['buyQuantity'] ?? $conditions['buyQuantity'] ?? 0 );
            $get_qty  = absint( $actions['getQuantity'] ?? $conditions['getQuantity'] ?? 0 );
            $apply_to = sanitize_key( (string) ( $actions['applyTo'] ?? 'matching_items' ) );
            if ( $buy_qty < 1 || $get_qty < 1 || ! in_array( $apply_to, [ '', 'matching_items' ], true ) ) {
                return false;
            }
        }

        return true;
    }

    public function rule_matches_cart_item( array $rule, array $cart_item, array $context = [] ): bool {
        if ( 'active' !== sanitize_key( (string) ( $rule['status'] ?? '' ) ) ) {
            return false;
        }

        if ( $this->is_free_compatible_rule( $rule ) ) {
            $matches = $this->basic_conditions_match( (array) ( $rule['conditions'] ?? [] ), $cart_item, $context );
            return (bool) apply_filters( 'cartlane_pricing_basic_rule_matches', $matches, $rule, $cart_item, $context );
        }

        if ( ! cartlane_is_pro() ) {
            return false;
        }

        return (bool) apply_filters( 'cartlane_pricing_advanced_rule_matches', false, $rule, $cart_item, $context );
    }

    public function calculate_rule_price( array $rule, float $base_price, int $quantity = 1 ): float {
        $base_price = max( 0, $base_price );
        $quantity   = max( 1, $quantity );

        if ( ! $this->is_free_compatible_rule( $rule ) ) {
            $price = cartlane_is_pro()
                ? (float) apply_filters( 'cartlane_pricing_advanced_rule_price', $base_price, $rule, $base_price, $quantity )
                : $base_price;
            return $this->round_price( max( 0, $price ) );
        }

        $rule_type = sanitize_key( (string) ( $rule['ruleType'] ?? '' ) );
        $value     = max( 0.0, (float) ( $rule['discountValue'] ?? 0 ) );

        if ( 'bogo' === $rule_type ) {
            return $this->calculate_bogo_price( $rule, $base_price, $quantity );
        }
        if ( 'fixed' === $rule_type ) {
            return $this->round_price( max( 0, $base_price - $value ) );
        }

        return $this->round_price( max( 0, $base_price * ( 1 - ( min( 100, $value ) / 100 ) ) ) );
    }

    private function validate_activation( array $candidate, int $rule_id, bool $already_active ): bool|\WP_Error {
        if ( 'active' !== sanitize_key( (string) ( $candidate['status'] ?? '' ) ) ) {
            return true;
        }

        if ( cartlane_is_pro() || $already_active ) {
            return true;
        }

        if ( ! $this->is_free_compatible_rule( $candidate ) ) {
            return $this->capability_error( 'activate', cartlane_i18n_text( 'This rule uses Pro-only pricing settings and cannot run on CartLane Free.', 'cartlane' ) );
        }

        $active_count = $this->count_effective_free_rules( $rule_id );
        if ( Feature_Access::can_activate( 'pricing', $active_count ) ) {
            return true;
        }

        return new \WP_Error(
            'cartlane_plan_limit_reached',
            cartlane_i18n_text( 'CartLane Free supports one active pricing rule. Keep other rules as drafts or upgrade for unlimited active rules.', 'cartlane' ),
            array_merge( [ 'status' => 409 ], Feature_Access::plan_limit_details( 'pricing', $active_count ) )
        );
    }

    private function count_effective_free_rules( int $exclude_id = 0 ): int {
        $ids = $this->get_free_effective_rule_ids();
        if ( $exclude_id > 0 ) {
            $ids = array_values( array_filter( $ids, static fn( int $id ): bool => $id !== $exclude_id ) );
        }
        return count( $ids );
    }

    private function get_free_effective_rule_ids(): array {
        global $wpdb;

        if ( null !== $this->free_effective_rule_ids ) {
            return $this->free_effective_rule_ids;
        }

        $limit = Feature_Access::active_limit( 'pricing' );
        $slots = null === $limit || 0 === $limit ? PHP_INT_MAX : max( 0, $limit );
        if ( 0 === $slots ) {
            $this->free_effective_rule_ids = [];
            return [];
        }

        $table      = esc_sql( $wpdb->prefix . 'wcf_pricing_rules' );
        $batch_size = 50;
        $offset     = 0;
        $effective  = [];

        do {
            // Filter obvious Pro-only rule types in SQL, then verify JSON-backed
            // conditions/actions in PHP before a rule consumes a Free slot.
            // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table identifier and fixed SQL fragments; pagination values remain prepared.
            $rows = $wpdb->get_results(
                $wpdb->prepare(
                    'SELECT ' . self::SELECT_COLUMNS . " FROM {$table} WHERE status = 'active' AND rule_type IN ('percentage','fixed','bogo') ORDER BY priority ASC, id ASC LIMIT %d OFFSET %d",
                    $batch_size,
                    $offset
                ),
                ARRAY_A
            );
            // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

            $rows      = is_array( $rows ) ? $rows : [];
            $row_count = count( $rows );
            foreach ( $rows as $row ) {
                $rule = $this->format_rule( $row );
                if ( ! $this->is_free_compatible_rule( $rule ) ) {
                    continue;
                }

                $effective[] = absint( $rule['id'] ?? 0 );
                if ( count( $effective ) >= $slots ) {
                    break 2;
                }
            }

            $offset += $row_count;
        } while ( $row_count === $batch_size );

        $this->free_effective_rule_ids = array_values( array_filter( array_unique( $effective ) ) );
        return $this->free_effective_rule_ids;
    }

    private function decorate_rules( array $rules ): array {
        if ( empty( $rules ) ) {
            return [];
        }

        if ( cartlane_is_pro() ) {
            return array_map(
                function( array $rule ): array {
                    $rule['freeCompatible'] = $this->is_free_compatible_rule( $rule );
                    $rule['planBlocked']    = false;
                    $rule['effective']      = 'active' === sanitize_key( (string) ( $rule['status'] ?? '' ) );
                    return $rule;
                },
                $rules
            );
        }

        $effective_ids = array_fill_keys( $this->get_free_effective_rule_ids(), true );
        return array_map(
            function( array $rule ) use ( $effective_ids ): array {
                $id                     = absint( $rule['id'] ?? 0 );
                $active                 = 'active' === sanitize_key( (string) ( $rule['status'] ?? '' ) );
                $rule['freeCompatible'] = $this->is_free_compatible_rule( $rule );
                $rule['effective']      = $active && isset( $effective_ids[ $id ] );
                $rule['planBlocked']    = $active && ! $rule['effective'];
                return $rule;
            },
            $rules
        );
    }

    private function sanitize_rule_payload( array $data, bool $with_defaults = true ): array {
        $defaults = [
            'title'             => cartlane_i18n_text( 'New Pricing Rule', 'cartlane' ),
            'status'            => 'draft',
            'rule_type'         => 'percentage',
            'discount_type'     => 'percentage',
            'discount_value'    => 10.0,
            'priority'          => 10,
            'conditions'        => [],
            'actions'           => [],
            'schedule_settings' => [],
            'usage_limits'      => [],
        ];

        $source = $with_defaults ? wp_parse_args( $this->normalize_payload_keys( $data ), $defaults ) : $this->normalize_payload_keys( $data );
        $clean  = [];

        foreach ( $source as $key => $value ) {
            switch ( $key ) {
                case 'title':
                    $clean['title'] = sanitize_text_field( (string) $value );
                    break;
                case 'status':
                    $status          = sanitize_key( (string) $value );
                    $clean['status'] = in_array( $status, self::STATUSES, true ) ? $status : 'draft';
                    break;
                case 'rule_type':
                    $rule_type          = sanitize_key( (string) $value );
                    $clean['rule_type'] = in_array( $rule_type, self::RULE_TYPES, true ) ? $rule_type : 'percentage';
                    break;
                case 'discount_type':
                    $discount_type          = sanitize_key( (string) $value );
                    $clean['discount_type'] = in_array( $discount_type, self::DISCOUNT_TYPES, true ) ? $discount_type : 'percentage';
                    break;
                case 'discount_value':
                    $clean['discount_value'] = max( 0.0, (float) $value );
                    break;
                case 'priority':
                    $clean['priority'] = max( 0, min( 999, absint( $value ) ) );
                    break;
                case 'conditions':
                    $clean['conditions'] = $this->normalize_conditions( $this->sanitize_deep( (array) $value ) );
                    break;
                case 'actions':
                    $clean['actions'] = $this->normalize_actions( $this->sanitize_deep( (array) $value ) );
                    break;
                case 'schedule_settings':
                    $clean['schedule_settings'] = $this->normalize_schedule_for_storage( $this->sanitize_deep( (array) $value ) );
                    break;
                case 'usage_limits':
                    $clean['usage_limits'] = $this->sanitize_deep( (array) $value );
                    break;
            }
        }

        if ( isset( $clean['discount_type'], $clean['discount_value'] ) && 'percentage' === $clean['discount_type'] ) {
            $clean['discount_value'] = min( 100, $clean['discount_value'] );
        }

        return $clean;
    }

    private function normalize_payload_keys( array $data ): array {
        $aliases = [
            'ruleType'         => 'rule_type',
            'discountType'     => 'discount_type',
            'discountValue'    => 'discount_value',
            'scheduleSettings' => 'schedule_settings',
            'usageLimits'      => 'usage_limits',
        ];
        foreach ( $aliases as $camel => $snake ) {
            if ( array_key_exists( $camel, $data ) && ! array_key_exists( $snake, $data ) ) {
                $data[ $snake ] = $data[ $camel ];
            }
            unset( $data[ $camel ] );
        }
        return $data;
    }

    private function rule_from_storage_payload( array $clean ): array {
        $mapped  = [];
        $aliases = [
            'rule_type'         => 'ruleType',
            'discount_type'     => 'discountType',
            'discount_value'    => 'discountValue',
            'schedule_settings' => 'scheduleSettings',
            'usage_limits'      => 'usageLimits',
        ];
        foreach ( $clean as $key => $value ) {
            $mapped[ $aliases[ $key ] ?? $key ] = $value;
        }
        return $mapped;
    }

    private function format_rule( array $row ): array {
        return [
            'id'               => (int) $row['id'],
            'title'            => (string) $row['title'],
            'status'           => (string) $row['status'],
            'ruleType'         => (string) $row['rule_type'],
            'discountType'     => (string) $row['discount_type'],
            'discountValue'    => (float) $row['discount_value'],
            'priority'         => (int) $row['priority'],
            'conditions'       => $this->decode_json_array( (string) ( $row['conditions'] ?? '' ) ),
            'actions'          => $this->decode_json_array( (string) ( $row['actions'] ?? '' ) ),
            'scheduleSettings' => $this->format_schedule_for_admin( $this->decode_json_array( (string) ( $row['schedule_settings'] ?? '' ) ) ),
            'usageLimits'      => $this->decode_json_array( (string) ( $row['usage_limits'] ?? '' ) ),
            'createdAt'        => (string) ( $row['created_at'] ?? '' ),
            'updatedAt'        => (string) ( $row['updated_at'] ?? '' ),
        ];
    }

    private function basic_conditions_match( array $conditions, array $cart_item, array $context ): bool {
        $quantity = max( 1, absint( $cart_item['quantity'] ?? 1 ) );
        $minimum_quantity = absint( $conditions['minQuantity'] ?? $conditions['minimumQuantity'] ?? 0 );
        if ( $minimum_quantity > 0 && $quantity < $minimum_quantity ) {
            return false;
        }

        $minimum_subtotal = (float) ( $conditions['minSubtotal'] ?? $conditions['minimumSubtotal'] ?? 0 );
        if ( $minimum_subtotal > 0 && (float) ( $context['subtotal'] ?? 0 ) < $minimum_subtotal ) {
            return false;
        }

        $product_ids = $this->normalize_int_list( $conditions['productIds'] ?? $conditions['products'] ?? [] );
        if ( ! empty( $product_ids ) ) {
            $candidate_ids = array_filter(
                [
                    absint( $cart_item['product_id'] ?? 0 ),
                    absint( $cart_item['variation_id'] ?? 0 ),
                    isset( $cart_item['data'] ) && is_object( $cart_item['data'] ) && method_exists( $cart_item['data'], 'get_id' ) ? absint( $cart_item['data']->get_id() ) : 0,
                ]
            );
            if ( empty( array_intersect( $product_ids, $candidate_ids ) ) ) {
                return false;
            }
        }

        $category_ids = $this->normalize_int_list( $conditions['categoryIds'] ?? $conditions['categories'] ?? [] );
        if ( ! empty( $category_ids ) ) {
            $product_id = absint( $cart_item['product_id'] ?? 0 );
            if ( $product_id <= 0 || ! function_exists( 'has_term' ) || ! has_term( $category_ids, 'product_cat', $product_id ) ) {
                return false;
            }
        }

        return true;
    }

    private function calculate_bogo_price( array $rule, float $base_price, int $quantity ): float {
        $actions  = (array) ( $rule['actions'] ?? [] );
        $buy_qty  = max( 1, absint( $actions['buyQuantity'] ?? 1 ) );
        $get_qty  = max( 1, absint( $actions['getQuantity'] ?? 1 ) );
        $set_size = $buy_qty + $get_qty;

        if ( $quantity < $set_size ) {
            return $this->round_price( $base_price );
        }

        $free_units = intdiv( $quantity, $set_size ) * $get_qty;
        $paid_units = max( 0, $quantity - $free_units );
        return $this->round_price( ( $base_price * $paid_units ) / $quantity );
    }

    private function normalize_conditions( array $conditions ): array {
        if ( isset( $conditions['productIds'] ) ) {
            $conditions['productIds'] = $this->normalize_int_list( $conditions['productIds'] );
        }
        if ( isset( $conditions['categoryIds'] ) ) {
            $conditions['categoryIds'] = $this->normalize_int_list( $conditions['categoryIds'] );
        }
        if ( isset( $conditions['customerRoles'] ) ) {
            $conditions['customerRoles'] = $this->normalize_key_list( $conditions['customerRoles'] );
        }
        foreach ( [ 'minQuantity', 'minimumQuantity' ] as $key ) {
            if ( isset( $conditions[ $key ] ) ) {
                $conditions[ $key ] = absint( $conditions[ $key ] );
            }
        }
        foreach ( [ 'minSubtotal', 'minimumSubtotal' ] as $key ) {
            if ( isset( $conditions[ $key ] ) ) {
                $conditions[ $key ] = max( 0, (float) $conditions[ $key ] );
            }
        }
        if ( isset( $conditions['scope'] ) ) {
            $conditions['scope'] = sanitize_key( (string) $conditions['scope'] );
        }
        return $conditions;
    }

    private function normalize_actions( array $actions ): array {
        foreach ( [ 'buyQuantity', 'getQuantity' ] as $key ) {
            if ( isset( $actions[ $key ] ) ) {
                $actions[ $key ] = absint( $actions[ $key ] );
            }
        }
        if ( isset( $actions['applyTo'] ) ) {
            $actions['applyTo'] = sanitize_key( (string) $actions['applyTo'] );
        }
        return $actions;
    }

    private function normalize_schedule_for_storage( array $schedule ): array {
        $aliases = [
            'startsAt' => [ 'startsAt', 'startAt', 'startsat', 'starts_at' ],
            'endsAt'   => [ 'endsAt', 'endAt', 'endsat', 'ends_at' ],
        ];
        foreach ( $aliases as $canonical => $keys ) {
            $value = null;
            foreach ( $keys as $key ) {
                if ( array_key_exists( $key, $schedule ) ) {
                    $value = $schedule[ $key ];
                    break;
                }
            }
            foreach ( $keys as $key ) {
                unset( $schedule[ $key ] );
            }
            if ( null !== $value ) {
                $schedule[ $canonical ] = Store_Time::site_input_to_utc_iso( $value );
            }
        }
        return $schedule;
    }

    private function format_schedule_for_admin( array $schedule ): array {
        $aliases = [
            'startsAt' => [ 'startsAt', 'startAt', 'startsat', 'starts_at' ],
            'endsAt'   => [ 'endsAt', 'endAt', 'endsat', 'ends_at' ],
        ];
        foreach ( $aliases as $canonical => $keys ) {
            $value = null;
            foreach ( $keys as $key ) {
                if ( array_key_exists( $key, $schedule ) ) {
                    $value = $schedule[ $key ];
                    break;
                }
            }
            foreach ( $keys as $key ) {
                unset( $schedule[ $key ] );
            }
            if ( null !== $value ) {
                $schedule[ $canonical ] = Store_Time::schedule_to_site_input( $value );
            }
        }
        return $schedule;
    }

    private function sanitize_deep( mixed $value ): mixed {
        if ( is_array( $value ) ) {
            $clean = [];
            foreach ( $value as $key => $item ) {
                $clean[ is_string( $key ) ? $this->sanitize_json_key( $key ) : $key ] = $this->sanitize_deep( $item );
            }
            return $clean;
        }
        if ( is_bool( $value ) || is_int( $value ) || is_float( $value ) || null === $value ) {
            return $value;
        }
        return sanitize_text_field( (string) $value );
    }

    private function sanitize_json_key( string $key ): string {
        $key = preg_replace( '/[^A-Za-z0-9_\-]/', '', $key );
        return '' === $key ? 'item' : $key;
    }

    private function normalize_int_list( mixed $value ): array {
        if ( is_string( $value ) ) {
            $decoded = json_decode( $value, true );
            $value   = is_array( $decoded ) ? $decoded : preg_split( '/[,\s]+/', $value );
        }
        if ( ! is_array( $value ) ) {
            $value = [ $value ];
        }
        return array_values( array_unique( array_filter( array_map( 'absint', $value ) ) ) );
    }

    private function normalize_key_list( mixed $value ): array {
        if ( is_string( $value ) ) {
            $decoded = json_decode( $value, true );
            $value   = is_array( $decoded ) ? $decoded : preg_split( '/[,\s]+/', $value );
        }
        if ( ! is_array( $value ) ) {
            $value = [ $value ];
        }
        return array_values( array_filter( array_unique( array_map( static fn( mixed $item ): string => sanitize_key( (string) $item ), $value ) ) ) );
    }

    private function has_meaningful_values( array $values ): bool {
        foreach ( $values as $value ) {
            if ( is_array( $value ) ) {
                if ( $this->has_meaningful_values( $value ) ) {
                    return true;
                }
                continue;
            }
            if ( null !== $value && '' !== trim( (string) $value ) && '0' !== trim( (string) $value ) ) {
                return true;
            }
        }
        return false;
    }

    private function has_positive_numeric_value( array $values ): bool {
        foreach ( $values as $value ) {
            if ( is_array( $value ) && $this->has_positive_numeric_value( $value ) ) {
                return true;
            }
            if ( is_numeric( $value ) && (float) $value > 0 ) {
                return true;
            }
        }
        return false;
    }

    private function has_unknown_meaningful_keys( array $values, array $allowed_keys ): bool {
        foreach ( $values as $key => $value ) {
            if ( in_array( (string) $key, $allowed_keys, true ) ) {
                continue;
            }
            if ( is_array( $value ) ? $this->has_meaningful_values( $value ) : ( null !== $value && '' !== trim( (string) $value ) && '0' !== trim( (string) $value ) ) ) {
                return true;
            }
        }
        return false;
    }

    private function decode_json_array( string $json ): array {
        $decoded = json_decode( $json, true );
        return is_array( $decoded ) ? $decoded : [];
    }

    private function round_price( float $price ): float {
        $decimals = function_exists( 'wc_get_price_decimals' ) ? wc_get_price_decimals() : 2;
        return round( $price, max( 0, (int) $decimals ) );
    }

    private function capability_error( string $capability, string $message ): \WP_Error {
        return new \WP_Error(
            'cartlane_pro_capability_required',
            $message,
            [
                'status'     => 403,
                'feature'    => 'pricing',
                'capability' => sanitize_key( $capability ),
                'upgradeUrl' => Feature_Access::upgrade_url(),
            ]
        );
    }

    private function record_configuration_change( string $change_type, int $rule_id, string $status = '' ): void {
        do_action(
            'cartlane_revenue_configuration_changed',
            'pricing',
            $change_type,
            $rule_id,
            [ 'status' => sanitize_key( $status ) ]
        );
    }

    private function reset_effective_cache(): void {
        $this->free_effective_rule_ids = null;
    }
}
