<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds deterministic offer metrics from canonical analytics rows.
 */
final class Offer_Performance_Provider {

    private const CACHE_TTL = 5 * MINUTE_IN_SECONDS;
    private const MAX_ROWS  = 50;

    /**
     * @return array<string,mixed>
     */
    public function get( int $days = 30 ): array {
        $days      = min( 365, max( 1, $days ) );
        $cache_key = Analytics_Cache_Version::key( "offer_performance_{$days}" );
        $cached    = get_transient( $cache_key );

        if ( is_array( $cached ) ) {
            return $cached;
        }

        $periods  = $this->periods( $days );
        $current  = $this->normalized_window( $periods['current'] );
        $previous = $this->normalized_window( $periods['previous'] );

        usort( $current, [ $this, 'compare' ] );
        $current = array_slice( $current, 0, self::MAX_ROWS );

        $insights = ( new Offer_Performance_Insights() )->build( $current, $previous );
        $offers   = $insights['offers'];
        $data     = [
            'schema_version'     => Offer_Performance_Contract::SCHEMA_VERSION,
            'comparison_version' => Offer_Performance_Insights::COMPARISON_VERSION,
            'health_version'     => Offer_Performance_Insights::HEALTH_VERSION,
            'days'               => $days,
            'periods'            => [
                'current'  => $this->public_period( $periods['current'] ),
                'previous' => $this->public_period( $periods['previous'] ),
            ],
            'offers'             => $offers,
            'groups'             => $insights['groups'],
            'summary'            => $insights['summary'],
            'coverage'           => $this->coverage( $offers, $insights['summary'] ),
        ];

        set_transient( $cache_key, $data, self::CACHE_TTL );
        return $data;
    }

    /**
     * @param array<string,string|int> $period Query period.
     * @return array<int,array<string,mixed>>
     */
    private function normalized_window( array $period ): array {
        $candidates = $this->order_bump_candidates( $period );
        $filtered   = apply_filters(
            'cartlane_analytics_offer_performance',
            $candidates,
            (int) $period['days'],
            $period
        );
        $candidates = is_array( $filtered ) ? $filtered : $candidates;
        $offers     = [];
        $seen       = [];

        foreach ( $candidates as $candidate ) {
            if ( ! is_array( $candidate ) ) {
                continue;
            }

            $candidate_window = sanitize_key( (string) ( $candidate['window_kind'] ?? '' ) );
            if ( 'previous' === $period['kind'] && 'previous' !== $candidate_window ) {
                continue;
            }
            if ( '' !== $candidate_window && $candidate_window !== $period['kind'] ) {
                continue;
            }

            $offer = Offer_Performance_Contract::normalize( $candidate );
            if ( null === $offer ) {
                continue;
            }

            $identity = Offer_Performance_Contract::identity( $offer );
            if ( isset( $seen[ $identity ] ) ) {
                continue;
            }

            $seen[ $identity ] = true;
            $offers[]          = $offer;
        }

        return $offers;
    }

    /**
     * @param array<string,string|int> $period Query period.
     * @return array<int,array<string,mixed>>
     */
    private function order_bump_candidates( array $period ): array {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Plugin-owned analytics tables are queried through get(), which caches the full normalized response with the analytics cache epoch.
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT
                    COALESCE(JSON_UNQUOTE(JSON_EXTRACT(a.meta, '$.bump_id')), '0') AS offer_id,
                    MAX(b.title) AS label,
                    SUM(CASE WHEN a.event_type = 'bump_impression' THEN 1 ELSE 0 END) AS impressions,
                    SUM(CASE WHEN a.event_type = 'bump_accepted' THEN 1 ELSE 0 END) AS interactions,
                    SUM(CASE WHEN a.event_type = 'bump_accepted' THEN 1 ELSE 0 END) AS accepts,
                    COUNT(DISTINCT CASE WHEN a.event_type = 'bump_converted' AND a.order_id > 0 THEN a.order_id END) AS attributed_orders,
                    SUM(CASE WHEN a.event_type = 'bump_converted' THEN a.revenue ELSE 0 END) AS attributed_revenue
                 FROM {$wpdb->prefix}wcf_analytics a
                 LEFT JOIN {$wpdb->prefix}wcf_order_bumps b
                   ON b.id = CAST(COALESCE(JSON_UNQUOTE(JSON_EXTRACT(a.meta, '$.bump_id')), '0') AS UNSIGNED)
                 WHERE a.created_at >= %s
                   AND a.created_at < %s
                   AND a.event_type IN ('bump_impression', 'bump_accepted', 'bump_converted')
                 GROUP BY offer_id
                 HAVING offer_id <> '0'",
                (string) $period['start'],
                (string) $period['end']
            ),
            ARRAY_A
        );

        return array_map(
            static function( array $row ) use ( $period ): array {
                return [
                    'window_kind'       => (string) $period['kind'],
                    'module'             => 'order_bump',
                    'offer_id'           => (string) absint( $row['offer_id'] ?? 0 ),
                    'label'              => (string) ( $row['label'] ?? '' ),
                    'impressions'        => absint( $row['impressions'] ?? 0 ),
                    'interactions'       => absint( $row['interactions'] ?? 0 ),
                    'accepts'            => absint( $row['accepts'] ?? 0 ),
                    'attributed_orders'  => absint( $row['attributed_orders'] ?? 0 ),
                    'attributed_revenue' => (float) ( $row['attributed_revenue'] ?? 0 ),
                    'action_url'         => '/order-bumps',
                ];
            },
            is_array( $rows ) ? $rows : []
        );
    }

    /**
     * @return array<string,array<string,string|int>>
     */
    private function periods( int $days ): array {
        $end       = time() + 1;
        $current   = $end - ( DAY_IN_SECONDS * $days );
        $previous  = $current - ( DAY_IN_SECONDS * $days );

        return [
            'current' => [
                'kind'  => 'current',
                'days'  => $days,
                'start' => gmdate( 'Y-m-d H:i:s', $current ),
                'end'   => gmdate( 'Y-m-d H:i:s', $end ),
            ],
            'previous' => [
                'kind'  => 'previous',
                'days'  => $days,
                'start' => gmdate( 'Y-m-d H:i:s', $previous ),
                'end'   => gmdate( 'Y-m-d H:i:s', $current ),
            ],
        ];
    }

    /**
     * @param array<string,string|int> $period Internal period.
     * @return array<string,string>
     */
    private function public_period( array $period ): array {
        return [
            'start' => gmdate( 'c', strtotime( (string) $period['start'] . ' UTC' ) ),
            'end'   => gmdate( 'c', strtotime( (string) $period['end'] . ' UTC' ) ),
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $offers  Finalized offers.
     * @param array<string,int>              $summary Summary counts.
     * @return array<string,mixed>
     */
    private function coverage( array $offers, array $summary ): array {
        return [
            'supported_modules' => array_values( array_unique( array_column( $offers, 'module' ) ) ),
            'gaps'              => [ 'pricing', 'experiment' ],
            'gap_details'       => [
                [
                    'module'      => 'pricing',
                    'reason_code' => 'pricing_attribution_events_unavailable',
                ],
                [
                    'module'      => 'experiment',
                    'reason_code' => 'experiment_attribution_events_unavailable',
                ],
            ],
            'low_sample_floor'  => Offer_Performance_Contract::MIN_SAMPLE,
            'ranking'           => 'attributed_revenue_desc_acceptance_rate_desc_sample_size_desc',
            'comparison'        => 'previous_equal_period',
            'cache_version'     => Analytics_Cache_Version::current(),
            'counts'            => $summary,
        ];
    }

    private function compare( array $left, array $right ): int {
        $revenue = (float) ( $right['attributed_revenue'] ?? -1 ) <=> (float) ( $left['attributed_revenue'] ?? -1 );
        if ( 0 !== $revenue ) {
            return $revenue;
        }

        $rate = (float) ( $right['acceptance_rate'] ?? -1 ) <=> (float) ( $left['acceptance_rate'] ?? -1 );
        return 0 !== $rate ? $rate : (int) ( $right['sample_size'] ?? 0 ) <=> (int) ( $left['sample_size'] ?? 0 );
    }
}
