<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Free-owned Revenue Forecast input and output contract.
 */
final class Revenue_Forecast_Contract {

    public const SCHEMA_VERSION = '1.0';
    public const ENGINE_VERSION = '1.0';

    private const SUPPORTED_PERIODS = [ 7, 30, 90 ];

    /**
     * @return array<int,int>
     */
    public static function supported_periods(): array {
        return self::SUPPORTED_PERIODS;
    }

    public static function supports_period( int $days ): bool {
        return in_array( $days, self::SUPPORTED_PERIODS, true );
    }

    /**
     * @return array<string,array<string,float|string>>
     */
    public static function controls(): array {
        return [
            'checkout_conversion_points' => [
                'lever' => 'checkout_conversion',
                'unit'  => 'percentage_points',
                'min'   => -10.0,
                'max'   => 10.0,
                'step'  => 0.1,
            ],
            'order_bump_acceptance_points' => [
                'lever' => 'order_bump_acceptance',
                'unit'  => 'percentage_points',
                'min'   => -20.0,
                'max'   => 20.0,
                'step'  => 0.1,
            ],
            'recovery_rate_points' => [
                'lever' => 'recovery_rate',
                'unit'  => 'percentage_points',
                'min'   => -20.0,
                'max'   => 20.0,
                'step'  => 0.1,
            ],
            'aov_percent' => [
                'lever' => 'average_order_value',
                'unit'  => 'percent',
                'min'   => -30.0,
                'max'   => 30.0,
                'step'  => 0.1,
            ],
            'offer_coverage_percent' => [
                'lever' => 'offer_coverage',
                'unit'  => 'percent',
                'min'   => -50.0,
                'max'   => 100.0,
                'step'  => 1.0,
            ],
        ];
    }

    public static function is_valid_adjustment( string $key, mixed $value ): bool {
        $controls = self::controls();
        if ( ! isset( $controls[ $key ] ) || ! is_numeric( $value ) ) {
            return false;
        }

        $numeric = (float) $value;
        return $numeric >= (float) $controls[ $key ]['min']
            && $numeric <= (float) $controls[ $key ]['max'];
    }

    /**
     * @param array<string,mixed> $adjustments Raw requested adjustments.
     * @return array<string,float>
     */
    public static function normalize_adjustments( array $adjustments ): array {
        $normalized = [];

        foreach ( self::controls() as $key => $control ) {
            $value              = is_numeric( $adjustments[ $key ] ?? null )
                ? (float) $adjustments[ $key ]
                : 0.0;
            $normalized[ $key ] = round(
                max( (float) $control['min'], min( (float) $control['max'], $value ) ),
                1
            );
        }

        return $normalized;
    }

    /**
     * @param array<string,mixed> $overview Canonical analytics overview.
     * @return array<string,float|int|string|null>
     */
    public static function normalize_baseline( array $overview, int $days ): array {
        $days = self::supports_period( $days ) ? $days : 30;

        $baseline = [
            'days'                         => $days,
            'store_revenue'                => self::money( $overview['store_revenue'] ?? $overview['revenue'] ?? 0 ),
            'orders'                       => self::count( $overview['orders'] ?? 0 ),
            'checkout_sessions'            => self::count(
                $overview['checkout_sessions'] ?? $overview['checkout_views'] ?? 0
            ),
            'checkout_orders'              => self::count( $overview['matched_orders'] ?? 0 ),
            'checkout_revenue'             => self::money( $overview['checkout_revenue'] ?? 0 ),
            'checkout_average_order_value' => self::money( $overview['checkout_aov'] ?? 0 ),
            'checkout_conversion_status'   => self::conversion_status( $overview['conversion_status'] ?? '' ),
            'checkout_unmatched_orders'    => self::count( $overview['unmatched_orders'] ?? 0 ),
            'conversion_rate'              => null === ( $overview['conversion_rate'] ?? null )
                ? null
                : self::checkout_rate( $overview['conversion_rate'] ),
            'average_order_value'          => self::money( $overview['aov'] ?? 0 ),
            'bump_impressions'             => self::count( $overview['bump_impressions'] ?? 0 ),
            'bump_accepted'                => self::count( $overview['bump_accepted'] ?? 0 ),
            'bump_converted'               => self::count( $overview['bump_converted'] ?? 0 ),
            'bump_acceptance_rate'         => self::rate( $overview['bump_rate'] ?? 0 ),
            'bump_revenue'                 => self::money( $overview['bump_revenue'] ?? 0 ),
            'abandoned_carts'              => self::count( $overview['abandoned_carts'] ?? 0 ),
            'recovered_carts'              => self::count( $overview['recovered_carts'] ?? 0 ),
            'recovery_rate'                => self::rate( $overview['recovery_rate'] ?? 0 ),
            'recovered_revenue'            => self::money( $overview['recovered_revenue'] ?? 0 ),
            'tracked_cartlane_revenue'     => self::money( $overview['tracked_cartlane_revenue'] ?? 0 ),
        ];

        $baseline['status'] = $baseline['store_revenue'] > 0.0 && $baseline['orders'] > 0
            ? 'ready'
            : 'collecting';

        return $baseline;
    }

    private static function count( mixed $value ): int {
        return max( 0, absint( $value ) );
    }

    private static function money( mixed $value ): float {
        return round( max( 0.0, (float) $value ), 2 );
    }

    private static function rate( mixed $value ): float {
        return round( max( 0.0, min( 100.0, (float) $value ) ), 1 );
    }

    private static function checkout_rate( mixed $value ): float {
        return round( max( 0.0, (float) $value ), 1 );
    }

    private static function conversion_status( mixed $value ): string {
        $status = sanitize_key( (string) $value );
        return in_array( $status, [ 'complete', 'incomplete', 'collecting' ], true )
            ? $status
            : 'collecting';
    }
}
