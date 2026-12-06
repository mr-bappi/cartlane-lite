<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

/**
 * Coordinates abandoned-cart recovery jobs through WooCommerce Action Scheduler.
 */
final class Recovery_Scheduler {

    public const ACTION_HOOK = 'cartlane_send_abandoned_cart_recovery_step';
    public const ACTION_GROUP = 'cartlane-abandoned-cart';

    private const MAX_ATTEMPTS = 3;

    private Recovery_Sequence_Registry $sequence_registry;
    private Recovery_Event_Registry $event_registry;

    public function __construct(
        ?Recovery_Sequence_Registry $sequence_registry = null,
        ?Recovery_Event_Registry $event_registry = null
    ) {
        $this->sequence_registry = $sequence_registry ? $sequence_registry : Recovery_Sequence_Registry::instance();
        $this->event_registry    = $event_registry ? $event_registry : Recovery_Event_Registry::instance();
    }

    public function register( callable $callback ): void {
        add_action( self::ACTION_HOOK, $callback, 10, 6 );
    }

    public function is_available(): bool {
        if ( ! function_exists( 'as_schedule_single_action' ) ) {
            return false;
        }

        if ( class_exists( '\\ActionScheduler' ) && method_exists( '\\ActionScheduler', 'is_initialized' ) ) {
            return \ActionScheduler::is_initialized();
        }

        if ( class_exists( '\\Action_Scheduler' ) && method_exists( '\\Action_Scheduler', 'is_initialized' ) ) {
            return \Action_Scheduler::is_initialized();
        }

        return function_exists( 'did_action' ) && did_action( 'action_scheduler_init' ) > 0;
    }

    public function ensure_next_step( object $cart ): bool {
        $cart_id      = absint( $cart->id ?? 0 );
        $cycle        = max( 1, absint( $cart->recovery_cycle ?? 1 ) );
        $sent         = max( 0, absint( $cart->emails_sent ?? 0 ) );
        $provider_key = sanitize_key( (string) ( $cart->recovery_provider_key ?? '' ) );
        $sequence_key = sanitize_key( (string) ( $cart->recovery_sequence_key ?? '' ) );

        if ( ! $this->is_available() || $cart_id <= 0 ) {
            return false;
        }

        if ( 'abandoned' !== sanitize_key( (string) ( $cart->status ?? '' ) ) ) {
            return false;
        }

        $step = $this->sequence_registry->next_step( $cart, $sent, $provider_key, $sequence_key );
        if ( ! is_array( $step ) ) {
            $this->mark_finished( $cart_id );
            return false;
        }

        $timestamp = $this->scheduled_timestamp( $cart, $step );
        return $this->schedule( $cart_id, $cycle, $step, 0, $timestamp );
    }

    public function schedule_retry(
        int $cart_id,
        int $cycle,
        int $step,
        int $attempt,
        string $provider_key = '',
        string $sequence_key = ''
    ): bool {
        if ( $attempt >= self::MAX_ATTEMPTS ) {
            $this->mark_failed( $cart_id );
            return false;
        }

        $delay = min( 240, 15 * ( 2 ** max( 0, $attempt - 1 ) ) );
        return $this->schedule(
            $cart_id,
            $cycle,
            [
                'position'      => $step,
                'provider_key'  => sanitize_key( $provider_key ),
                'sequence_key'  => sanitize_key( $sequence_key ),
                'campaign_id'   => 0,
                'step_id'       => 0,
                'delay_minutes' => 0,
            ],
            $attempt,
            time() + ( $delay * MINUTE_IN_SECONDS )
        );
    }

    public function cancel_cart( int $cart_id, int $cycle = 0 ): void {
        if ( $cart_id <= 0 ) {
            return;
        }

        $state = $this->cart_schedule_state( $cart_id );
        if ( is_array( $state ) ) {
            $state_cycle = max( 1, absint( $state['recovery_cycle'] ?? 1 ) );
            if ( $cycle <= 0 || $cycle === $state_cycle ) {
                $step          = max( 1, absint( $state['recovery_next_step'] ?? ( (int) ( $state['emails_sent'] ?? 0 ) + 1 ) ) );
                $provider_key  = sanitize_key( (string) ( $state['recovery_provider_key'] ?? 'free' ) );
                $sequence_key  = sanitize_key( (string) ( $state['recovery_sequence_key'] ?? 'free-default' ) );
                $scheduled_at  = sanitize_text_field( (string) ( $state['recovery_next_scheduled_at'] ?? '' ) );
                $scheduled_ts  = '' !== $scheduled_at ? strtotime( $scheduled_at . ' UTC' ) : false;
                $schedule_keys = [ '' ];
                if ( false !== $scheduled_ts ) {
                    $schedule_keys[] = 'defer-' . $scheduled_ts;
                }

                for ( $attempt = 0; $attempt < self::MAX_ATTEMPTS; $attempt++ ) {
                    $this->unschedule( $this->legacy_args( $cart_id, $state_cycle, $step, $attempt ) );
                    foreach ( array_unique( $schedule_keys ) as $schedule_key ) {
                        $this->unschedule(
                            $this->args(
                                $cart_id,
                                $state_cycle,
                                $step,
                                $attempt,
                                '' !== $provider_key ? $provider_key : 'free',
                                '' !== $sequence_key ? $sequence_key : 'free-default',
                                $schedule_key
                            )
                        );
                    }
                }
            }
        }

        $this->clear_schedule_state( $cart_id, 'cancelled' );
    }

    public function cancel_email( string $email ): void {
        $email = sanitize_email( $email );
        if ( ! is_email( $email ) ) {
            return;
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Bounded lookup in the plugin-owned recovery table before queue cancellation.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, recovery_cycle FROM {$wpdb->prefix}wcf_abandoned_carts WHERE email = %s AND status IN (%s, %s)",
                $email,
                'active',
                'abandoned'
            )
        );

        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $this->cancel_cart( absint( $row->id ?? 0 ), absint( $row->recovery_cycle ?? 1 ) );
        }
    }

    public function cancel_all(): void {
        if ( function_exists( 'as_unschedule_all_actions' ) ) {
            as_unschedule_all_actions( self::ACTION_HOOK, [], self::ACTION_GROUP );
        }

        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Queue state reset is bounded to the plugin-owned recovery table.
        $wpdb->query(
            "UPDATE {$wpdb->prefix}wcf_abandoned_carts
             SET recovery_schedule_status = 'idle',
                 recovery_next_step = NULL,
                 recovery_next_scheduled_at = NULL
             WHERE recovery_schedule_status IN ('pending', 'retrying')"
        );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- In-flight workers cannot be safely rescheduled while settings are changing; terminal cancellation prevents duplicate transport after the current callback exits.
        $wpdb->query(
            "UPDATE {$wpdb->prefix}wcf_abandoned_carts
             SET recovery_schedule_status = 'cancelled',
                 recovery_next_step = NULL,
                 recovery_next_scheduled_at = NULL
             WHERE recovery_schedule_status = 'running'"
        );
    }

    public function mark_complete( int $cart_id ): void {
        $this->clear_schedule_state( $cart_id, 'complete' );
    }

    public function defer_next_step( object $cart ): void {
        add_action(
            'shutdown',
            function () use ( $cart ): void {
                $this->ensure_next_step( $cart );
            },
            20
        );
    }

    public function defer_step( object $cart, array $step, int $attempt, int $timestamp ): bool {
        $cart_id = absint( $cart->id ?? 0 );
        $cycle   = max( 1, absint( $cart->recovery_cycle ?? 1 ) );

        if ( $cart_id <= 0 || $timestamp <= time() ) {
            return false;
        }

        return $this->schedule( $cart_id, $cycle, $step, $attempt, $timestamp, 'defer-' . $timestamp );
    }

    public function diagnostics(): array {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Aggregate operational diagnostics contain no customer data.
        $pending = (int) $wpdb->get_var(
            "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_abandoned_carts WHERE recovery_schedule_status IN ('pending', 'retrying', 'running')"
        );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Aggregate operational diagnostics contain no customer data.
        $failed = (int) $wpdb->get_var(
            "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_abandoned_carts WHERE failed_email_attempts > 0 AND status = 'abandoned'"
        );
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Aggregate operational diagnostics contain no customer data.
        $next = $wpdb->get_var(
            "SELECT MIN(recovery_next_scheduled_at) FROM {$wpdb->prefix}wcf_abandoned_carts WHERE recovery_schedule_status IN ('pending', 'retrying', 'running')"
        );

        return [
            'provider'          => $this->is_available() ? 'action_scheduler' : 'wp_cron_fallback',
            'available'         => $this->is_available(),
            'pending_actions'   => max( 0, $pending ),
            'failed_actions'    => max( 0, $failed ),
            'next_scheduled_at' => is_string( $next ) ? sanitize_text_field( $next ) : '',
        ];
    }

    private function schedule( int $cart_id, int $cycle, array $step, int $attempt, int $timestamp, string $schedule_key = '' ): bool {
        $position     = absint( $step['position'] ?? 0 );
        $provider_key = sanitize_key( (string) ( $step['provider_key'] ?? 'free' ) );
        $sequence_key = sanitize_key( (string) ( $step['sequence_key'] ?? 'free-default' ) );

        if ( ! $this->is_available()
            || $cart_id <= 0
            || $cycle <= 0
            || $position <= 0
            || $position > Recovery_Sequence_Registry::MAX_STEPS
            || '' === $provider_key
            || '' === $sequence_key ) {
            return false;
        }

        $attempt   = max( 0, min( self::MAX_ATTEMPTS - 1, $attempt ) );
        $timestamp = max( time() + 5, $timestamp );
        $args      = $this->args( $cart_id, $cycle, $position, $attempt, $provider_key, $sequence_key, $schedule_key );

        if ( ! $this->is_schedulable_state( $cart_id, $cycle, $position ) ) {
            return false;
        }

        if ( $this->has_scheduled( $args ) ) {
            $this->mark_pending( $cart_id, $position, $timestamp, $provider_key, $sequence_key );
            return true;
        }

        $action_id = as_schedule_single_action(
            $timestamp,
            self::ACTION_HOOK,
            $args,
            self::ACTION_GROUP,
            true
        );

        if ( empty( $action_id ) ) {
            return false;
        }

        $this->mark_pending( $cart_id, $position, $timestamp, $provider_key, $sequence_key );
        $this->event_registry->record(
            'recovery_step_scheduled',
            [
                'cart_id'        => $cart_id,
                'campaign_id'    => absint( $step['campaign_id'] ?? 0 ),
                'step_id'        => absint( $step['step_id'] ?? 0 ),
                'email_step'     => $position,
                'step_order'     => absint( $step['step_order'] ?? $position ),
                'recovery_cycle' => $cycle,
                'attempt'        => $attempt,
                'provider_key'   => $provider_key,
                'sequence_key'   => $sequence_key,
                'status'         => 'pending',
            ]
        );
        return true;
    }

    private function is_schedulable_state( int $cart_id, int $cycle, int $step ): bool {
        global $wpdb;

        if ( ! method_exists( $wpdb, 'get_row' ) ) {
            return true;
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact state validation prevents stale workers from recreating cancelled jobs.
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT status, recovery_cycle, emails_sent, recovered_at, unsubscribed_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $cart_id
            )
        );

        return is_object( $cart )
            && 'abandoned' === sanitize_key( (string) ( $cart->status ?? '' ) )
            && absint( $cart->recovery_cycle ?? 0 ) === $cycle
            && absint( $cart->emails_sent ?? 0 ) === ( $step - 1 )
            && empty( $cart->recovered_at )
            && empty( $cart->unsubscribed_at );
    }

    private function has_scheduled( array $args ): bool {
        if ( function_exists( 'as_has_scheduled_action' ) ) {
            return (bool) as_has_scheduled_action( self::ACTION_HOOK, $args, self::ACTION_GROUP );
        }

        if ( function_exists( 'as_next_scheduled_action' ) ) {
            return false !== as_next_scheduled_action( self::ACTION_HOOK, $args, self::ACTION_GROUP );
        }

        return false;
    }

    private function unschedule( array $args ): void {
        if ( function_exists( 'as_unschedule_all_actions' ) ) {
            as_unschedule_all_actions( self::ACTION_HOOK, $args, self::ACTION_GROUP );
            return;
        }

        if ( function_exists( 'as_unschedule_action' ) ) {
            as_unschedule_action( self::ACTION_HOOK, $args, self::ACTION_GROUP );
        }
    }

    private function scheduled_timestamp( object $cart, array $step ): int {
        $last_activity = sanitize_text_field( (string) ( $cart->last_activity ?? '' ) );
        $base          = strtotime( $last_activity . ' UTC' );
        if ( false === $base ) {
            $base = time();
        }

        $delay = max( 0, (int) ( $step['delay_minutes'] ?? 0 ) );
        return max( time() + 5, $base + ( $delay * MINUTE_IN_SECONDS ) );
    }

    private function args(
        int $cart_id,
        int $cycle,
        int $step,
        int $attempt,
        string $provider_key,
        string $sequence_key,
        string $schedule_key = ''
    ): array {
        $args = [
            'cart_id'        => $cart_id,
            'recovery_cycle' => $cycle,
            'email_step'     => $step,
            'attempt'        => $attempt,
            'provider_key'   => sanitize_key( $provider_key ),
            'sequence_key'   => sanitize_key( $sequence_key ),
        ];

        if ( '' !== $schedule_key ) {
            $args['schedule_key'] = sanitize_key( $schedule_key );
        }

        return $args;
    }

    private function legacy_args( int $cart_id, int $cycle, int $step, int $attempt ): array {
        return [
            'cart_id'        => $cart_id,
            'recovery_cycle' => $cycle,
            'email_step'     => $step,
            'attempt'        => $attempt,
        ];
    }

    private function cart_cycles( int $cart_id ): array {
        global $wpdb;
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact primary-key lookup in the plugin-owned recovery table.
        $cycle = absint(
            $wpdb->get_var(
                $wpdb->prepare(
                    "SELECT recovery_cycle FROM {$wpdb->prefix}wcf_abandoned_carts WHERE id = %d LIMIT 1",
                    $cart_id
                )
            )
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

        return $cycle > 0 ? [ $cycle ] : [];
    }

    public function mark_finished( int $cart_id ): void {
        $this->clear_schedule_state( $cart_id, 'finished' );
    }

    /**
     * @return array<string,mixed>|null
     */
    private function cart_schedule_state( int $cart_id ): ?array {
        global $wpdb;

        if ( $cart_id <= 0 || ! method_exists( $wpdb, 'get_row' ) ) {
            return null;
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Exact primary-key lookup reconstructs the one current scheduled action without scanning the global queue.
        $row = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT recovery_cycle, recovery_next_step, recovery_provider_key, recovery_sequence_key, recovery_next_scheduled_at, emails_sent
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $cart_id
            )
        );

        return is_object( $row ) ? (array) $row : null;
    }

    private function mark_pending(
        int $cart_id,
        int $step,
        int $timestamp,
        string $provider_key,
        string $sequence_key
    ): void {
        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Operational queue state belongs to the plugin-owned recovery row.
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'recovery_provider_key'      => sanitize_key( $provider_key ),
                'recovery_sequence_key'      => sanitize_key( $sequence_key ),
                'recovery_schedule_status'   => 'pending',
                'recovery_next_step'         => $step,
                'recovery_next_scheduled_at' => gmdate( 'Y-m-d H:i:s', $timestamp ),
                'updated_at'                 => current_time( 'mysql', true ),
            ],
            [ 'id' => $cart_id ],
            [ '%s', '%s', '%s', '%d', '%s', '%s' ],
            [ '%d' ]
        );
    }

    private function mark_failed( int $cart_id ): void {
        $this->clear_schedule_state( $cart_id, 'failed' );
    }

    private function clear_schedule_state( int $cart_id, string $status ): void {
        global $wpdb;
        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Operational queue state belongs to the plugin-owned recovery row.
        $wpdb->update(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [
                'recovery_schedule_status'   => sanitize_key( $status ),
                'recovery_next_step'         => null,
                'recovery_next_scheduled_at' => null,
                'updated_at'                 => current_time( 'mysql', true ),
            ],
            [ 'id' => $cart_id ],
            [ '%s', '%d', '%s', '%s' ],
            [ '%d' ]
        );
    }
}
