<?php
namespace CartLane\Modules\Analytics\Core;

use CartLane\Modules\Analytics\Sessions\Resolver;
use CartLane\Modules\Analytics\Sessions\Context;
use CartLane\Modules\Analytics\Events\Registry;

defined( 'ABSPATH' ) || exit;

final class Recorder {

    public static function record( string $event_type, array $meta = [] ): bool {
        global $wpdb;

        $event_type = Registry::normalize( $event_type );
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
        $event_key         = self::canonical_event_key( $event_type, $meta, $order_id );

        unset(
            $meta['session_key'],
            $meta['analytics_session_id'],
            $meta['user_id'],
            $meta['privacy_anonymous'],
            $meta['omit_analytics_session'],
            $meta['skip_session_context'],
            $meta['event_key']
        );

        if ( ! $skip_context ) {
            $meta = Context::enrich_meta( $event_type, $meta );

            /**
             * Filters privacy-safe event metadata before it is persisted.
             *
             * Extensions may append bounded metadata without replacing the
             * Free-owned recording and normalization contract.
             *
             * @param array<string,mixed> $meta       Event metadata.
             * @param string              $event_type Canonical event type.
             */
            $filtered_meta = apply_filters( 'cartlane_analytics_event_meta_before_record', $meta, $event_type );
            $meta          = is_array( $filtered_meta ) ? $filtered_meta : $meta;
        }
        $current_user_id = get_current_user_id();
        $user_id         = $privacy_anonymous
            ? 0
            : ( $explicit_user_id > 0 ? $explicit_user_id : $current_user_id );
        $session_id      = $privacy_anonymous || $omit_session
            ? null
            : Resolver::resolve( $known_session_key, $known_session_id );
        $created_at      = current_time( 'mysql', true );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'wcf_analytics',
            [
                'event_type' => $event_type,
                'funnel_id'  => $funnel_id > 0 ? $funnel_id : null,
                'order_id'   => $order_id > 0 ? $order_id : null,
                'user_id'    => $user_id > 0 ? $user_id : null,
                'event_key'  => '' !== $event_key ? $event_key : null,
                'session_id' => $session_id,
                'revenue'    => max( 0, (float) ( $meta['revenue'] ?? 0 ) ),
                'meta'       => ! empty( $meta ) ? wp_json_encode( $meta ) : null,
                'created_at' => $created_at,
            ],
            [ '%s', '%d', '%d', '%d', '%s', '%s', '%f', '%s', '%s' ]
        );

        if ( false === $inserted ) {
            return false;
        }

        Cache_Version::bump();
        return true;
    }


    private static function canonical_event_key( string $event_type, array $meta, int $order_id ): string {
        $explicit = sanitize_text_field( (string) ( $meta['event_key'] ?? '' ) );
        if ( '' !== $explicit ) {
            return hash( 'sha256', $event_type . '|' . $explicit );
        }

        $identity = [];
        if ( $order_id > 0 ) {
            $identity[] = 'order:' . $order_id;
        }

        foreach ( [ 'bump_id', 'campaign_id', 'product_id', 'order_item_id', 'cart_id', 'recovery_email_step' ] as $key ) {
            if ( isset( $meta[ $key ] ) && '' !== (string) $meta[ $key ] ) {
                $identity[] = $key . ':' . sanitize_text_field( (string) $meta[ $key ] );
            }
        }

        if ( empty( $identity ) || ! in_array( $event_type, [ 'order_placed', 'order_completed', 'bump_converted', 'cart_recovered', 'recommendation_revenue' ], true ) ) {
            return '';
        }

        return hash( 'sha256', $event_type . '|' . implode( '|', $identity ) );
    }

    public static function invalidate_cache(): void {
        Cache_Version::bump();
    }

    public static function get_session_id(): string {
        return Resolver::resolve();
    }
}
