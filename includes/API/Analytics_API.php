<?php
namespace CartLane\API;

defined( 'ABSPATH' ) || exit;

/**
 * Backward-compatible facade for the split Analytics REST controllers.
 */
class Analytics_API extends REST_Controller {

    public function register_routes(): void {
        ( new Analytics\Routes() )->register_routes();
        ( new Abandoned_Cart_API() )->register_routes();
    }

    public function get_overview( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Analytics\Overview_Controller() )->get_overview( $request );
    }

    public function get_dashboard_overview( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Analytics\Overview_Controller() )->get_dashboard_overview( $request );
    }

    public function get_overview_comparison( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Analytics\Overview_Controller() )->get_overview_comparison( $request );
    }

    public function get_revenue_intelligence( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function get_offer_performance( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function get_revenue_forecast( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function record_opportunity_telemetry( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function get_opportunity_history( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function update_opportunity_lifecycle( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function get_revenue_chart( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Analytics\Revenue_Controller() )->get_revenue_chart( $request );
    }

    public function get_store_timeline( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Analytics\Timeline_Controller() )->get_store_timeline( $request );
    }

    public function get_customer_segments( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function get_events( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Analytics\Events_Controller() )->get_events( $request );
    }

    public function get_event_context( \WP_REST_Request $request ): \WP_REST_Response {
        return $this->premium_analytics_response();
    }

    public function get_abandoned_carts( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Abandoned_Cart_API() )->get_abandoned_carts( $request );
    }

    public function get_abandoned_cart( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Abandoned_Cart_API() )->get_abandoned_cart( $request );
    }

    public function delete_abandoned_cart( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Abandoned_Cart_API() )->delete_abandoned_cart( $request );
    }

    public function send_test_email( \WP_REST_Request $request ): \WP_REST_Response|\WP_Error {
        return ( new Abandoned_Cart_API() )->send_test_email( $request );
    }

    public function preview_email( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Abandoned_Cart_API() )->preview_email( $request );
    }

    public function resend_abandoned_email( \WP_REST_Request $request ): \WP_REST_Response {
        return ( new Abandoned_Cart_API() )->resend_abandoned_email( $request );
    }

    private function premium_analytics_response(): \WP_REST_Response {
        return $this->error(
            cartlane_i18n_text( 'This Analytics capability is provided by CartLane Pro.', 'cartlane' ),
            403,
            'cartlane_pro_required'
        );
    }

    public function validate_date_arg( mixed $value ): bool {
        return ( new Analytics\Events_Controller() )->validate_date_arg( $value );
    }
}
