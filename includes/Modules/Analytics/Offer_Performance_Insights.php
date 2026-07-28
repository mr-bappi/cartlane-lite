<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Free-owned comparison, trend, health, and recommendation finalizer.
 */
final class Offer_Performance_Insights {

    public const COMPARISON_VERSION = '1.0';
    public const HEALTH_VERSION     = '1.0';

    private const TOP_LIMIT       = 3;
    private const ATTENTION_LIMIT = 3;

    /**
     * Enrich current offers with a previous equal-period baseline.
     *
     * @param array<int,array<string,mixed>> $current_offers  Normalized current offers.
     * @param array<int,array<string,mixed>> $previous_offers Normalized previous offers.
     * @return array<string,mixed>
     */
    public function build( array $current_offers, array $previous_offers ): array {
        $previous_by_identity = [];
        foreach ( $previous_offers as $offer ) {
            $previous_by_identity[ Offer_Performance_Contract::identity( $offer ) ] = $offer;
        }

        $offers = [];
        foreach ( $current_offers as $offer ) {
            $identity   = Offer_Performance_Contract::identity( $offer );
            $comparison = $this->compare_offer( $offer, $previous_by_identity[ $identity ] ?? null );
            $health     = $this->classify_health( $offer, $comparison );

            $offer['comparison'] = $comparison;
            $offer['health']     = $health;
            $offers[]            = $offer;
        }

        return [
            'offers'  => $offers,
            'groups'  => $this->build_groups( $offers ),
            'summary' => $this->build_summary( $offers ),
        ];
    }

    /**
     * @param array<string,mixed>      $current  Current normalized offer.
     * @param array<string,mixed>|null $previous Previous normalized offer.
     * @return array<string,mixed>
     */
    private function compare_offer( array $current, ?array $previous ): array {
        if ( in_array( $current['status'], [ 'unavailable', 'protected' ], true ) ) {
            return $this->comparison_envelope( 'unavailable', 'unavailable', 'none', null, [] );
        }

        if ( null === $previous || 0 === (int) ( $previous['sample_size'] ?? 0 ) ) {
            return $this->comparison_envelope( 'new', 'new', 'low', null, [] );
        }

        if ( 'ready' !== $current['status'] || 'ready' !== $previous['status'] ) {
            return $this->comparison_envelope(
                'collecting',
                'collecting',
                $this->minimum_confidence( $current['confidence'], $previous['confidence'] ),
                $previous,
                []
            );
        }

        $deltas = [
            'impressions'                    => $this->integer_delta( $current['impressions'], $previous['impressions'] ),
            'accepts'                        => $this->integer_delta( $current['accepts'], $previous['accepts'] ),
            'acceptance_rate_points'         => $this->numeric_delta( $current['acceptance_rate'], $previous['acceptance_rate'], 1 ),
            'conversion_rate_points'         => $this->numeric_delta( $current['conversion_rate'], $previous['conversion_rate'], 1 ),
            'attributed_orders'              => $this->integer_delta( $current['attributed_orders'], $previous['attributed_orders'] ),
            'attributed_revenue'             => $this->numeric_delta( $current['attributed_revenue'], $previous['attributed_revenue'], 2 ),
            'revenue_per_impression'         => $this->numeric_delta( $current['revenue_per_impression'], $previous['revenue_per_impression'], 2 ),
            'revenue_per_impression_percent' => $this->percentage_delta( $current['revenue_per_impression'], $previous['revenue_per_impression'] ),
        ];

        [ $trend, $primary_metric ] = $this->resolve_trend( $current, $previous, $deltas );

        return $this->comparison_envelope(
            'ready',
            $trend,
            $this->minimum_confidence( $current['confidence'], $previous['confidence'] ),
            $previous,
            $deltas,
            $primary_metric
        );
    }

    /**
     * @param array<string,mixed> $offer      Current normalized offer.
     * @param array<string,mixed> $comparison Comparison envelope.
     * @return array<string,string>
     */
    private function classify_health( array $offer, array $comparison ): array {
        if ( 'protected' === $offer['status'] ) {
            return $this->health_envelope( 'protected', 'offer_metrics_protected', 'none' );
        }

        if ( 'unavailable' === $offer['status'] ) {
            return $this->health_envelope( 'unavailable', 'offer_metrics_unavailable', 'none' );
        }

        if ( 'collecting' === $offer['status'] ) {
            return $this->health_envelope( 'collecting', 'offer_sample_low', 'none' );
        }

        $sample          = (int) $offer['sample_size'];
        $acceptance_rate = $offer['acceptance_rate'];
        $orders          = $offer['attributed_orders'];
        $accepts         = $offer['accepts'];
        $revenue         = $offer['attributed_revenue'];

        if ( $sample >= 50 && null !== $acceptance_rate && $acceptance_rate <= 1.0 ) {
            return $this->health_envelope( 'underperforming', 'offer_acceptance_very_low', 'review_offer_targeting' );
        }

        if ( $sample >= 50 && null !== $orders && 0 === $orders && null !== $accepts && $accepts > 0 ) {
            return $this->health_envelope( 'underperforming', 'offer_accepts_without_orders', 'review_offer_conversion' );
        }

        if ( 'declining' === $comparison['trend'] ) {
            return $this->health_envelope( 'watch', 'offer_efficiency_declining', 'review_offer_change' );
        }

        if ( null !== $acceptance_rate && $acceptance_rate < 5.0 ) {
            return $this->health_envelope( 'watch', 'offer_acceptance_low', 'review_offer_targeting' );
        }

        if ( null !== $accepts && $accepts > 0 && null !== $revenue && 0.0 === $revenue ) {
            return $this->health_envelope( 'watch', 'offer_revenue_unattributed', 'review_offer_value' );
        }

        if (
            null !== $acceptance_rate
            && $acceptance_rate >= 10.0
            && null !== $revenue
            && $revenue > 0.0
            && 'declining' !== $comparison['trend']
        ) {
            return $this->health_envelope( 'strong', 'offer_performance_strong', 'inspect_offer' );
        }

        return $this->health_envelope( 'healthy', 'offer_performance_healthy', 'inspect_offer' );
    }

    /**
     * @param array<int,array<string,mixed>> $offers Finalized offers.
     * @return array<string,array<int,string>>
     */
    private function build_groups( array $offers ): array {
        $top = [];
        foreach ( $offers as $offer ) {
            if (
                'ready' !== $offer['status']
                || ! in_array( $offer['health']['status'], [ 'strong', 'healthy' ], true )
            ) {
                continue;
            }
            $top[] = Offer_Performance_Contract::identity( $offer );
            if ( self::TOP_LIMIT === count( $top ) ) {
                break;
            }
        }

        $attention_candidates = array_values(
            array_filter(
                $offers,
                static function( array $offer ): bool {
                    return in_array( $offer['health']['status'], [ 'underperforming', 'watch' ], true );
                }
            )
        );

        usort(
            $attention_candidates,
            static function( array $left, array $right ): int {
                $severity = [
                    'underperforming' => 2,
                    'watch'           => 1,
                ];
                $health_order = ( $severity[ $right['health']['status'] ] ?? 0 ) <=> ( $severity[ $left['health']['status'] ] ?? 0 );
                if ( 0 !== $health_order ) {
                    return $health_order;
                }

                return (int) $right['sample_size'] <=> (int) $left['sample_size'];
            }
        );

        return [
            'top'       => $top,
            'attention' => array_map(
                static fn( array $offer ): string => Offer_Performance_Contract::identity( $offer ),
                array_slice( $attention_candidates, 0, self::ATTENTION_LIMIT )
            ),
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $offers Finalized offers.
     * @return array<string,int>
     */
    private function build_summary( array $offers ): array {
        $summary = [
            'total'           => count( $offers ),
            'ready'           => 0,
            'collecting'      => 0,
            'unavailable'     => 0,
            'protected'       => 0,
            'comparable'      => 0,
            'new'             => 0,
            'strong'          => 0,
            'healthy'         => 0,
            'watch'           => 0,
            'underperforming' => 0,
        ];

        foreach ( $offers as $offer ) {
            $status = (string) $offer['status'];
            if ( isset( $summary[ $status ] ) ) {
                ++$summary[ $status ];
            }

            $comparison_status = (string) $offer['comparison']['status'];
            if ( 'ready' === $comparison_status ) {
                ++$summary['comparable'];
            } elseif ( 'new' === $comparison_status ) {
                ++$summary['new'];
            }

            $health_status = (string) $offer['health']['status'];
            if ( in_array( $health_status, [ 'strong', 'healthy', 'watch', 'underperforming' ], true ) ) {
                ++$summary[ $health_status ];
            }
        }

        return $summary;
    }

    /**
     * @param array<string,mixed> $current Current normalized offer.
     * @param array<string,mixed> $previous Previous normalized offer.
     * @param array<string,mixed> $deltas Comparison deltas.
     * @return array{0:string,1:string}
     */
    private function resolve_trend( array $current, array $previous, array $deltas ): array {
        if (
            null !== $current['revenue_per_impression']
            && null !== $previous['revenue_per_impression']
            && ( (float) $current['revenue_per_impression'] > 0.0 || (float) $previous['revenue_per_impression'] > 0.0 )
        ) {
            $current_value  = (float) $current['revenue_per_impression'];
            $previous_value = (float) $previous['revenue_per_impression'];

            if ( 0.0 === $previous_value ) {
                return [ $current_value > 0.0 ? 'improving' : 'stable', 'revenue_per_impression' ];
            }

            $change = (float) ( $deltas['revenue_per_impression_percent'] ?? 0.0 );
            if ( $change >= 10.0 ) {
                return [ 'improving', 'revenue_per_impression' ];
            }
            if ( $change <= -10.0 ) {
                return [ 'declining', 'revenue_per_impression' ];
            }

            return [ 'stable', 'revenue_per_impression' ];
        }

        if ( null !== $deltas['acceptance_rate_points'] ) {
            $change = (float) $deltas['acceptance_rate_points'];
            if ( $change >= 1.0 ) {
                return [ 'improving', 'acceptance_rate' ];
            }
            if ( $change <= -1.0 ) {
                return [ 'declining', 'acceptance_rate' ];
            }

            return [ 'stable', 'acceptance_rate' ];
        }

        return [ 'unavailable', 'none' ];
    }

    /**
     * @param array<string,mixed>|null $previous Previous normalized offer.
     * @param array<string,mixed>      $deltas Comparison deltas.
     * @return array<string,mixed>
     */
    private function comparison_envelope(
        string $status,
        string $trend,
        string $confidence,
        ?array $previous,
        array $deltas,
        string $primary_metric = 'none'
    ): array {
        return [
            'version'              => self::COMPARISON_VERSION,
            'status'               => $status,
            'trend'                => $trend,
            'confidence'           => $confidence,
            'primary_metric'       => $primary_metric,
            'baseline_status'      => null !== $previous ? (string) $previous['status'] : 'unavailable',
            'baseline_sample_size' => null !== $previous ? (int) $previous['sample_size'] : 0,
            'deltas'               => $deltas,
        ];
    }

    /**
     * @return array<string,string>
     */
    private function health_envelope( string $status, string $reason_code, string $action_key ): array {
        return [
            'version'     => self::HEALTH_VERSION,
            'status'      => $status,
            'reason_code' => $reason_code,
            'action_key'  => $action_key,
        ];
    }

    private function integer_delta( mixed $current, mixed $previous ): ?int {
        return is_numeric( $current ) && is_numeric( $previous ) ? (int) $current - (int) $previous : null;
    }

    private function numeric_delta( mixed $current, mixed $previous, int $precision ): ?float {
        return is_numeric( $current ) && is_numeric( $previous )
            ? round( (float) $current - (float) $previous, $precision )
            : null;
    }

    private function percentage_delta( mixed $current, mixed $previous ): ?float {
        if ( ! is_numeric( $current ) || ! is_numeric( $previous ) || (float) $previous <= 0.0 ) {
            return null;
        }

        return round( ( ( (float) $current - (float) $previous ) / (float) $previous ) * 100, 1 );
    }

    private function minimum_confidence( string $current, string $previous ): string {
        $levels = [
            'none'   => 0,
            'low'    => 1,
            'medium' => 2,
            'high'   => 3,
        ];
        $minimum = min( $levels[ $current ] ?? 0, $levels[ $previous ] ?? 0 );

        $confidence = array_search( $minimum, $levels, true );
        if ( false === $confidence ) {
            return 'none';
        }

        return $confidence;
    }
}
