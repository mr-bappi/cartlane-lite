<?php
namespace CartLane\Modules\Analytics\Timeline;

use CartLane\Modules\Analytics\Core\Recorder as Analytics_Recorder;
use CartLane\Modules\Analytics\Events\Registry;

defined( 'ABSPATH' ) || exit;

/**
 * Records canonical, privacy-safe Store Timeline lifecycle events.
 */
final class Recorder {

    private const DEDUPE_TTL = 2 * DAY_IN_SECONDS;

    private const EXTERNAL_EVENT_TYPES = [
        'experiment_started',
        'experiment_paused',
        'experiment_completed',
    ];

    /** @var null|callable(string,array<string,mixed>):bool */
    private $writer;

    /**
     * @param null|callable $writer Analytics writer test seam.
     */
    public function __construct( ?callable $writer = null ) {
        $this->writer = $writer;
    }

    public function register_hooks(): void {
        add_action( 'cartlane_store_timeline_event', [ $this, 'record_external' ], 10, 3 );
    }

    /**
     * Record a commercial-module event through the shared Free-owned contract.
     *
     * @param array<string,mixed> $meta Event metadata.
     */
    public function record_external( string $event_type, array $meta = [], string $dedupe_key = '' ): bool {
        $event_type = Registry::normalize( $event_type );
        if ( ! in_array( $event_type, self::EXTERNAL_EVENT_TYPES, true ) ) {
            return false;
        }

        return $this->record( $event_type, $meta, $dedupe_key );
    }

    /**
     * Record a Free-owned lifecycle event.
     *
     * @param array<string,mixed> $meta Event metadata.
     */
    public function record_internal( string $event_type, array $meta = [], string $dedupe_key = '' ): bool {
        $event_type = Registry::normalize( $event_type );
        if ( ! in_array( $event_type, Contract::event_types(), true ) ) {
            return false;
        }

        return $this->record( $event_type, $meta, $dedupe_key );
    }

    /**
     * @param array<string,mixed> $meta Event metadata.
     */
    private function record( string $event_type, array $meta, string $dedupe_key ): bool {
        $dedupe_key = sanitize_key( $dedupe_key );
        $transient  = '' !== $dedupe_key
            ? 'cartlane_timeline_' . substr( hash( 'sha256', $event_type . '|' . $dedupe_key ), 0, 24 )
            : '';

        if ( '' !== $transient && false !== get_transient( $transient ) ) {
            return true;
        }

        $payload = $this->sanitize_meta( $event_type, $meta );
        $payload['privacy_anonymous']    = true;
        $payload['skip_session_context'] = true;

        $recorded = is_callable( $this->writer )
            ? (bool) call_user_func( $this->writer, $event_type, $payload )
            : $this->write( $event_type, $payload );

        if ( $recorded && '' !== $transient ) {
            set_transient( $transient, 1, self::DEDUPE_TTL );
        }

        return $recorded;
    }

    /**
     * @param array<string,mixed> $meta Raw event metadata.
     * @return array<string,mixed>
     */
    private function sanitize_meta( string $event_type, array $meta ): array {
        $dimension = Contract::normalize_dimension(
            (string) ( $meta['dimension'] ?? self::default_dimension( $event_type ) )
        );
        $payload   = [
            'dimension'     => $dimension,
            'entity_id'     => absint( $meta['entity_id'] ?? 0 ),
            'entity_status' => sanitize_key( (string) ( $meta['entity_status'] ?? '' ) ),
            'source'        => sanitize_key( (string) ( $meta['source'] ?? '' ) ),
        ];

        $opportunity_id = sanitize_key( (string) ( $meta['opportunity_id'] ?? '' ) );
        if ( 1 === preg_match( '/^op_[a-f0-9]{16}$/', $opportunity_id ) ) {
            $payload['opportunity_id'] = $opportunity_id;
        }

        foreach ( [ 'from_version', 'to_version' ] as $version_key ) {
            $version = self::sanitize_version( (string) ( $meta[ $version_key ] ?? '' ) );
            if ( '' !== $version ) {
                $payload[ $version_key ] = $version;
            }
        }

        $winner = sanitize_key( (string) ( $meta['winner'] ?? '' ) );
        if ( in_array( $winner, [ 'a', 'b', 'none' ], true ) ) {
            $payload['winner'] = $winner;
        }

        return array_filter(
            $payload,
            static function( mixed $value ): bool {
                return null !== $value && '' !== $value && 0 !== $value;
            }
        );
    }

    /**
     * @param array<string,mixed> $payload Sanitized event metadata.
     */
    private function write( string $event_type, array $payload ): bool {
        global $wpdb;

        if ( ! is_object( $wpdb ) || ! method_exists( $wpdb, 'insert' ) ) {
            return false;
        }

        return Analytics_Recorder::record( $event_type, $payload );
    }

    private static function default_dimension( string $event_type ): string {
        if ( str_starts_with( $event_type, 'experiment_' ) ) {
            return 'experiments';
        }

        if ( str_starts_with( $event_type, 'revenue_opportunity_' ) ) {
            return 'analytics';
        }

        return 'operations';
    }

    private static function sanitize_version( string $version ): string {
        $version = sanitize_text_field( $version );
        return 1 === preg_match( '/^[A-Za-z0-9._+-]{1,40}$/', $version ) ? $version : '';
    }
}
