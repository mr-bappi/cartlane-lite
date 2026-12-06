<?php
namespace CartLane\Modules\Analytics\Core;

use CartLane\Core\Currency;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

final class Recommendation_Query {

    private const CACHE_TTL = 2 * MINUTE_IN_SECONDS;
    private const MAX_DAYS  = 365;

    private function normalize_days( int $days ): int {
        return min( self::MAX_DAYS, max( 1, $days ) );
    }

    private function get_date_from( int $days = 7 ): string {
        $period = ( new Period() )->for_days( $this->normalize_days( $days ) );

        return (string) ( $period['current']['from_utc'] ?? '' );
    }

    public function get_recommendation_summary( int $days = 30 ): array {
        global $wpdb;

        $days      = $this->normalize_days( $days );
        $date_from = $this->get_date_from( $days );
        $cache_key = Cache_Version::key( "recommendation_summary_{$days}" );
        $cached    = get_transient( $cache_key );

        if ( false !== $cached ) {
            return $cached;
        }

        $totals = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS impressions,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS clicks,
                    SUM(CASE WHEN event_type = %s THEN 1 ELSE 0 END) AS accepted
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                   AND event_type IN (%s, %s, %s)",
                'recommendation_impression',
                'recommendation_click',
                'recommendation_accepted',
                $date_from,
                'recommendation_impression',
                'recommendation_click',
                'recommendation_accepted'
            )
        );

        $impressions     = (int) ( $totals->impressions ?? 0 );
        $clicks          = (int) ( $totals->clicks ?? 0 );
        $accepted        = (int) ( $totals->accepted ?? 0 );
        $revenue_map     = $this->revenue_by_currency( $date_from );
        $currency        = Currency::code();
        $revenue         = (float) ( $revenue_map[ $currency ] ?? 0 );
        $click_rate      = $impressions > 0 ? round( ( $clicks / $impressions ) * 100, 1 ) : 0.0;
        $acceptance_rate = $impressions > 0 ? round( ( $accepted / $impressions ) * 100, 1 ) : 0.0;

        $data = [
            'impressions'         => $impressions,
            'clicks'              => $clicks,
            'accepted'            => $accepted,
            'currency'            => $currency,
            'revenue'             => round( $revenue, 2 ),
            'revenue_by_currency' => $revenue_map,
            'click_rate'          => $click_rate,
            'acceptance_rate'     => $acceptance_rate,
            'days'                => $days,
        ];

        set_transient( $cache_key, $data, self::CACHE_TTL );
        return $data;
    }

    /**
     * @return array<string,float>
     */
    private function revenue_by_currency( string $date_from ): array {
        global $wpdb;

        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, event_key, order_id, revenue, meta
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE created_at >= %s
                   AND event_type = %s
                 ORDER BY id ASC",
                $date_from,
                'recommendation_revenue'
            ),
            ARRAY_A
        );

        $totals = [];
        $seen   = [];
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $meta = json_decode( (string) ( $row['meta'] ?? '' ), true );
            $meta = is_array( $meta ) ? $meta : [];
            $key  = sanitize_text_field( (string) ( $row['event_key'] ?? '' ) );
            if ( '' === $key ) {
                $key = implode(
                    ':',
                    [
                        'recommendation_revenue',
                        'order',
                        absint( $row['order_id'] ?? 0 ),
                        'campaign',
                        absint( $meta['campaign_id'] ?? 0 ),
                        'product',
                        absint( $meta['product_id'] ?? 0 ),
                        'item',
                        absint( $meta['order_item_id'] ?? 0 ),
                    ]
                );
            }
            if ( isset( $seen[ $key ] ) ) {
                continue;
            }
            $seen[ $key ] = true;

            $currency = Currency::code( (string) ( $meta['currency'] ?? '' ) );
            $totals[ $currency ] = round(
                (float) ( $totals[ $currency ] ?? 0 ) + max( 0, (float) ( $row['revenue'] ?? 0 ) ),
                8
            );
        }

        ksort( $totals );
        return $totals;
    }
}

// phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
