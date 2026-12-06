<?php
namespace CartLane\Modules\Funnel;

use CartLane\Core\Feature_Access;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

final class Funnel_Manager {
    private const SELECT_COLUMNS = 'id, title, status, settings, created_at, updated_at';
    private const STATUSES = [ 'draft', 'active', 'archived' ];
    private const FREE_STEP_TYPES = [ 'landing', 'checkout', 'thankyou' ];

    private ?array $effective_ids = null;

    public function get_funnels( array $args = [] ): array {
        global $wpdb;

        $args       = wp_parse_args( $args, [ 'status' => '', 'limit' => 50, 'offset' => 0 ] );
        $status     = sanitize_key( (string) $args['status'] );
        $has_status = '' !== $status && in_array( $status, self::STATUSES, true );
        $table      = $wpdb->prefix . 'wcf_funnels';
        $limit      = min( 100, max( 1, absint( $args['limit'] ) ) );
        $offset     = max( 0, absint( $args['offset'] ) );

        // Keep the optional status path static so Plugin Check can verify every database parameter is prepared.
        // phpcs:disable WordPress.DB.PreparedSQL.NotPrepared -- Select columns are an internal constant allowlist.
        if ( $has_status ) {
            $rows = $wpdb->get_results(
                $wpdb->prepare(
                    'SELECT ' . self::SELECT_COLUMNS . ' FROM %i WHERE status = %s ORDER BY created_at ASC, id ASC LIMIT %d OFFSET %d',
                    $table,
                    $status,
                    $limit,
                    $offset
                ),
                ARRAY_A
            );
        } else {
            $rows = $wpdb->get_results(
                $wpdb->prepare(
                    'SELECT ' . self::SELECT_COLUMNS . ' FROM %i ORDER BY created_at ASC, id ASC LIMIT %d OFFSET %d',
                    $table,
                    $limit,
                    $offset
                ),
                ARRAY_A
            );
        }
        // phpcs:enable WordPress.DB.PreparedSQL.NotPrepared

        return array_map( [ $this, 'decorate_funnel' ], is_array( $rows ) ? $rows : [] );
    }

    public function count_funnels( array $args = [] ): int {
        global $wpdb;
        $status = sanitize_key( (string) ( $args['status'] ?? '' ) );
        $table = $wpdb->prefix . 'wcf_funnels';
        if ( '' === $status ) {
            return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i', $table ) );
        }
        return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM %i WHERE status = %s', $table, $status ) );
    }

    public function get_funnel( int $funnel_id ): ?array {
        global $wpdb;
        if ( $funnel_id <= 0 ) {
            return null;
        }
        $row = $wpdb->get_row(
            $wpdb->prepare(
                'SELECT id, title, status, settings, created_at, updated_at FROM %i WHERE id = %d',
                $wpdb->prefix . 'wcf_funnels',
                $funnel_id
            ),
            ARRAY_A
        );
        return is_array( $row ) ? $this->decorate_funnel( $row ) : null;
    }

    public function create_funnel( array $data ): int|\WP_Error {
        global $wpdb;
        $clean = $this->sanitize_payload( $data, true );
        if ( is_wp_error( $clean ) ) {
            return $clean;
        }
        $activation = $this->validate_activation( $clean, 0, false );
        if ( is_wp_error( $activation ) ) {
            return $activation;
        }
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'wcf_funnels',
            [ 'title' => $clean['title'], 'status' => $clean['status'], 'settings' => wp_json_encode( $clean['settings'] ) ],
            [ '%s', '%s', '%s' ]
        );
        if ( false === $inserted ) {
            return 0;
        }
        $this->effective_ids = null;
        $id = (int) $wpdb->insert_id;
        $this->record_change( 'created', $id, $clean['status'] );
        return $id;
    }

    public function update_funnel( int $funnel_id, array $data ): bool|\WP_Error {
        global $wpdb;
        $existing = $this->get_funnel( $funnel_id );
        if ( ! $existing ) {
            return false;
        }
        $clean = $this->sanitize_payload( $data, false );
        if ( is_wp_error( $clean ) ) {
            return $clean;
        }
        $candidate = array_merge( $existing, $clean );
        $was_active = 'active' === sanitize_key( (string) ( $existing['status'] ?? '' ) );
        $activation = $this->validate_activation( $candidate, $funnel_id, $was_active );
        if ( is_wp_error( $activation ) ) {
            return $activation;
        }
        $update = [];
        $format = [];
        foreach ( [ 'title', 'status', 'settings' ] as $key ) {
            if ( ! array_key_exists( $key, $clean ) ) {
                continue;
            }
            $update[ $key ] = 'settings' === $key ? wp_json_encode( $clean[ $key ] ) : $clean[ $key ];
            $format[] = '%s';
        }
        if ( empty( $update ) ) {
            return false;
        }
        $updated = false !== $wpdb->update( $wpdb->prefix . 'wcf_funnels', $update, [ 'id' => $funnel_id ], $format, [ '%d' ] );
        if ( $updated ) {
            $this->effective_ids = null;
            $this->record_change( 'updated', $funnel_id, (string) ( $clean['status'] ?? '' ) );
        }
        return $updated;
    }

    public function delete_funnel( int $funnel_id ): bool {
        global $wpdb;
        if ( ! $this->get_funnel( $funnel_id ) ) {
            return false;
        }
        $wpdb->delete( $wpdb->prefix . 'wcf_funnel_steps', [ 'funnel_id' => $funnel_id ], [ '%d' ] );
        $deleted = false !== $wpdb->delete( $wpdb->prefix . 'wcf_funnels', [ 'id' => $funnel_id ], [ '%d' ] );
        if ( $deleted ) {
            $this->effective_ids = null;
            $this->record_change( 'deleted', $funnel_id );
        }
        return $deleted;
    }

    public function duplicate_funnel( int $funnel_id ): int|\WP_Error {
        $funnel = $this->get_funnel( $funnel_id );
        if ( ! $funnel ) {
            return 0;
        }
        return $this->create_funnel( [
            'title' => sprintf( /* translators: %s: funnel title. */ cartlane_i18n_text( '%s (Copy)', 'cartlane' ), $funnel['title'] ),
            'status' => 'draft',
            'settings' => $funnel['settings'],
        ] );
    }

    public function archive_funnel( int $funnel_id ): bool|\WP_Error {
        return $this->update_funnel( $funnel_id, [ 'status' => 'archived' ] );
    }

    public function count_effective_active(): int {
        return count( $this->get_effective_ids() );
    }

    public function get_effective_active(): ?array {
        $ids = $this->get_effective_ids();
        return empty( $ids ) ? null : $this->get_funnel( (int) $ids[0] );
    }

    public function is_free_compatible_settings( array $settings ): bool {
        $graph = isset( $settings['graph'] ) && is_array( $settings['graph'] ) ? $settings['graph'] : $settings;
        $nodes = isset( $graph['nodes'] ) && is_array( $graph['nodes'] ) ? array_values( $graph['nodes'] ) : [];
        $edges = isset( $graph['edges'] ) && is_array( $graph['edges'] ) ? array_values( $graph['edges'] ) : [];
        if ( count( $nodes ) > 2 || count( $edges ) > 1 ) {
            return false;
        }
        foreach ( $nodes as $node ) {
            $data = isset( $node['data'] ) && is_array( $node['data'] ) ? $node['data'] : [];
            if ( ! in_array( sanitize_key( (string) ( $data['stepType'] ?? $data['step_type'] ?? 'landing' ) ), self::FREE_STEP_TYPES, true ) ) {
                return false;
            }
            if ( ! empty( $data['conditions'] ) || ! empty( $data['branches'] ) || ! empty( $data['offerId'] ) || ! empty( $data['offer_id'] ) ) {
                return false;
            }
        }
        if ( 2 === count( $nodes ) ) {
            if ( 1 !== count( $edges ) ) {
                return false;
            }
            $source = (string) ( $edges[0]['source'] ?? '' );
            $target = (string) ( $edges[0]['target'] ?? '' );
            if ( $source !== (string) ( $nodes[0]['id'] ?? '' ) || $target !== (string) ( $nodes[1]['id'] ?? '' ) ) {
                return false;
            }
            if ( ! empty( $edges[0]['data']['condition'] ?? null ) || ! empty( $edges[0]['condition'] ?? null ) ) {
                return false;
            }
        }
        return true;
    }

    private function sanitize_payload( array $data, bool $creating ): array|\WP_Error {
        $clean = [];
        if ( $creating || array_key_exists( 'title', $data ) ) {
            $clean['title'] = sanitize_text_field( (string) ( $data['title'] ?? '' ) );
            if ( '' === $clean['title'] ) {
                $clean['title'] = cartlane_i18n_text( 'New Funnel', 'cartlane' );
            }
        }
        if ( $creating || array_key_exists( 'status', $data ) ) {
            $status = sanitize_key( (string) ( $data['status'] ?? 'draft' ) );
            $clean['status'] = in_array( $status, self::STATUSES, true ) ? $status : 'draft';
        }
        if ( $creating || array_key_exists( 'settings', $data ) ) {
            $settings = $data['settings'] ?? [];
            if ( is_string( $settings ) ) {
                $decoded = json_decode( $settings, true );
                $settings = is_array( $decoded ) ? $decoded : [];
            }
            if ( ! is_array( $settings ) ) {
                return new \WP_Error( 'cartlane_funnel_invalid_settings', cartlane_i18n_text( 'Funnel settings must be an object.', 'cartlane' ), [ 'status' => 400 ] );
            }
            $clean['settings'] = $this->sanitize_nested( $settings );
        }
        return $clean;
    }

    private function sanitize_nested( mixed $value ): mixed {
        if ( is_array( $value ) ) {
            $out = [];
            foreach ( $value as $key => $item ) {
                $safe_key = is_int( $key ) ? $key : preg_replace( '/[^A-Za-z0-9_\-]/', '', (string) $key );
                $out[ $safe_key ] = $this->sanitize_nested( $item );
            }
            return $out;
        }
        if ( is_bool( $value ) || is_int( $value ) || is_float( $value ) || null === $value ) {
            return $value;
        }
        return sanitize_text_field( (string) $value );
    }

    private function validate_activation( array $candidate, int $funnel_id, bool $was_active ): bool|\WP_Error {
        if ( 'active' !== sanitize_key( (string) ( $candidate['status'] ?? '' ) ) || $was_active ) {
            return true;
        }
        $settings = isset( $candidate['settings'] ) && is_array( $candidate['settings'] ) ? $candidate['settings'] : [];
        if ( ! cartlane_is_pro() && ! $this->is_free_compatible_settings( $settings ) ) {
            return new \WP_Error( 'cartlane_pro_required', cartlane_i18n_text( 'This funnel uses advanced steps or branching that require CartLane Pro.', 'cartlane' ), [ 'status' => 409, 'feature' => 'funnels', 'action' => 'activate' ] );
        }
        $usage = $this->count_effective_active();
        if ( ! cartlane_is_pro() && $funnel_id > 0 && in_array( $funnel_id, $this->get_effective_ids(), true ) ) {
            $usage = max( 0, $usage - 1 );
        }
        if ( ! Feature_Access::can_activate( 'funnels', [ 'active' => $usage ] ) ) {
            $details = Feature_Access::plan_limit_details( 'funnels', [ 'active' => $usage ], 'activate' );
            return new \WP_Error( 'cartlane_plan_limit_reached', cartlane_i18n_text( 'Your Free plan already has one active funnel.', 'cartlane' ), array_merge( [ 'status' => 409 ], $details ) );
        }
        return true;
    }

    private function get_effective_ids(): array {
        global $wpdb;
        if ( null !== $this->effective_ids ) {
            return $this->effective_ids;
        }
        $limit = Feature_Access::active_limit( 'funnels' );
        if ( 0 === $limit && cartlane_is_pro() ) {
            $ids = $wpdb->get_col( $wpdb->prepare( 'SELECT id FROM %i WHERE status = %s ORDER BY created_at ASC, id ASC', $wpdb->prefix . 'wcf_funnels', 'active' ) );
            $this->effective_ids = array_map( 'absint', is_array( $ids ) ? $ids : [] );
            return $this->effective_ids;
        }
        $rows = $wpdb->get_results( $wpdb->prepare( 'SELECT id, settings FROM %i WHERE status = %s ORDER BY created_at ASC, id ASC LIMIT %d', $wpdb->prefix . 'wcf_funnels', 'active', 100 ), ARRAY_A );
        $ids = [];
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $settings = json_decode( (string) ( $row['settings'] ?? '' ), true );
            if ( ! $this->is_free_compatible_settings( is_array( $settings ) ? $settings : [] ) ) {
                continue;
            }
            $ids[] = absint( $row['id'] ?? 0 );
            if ( count( $ids ) >= max( 1, $limit ) ) {
                break;
            }
        }
        $this->effective_ids = $ids;
        return $ids;
    }

    private function decorate_funnel( array $row ): array {
        $settings = json_decode( (string) ( $row['settings'] ?? '' ), true );
        $settings = is_array( $settings ) ? $settings : [];
        $id = absint( $row['id'] ?? 0 );
        $free_compatible = $this->is_free_compatible_settings( $settings );
        $effective = 'active' === ( $row['status'] ?? '' ) && in_array( $id, $this->get_effective_ids(), true );
        return [
            'id' => $id,
            'title' => sanitize_text_field( (string) ( $row['title'] ?? '' ) ),
            'status' => sanitize_key( (string) ( $row['status'] ?? 'draft' ) ),
            'settings' => $settings,
            'freeCompatible' => $free_compatible,
            'effective' => $effective,
            'planBlocked' => 'active' === ( $row['status'] ?? '' ) && ! $effective,
            'createdAt' => (string) ( $row['created_at'] ?? '' ),
            'updatedAt' => (string) ( $row['updated_at'] ?? '' ),
        ];
    }

    private function record_change( string $change, int $id, string $status = '' ): void {
        do_action( 'cartlane_revenue_configuration_changed', 'funnels', $change, $id, [ 'status' => sanitize_key( $status ) ] );
    }
}
