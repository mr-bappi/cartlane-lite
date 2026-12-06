<?php
namespace CartLane\Modules\Analytics\Timeline;

use CartLane\Modules\Analytics\Events\Registry;

defined( 'ABSPATH' ) || exit;

/**
 * Free-owned normalization contract for privacy-safe store timeline events.
 */
final class Contract {

    public const SCHEMA_VERSION = '1.0';

    private const EVENT_CATEGORIES = [
        'configuration_changed'          => 'configuration',
        'plugin_release_completed'       => 'system',
        'plugin_migration_completed'     => 'system',
        'experiment_started'             => 'experiment',
        'experiment_paused'              => 'experiment',
        'experiment_completed'           => 'experiment',
        'revenue_opportunity_viewed'     => 'opportunity',
        'revenue_opportunity_actioned'   => 'opportunity',
        'revenue_opportunity_dismissed'  => 'opportunity',
        'revenue_opportunity_restored'   => 'opportunity',
        'revenue_opportunity_resolved'   => 'opportunity',
        'revenue_opportunity_reopened'   => 'opportunity',
    ];

    private const DIMENSION_ROUTES = [
        'checkout'     => '/checkout',
        'recovery'     => '/abandoned-cart',
        'order_bump'   => '/order-bumps',
        'smart_offers' => '/recommendations',
        'funnels'      => '/funnels',
        'upsells'      => '/upsells',
        'pricing'      => '/pricing',
        'experiments'  => '/ab-tests',
        'operations'   => '/settings',
        'analytics'    => '/analytics',
    ];

    private const CONFIGURATION_ACTIONS = [
        'created',
        'updated',
        'deleted',
        'archived',
        'duplicated',
        'completed',
    ];

    /**
     * @return array<int,string>
     */
    public static function event_types(): array {
        return array_keys( self::EVENT_CATEGORIES );
    }

    /**
     * Free exposes only operational activity. Pro-only opportunity and
     * experiment lifecycle events remain available to the advanced provider.
     *
     * @return array<int,string>
     */
    public static function free_preview_event_types(): array {
        return [
            'configuration_changed',
            'plugin_release_completed',
            'plugin_migration_completed',
        ];
    }

    /**
     * @return array<int,string>
     */
    public static function categories(): array {
        return [ 'all', 'system', 'configuration', 'experiment', 'opportunity' ];
    }

    public static function is_category( mixed $category ): bool {
        return in_array( sanitize_key( (string) $category ), self::categories(), true );
    }

    /**
     * @return array<int,string>
     */
    public static function event_types_for_category( string $category ): array {
        $category = sanitize_key( $category );
        if ( 'all' === $category || ! self::is_category( $category ) ) {
            return self::event_types();
        }

        return array_keys(
            array_filter(
                self::EVENT_CATEGORIES,
                static fn( string $event_category ): bool => $category === $event_category
            )
        );
    }

    public static function normalize_dimension( string $dimension ): string {
        $dimension = sanitize_key( $dimension );
        return array_key_exists( $dimension, self::DIMENSION_ROUTES ) ? $dimension : 'operations';
    }

    /**
     * Normalize one stored analytics row without exposing customer or session data.
     *
     * @param array<string,mixed> $row Stored analytics row.
     * @return array<string,mixed>|null
     */
    public static function normalize( array $row ): ?array {
        $event_type  = Registry::normalize( (string) ( $row['event_type'] ?? '' ) );
        $category    = self::EVENT_CATEGORIES[ $event_type ] ?? '';
        $occurred_at = self::normalize_datetime( (string) ( $row['created_at'] ?? '' ) );
        $meta        = self::decode_meta( $row['meta'] ?? [] );

        if ( '' === $category || '' === $occurred_at ) {
            return null;
        }

        $event_id  = absint( $row['id'] ?? 0 );
        $dimension = self::dimension( $category, $meta );
        $action    = self::action( $event_type, $meta );

        if ( '' === $action ) {
            return null;
        }

        $timeline_id = $event_id > 0
            ? 'tl_' . $event_id
            : 'tl_' . substr( hash( 'sha256', $event_type . '|' . $occurred_at . '|' . wp_json_encode( $meta ) ), 0, 16 );
        $entity_id   = absint( $meta['entity_id'] ?? 0 );
        $reference   = sanitize_key( (string) ( $meta['opportunity_id'] ?? '' ) );

        if ( '' !== $reference && 1 !== preg_match( '/^op_[a-f0-9]{16}$/', $reference ) ) {
            $reference = '';
        }

        return [
            'id'          => $timeline_id,
            'event_id'    => $event_id,
            'occurred_at' => $occurred_at,
            'category'    => $category,
            'event_type'  => $event_type,
            'dimension'   => $dimension,
            'action'      => $action,
            'status'      => 'observed',
            'reason_code' => self::reason_code( $category, $action ),
            'entity'      => [
                'id'     => $entity_id > 0 ? $entity_id : null,
                'status' => sanitize_key( (string) ( $meta['entity_status'] ?? '' ) ),
            ],
            'reference'   => '' !== $reference ? $reference : null,
            'route'       => self::DIMENSION_ROUTES[ $dimension ] ?? '/analytics',
            'context'     => self::context( $meta ),
            'correlation' => [
                'status'    => 'not_evaluated',
                'label'     => 'observed_event_only',
                'causation' => 'not_claimed',
            ],
        ];
    }

    /**
     * @param array<string,mixed> $meta Event metadata.
     */
    private static function dimension( string $category, array $meta ): string {
        $dimension = sanitize_key( (string) ( $meta['dimension'] ?? '' ) );

        if ( 'configuration' === $category ) {
            return self::normalize_dimension( $dimension );
        }

        if ( 'experiment' === $category ) {
            return 'experiments';
        }

        if ( 'system' === $category ) {
            return 'operations';
        }

        return array_key_exists( $dimension, self::DIMENSION_ROUTES ) ? $dimension : 'analytics';
    }

    /**
     * @param array<string,mixed> $meta Event metadata.
     */
    private static function action( string $event_type, array $meta ): string {
        if ( 'configuration_changed' === $event_type ) {
            $change_type = sanitize_key( (string) ( $meta['change_type'] ?? '' ) );
            return in_array( $change_type, self::CONFIGURATION_ACTIONS, true ) ? $change_type : '';
        }

        $actions = [
            'plugin_release_completed'      => 'released',
            'plugin_migration_completed'    => 'migrated',
            'experiment_started'            => 'started',
            'experiment_paused'             => 'paused',
            'experiment_completed'          => 'completed',
            'revenue_opportunity_viewed'    => 'viewed',
            'revenue_opportunity_actioned'  => 'actioned',
            'revenue_opportunity_dismissed' => 'dismissed',
            'revenue_opportunity_restored'  => 'restored',
            'revenue_opportunity_resolved'  => 'resolved',
            'revenue_opportunity_reopened'  => 'reopened',
        ];

        return $actions[ $event_type ] ?? '';
    }

    /**
     * @param array<string,mixed> $meta Event metadata.
     * @return array<string,string>
     */
    private static function context( array $meta ): array {
        $context = [];

        foreach ( [ 'from_version', 'to_version' ] as $key ) {
            $version = sanitize_text_field( (string) ( $meta[ $key ] ?? '' ) );
            if ( 1 === preg_match( '/^[A-Za-z0-9._+-]{1,40}$/', $version ) ) {
                $context[ $key ] = $version;
            }
        }

        $winner = sanitize_key( (string) ( $meta['winner'] ?? '' ) );
        if ( in_array( $winner, [ 'a', 'b' ], true ) ) {
            $context['winner'] = $winner;
        }

        return $context;
    }

    private static function reason_code( string $category, string $action ): string {
        return sanitize_key( $category . '_' . $action );
    }

    /**
     * @return array<string,mixed>
     */
    private static function decode_meta( mixed $meta ): array {
        if ( is_string( $meta ) ) {
            $decoded = json_decode( $meta, true );
            return is_array( $decoded ) ? $decoded : [];
        }

        return is_array( $meta ) ? $meta : [];
    }

    private static function normalize_datetime( string $value ): string {
        $value = sanitize_text_field( $value );
        if ( '' === $value ) {
            return '';
        }

        $timestamp = strtotime( $value . ' UTC' );
        if ( false === $timestamp ) {
            return '';
        }

        return gmdate( 'c', $timestamp );
    }
}
