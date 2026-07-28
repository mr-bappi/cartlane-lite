<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Orchestrates the investigation workspace providers for one analytics event.
 */
final class Investigation_Provider {

    /**
     * Build the complete additive investigation payload.
     */
    public function get( array $event, array $meta, array $context ): array {
        $order   = is_array( $context['order'] ?? null ) ? $context['order'] : [];
        $journey = is_array( $context['journey'] ?? null ) ? $context['journey'] : [];
        $session = is_array( $context['session'] ?? null ) ? $context['session'] : [];

        $similar  = ( new Similar_Sessions_Provider() )->get( $event, $session );
        $revenue  = ( new Revenue_Impact_Provider() )->get( $event, $meta, $order, $journey, $session );
        $health   = ( new Event_Health_Provider() )->get( $event, $order, $journey, $session );
        $objects  = ( new Related_Objects_Provider() )->get( $event, $meta, $context );
        $insights = ( new Investigation_Insight_Engine() )->get( $event, $context, $similar, $revenue, $health );

        return [
            'summary' => [
                'available'             => true,
                'health_score'          => (int) ( $health['score'] ?? 0 ),
                'health_status'         => sanitize_key( (string) ( $health['status'] ?? 'issue' ) ),
                'revenue_status'        => sanitize_key( (string) ( $revenue['status'] ?? 'none' ) ),
                'primary_revenue_value' => (float) ( $revenue['primary_value'] ?? 0 ),
                'similar_sessions'      => max( 0, absint( $similar['population_count'] ?? $similar['count'] ?? 0 ) ),
                'insight_count'         => count( $insights ),
            ],
            'revenue_impact'   => $revenue,
            'event_health'     => $health,
            'similar_sessions' => $similar,
            'related_objects'  => $objects,
            'insights'         => $insights,
        ];
    }
}
