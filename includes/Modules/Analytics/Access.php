<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Central Free/Pro boundary for shared Analytics contracts.
 *
 * Free keeps the canonical data engine and safe previews. CartLane Pro unlocks
 * deeper history, derived intelligence, segmentation, investigation, and
 * export workflows through the existing signed entitlement filter.
 */
final class Access {

    public const FEATURE_EXTENDED_HISTORY    = 'analytics_extended_history';
    public const FEATURE_INTELLIGENCE        = 'analytics_intelligence';
    public const FEATURE_FORECAST            = 'analytics_forecast';
    public const FEATURE_OFFER_INTELLIGENCE  = 'analytics_offer_intelligence';
    public const FEATURE_SEGMENTS            = 'analytics_segments';
    public const FEATURE_TIMELINE            = 'analytics_timeline';
    public const FEATURE_EVENT_INVESTIGATION = 'analytics_event_investigation';
    public const FEATURE_EVENT_EXPORT        = 'analytics_event_export';

    public const FREE_MAX_DAYS       = 90;
    public const FREE_EVENT_LIMIT    = 25;
    public const FREE_TIMELINE_LIMIT = 5;

    public static function allows( string $feature ): bool {
        return cartlane_feature_available( $feature );
    }

    public static function period( int $days ): int {
        $days = min( 365, max( 1, $days ) );

        return self::allows( self::FEATURE_EXTENDED_HISTORY )
            ? $days
            : min( self::FREE_MAX_DAYS, $days );
    }

    /**
     * @param array<string,mixed> $limits Public non-sensitive limit metadata.
     * @return array<string,mixed>
     */
    public static function contract( string $feature, array $limits = [] ): array {
        $access = cartlane_feature_access( $feature );
        $full   = ! empty( $access['available'] );

        return [
            'feature'      => sanitize_key( $feature ),
            'mode'         => $full ? 'full' : 'preview',
            'full_access'  => $full,
            'requires_pro' => ! empty( $access['requiresPro'] ),
            'upgrade_url'  => esc_url_raw( (string) ( $access['upgradeUrl'] ?? '' ) ),
            'limits'       => $limits,
        ];
    }

    /**
     * Ensure Free cannot page through or export the retained event dataset.
     *
     * @param array<string,mixed> $events Paginated events response.
     * @return array<string,mixed>
     */
    public static function events_preview( array $events ): array {
        $items = array_values(
            array_filter(
                is_array( $events['items'] ?? null ) ? $events['items'] : [],
                static fn ( mixed $item ): bool => is_array( $item ) || is_object( $item )
            )
        );
        $items = array_slice( $items, 0, self::FREE_EVENT_LIMIT );
        $count = count( $items );

        return array_merge(
            $events,
            [
                'items'        => $items,
                'total'        => $count,
                'page'         => 1,
                'per_page'     => self::FREE_EVENT_LIMIT,
                'total_pages'  => 1,
                'event_types'  => [],
                'segment_filter'=> null,
                'access'       => self::contract(
                    self::FEATURE_EVENT_EXPORT,
                    [
                        'latest_events'       => self::FREE_EVENT_LIMIT,
                        'advanced_filters'    => false,
                        'pagination'          => false,
                        'export'              => false,
                    ]
                ),
            ]
        );
    }

    /**
     * @param array<string,mixed> $timeline Timeline response.
     * @return array<string,mixed>
     */
    public static function timeline_preview( array $timeline ): array {
        $items = array_values(
            array_filter(
                is_array( $timeline['items'] ?? null ) ? $timeline['items'] : [],
                'is_array'
            )
        );
        $items = array_slice( $items, 0, self::FREE_TIMELINE_LIMIT );

        $timeline['items']      = $items;
        $timeline['pagination'] = [
            'page'        => 1,
            'per_page'    => self::FREE_TIMELINE_LIMIT,
            'total'       => count( $items ),
            'total_pages' => 1,
            'has_more'    => false,
        ];
        $timeline['access'] = self::contract(
            self::FEATURE_TIMELINE,
            [
                'latest_items' => self::FREE_TIMELINE_LIMIT,
                'categories'   => false,
                'pagination'   => false,
            ]
        );

        return $timeline;
    }

    private function __construct() {}
}
