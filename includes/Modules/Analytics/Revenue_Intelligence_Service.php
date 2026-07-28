<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds the shared revenue intelligence envelope for REST and scheduled jobs.
 */
final class Revenue_Intelligence_Service {

    private const MAX_DAYS = 365;

    /**
     * Build the finalized Free-owned intelligence response.
     *
     * @return array<string,mixed>
     */
    public function get( int $days = 7, string $segment_key = '' ): array {
        $days         = min( self::MAX_DAYS, max( 1, $days ) );
        $segment_key  = Customer_Segment_Definitions::normalize_key( $segment_key );
        $overview     = ( new Analytics_Query() )->get_overview( $days );

        return $this->get_for_overview( $overview, $days, $segment_key );
    }

    /**
     * Build intelligence from an already verified analytics overview snapshot.
     *
     * @param array<string,mixed> $overview        Verified analytics overview snapshot.
     * @param bool                $apply_lifecycle Whether to apply persisted lifecycle and telemetry enrichment.
     * @return array<string,mixed>
     */
    public function get_for_overview(
        array $overview,
        int $days = 7,
        string $segment_key = '',
        bool $apply_lifecycle = true
    ): array {
        $days         = min( self::MAX_DAYS, max( 1, $days ) );
        $segment_key  = Customer_Segment_Definitions::normalize_key( $segment_key );
        $provider     = new Revenue_Intelligence_Provider();
        $intelligence = $provider->get( $overview, $days );
        $filtered     = apply_filters( 'cartlane_analytics_revenue_intelligence', $intelligence, $overview, $days );

        if ( $this->is_valid_response( $filtered ) ) {
            $filtered['schema_version'] = $intelligence['schema_version'];
            $filtered['days']           = $days;
            $intelligence               = $provider->finalize( $filtered );
        }

        if ( $apply_lifecycle ) {
            $intelligence = ( new Revenue_Opportunity_Lifecycle() )->apply( $intelligence, $days );
        }

        if ( '' !== $segment_key ) {
            $segments     = ( new Customer_Segment_Query() )->get( $days, $segment_key );
            $intelligence = ( new Revenue_Opportunity_Segment_Evidence() )->apply(
                $intelligence,
                $segments,
                $segment_key,
                $days
            );
        } else {
            $intelligence['segment_context'] = null;
        }

        return $intelligence;
    }

    private function is_valid_response( mixed $response ): bool {
        return is_array( $response )
            && isset( $response['overall'], $response['dimensions'], $response['opportunities'], $response['coverage'] )
            && is_array( $response['overall'] )
            && is_array( $response['dimensions'] )
            && is_array( $response['opportunities'] )
            && is_array( $response['coverage'] );
    }
}
