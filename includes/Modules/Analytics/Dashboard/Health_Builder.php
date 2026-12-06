<?php
namespace CartLane\Modules\Analytics\Dashboard;

defined( 'ABSPATH' ) || exit;

/**
 * Builds Dashboard health and setup state.
 */
final class Health_Builder {

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    public function system_health( array $current ): array {
        $checks = [
            $this->cron_check( 'abandoned_cart_processing', 'cartlane_check_abandoned_carts', $current ),
            $this->cron_check( 'analytics_cleanup', 'cartlane_cleanup_analytics', $current ),
            $this->cron_check( 'abandoned_cart_cleanup', 'cartlane_cleanup_abandoned_carts', $current ),
            $this->count_check( 'recovery_email_delivery', $current['recovery_email_failures'] ?? null, 'recovery_email_failures_detected' ),
        ];

        $has_unavailable = false;
        $has_issue       = false;

        foreach ( $checks as $check ) {
            if ( 'issue' === $check['status'] ) {
                $has_issue = true;
            }

            if ( 'unavailable' === $check['status'] ) {
                $has_unavailable = true;
            }
        }

        return [
            'status' => $has_issue ? 'issue' : ( $has_unavailable ? 'unavailable' : 'healthy' ),
            'checks' => $checks,
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    public function setup_state( array $current ): array {
        $items = [
            [
                'key'    => 'side_cart',
                'status' => $this->enabled_status( $current['side_cart_enabled'] ?? null ),
                'source' => 'cartlane_side_cart_enabled',
            ],
            [
                'key'    => 'checkout',
                'status' => $this->enabled_status( $current['checkout_enabled'] ?? null ),
                'source' => 'cartlane_checkout_optimized',
            ],
            [
                'key'    => 'cart_recovery',
                'status' => $this->enabled_status( $current['recovery_enabled'] ?? null ),
                'source' => 'cartlane_abandon_enabled',
            ],
            [
                'key'    => 'order_bumps',
                'status' => null !== $this->int_or_null( $current['active_order_bumps'] ?? null )
                    ? ( 0 < (int) $current['active_order_bumps'] ? 'complete' : 'incomplete' )
                    : 'unavailable',
                'source' => 'wcf_order_bumps',
            ],
        ];

        $status = 'complete';
        foreach ( $items as $item ) {
            if ( 'unavailable' === $item['status'] ) {
                $status = 'unavailable';
                break;
            }

            if ( 'incomplete' === $item['status'] ) {
                $status = 'incomplete';
            }
        }

        return [
            'status' => $status,
            'items'  => $items,
        ];
    }

    /**
     * @param array<string,mixed> $current
     * @return array<string,mixed>
     */
    private function cron_check( string $key, string $hook, array $current ): array {
        $field = [
            'cartlane_check_abandoned_carts'   => 'cron_abandoned_check',
            'cartlane_cleanup_analytics'       => 'cron_analytics_cleanup',
            'cartlane_cleanup_abandoned_carts' => 'cron_abandoned_cleanup',
        ][ $hook ] ?? '';

        if ( '' === $field || ! array_key_exists( $field, $current ) ) {
            return [
                'key'         => $key,
                'status'      => 'unavailable',
                'reason_code' => 'source_missing',
                'source'      => $hook,
            ];
        }

        $scheduled = true === $current[ $field ];

        return [
            'key'         => $key,
            'status'      => $scheduled ? 'healthy' : 'issue',
            'reason_code' => $scheduled ? 'scheduled' : 'cron_not_scheduled',
            'source'      => $hook,
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function count_check( string $key, mixed $count, string $issue_reason ): array {
        $value = $this->int_or_null( $count );

        if ( null === $value ) {
            return [
                'key'         => $key,
                'status'      => 'unavailable',
                'reason_code' => 'source_missing',
                'value'       => null,
            ];
        }

        return [
            'key'         => $key,
            'status'      => $value > 0 ? 'issue' : 'healthy',
            'reason_code' => $value > 0 ? $issue_reason : 'no_failures_detected',
            'value'       => $value,
        ];
    }

    private function enabled_status( mixed $value ): string {
        if ( ! is_bool( $value ) ) {
            return 'unavailable';
        }

        return $value ? 'complete' : 'incomplete';
    }

    private function int_or_null( mixed $value ): ?int {
        return is_numeric( $value ) ? (int) $value : null;
    }
}
