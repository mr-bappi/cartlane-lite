<?php
namespace CartLane\Modules\AbandonedCart;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Event_Sink_Interface;
use CartLane\Modules\AbandonedCart\Providers\Free_Event_Sink;

defined( 'ABSPATH' ) || exit;

final class Recovery_Event_Registry {
    private static ?self $instance = null;

    /**
     * @var array<string, array{sink:Recovery_Event_Sink_Interface,priority:int}>
     */
    private array $sinks = [];

    public static function instance(): self {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    public function register_sink( Recovery_Event_Sink_Interface $sink, int $priority = 10 ): void {
        $key = sanitize_key( $sink->get_key() );
        if ( '' === $key ) {
            return;
        }

        $this->sinks[ $key ] = [ 'sink' => $sink, 'priority' => $priority ];
        $this->sort_sinks();
    }

    public function record( string $event_type, array $context = [] ): void {
        $event_type = sanitize_key( $event_type );
        if ( '' === $event_type ) {
            return;
        }

        $context = $this->normalize_context( $context );
        foreach ( $this->sinks as $entry ) {
            $entry['sink']->record( $event_type, $context );
        }
    }

    private function __construct() {
        $this->register_sink( new Free_Event_Sink(), -1000 );
    }

    private function sort_sinks(): void {
        uksort(
            $this->sinks,
            function ( string $left, string $right ): int {
                $priority_compare = $this->sinks[ $right ]['priority'] <=> $this->sinks[ $left ]['priority'];
                return 0 !== $priority_compare ? $priority_compare : strcmp( $left, $right );
            }
        );
    }

    private function normalize_context( array $context ): array {
        $allowed = [
            'cart_id',
            'campaign_id',
            'step_id',
            'order_id',
            'email_step',
            'step_order',
            'recovery_cycle',
            'attempt',
            'provider_key',
            'sequence_key',
            'status',
            'reason',
            'source',
            'attribution_source',
            'currency',
            'revenue',
            'clicked_at',
        ];
        $clean = [];

        foreach ( $allowed as $key ) {
            if ( ! array_key_exists( $key, $context ) ) {
                continue;
            }

            if ( in_array( $key, [ 'cart_id', 'campaign_id', 'step_id', 'order_id', 'email_step', 'step_order', 'recovery_cycle', 'attempt' ], true ) ) {
                $clean[ $key ] = absint( $context[ $key ] );
                continue;
            }

            if ( 'revenue' === $key ) {
                $clean[ $key ] = max( 0, (float) $context[ $key ] );
                continue;
            }

            $clean[ $key ] = sanitize_text_field( (string) $context[ $key ] );
        }

        return $clean;
    }
}
