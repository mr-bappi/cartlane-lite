<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Normalizes and ranks derived revenue opportunities without persisting merchant state.
 */
final class Revenue_Opportunity_Engine {

    private const SCHEMA_VERSION  = '1.0';
    private const RANKING_VERSION = '1.1';
    private const MAX_ITEMS       = 12;

    private const LIFECYCLE_STATES = [
        'open',
        'viewed',
        'actioned',
        'dismissed',
        'resolved',
        'reopened',
    ];

    private const ACTION_ROUTES = [
        'configure_recovery'   => '/abandoned-cart',
        'create_order_bump'    => '/order-bumps',
        'review_checkout'      => '/checkout',
        'review_order_bumps'   => '/order-bumps',
        'review_recovery'      => '/abandoned-cart',
        'review_settings'      => '/settings',
        'create_smart_offer'   => '/recommendations',
        'review_smart_offers'  => '/recommendations',
        'create_funnel'        => '/funnels',
        'review_funnels'       => '/funnels',
        'create_upsell'        => '/upsells',
        'review_upsells'       => '/upsells',
        'create_pricing_rule'  => '/pricing',
        'review_pricing'       => '/pricing',
        'create_experiment'    => '/ab-tests',
        'review_experiments'   => '/ab-tests',
    ];

    /**
     * Compose the Free-owned opportunity contract.
     *
     * @param array<string,mixed> $intelligence Finalized intelligence envelope.
     * @return array<string,mixed>
     */
    public function compose( array $intelligence ): array {
        $dimensions    = $this->dimension_index( $intelligence['dimensions'] ?? [] );
        $candidates    = is_array( $intelligence['opportunities'] ?? null ) ? $intelligence['opportunities'] : [];
        $opportunities = [];
        $keys          = [];

        foreach ( $candidates as $candidate ) {
            $opportunity = $this->normalize( $candidate, $dimensions );
            if ( null === $opportunity || isset( $keys[ $opportunity['key'] ] ) ) {
                continue;
            }

            $keys[ $opportunity['key'] ] = true;
            $opportunities[]              = $opportunity;
        }

        usort( $opportunities, [ $this, 'compare' ] );
        $opportunities = array_slice( $opportunities, 0, self::MAX_ITEMS );

        foreach ( $opportunities as $index => &$opportunity ) {
            $opportunity['rank'] = $index + 1;
        }
        unset( $opportunity );

        $intelligence['opportunities']       = $opportunities;
        $intelligence['opportunity_contract'] = [
            'schema_version'       => self::SCHEMA_VERSION,
            'ranking_version'      => self::RANKING_VERSION,
            'persistence'          => 'derived',
            'mutation_supported'   => false,
            'cooldown_supported'   => false,
            'lifecycle_states'     => self::LIFECYCLE_STATES,
            'limit'                => self::MAX_ITEMS,
            'count'                => count( $opportunities ),
        ];

        return $intelligence;
    }

    /**
     * @param mixed                            $candidate  Opportunity candidate.
     * @param array<string,array<string,mixed>> $dimensions Dimension lookup.
     * @return array<string,mixed>|null
     */
    private function normalize( mixed $candidate, array $dimensions ): ?array {
        if ( ! is_array( $candidate ) ) {
            return null;
        }

        $key       = sanitize_key( (string) ( $candidate['key'] ?? '' ) );
        $dimension = sanitize_key( (string) ( $candidate['dimension'] ?? '' ) );
        $severity  = sanitize_key( (string) ( $candidate['severity'] ?? '' ) );
        $metric    = sanitize_key( (string) ( $candidate['metric'] ?? '' ) );
        $action    = sanitize_key( (string) ( $candidate['action'] ?? $candidate['action_key'] ?? '' ) );
        $priority  = $candidate['priority'] ?? null;
        $value     = $candidate['value'] ?? null;

        if ( '' === $key
            || '' === $dimension
            || '' === $metric
            || '' === $action
            || ! is_numeric( $priority )
            || ! is_numeric( $value )
            || ! in_array( $severity, [ 'info', 'warning', 'critical' ], true ) ) {
            return null;
        }

        $sample_size    = max( 0, absint( $candidate['sample_size'] ?? 0 ) );
        $affected_count = max( 0, absint( $candidate['affected_count'] ?? 0 ) );
        $base_priority  = max( 0, min( 100, (int) round( (float) $priority ) ) );
        $confidence     = $this->confidence( $candidate, $dimensions[ $dimension ] ?? [], $sample_size );
        $final_priority = $this->priority( $base_priority, $severity, $confidence, $sample_size, $affected_count );
        $id             = $this->stable_id( $key, $dimension, $action );

        return [
            'id'               => $id,
            'contract_version' => self::SCHEMA_VERSION,
            'ranking_version'  => self::RANKING_VERSION,
            'key'              => $key,
            'dimension'        => $dimension,
            'severity'         => $severity,
            'priority'         => $final_priority,
            'base_priority'    => $base_priority,
            'priority_tier'    => $this->priority_tier( $final_priority ),
            'confidence'       => $confidence,
            'metric'           => $metric,
            'value'            => (float) $value,
            'sample_size'      => $sample_size,
            'affected_count'   => $affected_count,
            'action'           => $action,
            'action_key'       => $action,
            'action_route'     => self::ACTION_ROUTES[ $action ] ?? '/analytics/events',
            'evidence'         => [
                'metric'         => $metric,
                'value'          => (float) $value,
                'sample_size'    => $sample_size,
                'affected_count' => $affected_count,
                'confidence'     => $confidence,
            ],
            'lifecycle'        => [
                'state'              => 'open',
                'resolution'         => 'unresolved',
                'persistence'        => 'derived',
                'mutation_supported' => false,
                'cooldown_key'       => $id,
            ],
            'resolution'       => [
                'status'        => 'unresolved',
                'detection'     => 'absence_from_current_snapshot',
                'condition_key' => $key,
            ],
        ];
    }

    /**
     * @param mixed $dimensions Dimension candidates.
     * @return array<string,array<string,mixed>>
     */
    private function dimension_index( mixed $dimensions ): array {
        if ( ! is_array( $dimensions ) ) {
            return [];
        }

        $index = [];
        foreach ( $dimensions as $dimension ) {
            if ( ! is_array( $dimension ) ) {
                continue;
            }

            $key = sanitize_key( (string) ( $dimension['key'] ?? '' ) );
            if ( '' !== $key && ! isset( $index[ $key ] ) ) {
                $index[ $key ] = $dimension;
            }
        }

        return $index;
    }

    /**
     * @param array<string,mixed> $candidate Opportunity candidate.
     * @param array<string,mixed> $dimension Matching health dimension.
     */
    private function confidence( array $candidate, array $dimension, int $sample_size ): string {
        $confidence = sanitize_key( (string) ( $candidate['confidence'] ?? $dimension['confidence'] ?? '' ) );
        if ( in_array( $confidence, [ 'none', 'low', 'medium', 'high' ], true ) ) {
            return $confidence;
        }

        if ( $sample_size >= 300 ) {
            return 'high';
        }

        if ( $sample_size >= 100 ) {
            return 'medium';
        }

        return $sample_size > 0 ? 'low' : 'none';
    }

    private function priority(
        int $base,
        string $severity,
        string $confidence,
        int $sample_size,
        int $affected_count
    ): int {
        $confidence_adjustment = [
            'none'   => -5,
            'low'    => 0,
            'medium' => 2,
            'high'   => 4,
        ][ $confidence ] ?? -5;

        $sample_adjustment = 0;
        if ( $sample_size >= 300 ) {
            $sample_adjustment = 4;
        } elseif ( $sample_size >= 100 ) {
            $sample_adjustment = 3;
        } elseif ( $sample_size >= 40 ) {
            $sample_adjustment = 2;
        } elseif ( $sample_size > 0 ) {
            $sample_adjustment = 1;
        }

        $affected_adjustment = 0;
        if ( $affected_count >= 100 ) {
            $affected_adjustment = 3;
        } elseif ( $affected_count >= 20 ) {
            $affected_adjustment = 2;
        } elseif ( $affected_count > 0 ) {
            $affected_adjustment = 1;
        }

        $priority = $base + $confidence_adjustment + $sample_adjustment + $affected_adjustment;

        if ( 'critical' === $severity ) {
            $priority = max( 95, $priority );
        } elseif ( 'warning' === $severity ) {
            $priority = min( 94, max( 50, $priority ) );
        } else {
            $priority = min( 74, $priority );
        }

        return max( 0, min( 100, $priority ) );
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

    private function stable_id( string $key, string $dimension, string $action ): string {
        $identity = implode( '|', [ self::SCHEMA_VERSION, $key, $dimension, $action ] );

        return 'op_' . substr( hash( 'sha256', $identity ), 0, 16 );
    }

    /**
     * Deterministic opportunity ordering.
     *
     * @param array<string,mixed> $left  Left opportunity.
     * @param array<string,mixed> $right Right opportunity.
     */
    private function compare( array $left, array $right ): int {
        $priority = (int) ( $right['priority'] ?? 0 ) <=> (int) ( $left['priority'] ?? 0 );
        if ( 0 !== $priority ) {
            return $priority;
        }

        $severity_order = [
            'critical' => 3,
            'warning'  => 2,
            'info'     => 1,
        ];
        $right_severity = $severity_order[ $right['severity'] ?? '' ] ?? 0;
        $left_severity  = $severity_order[ $left['severity'] ?? '' ] ?? 0;
        $severity       = $right_severity <=> $left_severity;
        if ( 0 !== $severity ) {
            return $severity;
        }

        $base_priority = (int) ( $right['base_priority'] ?? 0 ) <=> (int) ( $left['base_priority'] ?? 0 );

        return 0 !== $base_priority
            ? $base_priority
            : strcmp( (string) ( $left['key'] ?? '' ), (string) ( $right['key'] ?? '' ) );
    }
}
