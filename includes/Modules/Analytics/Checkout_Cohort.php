<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Owns the verified checkout-session identity persisted to WooCommerce orders.
 */
final class Checkout_Cohort {

    public const ORDER_META_SESSION_ID = '_cartlane_analytics_session_id';
    public const ORDER_META_SOURCE     = '_cartlane_analytics_checkout_source';
    public const ORDER_META_VERSION    = '_cartlane_analytics_cohort_version';
    public const VERSION               = '1';

    private const WC_SESSION_SOURCE   = 'cartlane_analytics_checkout_source';
    private const WC_SESSION_CONSUMED = 'cartlane_analytics_checkout_consumed';

    /**
     * Start or resume the active checkout cohort.
     */
    public static function begin( string $source = 'checkout' ): string {
        $source  = self::normalize_source( $source );
        $session = self::wc_session();

        if ( $session ) {
            $consumed_id = self::normalize_session_id( (string) $session->get( self::WC_SESSION_CONSUMED ) );
            $current_id  = Analytics_Session_Resolver::resolve();

            if ( '' !== $consumed_id && hash_equals( $consumed_id, $current_id ) ) {
                $current_id = Analytics_Session_Resolver::rotate();
                $session->set( self::WC_SESSION_CONSUMED, null );
            }

            $session->set( self::WC_SESSION_SOURCE, $source );
            return $current_id;
        }

        return Analytics_Session_Resolver::resolve();
    }

    /**
     * Persist the current checkout cohort to an order before analytics events are emitted.
     */
    public static function persist_to_order( \WC_Order $order, string $source = '' ): string {
        if ( method_exists( $order, 'get_created_via' ) && ! self::is_checkout_created_order( $order ) ) {
            return '';
        }

        $session_id = self::order_session_id( $order );
        if ( '' === $session_id ) {
            $session_id = Analytics_Session_Resolver::resolve();
        }

        $source = '' !== $source ? self::normalize_source( $source ) : self::active_source();
        $dirty  = false;

        if ( $session_id !== (string) $order->get_meta( self::ORDER_META_SESSION_ID, true ) ) {
            $order->update_meta_data( self::ORDER_META_SESSION_ID, $session_id );
            $dirty = true;
        }

        if ( $source !== (string) $order->get_meta( self::ORDER_META_SOURCE, true ) ) {
            $order->update_meta_data( self::ORDER_META_SOURCE, $source );
            $dirty = true;
        }

        if ( self::VERSION !== (string) $order->get_meta( self::ORDER_META_VERSION, true ) ) {
            $order->update_meta_data( self::ORDER_META_VERSION, self::VERSION );
            $dirty = true;
        }

        if ( $dirty ) {
            if ( method_exists( $order, 'save_meta_data' ) ) {
                $order->save_meta_data();
            } else {
                $order->save();
            }
        }

        $wc_session = self::wc_session();
        if ( $wc_session ) {
            $wc_session->set( self::WC_SESSION_CONSUMED, $session_id );
        }

        return $session_id;
    }

    /**
     * Build analytics metadata that preserves the checkout/order cohort join.
     *
     * @return array<string,string|bool>
     */
    public static function event_meta( \WC_Order $order ): array {
        $session_id = self::order_session_id( $order );
        $source     = self::normalize_source( (string) $order->get_meta( self::ORDER_META_SOURCE, true ) );
        $version    = sanitize_key( (string) $order->get_meta( self::ORDER_META_VERSION, true ) );

        if ( '' !== $session_id ) {
            return [
                'analytics_session_id' => $session_id,
                'checkout_origin'      => 'tracked_checkout',
                'checkout_source'      => $source,
                'checkout_cohort'      => '' !== $version ? $version : self::VERSION,
            ];
        }

        return [
            'checkout_origin'       => self::is_checkout_created_order( $order )
                ? 'checkout_unmatched'
                : 'external',
            'checkout_source'       => $source,
            'checkout_cohort'       => '' !== $version ? $version : self::VERSION,
            'omit_analytics_session' => true,
        ];
    }

    /**
     * Begin a new analytics visit after a recovered cart is restored.
     */
    public static function restart(): string {
        $session = self::wc_session();
        if ( $session ) {
            $session->set( self::WC_SESSION_CONSUMED, null );
            $session->set( self::WC_SESSION_SOURCE, 'recovery' );
        }

        return Analytics_Session_Resolver::rotate();
    }

    private static function order_session_id( \WC_Order $order ): string {
        return self::normalize_session_id( (string) $order->get_meta( self::ORDER_META_SESSION_ID, true ) );
    }

    private static function active_source(): string {
        $session = self::wc_session();
        if ( ! $session ) {
            return 'checkout';
        }

        return self::normalize_source( (string) $session->get( self::WC_SESSION_SOURCE ) );
    }

    private static function is_checkout_created_order( \WC_Order $order ): bool {
        if ( ! method_exists( $order, 'get_created_via' ) ) {
            return false;
        }

        return in_array(
            sanitize_key( (string) $order->get_created_via() ),
            [ 'checkout', 'store-api' ],
            true
        );
    }

    private static function normalize_source( string $source ): string {
        $source = sanitize_key( $source );
        return '' !== $source ? substr( $source, 0, 64 ) : 'checkout';
    }

    private static function normalize_session_id( string $session_id ): string {
        $session_id = strtolower( sanitize_text_field( $session_id ) );

        if ( 1 === preg_match( '/^[a-f0-9]{64}$/', $session_id ) ) {
            return $session_id;
        }

        if ( 1 === preg_match( '/^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/', $session_id ) ) {
            return $session_id;
        }

        return '';
    }

    private static function wc_session(): ?object {
        if ( ! function_exists( 'WC' ) || ! WC() || ! WC()->session ) {
            return null;
        }

        $session = WC()->session;
        return method_exists( $session, 'get' ) && method_exists( $session, 'set' )
            ? $session
            : null;
    }

    private function __construct() {}
}
