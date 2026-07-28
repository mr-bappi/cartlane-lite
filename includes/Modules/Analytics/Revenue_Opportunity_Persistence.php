<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Orchestrates durable opportunity history with a derived-cache fallback.
 */
final class Revenue_Opportunity_Persistence {

    private const PERSISTENCE_VERSION = '1.0';
    private const DISMISSAL_VERSION   = '1.0';

    /**
     * Apply durable lifecycle persistence when the schema is available.
     *
     * @param array<string,mixed> $intelligence Finalized intelligence envelope.
     * @return array<string,mixed>
     */
    public function apply( array $intelligence, int $days, ?string $now = null ): array {
        $opportunities = is_array( $intelligence['opportunities'] ?? null ) ? $intelligence['opportunities'] : [];
        $repository    = new Revenue_Opportunity_Repository();
        $state         = $repository->sync( $opportunities, $days, $now );

        if ( empty( $state['available'] ) ) {
            $fallback = ( new Revenue_Opportunity_State_Cache() )->apply( $opportunities, $days, $now );
            $fallback['persistence']        = 'derived_cache';
            $fallback['mutation_supported'] = false;
            $fallback['history_supported']  = false;
            $fallback['history_preview']    = [];
            $fallback['dismissed_count']    = 0;
            $fallback['interactions']       = [];
            return $fallback;
        }

        $state['persistence']         = 'database';
        $state['mutation_supported']  = true;
        $state['history_supported']   = true;
        $state['resolution_supported'] = true;

        return $state;
    }

    /**
     * Mutate a merchant-controlled lifecycle state.
     *
     * @return array<string,mixed>|\WP_Error
     */
    public function mutate(
        string $id,
        int $days,
        string $action,
        int $duration_days,
        string $reason,
        int $user_id
    ): array|\WP_Error {
        $action     = sanitize_key( $action );
        $repository = new Revenue_Opportunity_Repository();

        if ( 'dismiss' === $action ) {
            $result = $repository->dismiss( $id, $days, $duration_days, $reason, $user_id );
            if ( is_wp_error( $result ) ) {
                return $result;
            }

            $this->record_mutation_event( Revenue_Opportunity_Telemetry::EVENT_DISMISSED, $result, $days );
            return $result;
        }

        if ( 'restore' === $action ) {
            $result = $repository->restore( $id, $days );
            if ( is_wp_error( $result ) ) {
                return $result;
            }

            $this->record_mutation_event( Revenue_Opportunity_Telemetry::EVENT_RESTORED, $result, $days );
            return $result;
        }

        return new \WP_Error(
            'cartlane_opportunity_action_invalid',
            cartlane_i18n_text( 'The requested opportunity action is not supported.', 'cartlane' ),
            [ 'status' => 400 ]
        );
    }

    /** @return array<string,mixed> */
    public function history( int $days, string $state, int $page, int $per_page ): array {
        return ( new Revenue_Opportunity_Repository() )->history( $days, $state, $page, $per_page );
    }

    /** @return array<string,mixed> */
    public static function contract(): array {
        return [
            'persistence_version'       => self::PERSISTENCE_VERSION,
            'dismissal_policy_version'  => self::DISMISSAL_VERSION,
            'dismissal_durations'       => Revenue_Opportunity_Repository::dismiss_durations(),
            'dismissal_reasons'         => Revenue_Opportunity_Repository::dismiss_reasons(),
            'critical_dismissal_policy' => 'prohibited',
            'history_limit'             => 50,
        ];
    }

    /** @param array<string,mixed> $result */
    private function record_mutation_event( string $event_type, array $result, int $days ): void {
        Analytics_Recorder::record(
            $event_type,
            [
                'opportunity_id'      => sanitize_key( (string) ( $result['id'] ?? '' ) ),
                'period_days'         => max( 1, min( 365, $days ) ),
                'lifecycle_event'     => self::event_name( $event_type ),
                'dismissal_reason'    => sanitize_key( (string) ( $result['reason'] ?? '' ) ),
                'dismissal_duration'  => max( 0, absint( $result['duration_days'] ?? 0 ) ),
                'source'              => 'revenue_intelligence',
                'privacy_anonymous'    => true,
                'skip_session_context' => true,
            ]
        );
    }

    private static function event_name( string $event_type ): string {
        return Revenue_Opportunity_Telemetry::EVENT_DISMISSED === $event_type ? 'dismissed' : 'restored';
    }
}
