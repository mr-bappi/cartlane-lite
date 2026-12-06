<?php
namespace CartLane\API\Analytics;

use CartLane\API\REST_Controller;
use CartLane\Modules\Analytics\Access;
use CartLane\Modules\Analytics\Timeline\Preview_Provider;

// Prevent direct access.
defined( 'ABSPATH' ) || exit;

/**
 * Returns only the latest bounded operational activity for Free stores.
 */
final class Timeline_Controller extends REST_Controller {

    public function get_store_timeline( \WP_REST_Request $request ): \WP_REST_Response {
        $days = Access::period( (int) $request->get_param( 'days' ) );
        $data = ( new Preview_Provider() )->get( $days, Access::FREE_TIMELINE_LIMIT );

        return $this->success( Access::timeline_preview( $data ) );
    }
}
