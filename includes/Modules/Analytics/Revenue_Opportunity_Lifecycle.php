<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Applies derived resolution, interaction telemetry, and deterministic cooldown policy.
 */
final class Revenue_Opportunity_Lifecycle {

    private const LIFECYCLE_VERSION       = '1.1';
    private const COOLDOWN_POLICY_VERSION = '1.0';
    private const VIEW_COOLDOWN_HOURS     = 24;
    private const ACTION_COOLDOWN_HOURS   = 7 * 24;
    private const VIEW_PENALTY            = 4;
    private const ACTION_PENALTY          = 18;
    private const SECONDS_PER_HOUR        = 3600;

    /**
     * @param array<string,mixed>                         $intelligence Finalized intelligence response.
     * @param array<string,array<string,string>>|null     $telemetry    Optional deterministic telemetry index.
     * @return array<string,mixed>
     */
    public function apply( array $intelligence, int $days, ?string $now = null, ?array $telemetry = null ): array {
        $days          = max( 1, min( 365, $days ) );
        $opportunities = is_array( $intelligence['opportunities'] ?? null ) ? $intelligence['opportunities'] : [];
        $state         = ( new Revenue_Opportunity_Persistence() )->apply( $intelligence, $days, $now );
        $opportunities = is_array( $state['opportunities'] ?? null ) ? $state['opportunities'] : [];
        $ids           = array_values( array_filter( array_column( $opportunities, 'id' ), 'is_string' ) );
        $persisted_interactions = is_array( $state['interactions'] ?? null ) ? $state['interactions'] : [];
        $analytics_interactions = null !== $telemetry
            ? $telemetry
            : ( new Revenue_Opportunity_Telemetry() )->latest_for( $ids );
        $telemetry = array_replace_recursive( $persisted_interactions, $analytics_interactions );
        $now_date      = $this->date( $now );

        foreach ( $opportunities as &$opportunity ) {
            $id             = sanitize_key( (string) ( $opportunity['id'] ?? '' ) );
            $interaction    = is_array( $telemetry[ $id ] ?? null ) ? $telemetry[ $id ] : [];
            $actioned_at    = $this->date_or_null( $interaction['actioned_at'] ?? null );
            $viewed_at      = $this->date_or_null( $interaction['viewed_at'] ?? null );
            $action_active  = $this->within_hours( $actioned_at, $now_date, self::ACTION_COOLDOWN_HOURS );
            $view_active    = ! $action_active
                && $this->within_hours( $viewed_at, $now_date, self::VIEW_COOLDOWN_HOURS );
            $severity       = sanitize_key( (string) ( $opportunity['severity'] ?? '' ) );
            $critical       = 'critical' === $severity;
            $penalty        = 0;
            $reason         = '';
            $until          = null;
            $lifecycle      = is_array( $opportunity['lifecycle'] ?? null ) ? $opportunity['lifecycle'] : [];

            if ( $action_active ) {
                $lifecycle['state']      = 'actioned';
                $lifecycle['resolution'] = 'in_progress';
                $reason                  = 'recently_actioned';
                $until                   = $actioned_at?->modify( '+' . self::ACTION_COOLDOWN_HOURS . ' hours' );
                $penalty                 = $critical ? 0 : self::ACTION_PENALTY;
            } elseif ( $view_active ) {
                $lifecycle['state']      = 'viewed';
                $lifecycle['resolution'] = 'unresolved';
                $reason                  = 'recently_viewed';
                $until                   = $viewed_at?->modify( '+' . self::VIEW_COOLDOWN_HOURS . ' hours' );
                $penalty                 = $critical ? 0 : self::VIEW_PENALTY;
            }

            $original_priority = max( 0, min( 100, (int) ( $opportunity['priority'] ?? 0 ) ) );
            $adjusted_priority = $this->adjusted_priority( $original_priority, $severity, $penalty );
            $remaining_seconds = null !== $until
                ? $until->getTimestamp() - $now_date->getTimestamp()
                : 0;
            $remaining_hours   = max(
                0,
                (int) ceil( $remaining_seconds / self::SECONDS_PER_HOUR )
            );

            $lifecycle['persistence']        = sanitize_key( (string) ( $state['persistence'] ?? 'derived_cache' ) );
            $lifecycle['mutation_supported'] = ! empty( $state['mutation_supported'] );
            $lifecycle['telemetry_source']   = 'analytics_events';
            $lifecycle['viewed_at']          = null !== $viewed_at ? $viewed_at->format( 'Y-m-d H:i:s' ) : '';
            $lifecycle['actioned_at']        = null !== $actioned_at ? $actioned_at->format( 'Y-m-d H:i:s' ) : '';

            $opportunity['priority_before_cooldown'] = $original_priority;
            $opportunity['priority']                 = $adjusted_priority;
            $opportunity['priority_tier']            = $this->priority_tier( $adjusted_priority );
            $opportunity['lifecycle']                = $lifecycle;
            $opportunity['cooldown']                 = [
                'supported'       => true,
                'active'          => '' !== $reason && ! $critical,
                'observed'        => '' !== $reason,
                'policy'          => $critical ? 'critical_exempt' : 'deprioritize',
                'reason'          => $reason,
                'until'           => null !== $until ? $until->format( 'Y-m-d H:i:s' ) : '',
                'remaining_hours' => $remaining_hours,
                'penalty'         => $penalty,
                'critical_exempt' => $critical && '' !== $reason,
            ];
        }
        unset( $opportunity );

        usort( $opportunities, [ $this, 'compare' ] );
        foreach ( $opportunities as $index => &$opportunity ) {
            $opportunity['rank'] = $index + 1;
        }
        unset( $opportunity );

        $contract = is_array( $intelligence['opportunity_contract'] ?? null )
            ? $intelligence['opportunity_contract']
            : [];
        $recently_resolved = is_array( $state['recently_resolved'] ?? null ) ? $state['recently_resolved'] : [];

        $contract = array_merge( $contract, Revenue_Opportunity_Persistence::contract() );
        $contract['lifecycle_version']       = self::LIFECYCLE_VERSION;
        $contract['cooldown_policy_version'] = self::COOLDOWN_POLICY_VERSION;
        $contract['cooldown_supported']      = true;
        $contract['cooldown_policy']         = 'deprioritize_noncritical';
        $contract['critical_cooldown_policy'] = 'never_deprioritize';
        $contract['resolution_detection']    = ! empty( $state['resolution_supported'] )
            ? ( 'database' === (string) ( $state['persistence'] ?? '' ) ? 'persistent_snapshot_absence' : 'snapshot_absence' )
            : 'unsupported_period';
        $contract['persistence']             = sanitize_key( (string) ( $state['persistence'] ?? 'derived_cache' ) );
        $contract['mutation_supported']      = ! empty( $state['mutation_supported'] );
        $contract['history_supported']       = ! empty( $state['history_supported'] );
        $contract['history_preview']         = is_array( $state['history_preview'] ?? null ) ? $state['history_preview'] : [];
        $contract['history_preview_count']   = count( $contract['history_preview'] );
        $contract['dismissed_count']         = max( 0, absint( $state['dismissed_count'] ?? 0 ) );
        $contract['telemetry_events']        = [ 'viewed', 'actioned' ];
        $contract['recently_resolved']       = $recently_resolved;
        $contract['recently_resolved_count'] = count( $recently_resolved );
        $contract['count']                   = count( $opportunities );

        $intelligence['opportunities']        = $opportunities;
        $intelligence['opportunity_contract'] = $contract;

        return $intelligence;
    }

    private function adjusted_priority( int $priority, string $severity, int $penalty ): int {
        if ( 'critical' === $severity ) {
            return max( 95, $priority );
        }

        $adjusted = max( 0, $priority - $penalty );
        if ( 'warning' === $severity ) {
            return max( 50, min( 94, $adjusted ) );
        }

        return min( 74, $adjusted );
    }

    private function priority_tier( int $priority ): string {
        if ( $priority >= 90 ) {
            return 'urgent';
        }
        if ( $priority >= 75 ) {
            return 'high';
        }
        if ( $priority >= 55 ) {
            return 'medium';
        }
        return 'low';
    }

    /**
     * @param array<string,mixed> $left  Left opportunity.
     * @param array<string,mixed> $right Right opportunity.
     */
    private function compare( array $left, array $right ): int {
        $priority = (int) ( $right['priority'] ?? 0 ) <=> (int) ( $left['priority'] ?? 0 );
        if ( 0 !== $priority ) {
            return $priority;
        }

        $severity_order = [ 'critical' => 3, 'warning' => 2, 'info' => 1 ];
        $severity = ( $severity_order[ $right['severity'] ?? '' ] ?? 0 )
            <=> ( $severity_order[ $left['severity'] ?? '' ] ?? 0 );
        if ( 0 !== $severity ) {
            return $severity;
        }

        return strcmp( (string) ( $left['key'] ?? '' ), (string) ( $right['key'] ?? '' ) );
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

    private function within_hours( ?\DateTimeImmutable $event, \DateTimeImmutable $now, int $hours ): bool {
        if ( null === $event ) {
            return false;
        }

        $seconds = $now->getTimestamp() - $event->getTimestamp();
        return $seconds >= 0 && $seconds <= ( $hours * self::SECONDS_PER_HOUR );
    }
}
