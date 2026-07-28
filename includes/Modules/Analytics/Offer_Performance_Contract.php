<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Free-owned normalization contract for offer performance candidates.
 */
final class Offer_Performance_Contract {

    public const SCHEMA_VERSION = '1.0';
    public const MIN_SAMPLE     = 20;

    private const MODULES = [
        'order_bump',
        'smart_offer',
        'funnel',
        'upsell',
        'downsell',
        'pricing',
        'experiment',
    ];

    /**
     * Normalize a provider candidate without inventing unavailable metrics.
     *
     * @param array<string,mixed> $candidate Raw provider candidate.
     * @return array<string,mixed>|null
     */
    public static function normalize( array $candidate ): ?array {
        $module   = sanitize_key( (string) ( $candidate['module'] ?? '' ) );
        $offer_id = sanitize_text_field( (string) ( $candidate['offer_id'] ?? '' ) );

        if ( ! in_array( $module, self::MODULES, true ) || '' === $offer_id ) {
            return null;
        }

        $impressions  = self::nullable_count( $candidate['impressions'] ?? null );
        $interactions = self::nullable_count( $candidate['interactions'] ?? null );
        $accepts      = self::nullable_count( $candidate['accepts'] ?? null );
        $orders       = self::nullable_count( $candidate['attributed_orders'] ?? null );
        $revenue      = self::nullable_money( $candidate['attributed_revenue'] ?? null );
        $sample_size  = null !== $impressions ? $impressions : max( 0, (int) ( $candidate['sample_size'] ?? 0 ) );

        $status = sanitize_key( (string) ( $candidate['status'] ?? '' ) );
        if ( ! in_array( $status, [ 'ready', 'collecting', 'unavailable', 'protected' ], true ) ) {
            $status = $sample_size >= self::MIN_SAMPLE ? 'ready' : ( $sample_size > 0 ? 'collecting' : 'unavailable' );
        }

        if ( $sample_size < self::MIN_SAMPLE && 'ready' === $status ) {
            $status = 'collecting';
        }

        $confidence = self::confidence( $status, $sample_size );
        $reason     = sanitize_key( (string) ( $candidate['reason_code'] ?? '' ) );
        if ( '' === $reason ) {
            $reason = 'ready' === $status ? 'offer_metrics_ready' : ( 'collecting' === $status ? 'offer_sample_low' : 'offer_metrics_unavailable' );
        }

        return [
            'contract_version'               => self::SCHEMA_VERSION,
            'module'                         => $module,
            'offer_id'                       => $offer_id,
            'label'                          => sanitize_text_field( (string) ( $candidate['label'] ?? ucfirst( str_replace( '_', ' ', $module ) ) . ' #' . $offer_id ) ),
            'status'                         => $status,
            'reason_code'                    => $reason,
            'confidence'                     => $confidence,
            'impressions'                    => $impressions,
            'interactions'                   => $interactions,
            'accepts'                        => $accepts,
            'conversions'                    => $orders,
            'acceptance_rate'                => self::rate( $accepts, $impressions ),
            'conversion_rate'                => self::rate( $orders, $impressions ),
            'attributed_orders'              => $orders,
            'attributed_revenue'             => $revenue,
            'average_attributed_order_value' => self::average( $revenue, $orders ),
            'revenue_per_impression'         => self::average( $revenue, $impressions ),
            'revenue_per_accept'             => self::average( $revenue, $accepts ),
            'sample_size'                    => $sample_size,
            'action_url'                     => self::sanitize_action_url( $candidate['action_url'] ?? '' ),
        ];
    }

    public static function identity( array $offer ): string {
        return sanitize_key( (string) ( $offer['module'] ?? '' ) ) . ':' . sanitize_text_field( (string) ( $offer['offer_id'] ?? '' ) );
    }

    private static function nullable_count( mixed $value ): ?int {
        return is_numeric( $value ) ? max( 0, (int) $value ) : null;
    }

    private static function nullable_money( mixed $value ): ?float {
        return is_numeric( $value ) ? round( max( 0, (float) $value ), 2 ) : null;
    }

    private static function rate( ?int $numerator, ?int $denominator ): ?float {
        return null !== $numerator && null !== $denominator && $denominator > 0
            ? round( ( $numerator / $denominator ) * 100, 1 )
            : null;
    }

    private static function average( ?float $value, ?int $count ): ?float {
        return null !== $value && null !== $count && $count > 0 ? round( $value / $count, 2 ) : null;
    }

    private static function confidence( string $status, int $sample_size ): string {
        if ( in_array( $status, [ 'unavailable', 'protected' ], true ) ) {
            return 'none';
        }
        if ( $sample_size >= 300 ) {
            return 'high';
        }
        if ( $sample_size >= 100 ) {
            return 'medium';
        }
        return 'low';
    }

    private static function sanitize_action_url( mixed $url ): string {
        $url = trim( (string) $url );
        return str_starts_with( $url, '/' ) ? sanitize_text_field( $url ) : '';
    }

    private function __construct() {}
}
