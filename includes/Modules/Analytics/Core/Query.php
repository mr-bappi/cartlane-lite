<?php
namespace CartLane\Modules\Analytics\Core;

defined( 'ABSPATH' ) || exit;

/**
 * Backward-compatible Analytics query facade.
 */
class Query {

    public function get_overview( int $days = 7 ): array {
        return ( new Overview_Query() )->get_overview( $days );
    }

    /**
     * Returns measured current and previous equal-period data with normalized KPI changes.
     *
     * @return array<string,mixed>
     */
    public function get_overview_comparison( int $days = 7 ): array {
        return ( new Overview_Query() )->get_overview_comparison( $days );
    }

    public function get_recommendation_summary( int $days = 30 ): array {
        return ( new Recommendation_Query() )->get_recommendation_summary( $days );
    }

    public function get_revenue_chart( int $days = 7 ): array {
        return ( new Revenue_Query() )->get_revenue_chart( $days );
    }

    public function get_events_log( int $limit = 50, int $offset = 0, int $days = 7, string $segment = '' ): array {
        return ( new Events_Query() )->get_events_log( $limit, $offset, $days, $segment );
    }

    public function get_events_page( array $filters = [] ): array {
        return ( new Events_Query() )->get_events_page( $filters );
    }
}
