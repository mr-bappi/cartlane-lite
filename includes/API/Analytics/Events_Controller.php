<?php
namespace CartLane\API\Analytics;

use CartLane\API\REST_Controller;
use CartLane\Modules\Analytics\Access;
use CartLane\Modules\Analytics\Core\Events_Query;

// Prevent direct access.
defined( 'ABSPATH' ) || exit;

/**
 * Provides the bounded Free analytics event preview.
 */
final class Events_Controller extends REST_Controller {

    public function get_events( \WP_REST_Request $request ): \WP_REST_Response {
        $days = Access::period( (int) $request->get_param( 'days' ) );
        $query = new Events_Query();

        if ( 'list' !== (string) $request->get_param( 'mode' ) ) {
            return $this->success( $query->get_events_log( 8, 0, $days ) );
        }

        $events = $query->get_events_page(
            [
                'days'   => $days,
                'search' => (string) $request->get_param( 'search' ),
                'limit'  => Access::FREE_EVENT_LIMIT,
            ]
        );

        return $this->success( Access::events_preview( $events ) );
    }

    public function validate_date_arg( mixed $value ): bool {
        $value = trim( (string) $value );
        return '' === $value || 1 === preg_match( '/^\d{4}-\d{2}-\d{2}$/', $value );
    }
}
