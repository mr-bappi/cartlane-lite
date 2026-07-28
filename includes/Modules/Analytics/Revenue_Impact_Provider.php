<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Calculates observed revenue signals without claiming causal attribution.
 */
final class Revenue_Impact_Provider {

    /**
     * Build bounded revenue impact context from already-loaded event data.
     */
    public function get( array $event, array $meta, array $order, array $journey, array $session ): array {
        $event_type          = Analytics_Event_Registry::normalize( (string) ( $event['event_type'] ?? '' ) );
        $current_event_value = max( 0, (float) ( $event['revenue'] ?? 0 ) );
        $journey_values      = $this->journey_revenue_breakdown( $journey );
        $incremental_revenue = $journey_values['incremental_revenue'];
        $terminal_revenue    = $journey_values['terminal_revenue'];
        $order_total         = ! empty( $order['available'] ) ? max( 0, (float) ( $order['total'] ?? 0 ) ) : 0.0;
        $authoritative_total = $order_total > 0 ? $order_total : $terminal_revenue;
        $cart_total          = ! empty( $session['cart_snapshot']['available'] )
            ? max( 0, (float) ( $session['cart_snapshot']['total'] ?? 0 ) )
            : 0.0;
        $completed           = ! empty( $journey['summary']['completed'] ) || ! empty( $session['summary']['converted'] );

        $status        = 'none';
        $basis         = 'none';
        $confidence    = 'none';
        $primary_value = 0.0;

        if ( $current_event_value > 0 && Analytics_Event_Registry::is_incremental_revenue_event( $event_type ) ) {
            $status        = 'realized';
            $basis         = 'event_incremental_revenue';
            $confidence    = 'high';
            $primary_value = $current_event_value;
        } elseif ( $completed && $authoritative_total > 0 ) {
            $status        = 'realized';
            $basis         = $order_total > 0 ? 'linked_order' : 'terminal_event';
            $confidence    = $order_total > 0 ? 'high' : 'medium';
            $primary_value = $authoritative_total;
        } elseif ( $current_event_value > 0 ) {
            $status        = 'observed';
            $basis         = 'event_revenue';
            $confidence    = 'medium';
            $primary_value = $current_event_value;
        } elseif ( ! $completed && $cart_total > 0 ) {
            $status        = 'at_risk';
            $basis         = 'cart_snapshot';
            $confidence    = 'low';
            $primary_value = $cart_total;
        } elseif ( $incremental_revenue > 0 ) {
            $status        = 'observed';
            $basis         = 'incremental_journey_revenue';
            $confidence    = 'medium';
            $primary_value = $incremental_revenue;
        } elseif ( $terminal_revenue > 0 ) {
            $status        = 'observed';
            $basis         = 'terminal_event';
            $confidence    = 'medium';
            $primary_value = $terminal_revenue;
        }

        $currency = (string) ( $order['currency'] ?? $session['cart_snapshot']['currency'] ?? $meta['currency'] ?? '' );

        return [
            'available'           => $primary_value > 0 || $incremental_revenue > 0 || $authoritative_total > 0 || $cart_total > 0,
            'status'              => $status,
            'basis'               => $basis,
            'confidence'          => $confidence,
            'primary_value'       => $primary_value,
            'current_event_value' => $current_event_value,
            'direct_revenue'      => $current_event_value,
            'incremental_revenue' => $incremental_revenue,
            // Backward-compatible field name; now contains non-overlapping incremental offer revenue only.
            'journey_revenue'     => $incremental_revenue,
            'terminal_revenue'    => $terminal_revenue,
            'authoritative_total' => $authoritative_total,
            'order_total'         => $order_total,
            'cart_value'          => $cart_total,
            'currency'            => substr( sanitize_text_field( $currency ), 0, 12 ),
            'completed'           => $completed,
        ];
    }

    /**
     * Separate terminal order-level totals from incremental CartLane offer revenue.
     */
    private function journey_revenue_breakdown( array $journey ): array {
        $seen                = [];
        $incremental_revenue = 0.0;
        $terminal_revenue    = 0.0;

        foreach ( is_array( $journey['timeline'] ?? null ) ? $journey['timeline'] : [] as $event ) {
            if ( ! is_array( $event ) ) {
                continue;
            }

            $event_id = absint( $event['id'] ?? 0 );
            if ( $event_id > 0 && isset( $seen[ $event_id ] ) ) {
                continue;
            }

            if ( $event_id > 0 ) {
                $seen[ $event_id ] = true;
            }

            $event_type = Analytics_Event_Registry::normalize( (string) ( $event['event_type'] ?? '' ) );
            $revenue    = max( 0, (float) ( $event['revenue'] ?? 0 ) );
            if ( $revenue <= 0 ) {
                continue;
            }

            if ( Analytics_Event_Registry::is_incremental_revenue_event( $event_type ) ) {
                $incremental_revenue += $revenue;
                continue;
            }

            if ( Analytics_Event_Registry::is_terminal_revenue_event( $event_type ) ) {
                // Multiple terminal signals can describe the same order total; use the strongest observed total.
                $terminal_revenue = max( $terminal_revenue, $revenue );
            }
        }

        return [
            'incremental_revenue' => round( $incremental_revenue, 2 ),
            'terminal_revenue'    => round( $terminal_revenue, 2 ),
        ];
    }
}
