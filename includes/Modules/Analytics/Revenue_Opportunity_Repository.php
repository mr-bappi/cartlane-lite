<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Persists bounded cross-device revenue opportunity lifecycle state.
 */
final class Revenue_Opportunity_Repository {

    private const TABLE_SUFFIX             = 'wcf_revenue_opportunities';
    private const SUPPORTED_PERIODS        = [ 7, 30, 90, 365 ];
    private const HISTORY_LIMIT            = 50;
    private const PREVIEW_LIMIT            = 8;
    private const RESOLVED_VISIBLE_HOURS   = 24;
    private const REOPENED_VISIBLE_HOURS   = 24;
    private const VIEWED_STATE_HOURS       = 24;
    private const ACTIONED_STATE_HOURS     = 168;
    private const ALLOWED_DISMISS_DAYS     = [ 7, 14, 30 ];
    private const ALLOWED_DISMISS_REASONS  = [
        'planned_later',
        'not_relevant',
        'already_handled',
        'false_positive',
    ];
    private const DEFAULT_RETENTION_DAYS   = 400;
    private const MIN_RETENTION_DAYS       = 30;
    private const MAX_RETENTION_DAYS       = 730;
    private const SECONDS_PER_HOUR         = 3600;
    private const SELECT_COLUMNS           = 'id, opportunity_id, period_days, opportunity_key, dimension, severity, priority, action_key, action_route, state, resolution_status, evidence, first_seen_at, last_seen_at, viewed_at, actioned_at, dismissed_at, dismissed_until, dismissal_reason, dismissed_by, resolved_at, reopened_at, created_at, updated_at';

    /**
     * Synchronize current opportunities with durable lifecycle rows.
     *
     * @param array<int,array<string,mixed>> $opportunities Finalized current queue.
     * @return array<string,mixed>
     */
    public function sync( array $opportunities, int $days, ?string $now = null ): array {
        $days = max( 1, min( 365, $days ) );
        $now  = $this->date( $now );

        if ( ! in_array( $days, self::SUPPORTED_PERIODS, true ) || ! $this->table_exists() ) {
            return [
                'available'          => false,
                'opportunities'      => $opportunities,
                'recently_resolved'  => [],
                'history_preview'    => [],
                'dismissed_count'    => 0,
                'interactions'       => [],
            ];
        }

        $existing_rows = $this->rows_for_period( $days );
        $existing      = [];
        foreach ( $existing_rows as $row ) {
            if ( is_array( $row ) && ! empty( $row['opportunity_id'] ) ) {
                $existing[ sanitize_key( (string) $row['opportunity_id'] ) ] = $row;
            }
        }

        $current_ids  = [];
        $active       = [];
        $interactions = [];

        foreach ( $opportunities as $opportunity ) {
            if ( ! is_array( $opportunity ) ) {
                continue;
            }

            $id = sanitize_key( (string) ( $opportunity['id'] ?? '' ) );
            if ( 1 !== preg_match( '/^op_[a-f0-9]{16}$/', $id ) ) {
                continue;
            }

            $current_ids[ $id ] = true;
            $row                = is_array( $existing[ $id ] ?? null ) ? $existing[ $id ] : [];
            $dismissed_until    = $this->date_or_null( $row['dismissed_until'] ?? null );
            $dismissed_active   = 'dismissed' === (string) ( $row['state'] ?? '' )
                && null !== $dismissed_until
                && $dismissed_until > $now;
            $previous_state    = sanitize_key( (string) ( $row['state'] ?? '' ) );
            $previous_reopened = $this->date_or_null( $row['reopened_at'] ?? null );
            $actioned_at       = $this->date_or_null( $row['actioned_at'] ?? null );
            $viewed_at         = $this->date_or_null( $row['viewed_at'] ?? null );
            $was_closed        = in_array( $previous_state, [ 'resolved', 'dismissed' ], true );
            $reopened_visible  = 'reopened' === $previous_state
                && null !== $previous_reopened
                && $this->within_hours( $previous_reopened, $now, self::REOPENED_VISIBLE_HOURS );

            if ( $dismissed_active ) {
                $state = 'dismissed';
            } elseif ( $was_closed || $reopened_visible ) {
                $state = 'reopened';
            } elseif ( null !== $actioned_at && $this->within_hours( $actioned_at, $now, self::ACTIONED_STATE_HOURS ) ) {
                $state = 'actioned';
            } elseif ( null !== $viewed_at && $this->within_hours( $viewed_at, $now, self::VIEWED_STATE_HOURS ) ) {
                $state = 'viewed';
            } else {
                $state = 'open';
            }

            $resolution  = 'reopened' === $state ? 'reopened' : ( 'actioned' === $state ? 'in_progress' : 'unresolved' );
            $first_seen  = $this->date_or_null( $row['first_seen_at'] ?? null ) ?? $now;
            $reopened_at = $was_closed ? $now : $previous_reopened;

            $data = $this->row_data(
                $opportunity,
                $days,
                $state,
                $resolution,
                $first_seen,
                $now,
                $row,
                $reopened_at,
                $dismissed_active
            );

            $persisted = true;
            if ( $this->row_changed( $row, $data ) ) {
                $persisted = $this->replace( $data );
            }

            if ( $persisted && $was_closed ) {
                ( new Store_Timeline_Event_Recorder() )->record_internal(
                    'revenue_opportunity_reopened',
                    [
                        'opportunity_id' => $id,
                        'dimension'      => sanitize_key( (string) ( $data['dimension'] ?? 'analytics' ) ),
                        'entity_status'  => 'reopened',
                        'source'         => 'opportunity_lifecycle',
                    ],
                    'reopened_' . $id
                );
            }

            $interactions[ $id ] = [
                'viewed_at'   => sanitize_text_field( (string) ( $data['viewed_at'] ?? '' ) ),
                'actioned_at' => sanitize_text_field( (string) ( $data['actioned_at'] ?? '' ) ),
            ];

            if ( $dismissed_active ) {
                continue;
            }

            $opportunity['lifecycle'] = array_merge(
                is_array( $opportunity['lifecycle'] ?? null ) ? $opportunity['lifecycle'] : [],
                [
                    'state'               => $state,
                    'resolution'          => $resolution,
                    'persistence'         => 'database',
                    'mutation_supported'  => true,
                    'first_seen_at'       => $data['first_seen_at'],
                    'last_seen_at'        => $data['last_seen_at'],
                    'viewed_at'           => (string) ( $data['viewed_at'] ?? '' ),
                    'actioned_at'         => (string) ( $data['actioned_at'] ?? '' ),
                    'reopened_at'         => (string) ( $data['reopened_at'] ?? '' ),
                    'dismissed_at'        => '',
                    'dismissed_until'     => '',
                    'dismissal_reason'    => '',
                ]
            );
            $opportunity['resolution'] = array_merge(
                is_array( $opportunity['resolution'] ?? null ) ? $opportunity['resolution'] : [],
                [
                    'status'      => $resolution,
                    'detection'   => 'persistent_snapshot_absence',
                    'detected_at' => 'reopened' === $state ? (string) ( $data['reopened_at'] ?? '' ) : '',
                ]
            );
            $active[] = $opportunity;
        }

        foreach ( $existing as $id => $row ) {
            if ( isset( $current_ids[ $id ] ) || ! is_array( $row ) ) {
                continue;
            }

            $state           = sanitize_key( (string) ( $row['state'] ?? '' ) );
            $dismissed_until = $this->date_or_null( $row['dismissed_until'] ?? null );
            if ( 'resolved' === $state ) {
                continue;
            }
            if ( 'dismissed' === $state && null !== $dismissed_until && $dismissed_until > $now ) {
                continue;
            }

            $resolved = false !== $this->update_row(
                $id,
                $days,
                [
                    'state'             => 'resolved',
                    'resolution_status' => 'resolved',
                    'resolved_at'       => $now->format( 'Y-m-d H:i:s' ),
                    'updated_at'        => $now->format( 'Y-m-d H:i:s' ),
                ],
                [ '%s', '%s', '%s', '%s' ]
            );

            if ( $resolved ) {
                ( new Store_Timeline_Event_Recorder() )->record_internal(
                    'revenue_opportunity_resolved',
                    [
                        'opportunity_id' => $id,
                        'dimension'      => sanitize_key( (string) ( $row['dimension'] ?? 'analytics' ) ),
                        'entity_status'  => 'resolved',
                        'source'         => 'opportunity_lifecycle',
                    ],
                    'resolved_' . $id
                );
            }
        }

        $history = $this->history( $days, 'all', 1, self::HISTORY_LIMIT );

        return [
            'available'          => true,
            'opportunities'      => $active,
            'recently_resolved'  => $this->recently_resolved( $history['items'], $now ),
            'history_preview'    => array_slice( $history['items'], 0, self::PREVIEW_LIMIT ),
            'dismissed_count'    => $this->count_state( $history['items'], 'dismissed' ),
            'interactions'       => $interactions,
        ];
    }

    /**
     * Persist viewed or actioned interaction time.
     */
    public function record_interaction( string $id, int $days, string $event, ?string $now = null ): bool {
        $id    = sanitize_key( $id );
        $event = sanitize_key( $event );
        $days  = max( 1, min( 365, $days ) );

        if ( ! $this->table_exists()
            || 1 !== preg_match( '/^op_[a-f0-9]{16}$/', $id )
            || ! in_array( $event, [ 'viewed', 'actioned' ], true ) ) {
            return false;
        }

        $timestamp = $this->date( $now )->format( 'Y-m-d H:i:s' );
        $field     = 'actioned' === $event ? 'actioned_at' : 'viewed_at';
        $state     = 'actioned' === $event ? 'actioned' : 'viewed';

        return false !== $this->update_row(
            $id,
            $days,
            [
                $field               => $timestamp,
                'state'              => $state,
                'resolution_status'  => 'actioned' === $event ? 'in_progress' : 'unresolved',
                'updated_at'         => $timestamp,
            ],
            [ '%s', '%s', '%s', '%s' ]
        );
    }

    /**
     * Temporarily dismiss a noncritical active opportunity.
     *
     * @return array<string,mixed>|\WP_Error
     */
    public function dismiss(
        string $id,
        int $days,
        int $duration_days,
        string $reason,
        int $user_id,
        ?string $now = null
    ): array|\WP_Error {
        $row = $this->find( $id, $days );
        if ( null === $row ) {
            return new \WP_Error(
                'cartlane_opportunity_not_found',
                cartlane_i18n_text( 'This revenue opportunity is no longer available.', 'cartlane' ),
                [ 'status' => 404 ]
            );
        }

        $current_state = sanitize_key( (string) ( $row['state'] ?? '' ) );
        if ( ! in_array( $current_state, [ 'open', 'viewed', 'actioned', 'reopened' ], true ) ) {
            return new \WP_Error(
                'cartlane_opportunity_not_active',
                cartlane_i18n_text( 'This revenue opportunity is no longer active.', 'cartlane' ),
                [ 'status' => 409 ]
            );
        }

        if ( 'critical' === sanitize_key( (string) ( $row['severity'] ?? '' ) ) ) {
            return new \WP_Error(
                'cartlane_critical_opportunity_locked',
                cartlane_i18n_text( 'Critical revenue opportunities cannot be dismissed.', 'cartlane' ),
                [ 'status' => 409 ]
            );
        }

        $duration_days = in_array( $duration_days, self::ALLOWED_DISMISS_DAYS, true ) ? $duration_days : 7;
        $reason        = sanitize_key( $reason );
        if ( ! in_array( $reason, self::ALLOWED_DISMISS_REASONS, true ) ) {
            $reason = 'planned_later';
        }

        $now_date = $this->date( $now );
        $until    = $now_date->modify( '+' . $duration_days . ' days' );
        $updated  = $this->update_row(
            sanitize_key( (string) $row['opportunity_id'] ),
            max( 1, min( 365, $days ) ),
            [
                'state'             => 'dismissed',
                'resolution_status' => 'dismissed',
                'dismissed_at'      => $now_date->format( 'Y-m-d H:i:s' ),
                'dismissed_until'   => $until->format( 'Y-m-d H:i:s' ),
                'dismissal_reason'  => $reason,
                'dismissed_by'      => max( 0, $user_id ),
                'updated_at'        => $now_date->format( 'Y-m-d H:i:s' ),
            ],
            [ '%s', '%s', '%s', '%s', '%s', '%d', '%s' ]
        );

        if ( false === $updated ) {
            return new \WP_Error(
                'cartlane_opportunity_dismiss_failed',
                cartlane_i18n_text( 'The revenue opportunity could not be dismissed.', 'cartlane' ),
                [ 'status' => 500 ]
            );
        }

        return [
            'id'             => sanitize_key( (string) $row['opportunity_id'] ),
            'state'          => 'dismissed',
            'dismissed_until' => $until->format( 'Y-m-d H:i:s' ),
            'reason'         => $reason,
            'duration_days'  => $duration_days,
        ];
    }

    /**
     * Restore a dismissed opportunity.
     *
     * @return array<string,mixed>|\WP_Error
     */
    public function restore( string $id, int $days, ?string $now = null ): array|\WP_Error {
        $row = $this->find( $id, $days );
        if ( null === $row ) {
            return new \WP_Error(
                'cartlane_opportunity_not_found',
                cartlane_i18n_text( 'This revenue opportunity is no longer available.', 'cartlane' ),
                [ 'status' => 404 ]
            );
        }

        if ( 'dismissed' !== sanitize_key( (string) ( $row['state'] ?? '' ) ) ) {
            return new \WP_Error(
                'cartlane_opportunity_not_dismissed',
                cartlane_i18n_text( 'This revenue opportunity is not dismissed.', 'cartlane' ),
                [ 'status' => 409 ]
            );
        }

        $timestamp = $this->date( $now )->format( 'Y-m-d H:i:s' );
        $updated   = $this->update_row(
            sanitize_key( (string) $row['opportunity_id'] ),
            max( 1, min( 365, $days ) ),
            [
                'state'             => 'reopened',
                'resolution_status' => 'reopened',
                'dismissed_at'      => null,
                'dismissed_until'   => null,
                'dismissal_reason'  => '',
                'dismissed_by'      => null,
                'reopened_at'       => $timestamp,
                'updated_at'        => $timestamp,
            ],
            [ '%s', '%s', '%s', '%s', '%s', '%d', '%s', '%s' ]
        );

        if ( false === $updated ) {
            return new \WP_Error(
                'cartlane_opportunity_restore_failed',
                cartlane_i18n_text( 'The revenue opportunity could not be restored.', 'cartlane' ),
                [ 'status' => 500 ]
            );
        }

        return [
            'id'          => sanitize_key( (string) $row['opportunity_id'] ),
            'state'       => 'reopened',
            'reopened_at' => $timestamp,
        ];
    }

    /**
     * Return bounded lifecycle history.
     *
     * @return array<string,mixed>
     */
    public function history( int $days, string $state = 'all', int $page = 1, int $per_page = 20 ): array {
        global $wpdb;

        $days     = max( 1, min( 365, $days ) );
        $page     = max( 1, $page );
        $per_page = min( 50, max( 1, $per_page ) );
        $state    = sanitize_key( $state );
        $allowed  = [ 'all', 'open', 'viewed', 'actioned', 'dismissed', 'resolved', 'reopened' ];
        $state    = in_array( $state, $allowed, true ) ? $state : 'all';

        if ( ! in_array( $days, self::SUPPORTED_PERIODS, true ) || ! $this->table_exists() ) {
            return [
                'items'       => [],
                'total'       => 0,
                'page'        => $page,
                'per_page'    => $per_page,
                'total_pages' => 0,
            ];
        }

        $where = 'period_days = %d';
        $args  = [ $days ];
        if ( 'all' !== $state ) {
            $where .= ' AND state = %s';
            $args[] = $state;
        }

        $table = $this->table_name();
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT " . self::SELECT_COLUMNS . " FROM {$table} WHERE {$where} ORDER BY updated_at DESC, id DESC LIMIT %d",
                ...array_merge( $args, [ self::HISTORY_LIMIT ] )
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

        $items  = array_values( array_filter( array_map( [ $this, 'public_row' ], is_array( $rows ) ? $rows : [] ) ) );
        $total  = count( $items );
        $offset = ( $page - 1 ) * $per_page;

        return [
            'items'       => array_slice( $items, $offset, $per_page ),
            'total'       => $total,
            'page'        => $page,
            'per_page'    => $per_page,
            'total_pages' => (int) ceil( $total / $per_page ),
        ];
    }

    public function cleanup(): int {
        global $wpdb;

        if ( ! $this->table_exists() ) {
            return 0;
        }

        $retention = (int) get_option( 'cartlane_revenue_opportunity_retention_days', self::DEFAULT_RETENTION_DAYS );
        $retention = max( self::MIN_RETENTION_DAYS, min( self::MAX_RETENTION_DAYS, $retention ) );
        $cutoff    = gmdate( 'Y-m-d H:i:s', time() - ( $retention * 86400 ) );
        $table     = $this->table_name();

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter
        return (int) $wpdb->query( $wpdb->prepare( "DELETE FROM {$table} WHERE updated_at < %s", $cutoff ) );
    }

    /** @return array<int,int> */
    public static function supported_periods(): array {
        return self::SUPPORTED_PERIODS;
    }

    /** @return array<int,int> */
    public static function dismiss_durations(): array {
        return self::ALLOWED_DISMISS_DAYS;
    }

    /** @return array<int,string> */
    public static function dismiss_reasons(): array {
        return self::ALLOWED_DISMISS_REASONS;
    }

    /** @return array<string,mixed>|null */
    private function find( string $id, int $days ): ?array {
        global $wpdb;

        $id   = sanitize_key( $id );
        $days = max( 1, min( 365, $days ) );
        if ( ! $this->table_exists() || 1 !== preg_match( '/^op_[a-f0-9]{16}$/', $id ) ) {
            return null;
        }

        $table = $this->table_name();
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter
        $row = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT " . self::SELECT_COLUMNS . " FROM {$table} WHERE opportunity_id = %s AND period_days = %d LIMIT 1",
                $id,
                $days
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return is_array( $row ) ? $row : null;
    }

    /** @return array<int,array<string,mixed>> */
    private function rows_for_period( int $days ): array {
        global $wpdb;
        $table = $this->table_name();

        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT " . self::SELECT_COLUMNS . " FROM {$table} WHERE period_days = %d ORDER BY updated_at DESC LIMIT %d",
                $days,
                self::HISTORY_LIMIT
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching,WordPress.DB.PreparedSQL.InterpolatedNotPrepared,WordPress.DB.PreparedSQL.NotPrepared,PluginCheck.Security.DirectDB.UnescapedDBParameter

        return is_array( $rows ) ? $rows : [];
    }

    /** @param array<string,mixed> $data */
    private function replace( array $data ): bool {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        return false !== $wpdb->replace(
            $this->table_name(),
            $data,
            [
                '%s', '%d', '%s', '%s', '%s', '%d', '%s', '%s', '%s', '%s', '%s', '%s',
                '%s', '%s', '%s', '%s', '%d', '%s', '%s', '%s', '%s', '%s', '%s',
            ]
        );
    }

    /**
     * @param array<string,mixed> $data
     * @param array<int,string|null> $formats
     */
    private function update_row( string $id, int $days, array $data, array $formats ): int|false {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        return $wpdb->update(
            $this->table_name(),
            $data,
            [ 'opportunity_id' => $id, 'period_days' => $days ],
            $formats,
            [ '%s', '%d' ]
        );
    }

    /**
     * @param array<string,mixed> $opportunity
     * @param array<string,mixed> $existing
     * @return array<string,mixed>
     */
    private function row_data(
        array $opportunity,
        int $days,
        string $state,
        string $resolution,
        \DateTimeImmutable $first_seen,
        \DateTimeImmutable $now,
        array $existing,
        ?\DateTimeImmutable $reopened_at,
        bool $dismissed_active
    ): array {
        $evidence = is_array( $opportunity['evidence'] ?? null ) ? $opportunity['evidence'] : [];

        return [
            'opportunity_id'   => sanitize_key( (string) ( $opportunity['id'] ?? '' ) ),
            'period_days'      => $days,
            'opportunity_key'  => sanitize_key( (string) ( $opportunity['key'] ?? '' ) ),
            'dimension'        => sanitize_key( (string) ( $opportunity['dimension'] ?? '' ) ),
            'severity'         => sanitize_key( (string) ( $opportunity['severity'] ?? '' ) ),
            'priority'         => max( 0, min( 100, (int) ( $opportunity['priority'] ?? 0 ) ) ),
            'action_key'       => sanitize_key( (string) ( $opportunity['action_key'] ?? '' ) ),
            'action_route'     => sanitize_text_field( (string) ( $opportunity['action_route'] ?? '' ) ),
            'state'            => $state,
            'resolution_status' => $resolution,
            'evidence'         => wp_json_encode( $this->normalize_evidence( $evidence ) ),
            'first_seen_at'    => $first_seen->format( 'Y-m-d H:i:s' ),
            'last_seen_at'     => $this->last_seen_at( $existing, $now ),
            'viewed_at'        => $this->nullable_text( $existing['viewed_at'] ?? null ),
            'actioned_at'      => $this->nullable_text( $existing['actioned_at'] ?? null ),
            'dismissed_at'     => $dismissed_active ? $this->nullable_text( $existing['dismissed_at'] ?? null ) : null,
            'dismissed_until'  => $dismissed_active ? $this->nullable_text( $existing['dismissed_until'] ?? null ) : null,
            'dismissal_reason' => $dismissed_active ? sanitize_key( (string) ( $existing['dismissal_reason'] ?? '' ) ) : '',
            'dismissed_by'     => $dismissed_active ? absint( $existing['dismissed_by'] ?? 0 ) : null,
            'resolved_at'      => 'resolved' === $state ? $this->nullable_text( $existing['resolved_at'] ?? null ) : null,
            'reopened_at'      => null !== $reopened_at ? $reopened_at->format( 'Y-m-d H:i:s' ) : null,
            'created_at'       => $this->nullable_text( $existing['created_at'] ?? null ) ?? $now->format( 'Y-m-d H:i:s' ),
            'updated_at'       => $now->format( 'Y-m-d H:i:s' ),
        ];
    }

    /** @param array<string,mixed> $evidence */
    private function normalize_evidence( array $evidence ): array {
        return [
            'metric'         => sanitize_key( (string) ( $evidence['metric'] ?? '' ) ),
            'value'          => is_numeric( $evidence['value'] ?? null ) ? (float) $evidence['value'] : 0.0,
            'sample_size'    => max( 0, absint( $evidence['sample_size'] ?? 0 ) ),
            'affected_count' => max( 0, absint( $evidence['affected_count'] ?? 0 ) ),
            'confidence'     => sanitize_key( (string) ( $evidence['confidence'] ?? 'none' ) ),
        ];
    }

    /** @param array<string,mixed> $row @param array<string,mixed> $data */
    private function row_changed( array $row, array $data ): bool {
        if ( [] === $row ) {
            return true;
        }

        foreach ( $data as $key => $value ) {
            if ( 'updated_at' === $key ) {
                continue;
            }
            if ( (string) ( $row[ $key ] ?? '' ) !== (string) ( $value ?? '' ) ) {
                return true;
            }
        }

        return false;
    }

    /** @return array<string,mixed>|null */
    private function public_row( mixed $row ): ?array {
        if ( ! is_array( $row ) ) {
            return null;
        }

        $id = sanitize_key( (string) ( $row['opportunity_id'] ?? '' ) );
        if ( 1 !== preg_match( '/^op_[a-f0-9]{16}$/', $id ) ) {
            return null;
        }

        $evidence = $row['evidence'] ?? [];
        if ( is_string( $evidence ) ) {
            $evidence = json_decode( $evidence, true );
        }

        return [
            'id'               => $id,
            'key'              => sanitize_key( (string) ( $row['opportunity_key'] ?? '' ) ),
            'dimension'        => sanitize_key( (string) ( $row['dimension'] ?? '' ) ),
            'severity'         => sanitize_key( (string) ( $row['severity'] ?? '' ) ),
            'priority'         => max( 0, min( 100, (int) ( $row['priority'] ?? 0 ) ) ),
            'action_key'       => sanitize_key( (string) ( $row['action_key'] ?? '' ) ),
            'action_route'     => sanitize_text_field( (string) ( $row['action_route'] ?? '' ) ),
            'state'            => sanitize_key( (string) ( $row['state'] ?? 'open' ) ),
            'resolution'       => sanitize_key( (string) ( $row['resolution_status'] ?? 'unresolved' ) ),
            'evidence'         => is_array( $evidence ) ? $this->normalize_evidence( $evidence ) : [],
            'first_seen_at'    => sanitize_text_field( (string) ( $row['first_seen_at'] ?? '' ) ),
            'last_seen_at'     => sanitize_text_field( (string) ( $row['last_seen_at'] ?? '' ) ),
            'viewed_at'        => sanitize_text_field( (string) ( $row['viewed_at'] ?? '' ) ),
            'actioned_at'      => sanitize_text_field( (string) ( $row['actioned_at'] ?? '' ) ),
            'dismissed_at'     => sanitize_text_field( (string) ( $row['dismissed_at'] ?? '' ) ),
            'dismissed_until'  => sanitize_text_field( (string) ( $row['dismissed_until'] ?? '' ) ),
            'dismissal_reason' => sanitize_key( (string) ( $row['dismissal_reason'] ?? '' ) ),
            'resolved_at'      => sanitize_text_field( (string) ( $row['resolved_at'] ?? '' ) ),
            'reopened_at'      => sanitize_text_field( (string) ( $row['reopened_at'] ?? '' ) ),
            'updated_at'       => sanitize_text_field( (string) ( $row['updated_at'] ?? '' ) ),
        ];
    }

    /** @param array<int,array<string,mixed>> $items */
    private function recently_resolved( array $items, \DateTimeImmutable $now ): array {
        $resolved = [];
        foreach ( $items as $item ) {
            if ( 'resolved' !== (string) ( $item['state'] ?? '' ) ) {
                continue;
            }
            $resolved_at = $this->date_or_null( $item['resolved_at'] ?? null );
            if ( null === $resolved_at || ! $this->within_hours( $resolved_at, $now, self::RESOLVED_VISIBLE_HOURS ) ) {
                continue;
            }
            $resolved[] = $item;
        }
        return array_slice( $resolved, 0, 5 );
    }

    /** @param array<int,array<string,mixed>> $items */
    private function count_state( array $items, string $state ): int {
        return count(
            array_filter(
                $items,
                static fn( array $item ): bool => $state === (string) ( $item['state'] ?? '' )
            )
        );
    }

    private function table_exists(): bool {
        global $wpdb;

        if ( ! is_object( $wpdb ) ) {
            return false;
        }

        if ( ! method_exists( $wpdb, 'get_var' ) ) {
            return false;
        }

        $table = $this->table_name();
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        return $table === $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $table ) );
    }

    private function table_name(): string {
        global $wpdb;
        return esc_sql( $wpdb->prefix . self::TABLE_SUFFIX );
    }

    /** @param array<string,mixed> $existing */
    private function last_seen_at( array $existing, \DateTimeImmutable $now ): string {
        $last_seen = $this->date_or_null( $existing['last_seen_at'] ?? null );
        if ( null !== $last_seen && $last_seen->format( 'Y-m-d' ) === $now->format( 'Y-m-d' ) ) {
            return $last_seen->format( 'Y-m-d H:i:s' );
        }

        return $now->format( 'Y-m-d H:i:s' );
    }

    private function nullable_text( mixed $value ): ?string {
        $value = trim( (string) $value );
        return '' === $value ? null : sanitize_text_field( $value );
    }

    private function date( ?string $value ): \DateTimeImmutable {
        $value = trim( (string) $value );
        if ( '' === $value ) {
            $value = current_time( 'mysql', true );
        }

        try {
            return new \DateTimeImmutable( $value, new \DateTimeZone( 'UTC' ) );
        } catch ( \Exception ) {
            return new \DateTimeImmutable( 'now', new \DateTimeZone( 'UTC' ) );
        }
    }

    private function date_or_null( mixed $value ): ?\DateTimeImmutable {
        $value = trim( (string) $value );
        if ( '' === $value ) {
            return null;
        }

        try {
            return new \DateTimeImmutable( $value, new \DateTimeZone( 'UTC' ) );
        } catch ( \Exception ) {
            return null;
        }
    }

    private function within_hours( \DateTimeImmutable $event, \DateTimeImmutable $now, int $hours ): bool {
        $seconds = $now->getTimestamp() - $event->getTimestamp();
        return $seconds >= 0 && $seconds <= ( $hours * self::SECONDS_PER_HOUR );
    }
}
