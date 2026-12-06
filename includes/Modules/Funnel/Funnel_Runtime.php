<?php
namespace CartLane\Modules\Funnel;

defined( 'ABSPATH' ) || exit;

final class Funnel_Runtime {
    private const SESSION_KEY = 'cartlane_funnel';
    private Funnel_Manager $manager;

    public function __construct() {
        $this->manager = new Funnel_Manager();
        add_action( 'template_redirect', [ $this, 'detect_landing_entry' ] );
        add_action( 'template_redirect', [ $this, 'handle_order_received' ] );
        add_action( 'woocommerce_checkout_order_created', [ $this, 'save_funnel_to_order' ] );
        add_action( 'woocommerce_store_api_checkout_order_processed', [ $this, 'save_funnel_to_order' ] );
    }

    public function detect_landing_entry(): void {
        if ( cartlane_is_pro() || is_admin() || is_feed() || is_robots() ) {
            return;
        }
        $post_id = absint( get_the_ID() );
        if ( $post_id <= 0 ) {
            return;
        }
        $funnel_id = absint( get_post_meta( $post_id, '_cartlane_funnel_landing', true ) );
        if ( $funnel_id <= 0 ) {
            return;
        }
        $funnel = $this->manager->get_funnel( $funnel_id );
        if ( ! $funnel || empty( $funnel['effective'] ) || empty( $funnel['freeCompatible'] ) ) {
            return;
        }
        $this->set_session( $funnel_id, 0 );
    }

    public function save_funnel_to_order( mixed $order ): void {
        if ( cartlane_is_pro() || ! is_object( $order ) || ! method_exists( $order, 'update_meta_data' ) ) {
            return;
        }
        $session = $this->get_session();
        if ( ! $session ) {
            return;
        }
        $order->update_meta_data( '_cartlane_funnel_id', $session['funnel_id'] );
        $order->update_meta_data( '_cartlane_funnel_step', $session['current_step'] );
        if ( method_exists( $order, 'save_meta_data' ) ) {
            $order->save_meta_data();
        }
    }

    public function handle_order_received(): void {
        if ( cartlane_is_pro() || ! function_exists( 'is_order_received_page' ) || ! is_order_received_page() ) {
            return;
        }
        $session = $this->get_session();
        if ( ! $session ) {
            return;
        }
        $funnel = $this->manager->get_funnel( $session['funnel_id'] );
        if ( ! $funnel || empty( $funnel['effective'] ) ) {
            return;
        }
        $nodes = $this->nodes( $funnel );
        if ( count( $nodes ) < 2 ) {
            return;
        }
        $next = $nodes[1];
        $data = isset( $next['data'] ) && is_array( $next['data'] ) ? $next['data'] : [];
        if ( 'thankyou' !== sanitize_key( (string) ( $data['stepType'] ?? $data['step_type'] ?? '' ) ) ) {
            return;
        }
        $page_id = absint( $data['pageId'] ?? $data['page_id'] ?? 0 );
        if ( $page_id <= 0 ) {
            return;
        }
        $url = get_permalink( $page_id );
        if ( ! $url ) {
            return;
        }
        $this->set_session( $session['funnel_id'], 1 );
        wp_safe_redirect( $url );
        exit;
    }

    private function nodes( array $funnel ): array {
        $settings = isset( $funnel['settings'] ) && is_array( $funnel['settings'] ) ? $funnel['settings'] : [];
        $graph = isset( $settings['graph'] ) && is_array( $settings['graph'] ) ? $settings['graph'] : $settings;
        return isset( $graph['nodes'] ) && is_array( $graph['nodes'] ) ? array_values( $graph['nodes'] ) : [];
    }

    private function get_session(): ?array {
        if ( ! function_exists( 'WC' ) || ! is_object( WC() ) || ! isset( WC()->session ) || ! is_object( WC()->session ) ) {
            return null;
        }
        $raw = WC()->session->get( self::SESSION_KEY );
        if ( ! is_array( $raw ) || absint( $raw['funnel_id'] ?? 0 ) <= 0 ) {
            return null;
        }
        return [ 'funnel_id' => absint( $raw['funnel_id'] ), 'current_step' => absint( $raw['current_step'] ?? 0 ) ];
    }

    private function set_session( int $funnel_id, int $step ): void {
        if ( ! function_exists( 'WC' ) || ! is_object( WC() ) || ! isset( WC()->session ) || ! is_object( WC()->session ) ) {
            return;
        }
        WC()->session->set( self::SESSION_KEY, [ 'funnel_id' => absint( $funnel_id ), 'current_step' => max( 0, $step ), 'started_at' => time() ] );
    }
}
