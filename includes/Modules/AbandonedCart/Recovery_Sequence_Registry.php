<?php
namespace CartLane\Modules\AbandonedCart;

use CartLane\Modules\AbandonedCart\Contracts\Recovery_Sequence_Provider_Interface;
use CartLane\Modules\AbandonedCart\Providers\Free_Sequence_Provider;

defined( 'ABSPATH' ) || exit;

final class Recovery_Sequence_Registry {
    public const MAX_STEPS = 20;

    private static ?self $instance = null;

    /**
     * @var array<string, array{provider:Recovery_Sequence_Provider_Interface,priority:int}>
     */
    private array $providers = [];

    public static function instance(): self {
        if ( null === self::$instance ) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    public function register_provider( Recovery_Sequence_Provider_Interface $provider, int $priority = 10 ): void {
        $key = sanitize_key( $provider->get_key() );
        if ( '' === $key ) {
            return;
        }

        $this->providers[ $key ] = [
            'provider' => $provider,
            'priority' => $priority,
        ];
        $this->sort_providers();
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public function resolve( object $cart, string $provider_key = '', string $sequence_key = '' ): array {
        $provider_key = sanitize_key( $provider_key );
        $sequence_key = sanitize_key( $sequence_key );

        foreach ( $this->providers as $key => $entry ) {
            if ( '' !== $provider_key && $provider_key !== $key ) {
                continue;
            }

            $provider = $entry['provider'];
            if ( ! $provider->supports( $cart ) ) {
                continue;
            }

            $sequence = $this->normalize_sequence(
                $provider->resolve( $cart, $sequence_key ),
                $key
            );

            if ( ! empty( $sequence ) ) {
                return $sequence;
            }

            if ( '' !== $provider_key ) {
                return [];
            }
        }

        return [];
    }

    public function next_step( object $cart, int $completed_steps, string $provider_key = '', string $sequence_key = '' ): ?array {
        $sequence = $this->resolve( $cart, $provider_key, $sequence_key );
        $index    = max( 0, $completed_steps );

        return isset( $sequence[ $index ] ) ? $sequence[ $index ] : null;
    }

    public function get_step( object $cart, int $position, string $provider_key = '', string $sequence_key = '' ): ?array {
        if ( $position <= 0 ) {
            return null;
        }

        foreach ( $this->resolve( $cart, $provider_key, $sequence_key ) as $step ) {
            if ( $position === absint( $step['position'] ?? 0 ) ) {
                return $step;
            }
        }

        return null;
    }

    /**
     * @return array<string, int>
     */
    public function provider_priorities(): array {
        return array_map(
            static fn ( array $entry ): int => $entry['priority'],
            $this->providers
        );
    }

    private function __construct() {
        $this->register_provider( new Free_Sequence_Provider(), -1000 );
    }

    private function sort_providers(): void {
        uksort(
            $this->providers,
            function ( string $left, string $right ): int {
                $priority_compare = $this->providers[ $right ]['priority'] <=> $this->providers[ $left ]['priority'];
                return 0 !== $priority_compare ? $priority_compare : strcmp( $left, $right );
            }
        );
    }

    /**
     * @param array<int, array<string, mixed>> $sequence
     * @return array<int, array<string, mixed>>
     */
    private function normalize_sequence( array $sequence, string $provider_key ): array {
        $normalized = [];

        foreach ( $sequence as $step ) {
            if ( ! is_array( $step ) || false === (bool) ( $step['enabled'] ?? true ) ) {
                continue;
            }

            $order = max( 1, absint( $step['step_order'] ?? $step['position'] ?? count( $normalized ) + 1 ) );
            $normalized[] = [
                'position'        => 0,
                'step_order'      => $order,
                'provider_key'    => $provider_key,
                'sequence_key'    => sanitize_key( (string) ( $step['sequence_key'] ?? '' ) ),
                'campaign_id'     => absint( $step['campaign_id'] ?? 0 ),
                'step_id'         => absint( $step['step_id'] ?? 0 ),
                'delay_minutes'   => min( 525600, max( 0, (int) ( $step['delay_minutes'] ?? 0 ) ) ),
                'subject'         => sanitize_text_field( (string) ( $step['subject'] ?? '' ) ),
                'preheader'       => sanitize_text_field( (string) ( $step['preheader'] ?? '' ) ),
                'headline'        => sanitize_text_field( (string) ( $step['headline'] ?? '' ) ),
                'body'            => sanitize_textarea_field( (string) ( $step['body'] ?? '' ) ),
                'cta_text'        => sanitize_text_field( (string) ( $step['cta_text'] ?? '' ) ),
                'coupon_strategy' => sanitize_key( (string) ( $step['coupon_strategy'] ?? 'none' ) ),
            ];
        }

        usort(
            $normalized,
            static function ( array $left, array $right ): int {
                $order_compare = $left['step_order'] <=> $right['step_order'];
                return 0 !== $order_compare ? $order_compare : $left['step_id'] <=> $right['step_id'];
            }
        );

        $normalized = array_slice( $normalized, 0, self::MAX_STEPS );
        foreach ( $normalized as $index => &$step ) {
            $step['position'] = $index + 1;
        }
        unset( $step );

        return $normalized;
    }
}
