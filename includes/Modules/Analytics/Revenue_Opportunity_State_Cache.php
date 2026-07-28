<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Stores a bounded derived snapshot used to detect resolved and reopened opportunities.
 *
 * This cache is not merchant-controlled lifecycle persistence and does not create a new table.
 */
final class Revenue_Opportunity_State_Cache {

    private const OPTION_KEY              = 'cartlane_revenue_opportunity_state_v1';
    private const SCHEMA_VERSION          = '1.0';
    private const MAX_ENTRIES_PER_PERIOD  = 32;
    private const ENTRY_RETENTION_DAYS    = 30;
    private const RESOLVED_VISIBLE_HOURS  = 24;
    private const REOPENED_VISIBLE_HOURS  = 24;
    private const SECONDS_PER_HOUR        = 3600;
    private const SUPPORTED_PERIODS       = [ 7, 30, 90, 365 ];

    /**
     * Apply snapshot-derived lifecycle state.
     *
     * @param array<int,array<string,mixed>> $opportunities Current opportunities.
     * @return array<string,mixed>
     */
    public function apply( array $opportunities, int $days, ?string $now = null ): array {
        $days = max( 1, min( 365, $days ) );
        $now  = $this->date( $now );

        if ( ! in_array( $days, self::SUPPORTED_PERIODS, true ) ) {
            return [
                'opportunities'       => $opportunities,
                'recently_resolved'   => [],
                'resolution_supported' => false,
            ];
        }

        $state          = $this->load();
        $original_state = $state;
        $period_key = (string) $days;
        $period     = is_array( $state['periods'][ $period_key ] ?? null )
            ? $state['periods'][ $period_key ]
            : [ 'updated_at' => '', 'entries' => [] ];
        $entries    = is_array( $period['entries'] ?? null ) ? $period['entries'] : [];
        $current    = [];

        foreach ( $opportunities as $opportunity ) {
            if ( ! is_array( $opportunity ) ) {
                continue;
            }

            $id = sanitize_key( (string) ( $opportunity['id'] ?? '' ) );
            if ( '' !== $id ) {
                $current[ $id ] = $opportunity;
            }
        }

        foreach ( $entries as $id => &$entry ) {
            if ( isset( $current[ $id ] ) || ! is_array( $entry ) ) {
                continue;
            }

            if ( empty( $entry['resolved_at'] ) ) {
                $entry['resolved_at'] = $now->format( 'Y-m-d H:i:s' );
                $entry['state']       = 'resolved';
            }
        }
        unset( $entry );

        $normalized = [];
        foreach ( $opportunities as $opportunity ) {
            if ( ! is_array( $opportunity ) ) {
                continue;
            }

            $id = sanitize_key( (string) ( $opportunity['id'] ?? '' ) );
            if ( '' === $id ) {
                continue;
            }

            $existing    = is_array( $entries[ $id ] ?? null ) ? $entries[ $id ] : [];
            $resolved_at = $this->date_or_null( $existing['resolved_at'] ?? null );
            $reopened_at = $this->date_or_null( $existing['reopened_at'] ?? null );
            $is_reopened = null !== $resolved_at;

            if ( $is_reopened ) {
                $reopened_at = $now;
            }

            $first_seen = $this->date_or_null( $existing['first_seen_at'] ?? null ) ?? $now;
            $state_name = null !== $reopened_at
                && $this->within_hours( $reopened_at, $now, self::REOPENED_VISIBLE_HOURS )
                    ? 'reopened'
                    : 'open';

            $existing_last_seen = $this->date_or_null( $existing['last_seen_at'] ?? null );
            $last_seen          = null !== $existing_last_seen
                && $existing_last_seen->format( 'Y-m-d' ) === $now->format( 'Y-m-d' )
                    ? $existing_last_seen
                    : $now;

            $entries[ $id ] = [
                'id'            => $id,
                'key'           => sanitize_key( (string) ( $opportunity['key'] ?? '' ) ),
                'dimension'     => sanitize_key( (string) ( $opportunity['dimension'] ?? '' ) ),
                'severity'      => sanitize_key( (string) ( $opportunity['severity'] ?? '' ) ),
                'action_key'    => sanitize_key( (string) ( $opportunity['action_key'] ?? '' ) ),
                'action_route'  => sanitize_text_field( (string) ( $opportunity['action_route'] ?? '' ) ),
                'first_seen_at' => $first_seen->format( 'Y-m-d H:i:s' ),
                'last_seen_at'  => $last_seen->format( 'Y-m-d H:i:s' ),
                'resolved_at'   => '',
                'reopened_at'   => null !== $reopened_at ? $reopened_at->format( 'Y-m-d H:i:s' ) : '',
                'state'         => $state_name,
            ];

            $opportunity['lifecycle'] = array_merge(
                is_array( $opportunity['lifecycle'] ?? null ) ? $opportunity['lifecycle'] : [],
                [
                    'state'              => $state_name,
                    'resolution'         => 'reopened' === $state_name ? 'reopened' : 'unresolved',
                    'persistence'        => 'derived_cache',
                    'mutation_supported' => false,
                    'first_seen_at'      => $entries[ $id ]['first_seen_at'],
                    'last_seen_at'       => $entries[ $id ]['last_seen_at'],
                    'reopened_at'        => $entries[ $id ]['reopened_at'],
                ]
            );
            $opportunity['resolution'] = array_merge(
                is_array( $opportunity['resolution'] ?? null ) ? $opportunity['resolution'] : [],
                [
                    'status'      => 'reopened' === $state_name ? 'reopened' : 'unresolved',
                    'detection'   => 'snapshot_absence',
                    'detected_at' => 'reopened' === $state_name ? $entries[ $id ]['reopened_at'] : '',
                ]
            );

            $normalized[] = $opportunity;
        }

        $entries           = $this->prune( $entries, $now );
        $recently_resolved = $this->recently_resolved( $entries, $now );
        $previous_entries = is_array( $period['entries'] ?? null ) ? $period['entries'] : [];
        $state['periods'][ $period_key ] = [
            'updated_at' => $entries !== $previous_entries
                ? $now->format( 'Y-m-d H:i:s' )
                : (string) ( $period['updated_at'] ?? '' ),
            'entries'    => $entries,
        ];
        $state['schema_version'] = self::SCHEMA_VERSION;

        if ( $state !== $original_state ) {
            update_option( self::OPTION_KEY, $state, false );
        }

        return [
            'opportunities'        => $normalized,
            'recently_resolved'    => $recently_resolved,
            'resolution_supported' => true,
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function load(): array {
        $state = get_option( self::OPTION_KEY, [] );
        if ( ! is_array( $state ) || self::SCHEMA_VERSION !== (string) ( $state['schema_version'] ?? '' ) ) {
            return [
                'schema_version' => self::SCHEMA_VERSION,
                'periods'        => [],
            ];
        }

        $state['periods'] = is_array( $state['periods'] ?? null ) ? $state['periods'] : [];
        return $state;
    }

    /**
     * @param array<string,array<string,mixed>> $entries Entries indexed by opportunity ID.
     * @return array<string,array<string,mixed>>
     */
    private function prune( array $entries, \DateTimeImmutable $now ): array {
        $cutoff = $now->modify( '-' . self::ENTRY_RETENTION_DAYS . ' days' );

        $entries = array_filter(
            $entries,
            function( mixed $entry ) use ( $cutoff ): bool {
                if ( ! is_array( $entry ) ) {
                    return false;
                }

                $last_seen   = $this->date_or_null( $entry['last_seen_at'] ?? null );
                $resolved_at = $this->date_or_null( $entry['resolved_at'] ?? null );
                $anchor      = $resolved_at ?? $last_seen;

                return null !== $anchor && $anchor >= $cutoff;
            }
        );

        uasort(
            $entries,
            function( array $left, array $right ): int {
                $left_anchor  = ! empty( $left['resolved_at'] )
                    ? (string) $left['resolved_at']
                    : (string) ( $left['last_seen_at'] ?? '' );
                $right_anchor = ! empty( $right['resolved_at'] )
                    ? (string) $right['resolved_at']
                    : (string) ( $right['last_seen_at'] ?? '' );
                return strcmp( $right_anchor, $left_anchor );
            }
        );

        return array_slice( $entries, 0, self::MAX_ENTRIES_PER_PERIOD, true );
    }

    /**
     * @param array<string,array<string,mixed>> $entries Entries indexed by opportunity ID.
     * @return array<int,array<string,mixed>>
     */
    private function recently_resolved( array $entries, \DateTimeImmutable $now ): array {
        $resolved = [];

        foreach ( $entries as $entry ) {
            $resolved_at = $this->date_or_null( $entry['resolved_at'] ?? null );
            if ( null === $resolved_at || ! $this->within_hours( $resolved_at, $now, self::RESOLVED_VISIBLE_HOURS ) ) {
                continue;
            }

            $resolved[] = [
                'id'           => sanitize_key( (string) ( $entry['id'] ?? '' ) ),
                'key'          => sanitize_key( (string) ( $entry['key'] ?? '' ) ),
                'dimension'    => sanitize_key( (string) ( $entry['dimension'] ?? '' ) ),
                'severity'     => sanitize_key( (string) ( $entry['severity'] ?? '' ) ),
                'action_key'   => sanitize_key( (string) ( $entry['action_key'] ?? '' ) ),
                'action_route' => sanitize_text_field( (string) ( $entry['action_route'] ?? '' ) ),
                'resolved_at'  => $resolved_at->format( 'Y-m-d H:i:s' ),
                'detection'    => 'snapshot_absence',
            ];
        }

        usort(
            $resolved,
            static fn( array $left, array $right ): int => strcmp(
                (string) ( $right['resolved_at'] ?? '' ),
                (string) ( $left['resolved_at'] ?? '' )
            )
        );

        return array_slice( $resolved, 0, 5 );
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

    private function within_hours( \DateTimeImmutable $event, \DateTimeImmutable $now, int $hours ): bool {
        $seconds = $now->getTimestamp() - $event->getTimestamp();
        return $seconds >= 0 && $seconds <= ( $hours * self::SECONDS_PER_HOUR );
    }
}
