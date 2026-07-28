<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

final class Analytics_Recorder {

    public static function record( string $event_type, array $meta = [] ): bool {
        global $wpdb;

        $event_type = Analytics_Event_Registry::normalize( $event_type );
        if ( '' === $event_type ) {
            return false;
        }

        $known_session_key = sanitize_text_field( (string) ( $meta['session_key'] ?? '' ) );
        $known_session_id  = sanitize_text_field( (string) ( $meta['analytics_session_id'] ?? '' ) );
        $explicit_user_id  = isset( $meta['user_id'] ) ? absint( $meta['user_id'] ) : 0;
        $privacy_anonymous = ! empty( $meta['privacy_anonymous'] );
        $omit_session      = ! empty( $meta['omit_analytics_session'] );
        $skip_context      = ! empty( $meta['skip_session_context'] );
        $order_id          = isset( $meta['order_id'] ) ? absint( $meta['order_id'] ) : 0;
        $funnel_id         = isset( $meta['funnel_id'] ) ? absint( $meta['funnel_id'] ) : 0;

        unset(
            $meta['session_key'],
            $meta['analytics_session_id'],
            $meta['user_id'],
            $meta['privacy_anonymous'],
            $meta['omit_analytics_session'],
            $meta['skip_session_context']
        );

        if ( ! $skip_context ) {
            $meta = Session_Context::enrich_meta( $event_type, $meta );
        }
        $current_user_id = get_current_user_id();
        $user_id         = $privacy_anonymous
            ? 0
            : ( $explicit_user_id > 0 ? $explicit_user_id : $current_user_id );
        $session_id      = $privacy_anonymous || $omit_session
            ? null
            : Analytics_Session_Resolver::resolve( $known_session_key, $known_session_id );
        $created_at      = current_time( 'mysql', true );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'wcf_analytics',
            [
                'event_type' => $event_type,
                'funnel_id'  => $funnel_id > 0 ? $funnel_id : null,
                'order_id'   => $order_id > 0 ? $order_id : null,
                'user_id'    => $user_id > 0 ? $user_id : null,
                'session_id' => $session_id,
                'revenue'    => max( 0, (float) ( $meta['revenue'] ?? 0 ) ),
                'meta'       => ! empty( $meta ) ? wp_json_encode( $meta ) : null,
                'created_at' => $created_at,
            ],
            [ '%s', '%d', '%d', '%d', '%s', '%f', '%s', '%s' ]
        );

        if ( false === $inserted ) {
            return false;
        }

        Analytics_Cache_Version::bump();
        return true;
    }

    public static function invalidate_cache(): void {
        Analytics_Cache_Version::bump();
    }

    public static function get_session_id(): string {
        return Analytics_Session_Resolver::resolve();
    }
}
