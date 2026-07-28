<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Records privacy-safe configuration changes that may explain health movement.
 */
final class Revenue_Health_Change_Recorder {

    private const ALLOWED_DIMENSIONS = [
        'checkout',
        'recovery',
        'order_bump',
        'smart_offers',
        'funnels',
        'upsells',
        'pricing',
        'experiments',
        'operations',
    ];

    public function register_hooks(): void {
        add_action( 'updated_option', [ $this, 'record_updated_option' ], 10, 3 );
        add_action( 'added_option', [ $this, 'record_added_option' ], 10, 2 );
        add_action( 'deleted_option', [ $this, 'record_deleted_option' ], 10, 1 );
        add_action( 'cartlane_revenue_configuration_changed', [ $this, 'record_entity_change' ], 10, 4 );
    }

    public function record_updated_option( string $option, mixed $old_value, mixed $value ): void {
        if ( $old_value === $value ) {
            return;
        }

        $this->record_option_change( $option, 'updated' );
    }

    public function record_added_option( string $option, mixed $value ): void {
        unset( $value );
        $this->record_option_change( $option, 'created' );
    }

    public function record_deleted_option( string $option ): void {
        $this->record_option_change( $option, 'deleted' );
    }

    /**
     * @param array<string,mixed> $context Sanitized entity context. Raw content is never persisted.
     */
    public function record_entity_change(
        string $dimension,
        string $change_type,
        int $entity_id = 0,
        array $context = []
    ): void {
        $dimension   = sanitize_key( $dimension );
        $change_type = $this->normalize_change_type( $change_type );

        if ( ! in_array( $dimension, self::ALLOWED_DIMENSIONS, true ) || '' === $change_type ) {
            return;
        }

        $this->record(
            [
                'dimension'    => $dimension,
                'change_type'  => $change_type,
                'entity_id'    => max( 0, absint( $entity_id ) ),
                'entity_status' => sanitize_key( (string) ( $context['status'] ?? '' ) ),
                'source'       => 'entity',
            ]
        );
    }

    private function record_option_change( string $option, string $change_type ): void {
        $option    = sanitize_key( $option );
        $dimension = $this->dimension_for_option( $option );

        if ( '' === $dimension ) {
            return;
        }

        $this->record(
            [
                'dimension'   => $dimension,
                'change_type' => $this->normalize_change_type( $change_type ),
                'setting_key' => $option,
                'source'      => 'option',
            ]
        );
    }

    /**
     * @param array<string,mixed> $meta Normalized event metadata.
     */
    private function record( array $meta ): void {
        if ( '' === (string) ( $meta['change_type'] ?? '' ) ) {
            return;
        }

        Analytics_Recorder::record( 'configuration_changed', $meta );
    }

    private function dimension_for_option( string $option ): string {
        if ( 'cartlane_field_settings' === $option || str_starts_with( $option, 'cartlane_checkout_' ) ) {
            return 'checkout';
        }

        if ( str_starts_with( $option, 'cartlane_abandon_' ) ) {
            return 'recovery';
        }

        if ( 'cartlane_integrations' === $option ) {
            return 'operations';
        }

        return '';
    }

    private function normalize_change_type( string $change_type ): string {
        $change_type = sanitize_key( $change_type );
        $allowed     = [ 'created', 'updated', 'deleted', 'archived', 'duplicated', 'completed' ];
        return in_array( $change_type, $allowed, true )
            ? $change_type
            : '';
    }
}
