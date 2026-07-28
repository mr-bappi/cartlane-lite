<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Evaluates analytics event data quality and investigation completeness.
 */
final class Event_Health_Provider {

    /**
     * Build a deterministic health score and machine-readable signals.
     */
    public function get( array $event, array $order, array $journey, array $session ): array {
        $score   = 100;
        $signals = [];

        $event_id   = absint( $event['id'] ?? 0 );
        $event_type = sanitize_key( (string) ( $event['event_type'] ?? '' ) );
        $order_id   = absint( $event['order_id'] ?? 0 );
        $session_id = sanitize_text_field( (string) ( $event['session_id'] ?? '' ) );
        $user_id    = absint( $event['user_id'] ?? 0 );
        $created_at = sanitize_text_field( (string) ( $event['created_at'] ?? '' ) );
        $revenue    = (float) ( $event['revenue'] ?? 0 );

        if ( $event_id <= 0 || '' === $event_type ) {
            $this->add_signal( $signals, $score, 'invalid_event_identity', 'critical', 40 );
        }

        if ( '' === $created_at || false === strtotime( $created_at . ' UTC' ) ) {
            $this->add_signal( $signals, $score, 'invalid_timestamp', 'critical', 25 );
        }

        if ( $order_id <= 0 && '' === $session_id && $user_id <= 0 ) {
            $this->add_signal( $signals, $score, 'missing_grouping_identifier', 'warning', 15 );
        }

        if ( $order_id > 0 && empty( $order['available'] ) ) {
            $this->add_signal( $signals, $score, 'missing_linked_order', 'critical', 25 );
        }

        if ( 'order_completed' === $event_type && $order_id <= 0 ) {
            $this->add_signal( $signals, $score, 'completion_without_order', 'critical', 30 );
        }

        if ( $revenue < 0 ) {
            $this->add_signal( $signals, $score, 'negative_revenue', 'critical', 25 );
        }

        $journey_summary = is_array( $journey['summary'] ?? null ) ? $journey['summary'] : [];
        if ( empty( $journey_summary['available'] ) ) {
            $this->add_signal( $signals, $score, 'journey_unavailable', 'warning', 12 );
        } else {
            if ( ! $this->journey_contains_current_event( $journey, $event_id ) ) {
                $this->add_signal( $signals, $score, 'current_event_missing_from_journey', 'warning', 20 );
            }

            $duplicates = max( 0, absint( $journey_summary['duplicate_events_suppressed'] ?? 0 ) );
            if ( $duplicates > 0 ) {
                $this->add_signal( $signals, $score, 'duplicate_signals', 'warning', min( 15, $duplicates * 3 ), $duplicates );
            }

            if ( ! empty( $journey_summary['is_truncated'] ) ) {
                $this->add_signal( $signals, $score, 'journey_truncated', 'info', 5 );
            }
        }

        $session_summary = is_array( $session['summary'] ?? null ) ? $session['summary'] : [];
        if ( '' !== $session_id && empty( $session_summary['available'] ) ) {
            $this->add_signal( $signals, $score, 'session_context_unavailable', 'warning', 12 );
        } elseif ( ! empty( $session_summary['is_truncated'] ) ) {
            $this->add_signal( $signals, $score, 'session_truncated', 'info', 5 );
        }

        $score = max( 0, min( 100, $score ) );
        if ( [] === $signals ) {
            $signals[] = [
                'key'      => 'complete_context',
                'severity' => 'success',
                'value'    => 0,
            ];
        }

        return [
            'available' => true,
            'score'     => $score,
            'status'    => $this->status( $score ),
            'signals'   => array_slice( $signals, 0, 6 ),
        ];
    }

    private function add_signal( array &$signals, int &$score, string $key, string $severity, int $penalty, int $value = 0 ): void {
        $signals[] = [
            'key'      => $key,
            'severity' => $severity,
            'value'    => $value,
        ];
        $score -= max( 0, $penalty );
    }

    private function journey_contains_current_event( array $journey, int $event_id ): bool {
        if ( $event_id <= 0 ) {
            return false;
        }

        foreach ( is_array( $journey['timeline'] ?? null ) ? $journey['timeline'] : [] as $event ) {
            if ( absint( $event['id'] ?? 0 ) === $event_id ) {
                return true;
            }
        }

        return false;
    }

    private function status( int $score ): string {
        if ( $score >= 85 ) {
            return 'healthy';
        }

        if ( $score >= 65 ) {
            return 'attention';
        }

        return 'issue';
    }
}
