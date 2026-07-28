<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Normalizes intelligence dimensions and composes the authoritative health score.
 */
final class Revenue_Health_Score_Composer {

    public const SCORE_VERSION = '1.0';

    /**
     * Versioned cross-module weight profile. Total installed weight is normalized at runtime.
     *
     * @var array<string,int>
     */
    private const WEIGHTS = [
        'checkout'     => 28,
        'recovery'     => 20,
        'order_bump'   => 16,
        'smart_offers' => 9,
        'funnels'      => 6,
        'upsells'      => 10,
        'pricing'      => 3,
        'experiments'  => 2,
        'operations'   => 6,
    ];

    /**
     * Apply authoritative normalization and score composition to an intelligence envelope.
     *
     * @param array<string,mixed> $intelligence Intelligence envelope.
     * @return array<string,mixed>
     */
    public function compose( array $intelligence ): array {
        $dimensions = $this->normalize_dimensions( $intelligence['dimensions'] ?? [] );

        $intelligence['score_version'] = self::SCORE_VERSION;
        $intelligence['dimensions']    = $dimensions;
        $intelligence['overall']       = $this->overall( $dimensions );

        return $intelligence;
    }

    /**
     * @param mixed $candidates Candidate dimensions.
     * @return array<int,array<string,mixed>>
     */
    private function normalize_dimensions( mixed $candidates ): array {
        if ( ! is_array( $candidates ) ) {
            return [];
        }

        $dimensions = [];
        $seen       = [];

        foreach ( $candidates as $candidate ) {
            $dimension = $this->normalize_dimension( $candidate );
            if ( null === $dimension || isset( $seen[ $dimension['key'] ] ) ) {
                continue;
            }

            $seen[ $dimension['key'] ] = true;
            $dimensions[]               = $dimension;
        }

        return $dimensions;
    }

    /**
     * @return array<string,mixed>|null
     */
    private function normalize_dimension( mixed $candidate ): ?array {
        if ( ! is_array( $candidate ) ) {
            return null;
        }

        $key        = sanitize_key( (string) ( $candidate['key'] ?? '' ) );
        $metric     = sanitize_key( (string) ( $candidate['metric'] ?? '' ) );
        $status     = sanitize_key( (string) ( $candidate['status'] ?? '' ) );
        $confidence = sanitize_key( (string) ( $candidate['confidence'] ?? '' ) );
        $reason     = sanitize_key( (string) ( $candidate['reason_code'] ?? '' ) );
        $score      = $candidate['score'] ?? null;
        $value      = $candidate['value'] ?? null;

        if ( '' === $key
            || '' === $metric
            || ! is_numeric( $score )
            || ! is_numeric( $value )
            || ! in_array( $status, [ 'healthy', 'attention', 'issue', 'collecting', 'unmeasured' ], true )
            || ! in_array( $confidence, [ 'none', 'low', 'medium', 'high' ], true ) ) {
            return null;
        }

        $sample_size = max( 0, absint( $candidate['sample_size'] ?? 0 ) );
        $value       = (float) $value;
        $weight      = self::WEIGHTS[ $key ] ?? 0;
        $reason      = '' !== $reason ? $reason : sanitize_key( $key . '_' . $status );

        return [
            'key'         => $key,
            'score'       => max( 0, min( 100, (int) round( (float) $score ) ) ),
            'status'      => $status,
            'confidence'  => $confidence,
            'reason_code' => $reason,
            'metric'      => $metric,
            'value'       => $value,
            'sample_size' => $sample_size,
            'weight'      => $weight,
            'evidence'    => [
                'metric'      => $metric,
                'value'       => $value,
                'sample_size' => $sample_size,
            ],
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $dimensions Normalized dimensions.
     * @return array<string,mixed>
     */
    private function overall( array $dimensions ): array {
        $weighted_score   = 0;
        $scored_weight    = 0;
        $available_weight = 0;
        $confidence_sum   = 0;
        $measured         = 0;
        $confidence_rank  = [
            'none'   => 0,
            'low'    => 1,
            'medium' => 2,
            'high'   => 3,
        ];

        foreach ( $dimensions as $dimension ) {
            $weight = max( 0, absint( $dimension['weight'] ?? 0 ) );
            if ( $weight <= 0 ) {
                continue;
            }

            $available_weight += $weight;
            $status            = (string) ( $dimension['status'] ?? 'unmeasured' );
            $confidence        = (string) ( $dimension['confidence'] ?? 'none' );

            if ( 'unmeasured' === $status || 'none' === $confidence ) {
                continue;
            }

            $score            = max( 0, min( 100, absint( $dimension['score'] ?? 0 ) ) );
            $weighted_score  += $score * $weight;
            $scored_weight   += $weight;
            $confidence_sum  += ( $confidence_rank[ $confidence ] ?? 0 ) * $weight;
            ++$measured;
        }

        $score             = $scored_weight > 0 ? (int) round( $weighted_score / $scored_weight ) : 0;
        $weighted_coverage = $available_weight > 0 ? (int) round( ( $scored_weight / $available_weight ) * 100 ) : 0;
        $average_confidence = $scored_weight > 0 ? $confidence_sum / $scored_weight : 0;
        $status            = $this->overall_status( $score, $weighted_coverage, $measured );

        if ( $average_confidence >= 2.5 && $weighted_coverage >= 75 ) {
            $confidence = 'high';
        } elseif ( $average_confidence >= 1.5 && $weighted_coverage >= 50 ) {
            $confidence = 'medium';
        } elseif ( $average_confidence > 0 ) {
            $confidence = 'low';
        } else {
            $confidence = 'none';
        }

        return [
            'score'               => $score,
            'status'              => $status,
            'confidence'          => $confidence,
            'reason_code'         => 'collecting' === $status ? 'insufficient_health_coverage' : 'revenue_health_' . $status,
            'score_version'       => self::SCORE_VERSION,
            'measured_dimensions' => $measured,
            'total_dimensions'    => count( $dimensions ),
            'weighted_coverage'   => $weighted_coverage,
            'scored_weight'       => $scored_weight,
            'available_weight'    => $available_weight,
        ];
    }

    private function overall_status( int $score, int $weighted_coverage, int $measured ): string {
        if ( $measured < 2 || $weighted_coverage < 40 ) {
            return 'collecting';
        }

        if ( $score >= 80 ) {
            return 'healthy';
        }

        if ( $score >= 60 ) {
            return 'attention';
        }

        return 'issue';
    }
}
