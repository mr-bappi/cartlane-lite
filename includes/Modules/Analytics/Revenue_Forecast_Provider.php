<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Composes the Free-owned Revenue Forecast response.
 */
final class Revenue_Forecast_Provider {

    private const CACHE_TTL = 5 * MINUTE_IN_SECONDS;

    /** @var callable|null */
    private $overview_reader;

    public function __construct( ?callable $overview_reader = null ) {
        $this->overview_reader = $overview_reader;
    }

    /**
     * @param array<string,mixed> $adjustments Requested bounded changes.
     * @return array<string,mixed>
     */
    public function get( int $days = 30, array $adjustments = [], bool $combine_requested = false ): array {
        $days        = Revenue_Forecast_Contract::supports_period( $days ) ? $days : 30;
        $adjustments = Revenue_Forecast_Contract::normalize_adjustments( $adjustments );
        $hash        = substr(
            hash(
                'sha256',
                (string) wp_json_encode(
                    [
                        'adjustments' => $adjustments,
                        'combine'     => $combine_requested,
                    ]
                )
            ),
            0,
            16
        );
        $cache_key = Analytics_Cache_Version::key( "revenue_forecast_{$days}_{$hash}" );
        $cached    = get_transient( $cache_key );

        if ( is_array( $cached ) ) {
            return $cached;
        }

        $overview = is_callable( $this->overview_reader )
            ? call_user_func( $this->overview_reader, $days )
            : ( new Analytics_Query() )->get_overview( $days );
        $overview          = is_array( $overview ) ? $overview : [];
        $baseline          = Revenue_Forecast_Contract::normalize_baseline( $overview, $days );
        $evidence_registry = ( new Revenue_Forecast_Evidence_Registry() )->collect( $days, $baseline );
        $selected_evidence = is_array( $evidence_registry['selected'] ?? null )
            ? $evidence_registry['selected']
            : [];
        $engine = ( new Revenue_Forecast_Engine() )->simulate(
            $baseline,
            $adjustments,
            $selected_evidence,
            $combine_requested
        );
        $data   = [
            'schema_version' => Revenue_Forecast_Contract::SCHEMA_VERSION,
            'engine_version' => Revenue_Forecast_Contract::ENGINE_VERSION,
            'status'         => $engine['summary']['ready'] > 0 || $engine['summary']['unchanged'] > 0
                ? 'ready'
                : 'collecting',
            'days'           => $days,
            'baseline'       => $baseline,
            'controls'       => Revenue_Forecast_Contract::controls(),
            'adjustments'    => $adjustments,
            'scenarios'      => $engine['scenarios'],
            'summary'        => $engine['summary'],
            'aggregation'    => $engine['aggregation'],
            'evidence_registry' => $evidence_registry,
            'seasonality'    => [
                'status'          => 'unavailable',
                'reason_code'     => 'insufficient_comparable_history',
                'minimum_periods' => 3,
                'applied'         => false,
            ],
            'persistence'    => [
                'status'      => 'disabled',
                'mode'        => 'local_only',
                'reason_code' => 'merchant_scenario_not_saved',
            ],
            'guardrails'     => [
                'range_not_point_guarantee'       => true,
                'store_specific_evidence'         => true,
                'independent_scenarios'           => true,
                'combined_requires_explicit_request' => true,
                'combined_requires_distinct_attribution' => true,
                'causation'                       => 'not_claimed',
                'guaranteed'                      => false,
            ],
            'coverage'       => [
                'supported_levers' => array_values(
                    array_map(
                        static fn( array $control ): string => (string) $control['lever'],
                        Revenue_Forecast_Contract::controls()
                    )
                ),
                'supported_periods' => Revenue_Forecast_Contract::supported_periods(),
                'gaps'              => [
                    'seasonality',
                    'saved_scenarios',
                    'combined_projection_when_overlap_unbounded',
                ],
                'cache_version'     => Analytics_Cache_Version::current(),
            ],
        ];

        set_transient( $cache_key, $data, self::CACHE_TTL );
        return $data;
    }
}
