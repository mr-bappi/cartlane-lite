<?php
namespace CartLane\API\Analytics;

use CartLane\API\REST_Controller;
use CartLane\Modules\Analytics\Access;
use CartLane\Modules\Analytics\Core\Query;

// Prevent direct access.
defined( 'ABSPATH' ) || exit;

/**
 * Free revenue-series controller.
 *
 * Premium intelligence and forecasting endpoints are physically owned by
 * CartLane Pro and are not registered from this plugin.
 */
final class Revenue_Controller extends REST_Controller {

    public function get_revenue_chart( \WP_REST_Request $request ): \WP_REST_Response {
        $days = Access::period( (int) $request->get_param( 'days' ) );

        return $this->success(
            ( new Query() )->get_revenue_chart( $days ),
            200,
            [
                'days'     => $days,
                'currency' => \CartLane\Core\Currency::meta(),
            ]
        );
    }
}
