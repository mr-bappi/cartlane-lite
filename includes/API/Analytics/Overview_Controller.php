<?php
namespace CartLane\API\Analytics;

use CartLane\API\REST_Controller;
use CartLane\Modules\Analytics\Access;

defined( 'ABSPATH' ) || exit;

class Overview_Controller extends REST_Controller {

    public function get_overview( \WP_REST_Request $request ): \WP_REST_Response {
        $days  = Access::period( (int) $request->get_param( 'days' ) );
        $query = new \CartLane\Modules\Analytics\Core\Query();
        $data  = $query->get_overview( $days );
        $data['access'] = Access::contract(
            Access::FEATURE_EXTENDED_HISTORY,
            [ 'max_days' => Access::allows( Access::FEATURE_EXTENDED_HISTORY ) ? Routes::MAX_DAYS : Access::FREE_MAX_DAYS ]
        );

        return $this->success( $data, 200, [
            'days'     => $days,
            'currency' => \CartLane\Core\Currency::meta(),
        ] );
    }

    public function get_dashboard_overview( \WP_REST_Request $request ): \WP_REST_Response {
        $requested_days = min( Routes::MAX_DAYS, max( 1, (int) $request->get_param( 'days' ) ) );
        $days           = cartlane_is_pro() ? $requested_days : 7;
        $data           = ( new \CartLane\Modules\Analytics\Dashboard\Overview_Provider() )->get( $days );

        return $this->success( $data, 200, [
            'days'           => $days,
            'requested_days' => $requested_days,
            'currency'       => \CartLane\Core\Currency::meta(),
            'generated_at'   => current_time( 'mysql' ),
            'cache_status'   => 'not_cached',
        ] );
    }

    public function get_overview_comparison( \WP_REST_Request $request ): \WP_REST_Response {
        $days  = Access::period( (int) $request->get_param( 'days' ) );
        $query = new \CartLane\Modules\Analytics\Core\Query();

        return $this->success(
            $query->get_overview_comparison( $days ),
            200,
            [
                'days'     => $days,
                'currency' => \CartLane\Core\Currency::meta(),
            ]
        );
    }
}
