<?php
namespace CartLane\Modules\Recommendations;

use CartLane\Core\Feature_Access;
use CartLane\Core\Rules\Rule_Sanitizer;
use CartLane\Core\Store_Time;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

class Recommendation_Manager {

    private ?array $free_effective_campaign_ids = null;

    private const STATUSES = [ 'draft', 'active', 'archived' ];
    private const PLACEMENTS = [ 'product_page', 'side_cart', 'checkout', 'post_purchase' ];
    private const RECOMMENDATION_TYPES = [
        'frequently_bought_together',
        'cart_recommendation',
        'checkout_addon',
        'manual_bundle',
        'recently_viewed',
    ];
    private const SOURCE_TYPES = [ 'manual', 'category', 'cart_based', 'product_based', 'order_history' ];
    private const JSON_FIELDS = [ 'source_value', 'product_ids', 'conditions', 'display_settings' ];
    private const SELECT_COLUMNS = 'id, title, status, placement, recommendation_type, source_type, source_value, product_ids, conditions, display_settings, template, priority, start_at, end_at, created_at, updated_at';
    private const FREE_CONDITION_TYPES = [
        'cart_subtotal',
        'cart_item_count',
        'cart_product_includes',
        'cart_category_includes',
    ];

    public function get_campaigns( array $args = [] ): array {
        global $wpdb;

        $args = wp_parse_args(
            $args,
            [
                'status'    => '',
                'placement' => '',
                'search'    => '',
                'limit'     => 50,
                'offset'    => 0,
                'order_by'  => 'priority',
                'order'     => 'ASC',
            ]
        );

        $where  = [ '1=1' ];
        $params = [];

        if ( '' !== $args['status'] ) {
            $status = sanitize_key( (string) $args['status'] );
            if ( in_array( $status, self::STATUSES, true ) ) {
                $where[]  = 'status = %s';
                $params[] = $status;
            }
        }

        if ( '' !== $args['placement'] ) {
            $placement = sanitize_key( (string) $args['placement'] );
            if ( in_array( $placement, self::PLACEMENTS, true ) ) {
                $where[]  = 'placement = %s';
                $params[] = $placement;
            }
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
        $table            = esc_sql( $wpdb->prefix . 'wcf_recommendation_campaigns' );

        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Table/order fragments are plugin-owned and allowlisted; values remain prepared.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                'SELECT ' . self::SELECT_COLUMNS . " FROM {$table} WHERE " . implode( ' AND ', $where ) . " ORDER BY {$order_by} {$order}, id ASC LIMIT %d OFFSET %d",
                ...array_merge( $params, [ $limit, $offset ] )
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return $this->decorate_campaigns( array_map( [ $this, 'format_campaign' ], $rows ? $rows : [] ) );
    }

    public function count_campaigns( array $args = [] ): int {
        global $wpdb;

        $args = wp_parse_args(
            $args,
            [
                'status'    => '',
                'placement' => '',
                'search'    => '',
            ]
        );

        $status        = sanitize_key( (string) $args['status'] );
        $placement     = sanitize_key( (string) $args['placement'] );
        $has_status    = '' !== $status && in_array( $status, self::STATUSES, true );
        $has_placement = '' !== $placement && in_array( $placement, self::PLACEMENTS, true );
        $has_search    = '' !== $args['search'];
        $search        = $has_search
            ? '%' . $wpdb->esc_like( sanitize_text_field( (string) $args['search'] ) ) . '%'
            : '';
        $table         = $wpdb->prefix . 'wcf_recommendation_campaigns';
        $filter_mask   = ( $has_status ? 1 : 0 ) | ( $has_placement ? 2 : 0 ) | ( $has_search ? 4 : 0 );

        // Keep query templates static so Plugin Check can verify every database parameter is prepared.
        switch ( $filter_mask ) {
            case 1:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s', $table, $status )
                );
            case 2:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE placement = %s', $table, $placement )
                );
            case 3:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s AND placement = %s', $table, $status, $placement )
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
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE placement = %s AND title LIKE %s', $table, $placement, $search )
                );
            case 7:
                return (int) $wpdb->get_var(
                    $wpdb->prepare(
                        'SELECT COUNT(*) FROM %i WHERE status = %s AND placement = %s AND title LIKE %s',
                        $table,
                        $status,
                        $placement,
                        $search
                    )
                );
            default:
                return (int) $wpdb->get_var(
                    $wpdb->prepare( 'SELECT COUNT(*) FROM %i', $table )
                );
        }
    }

    public function get_campaign( int $campaign_id ): ?array {
        global $wpdb;

        if ( $campaign_id <= 0 ) {
            return null;
        }

        // phpcs:disable WordPress.DB.PreparedSQL.NotPrepared -- Select columns are an internal constant allowlist.
        $row = $wpdb->get_row(
            $wpdb->prepare(
                'SELECT ' . self::SELECT_COLUMNS . " FROM {$wpdb->prefix}wcf_recommendation_campaigns WHERE id = %d",
                $campaign_id
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.PreparedSQL.NotPrepared

        if ( ! $row ) {
            return null;
        }

        $campaign = $this->format_campaign( $row );
        if ( cartlane_is_pro() || 'active' !== ( $campaign['status'] ?? '' ) ) {
            $campaigns = $this->decorate_campaigns( [ $campaign ] );
            return $campaigns[0] ?? null;
        }

        // A single active record cannot determine its Free quota position in
        // isolation. Resolve against the global priority order so direct reads
        // preserve the same planBlocked/effective state as list/runtime reads.
        foreach ( $this->get_campaigns(
            [
                'status'   => 'active',
                'limit'    => 100,
                'order_by' => 'priority',
                'order'    => 'ASC',
            ]
        ) as $active_campaign ) {
            if ( absint( $active_campaign['id'] ?? 0 ) === $campaign_id ) {
                return $active_campaign;
            }
        }

        $compatibility_reason          = $this->get_free_compatibility_reason( $campaign );
        $campaign['freeCompatible']    = '' === $compatibility_reason;
        $campaign['effective']         = false;
        $campaign['planBlocked']       = true;
        $campaign['planBlockedReason'] = $campaign['freeCompatible'] ? 'quota' : $compatibility_reason;
        return $campaign;
    }

    public function count_effective_active_campaigns(): int {
        if ( cartlane_is_pro() ) {
            return $this->count_campaigns( [ 'status' => 'active' ] );
        }

        return count( $this->get_free_effective_campaign_ids() );
    }

    public function get_effective_campaigns( string $placement = 'side_cart', int $limit = 3 ): array {
        $limit      = min( 12, max( 1, absint( $limit ) ) );
        $campaigns  = $this->get_campaigns(
            [
                'status'    => 'active',
                'placement' => $placement,
                'limit'     => cartlane_is_pro() ? 50 : 25,
                'order_by'  => 'priority',
                'order'     => 'ASC',
            ]
        );
        $effective = [];

        foreach ( $campaigns as $campaign ) {
            if ( empty( $campaign['effective'] ) ) {
                continue;
            }

            $effective[] = $campaign;
            if ( count( $effective ) >= $limit ) {
                break;
            }
        }

        return $effective;
    }

    public function create_campaign( array $data ): int|\WP_Error {
        global $wpdb;

        $validation = $this->validate_campaign_payload( $data, true );
        if ( is_wp_error( $validation ) ) {
            return $validation;
        }

        $clean      = $this->sanitize_campaign_payload( $data );
        $activation = $this->validate_activation( $clean, 0, false );
        if ( is_wp_error( $activation ) ) {
            return $activation;
        }

        $result = $wpdb->insert(
            $wpdb->prefix . 'wcf_recommendation_campaigns',
            [
                'title'               => $clean['title'],
                'status'              => $clean['status'],
                'placement'           => $clean['placement'],
                'recommendation_type' => $clean['recommendation_type'],
                'source_type'         => $clean['source_type'],
                'source_value'        => wp_json_encode( $clean['source_value'] ),
                'product_ids'         => wp_json_encode( $clean['product_ids'] ),
                'conditions'          => wp_json_encode( $clean['conditions'] ),
                'display_settings'    => wp_json_encode( $clean['display_settings'] ),
                'template'            => $clean['template'],
                'priority'            => $clean['priority'],
                'start_at'            => $clean['start_at'],
                'end_at'              => $clean['end_at'],
            ],
            [ '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%d', '%s', '%s' ]
        );

        if ( false === $result ) {
            return 0;
        }

        $campaign_id = (int) $wpdb->insert_id;
        $this->record_configuration_change( 'created', $campaign_id, $clean['status'] );
        return $campaign_id;
    }

    public function update_campaign( int $campaign_id, array $data ): bool|\WP_Error {
        global $wpdb;

        $existing = $this->get_campaign( $campaign_id );
        if ( $campaign_id <= 0 || ! $existing ) {
            return false;
        }

        $validation = $this->validate_campaign_payload( $data, false );
        if ( is_wp_error( $validation ) ) {
            return $validation;
        }

        $clean = $this->sanitize_campaign_payload( $data, false );
        if ( empty( $clean ) ) {
            return false;
        }

        $candidate = array_merge( $existing, $this->campaign_from_storage_payload( $clean ) );
        $activation = $this->validate_activation(
            $candidate,
            $campaign_id,
            'active' === (string) ( $existing['status'] ?? '' )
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
            $format[]       = 'priority' === $key ? '%d' : '%s';
        }

        $updated = false !== $wpdb->update(
            $wpdb->prefix . 'wcf_recommendation_campaigns',
            $update,
            [ 'id' => $campaign_id ],
            $format,
            [ '%d' ]
        );

        if ( $updated ) {
            $this->record_configuration_change( 'updated', $campaign_id, (string) ( $clean['status'] ?? '' ) );
        }

        return $updated;
    }

    public function delete_campaign( int $campaign_id ): bool {
        global $wpdb;

        if ( $campaign_id <= 0 || ! $this->get_campaign( $campaign_id ) ) {
            return false;
        }

        $deleted = false !== $wpdb->delete(
            $wpdb->prefix . 'wcf_recommendation_campaigns',
            [ 'id' => $campaign_id ],
            [ '%d' ]
        );

        if ( $deleted ) {
            $this->record_configuration_change( 'deleted', $campaign_id );
        }

        return $deleted;
    }

    public function archive_campaign( int $campaign_id ): bool|\WP_Error {
        return $this->update_campaign( $campaign_id, [ 'status' => 'archived' ] );
    }

    public function duplicate_campaign( int $campaign_id ): int|\WP_Error {
        $campaign = $this->get_campaign( $campaign_id );
        if ( ! $campaign ) {
            return 0;
        }

        $campaign['title'] = sprintf(
            /* translators: %s: Smart Offer campaign title. */
            cartlane_i18n_text( '%s (Copy)', 'cartlane' ),
            sanitize_text_field( (string) $campaign['title'] )
        );
        $campaign['status'] = 'draft';
        unset( $campaign['id'], $campaign['planBlocked'], $campaign['planBlockedReason'], $campaign['effective'], $campaign['freeCompatible'] );

        return $this->create_campaign( $campaign );
    }

    public function validate_campaign_payload( array $data, bool $creating ): bool|\WP_Error {
        $title = sanitize_text_field( (string) ( $data['title'] ?? '' ) );
        if ( $creating && '' === $title ) {
            return new \WP_Error(
                'cartlane_recommendation_title_required',
                cartlane_i18n_text( 'Campaign title is required.', 'cartlane' ),
                [ 'status' => 400 ]
            );
        }

        $status = sanitize_key( (string) ( $data['status'] ?? '' ) );
        if ( '' !== $status && ! in_array( $status, self::STATUSES, true ) ) {
            return new \WP_Error( 'cartlane_recommendation_invalid_status', cartlane_i18n_text( 'Invalid campaign status.', 'cartlane' ), [ 'status' => 400 ] );
        }

        $placement = sanitize_key( (string) ( $data['placement'] ?? '' ) );
        if ( ( $creating || '' !== $placement ) && ! in_array( $placement, self::PLACEMENTS, true ) ) {
            return new \WP_Error( 'cartlane_recommendation_invalid_placement', cartlane_i18n_text( 'Invalid recommendation placement.', 'cartlane' ), [ 'status' => 400 ] );
        }
        if ( '' !== $placement && 'side_cart' !== $placement && ! Feature_Access::capability( 'smart_offers', 'multiple_placements' ) ) {
            return $this->capability_error( 'multiple_placements', cartlane_i18n_text( 'CartLane Free Smart Offers run in the Side Cart. Activate Pro for additional placements.', 'cartlane' ) );
        }

        $type = sanitize_key( (string) $this->get_payload_key( $data, 'recommendation_type', 'recommendationType' ) );
        if ( ( $creating || '' !== $type ) && ! in_array( $type, self::RECOMMENDATION_TYPES, true ) ) {
            return new \WP_Error( 'cartlane_recommendation_invalid_type', cartlane_i18n_text( 'Invalid recommendation type.', 'cartlane' ), [ 'status' => 400 ] );
        }
        if ( '' !== $type && 'cart_recommendation' !== $type && ! Feature_Access::capability( 'smart_offers', 'recommendation_scoring' ) ) {
            return $this->capability_error( 'recommendation_scoring', cartlane_i18n_text( 'This Smart Offer strategy requires CartLane Pro.', 'cartlane' ) );
        }

        $source_type = sanitize_key( (string) $this->get_payload_key( $data, 'source_type', 'sourceType' ) );
        if ( '' !== $source_type && ! in_array( $source_type, self::SOURCE_TYPES, true ) ) {
            return new \WP_Error( 'cartlane_recommendation_invalid_source_type', cartlane_i18n_text( 'Invalid recommendation source type.', 'cartlane' ), [ 'status' => 400 ] );
        }
        if ( '' !== $source_type && 'manual' !== $source_type && ! Feature_Access::capability( 'smart_offers', 'recommendation_scoring' ) ) {
            return $this->capability_error( 'recommendation_scoring', cartlane_i18n_text( 'Automatic product recommendation sources require CartLane Pro.', 'cartlane' ) );
        }

        $template = sanitize_key( (string) ( $data['template'] ?? '' ) );
        if ( '' !== $template && 'default' !== $template && ! Feature_Access::capability( 'smart_offers', 'recipes' ) ) {
            return $this->capability_error( 'recipes', cartlane_i18n_text( 'Smart Offer templates and recipes require CartLane Pro.', 'cartlane' ) );
        }

        $start_at = $this->get_payload_key( $data, 'start_at', 'startAt' );
        $end_at   = $this->get_payload_key( $data, 'end_at', 'endAt' );
        if ( ( '' !== trim( (string) $start_at ) || '' !== trim( (string) $end_at ) ) && ! Feature_Access::capability( 'smart_offers', 'advanced_targeting' ) ) {
            return $this->capability_error( 'advanced_targeting', cartlane_i18n_text( 'Scheduled Smart Offers require CartLane Pro.', 'cartlane' ) );
        }

        if ( array_key_exists( 'conditions', $data ) && ! Feature_Access::capability( 'smart_offers', 'advanced_targeting' ) ) {
            $conditions = ( new Rule_Sanitizer() )->sanitize( $data['conditions'] );
            if ( ! $this->conditions_are_free_compatible( $conditions ) ) {
                return $this->capability_error( 'advanced_targeting', cartlane_i18n_text( 'Customer, role, and date targeting require CartLane Pro.', 'cartlane' ) );
            }
        }

        return true;
    }

    public function is_free_compatible_campaign( array $campaign ): bool {
        return '' === $this->get_free_compatibility_reason( $campaign );
    }

    public function get_free_compatibility_reason( array $campaign ): string {
        $placement = sanitize_key( (string) ( $campaign['placement'] ?? '' ) );
        $type      = sanitize_key( (string) ( $campaign['recommendationType'] ?? $campaign['recommendation_type'] ?? '' ) );
        $source    = sanitize_key( (string) ( $campaign['sourceType'] ?? $campaign['source_type'] ?? '' ) );
        $template  = sanitize_key( (string) ( $campaign['template'] ?? '' ) );
        $start_at  = trim( (string) ( $campaign['startAt'] ?? $campaign['start_at'] ?? '' ) );
        $end_at    = trim( (string) ( $campaign['endAt'] ?? $campaign['end_at'] ?? '' ) );
        $products  = $this->normalize_int_list( $campaign['productIds'] ?? $campaign['product_ids'] ?? [] );
        $rules     = ( new Rule_Sanitizer() )->sanitize( $campaign['conditions'] ?? [] );

        // Legacy Free records may predate explicit values for these basic fields.
        // Empty values are normalized to the safe Free defaults instead of being
        // treated as Pro-only merely because the older row omitted the column.
        $placement = '' === $placement ? 'side_cart' : $placement;
        $type      = '' === $type ? 'cart_recommendation' : $type;
        $source    = '' === $source ? 'manual' : $source;
        $template  = '' === $template ? 'default' : $template;

        if ( 'side_cart' !== $placement ) {
            return 'placement';
        }
        if ( 'cart_recommendation' !== $type ) {
            return 'recommendation_type';
        }
        if ( 'manual' !== $source ) {
            return 'source_type';
        }
        if ( 'default' !== $template ) {
            return 'template';
        }
        if ( '' !== $start_at || '' !== $end_at ) {
            return 'schedule';
        }
        if ( empty( $products ) ) {
            return 'products';
        }
        if ( ! $this->conditions_are_free_compatible( $rules ) ) {
            return 'targeting';
        }

        return '';
    }

    private function validate_activation( array $candidate, int $campaign_id, bool $already_active ): bool|\WP_Error {
        if ( 'active' !== sanitize_key( (string) ( $candidate['status'] ?? '' ) ) ) {
            return true;
        }

        if ( ! cartlane_is_pro() && ! $this->is_free_compatible_campaign( $candidate ) ) {
            return $this->capability_error(
                'activate',
                cartlane_i18n_text( 'This campaign uses Pro-only Smart Offer settings and cannot run on CartLane Free.', 'cartlane' )
            );
        }

        if ( cartlane_is_pro() || $already_active ) {
            return true;
        }

        $active_count = $this->count_effective_free_campaigns( $campaign_id );
        if ( Feature_Access::can_activate( 'smart_offers', $active_count ) ) {
            return true;
        }

        return new \WP_Error(
            'cartlane_plan_limit_reached',
            cartlane_i18n_text( 'CartLane Free supports one active Smart Offer. Keep other campaigns as drafts or upgrade for unlimited active campaigns.', 'cartlane' ),
            array_merge( [ 'status' => 409 ], Feature_Access::plan_limit_details( 'smart_offers', $active_count ) )
        );
    }

    private function count_effective_free_campaigns( int $exclude_id = 0 ): int {
        $ids = $this->get_free_effective_campaign_ids();
        if ( $exclude_id > 0 ) {
            $ids = array_values( array_filter( $ids, static fn( int $id ): bool => $id !== $exclude_id ) );
        }

        return count( $ids );
    }

    private function get_free_effective_campaign_ids(): array {
        global $wpdb;

        if ( null !== $this->free_effective_campaign_ids ) {
            return $this->free_effective_campaign_ids;
        }

        $limit = Feature_Access::active_limit( 'smart_offers' );
        $slots = null === $limit || 0 === $limit ? PHP_INT_MAX : max( 0, $limit );
        if ( 0 === $slots ) {
            $this->free_effective_campaign_ids = [];
            return [];
        }

        $table      = esc_sql( $wpdb->prefix . 'wcf_recommendation_campaigns' );
        $batch_size = 50;
        $offset     = 0;
        $effective  = [];

        do {
            // Read every active campaign in deterministic priority order and let
            // one compatibility path decide whether it can consume a Free slot.
            // Keeping SQL and PHP eligibility rules separate caused legacy/basic
            // rows to be excluded before their normalized values were inspected.
            // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter -- Plugin-owned table identifier and fixed SQL fragments; pagination values remain prepared.
            $rows = $wpdb->get_results(
                $wpdb->prepare(
                    'SELECT ' . self::SELECT_COLUMNS . " FROM {$table} WHERE status = 'active' ORDER BY priority ASC, id ASC LIMIT %d OFFSET %d",
                    $batch_size,
                    $offset
                ),
                ARRAY_A
            );
            // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

            $rows      = is_array( $rows ) ? $rows : [];
            $row_count = count( $rows );
            foreach ( $rows as $row ) {
                $campaign = $this->format_campaign( $row );
                if ( ! $this->is_free_compatible_campaign( $campaign ) ) {
                    continue;
                }

                $effective[] = absint( $campaign['id'] ?? 0 );
                if ( count( $effective ) >= $slots ) {
                    break 2;
                }
            }

            $offset += $row_count;
        } while ( $row_count === $batch_size );

        $this->free_effective_campaign_ids = array_values( array_filter( array_unique( $effective ) ) );
        return $this->free_effective_campaign_ids;
    }

    private function decorate_campaigns( array $campaigns ): array {
        if ( empty( $campaigns ) ) {
            return [];
        }

        if ( cartlane_is_pro() ) {
            return array_map(
                function( array $campaign ): array {
                    $campaign['freeCompatible'] = $this->is_free_compatible_campaign( $campaign );
                    $campaign['planBlocked']       = false;
                    $campaign['planBlockedReason'] = '';
                    $campaign['effective']         = 'active' === ( $campaign['status'] ?? '' );
                    return $campaign;
                },
                $campaigns
            );
        }

        $effective_ids = array_fill_keys( $this->get_free_effective_campaign_ids(), true );

        return array_map(
            function( array $campaign ) use ( $effective_ids ): array {
                $id                           = absint( $campaign['id'] ?? 0 );
                $active                       = 'active' === ( $campaign['status'] ?? '' );
                $compatibility_reason         = $this->get_free_compatibility_reason( $campaign );
                $campaign['freeCompatible']   = '' === $compatibility_reason;
                $campaign['effective']        = $active && isset( $effective_ids[ $id ] );
                $campaign['planBlocked']      = $active && ! $campaign['effective'];
                $campaign['planBlockedReason'] = $campaign['planBlocked']
                    ? ( $campaign['freeCompatible'] ? 'quota' : $compatibility_reason )
                    : '';
                return $campaign;
            },
            $campaigns
        );
    }

    private function sanitize_campaign_payload( array $data, bool $with_defaults = true ): array {
        $defaults = [
            'title'               => cartlane_i18n_text( 'New Smart Offer', 'cartlane' ),
            'status'              => 'draft',
            'placement'           => 'side_cart',
            'recommendation_type' => 'cart_recommendation',
            'source_type'         => 'manual',
            'source_value'        => [],
            'product_ids'         => [],
            'conditions'          => [],
            'display_settings'    => [],
            'template'            => 'default',
            'priority'            => 10,
            'start_at'            => null,
            'end_at'              => null,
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
                case 'placement':
                    $placement          = sanitize_key( (string) $value );
                    $clean['placement'] = in_array( $placement, self::PLACEMENTS, true ) ? $placement : 'side_cart';
                    break;
                case 'recommendation_type':
                    $type                         = sanitize_key( (string) $value );
                    $clean['recommendation_type'] = in_array( $type, self::RECOMMENDATION_TYPES, true ) ? $type : 'cart_recommendation';
                    break;
                case 'source_type':
                    $source_type          = sanitize_key( (string) $value );
                    $clean['source_type'] = in_array( $source_type, self::SOURCE_TYPES, true ) ? $source_type : 'manual';
                    break;
                case 'source_value':
                    $clean['source_value'] = $this->sanitize_deep( $this->decode_jsonish_value( $value ) );
                    break;
                case 'product_ids':
                    $clean['product_ids'] = $this->normalize_int_list( $value );
                    break;
                case 'conditions':
                    $clean['conditions'] = ( new Rule_Sanitizer() )->sanitize( $value );
                    break;
                case 'display_settings':
                    $clean['display_settings'] = $this->sanitize_deep( $this->decode_jsonish_value( $value ) );
                    break;
                case 'template':
                    $clean['template'] = sanitize_key( (string) $value );
                    break;
                case 'priority':
                    $clean['priority'] = max( 0, min( 999, absint( $value ) ) );
                    break;
                case 'start_at':
                    $clean['start_at'] = $this->sanitize_datetime( $value );
                    break;
                case 'end_at':
                    $clean['end_at'] = $this->sanitize_datetime( $value );
                    break;
            }
        }

        return $clean;
    }

    private function campaign_from_storage_payload( array $clean ): array {
        $mapped = [];
        $aliases = [
            'recommendation_type' => 'recommendationType',
            'source_type'         => 'sourceType',
            'source_value'        => 'sourceValue',
            'product_ids'         => 'productIds',
            'display_settings'    => 'displaySettings',
            'start_at'            => 'startAt',
            'end_at'              => 'endAt',
        ];
        foreach ( $clean as $key => $value ) {
            $mapped[ $aliases[ $key ] ?? $key ] = $value;
        }
        return $mapped;
    }

    private function normalize_payload_keys( array $data ): array {
        $aliases = [
            'recommendationType' => 'recommendation_type',
            'sourceType'         => 'source_type',
            'sourceValue'        => 'source_value',
            'productIds'         => 'product_ids',
            'displaySettings'    => 'display_settings',
            'startAt'            => 'start_at',
            'endAt'              => 'end_at',
        ];
        foreach ( $aliases as $camel => $snake ) {
            if ( array_key_exists( $camel, $data ) && ! array_key_exists( $snake, $data ) ) {
                $data[ $snake ] = $data[ $camel ];
            }
            unset( $data[ $camel ] );
        }
        return $data;
    }

    private function format_campaign( array $row ): array {
        return [
            'id'                 => (int) $row['id'],
            'title'              => (string) $row['title'],
            'status'             => (string) $row['status'],
            'placement'          => (string) $row['placement'],
            'recommendationType' => (string) $row['recommendation_type'],
            'sourceType'         => (string) $row['source_type'],
            'sourceValue'        => $this->decode_json_array( (string) ( $row['source_value'] ?? '' ) ),
            'productIds'         => $this->normalize_int_list( $this->decode_jsonish_value( (string) ( $row['product_ids'] ?? '' ) ) ),
            'conditions'         => $this->decode_json_array( (string) ( $row['conditions'] ?? '' ) ),
            'displaySettings'    => $this->decode_json_array( (string) ( $row['display_settings'] ?? '' ) ),
            'template'           => (string) ( $row['template'] ?? 'default' ),
            'priority'           => (int) ( $row['priority'] ?? 10 ),
            'startAt'            => Store_Time::schedule_to_site_input( (string) ( $row['start_at'] ?? '' ) ),
            'endAt'              => Store_Time::schedule_to_site_input( (string) ( $row['end_at'] ?? '' ) ),
            'createdAt'          => (string) ( $row['created_at'] ?? '' ),
            'updatedAt'          => (string) ( $row['updated_at'] ?? '' ),
        ];
    }

    private function record_configuration_change( string $change_type, int $campaign_id, string $status = '' ): void {
        do_action(
            'cartlane_revenue_configuration_changed',
            'smart_offers',
            $change_type,
            $campaign_id,
            [ 'status' => sanitize_key( $status ) ]
        );
    }

    private function conditions_are_free_compatible( array $group ): bool {
        foreach ( (array) ( $group['conditions'] ?? [] ) as $condition ) {
            $type = sanitize_key( (string) ( is_array( $condition ) ? ( $condition['type'] ?? '' ) : '' ) );
            if ( ! in_array( $type, self::FREE_CONDITION_TYPES, true ) ) {
                return false;
            }
        }

        foreach ( (array) ( $group['groups'] ?? [] ) as $nested ) {
            if ( ! is_array( $nested ) || ! $this->conditions_are_free_compatible( $nested ) ) {
                return false;
            }
        }

        return true;
    }

    private function capability_error( string $capability, string $message ): \WP_Error {
        return new \WP_Error(
            'cartlane_pro_capability_required',
            $message,
            [
                'status'     => 403,
                'feature'    => 'smart_offers',
                'capability' => sanitize_key( $capability ),
                'upgradeUrl' => Feature_Access::upgrade_url(),
            ]
        );
    }

    private function decode_jsonish_value( mixed $value ): mixed {
        if ( ! is_string( $value ) ) {
            return $value;
        }
        $decoded = json_decode( $value, true );
        return JSON_ERROR_NONE === json_last_error() ? $decoded : $value;
    }

    private function decode_json_array( string $json ): array {
        $decoded = json_decode( $json, true );
        return is_array( $decoded ) ? $decoded : [];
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

    private function sanitize_deep( mixed $value ): mixed {
        if ( is_array( $value ) ) {
            $clean = [];
            foreach ( $value as $key => $item ) {
                $clean[ $this->sanitize_json_key( (string) $key ) ] = $this->sanitize_deep( $item );
            }
            return $clean;
        }
        if ( is_bool( $value ) || is_numeric( $value ) ) {
            return $value;
        }
        return sanitize_text_field( (string) $value );
    }

    private function sanitize_json_key( string $key ): string {
        $key = preg_replace( '/[^A-Za-z0-9_\-]/', '', $key );
        return '' === $key ? 'item' : $key;
    }

    private function sanitize_datetime( mixed $value ): ?string {
        $value = sanitize_text_field( (string) $value );
        return '' === $value ? null : Store_Time::site_input_to_utc_mysql( $value );
    }

    private function get_payload_key( array $data, string $snake, string $camel ): mixed {
        return $data[ $snake ] ?? $data[ $camel ] ?? '';
    }
}
