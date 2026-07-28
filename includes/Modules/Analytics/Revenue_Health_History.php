<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Coordinates bounded daily revenue-health snapshots and trend reads.
 */
final class Revenue_Health_History {

    public const HISTORY_SCHEMA_VERSION = '1.0';

    private const DEFAULT_RETENTION_DAYS = 400;
    private const MIN_RETENTION_DAYS     = 30;
    private const MAX_RETENTION_DAYS     = 730;
    private const CACHE_TTL              = 5 * MINUTE_IN_SECONDS;
    private const SUPPORTED_PERIODS      = [ 7, 30, 90, 365 ];

    /**
     * Persist or replace the current daily snapshot for a supported period.
     *
     * @param array<string,mixed> $intelligence Finalized intelligence envelope.
     */
    public function record( array $intelligence, int $period_days, ?string $snapshot_date = null ): bool {
        $period_days   = absint( $period_days );
        $snapshot_date = $this->normalize_date( $snapshot_date ?? gmdate( 'Y-m-d' ) );
        $overall       = is_array( $intelligence['overall'] ?? null ) ? $intelligence['overall'] : [];
        $score_version = sanitize_text_field(
            (string) ( $intelligence['score_version'] ?? $overall['score_version'] ?? '' )
        );

        if ( ! $this->supports_period( $period_days )
            || '' === $snapshot_date
            || '' === $score_version
            || ! isset( $overall['score'], $overall['status'], $overall['confidence'] ) ) {
            return false;
        }

        $builder    = new Revenue_Health_Trend_Builder();
        $dimensions = wp_json_encode( $builder->snapshot_dimensions( $intelligence['dimensions'] ?? [] ) );
        if ( false === $dimensions ) {
            return false;
        }

        $snapshot = [
            'snapshot_date'       => $snapshot_date,
            'period_days'         => $period_days,
            'score_version'       => $score_version,
            'overall_score'       => max( 0, min( 100, absint( $overall['score'] ) ) ),
            'status'              => $this->normalize_status( $overall['status'] ),
            'confidence'          => $this->normalize_confidence( $overall['confidence'] ),
            'weighted_coverage'   => max( 0, min( 100, absint( $overall['weighted_coverage'] ?? 0 ) ) ),
            'measured_dimensions' => max( 0, absint( $overall['measured_dimensions'] ?? 0 ) ),
            'total_dimensions'    => max( 0, absint( $overall['total_dimensions'] ?? 0 ) ),
            'dimensions'          => $dimensions,
        ];
        $write_key = $this->write_cache_key( $period_days, $score_version, $snapshot_date );
        $hash      = hash( 'sha256', (string) wp_json_encode( $snapshot ) );

        if ( hash_equals( $hash, (string) get_transient( $write_key ) ) ) {
            return true;
        }

        $snapshot['updated_at'] = current_time( 'mysql', true );
        $stored = ( new Revenue_Health_Snapshot_Repository() )->replace( $snapshot );
        if ( ! $stored ) {
            return false;
        }

        set_transient( $write_key, $hash, self::CACHE_TTL );
        delete_transient( $this->cache_key( $period_days, $score_version, $snapshot_date ) );
        return true;
    }

    /**
     * Build a bounded trend payload for the selected analytics period.
     *
     * @param array<string,mixed> $intelligence Finalized intelligence envelope.
     * @return array<string,mixed>
     */
    public function get_trend( array $intelligence, int $period_days, ?string $as_of = null ): array {
        $period_days   = absint( $period_days );
        $as_of         = $this->normalize_date( $as_of ?? gmdate( 'Y-m-d' ) );
        $overall       = is_array( $intelligence['overall'] ?? null ) ? $intelligence['overall'] : [];
        $score_version = sanitize_text_field(
            (string) ( $intelligence['score_version'] ?? $overall['score_version'] ?? '' )
        );

        if ( ! $this->supports_period( $period_days ) ) {
            return $this->empty_history( 'unsupported', $period_days );
        }

        if ( '' === $as_of || '' === $score_version || empty( $overall ) ) {
            return $this->empty_history( 'collecting', $period_days );
        }

        $target_date = gmdate( 'Y-m-d', strtotime( $as_of . " -{$period_days} days" ) );
        $query_from  = gmdate( 'Y-m-d', strtotime( $target_date . ' -2 days' ) );
        $rows        = $this->read_rows( $period_days, $score_version, $query_from, $as_of );
        $trend       = ( new Revenue_Health_Trend_Builder() )->build(
            $rows,
            $intelligence,
            $period_days,
            $as_of
        );
        $trend['comparison']['attribution'] = ( new Revenue_Health_Attribution_Provider() )->get(
            $trend['comparison'],
            $as_of
        );

        return [
            'schema_version' => self::HISTORY_SCHEMA_VERSION,
            'status'         => $trend['status'],
            'period_days'    => $period_days,
            'retention_days' => $this->retention_days(),
            'points'         => $trend['points'],
            'series'         => $trend['series'],
            'comparison'     => $trend['comparison'],
        ];
    }

    public function capture( int $period_days = 30 ): bool {
        if ( ! $this->supports_period( $period_days ) ) {
            return false;
        }

        $intelligence = ( new Revenue_Intelligence_Service() )->get( $period_days );
        return $this->record( $intelligence, $period_days );
    }

    public function capture_all(): int {
        $captured = 0;

        foreach ( self::SUPPORTED_PERIODS as $period_days ) {
            if ( $this->capture( $period_days ) ) {
                ++$captured;
            }
        }

        return $captured;
    }

    public function cleanup( ?string $as_of = null ): int {
        $as_of       = $this->normalize_date( $as_of ?? gmdate( 'Y-m-d' ) );
        $cutoff_date = gmdate( 'Y-m-d', strtotime( $as_of . ' -' . $this->retention_days() . ' days' ) );
        $deleted     = ( new Revenue_Health_Snapshot_Repository() )->delete_before( $cutoff_date );

        foreach ( self::SUPPORTED_PERIODS as $period_days ) {
            delete_transient( $this->cache_key( $period_days, Revenue_Health_Score_Composer::SCORE_VERSION, $as_of ) );
        }

        return $deleted;
    }

    /**
     * @return array<int,int>
     */
    public static function supported_periods(): array {
        return self::SUPPORTED_PERIODS;
    }

    /**
     * @return array<int,array<string,mixed>>
     */
    private function read_rows( int $period_days, string $score_version, string $date_from, string $date_to ): array {
        $cache_key = $this->cache_key( $period_days, $score_version, $date_to );
        $cached    = get_transient( $cache_key );
        if ( is_array( $cached ) ) {
            return $cached;
        }

        $rows = ( new Revenue_Health_Snapshot_Repository() )->read(
            $period_days,
            $score_version,
            $date_from,
            $date_to,
            $this->retention_days() + 3
        );
        set_transient( $cache_key, $rows, self::CACHE_TTL );

        return $rows;
    }

    /**
     * @return array<string,mixed>
     */
    private function empty_history( string $status, int $period_days ): array {
        return [
            'schema_version' => self::HISTORY_SCHEMA_VERSION,
            'status'         => sanitize_key( $status ),
            'period_days'    => $period_days,
            'retention_days' => $this->retention_days(),
            'points'         => 0,
            'series'         => [],
            'comparison'     => [
                'available'         => false,
                'direction'         => 'collecting',
                'baseline_date'     => null,
                'score_delta'       => null,
                'coverage_delta'    => null,
                'dimension_changes' => [],
                'period_days'       => $period_days,
                'attribution'       => [
                    'schema_version' => Revenue_Health_Attribution_Provider::ATTRIBUTION_SCHEMA_VERSION,
                    'status'         => 'collecting',
                    'baseline_date'  => null,
                    'as_of'          => null,
                    'items'          => [],
                ],
            ],
        ];
    }

    private function supports_period( int $period_days ): bool {
        return in_array( $period_days, self::SUPPORTED_PERIODS, true );
    }

    private function retention_days(): int {
        $days = (int) apply_filters(
            'cartlane_revenue_health_retention_days',
            (int) get_option( 'cartlane_revenue_health_retention_days', self::DEFAULT_RETENTION_DAYS )
        );

        return max( self::MIN_RETENTION_DAYS, min( self::MAX_RETENTION_DAYS, $days ) );
    }

    private function normalize_date( string $date ): string {
        if ( 1 !== preg_match( '/^\d{4}-\d{2}-\d{2}$/', $date ) ) {
            return '';
        }

        $parsed = \DateTimeImmutable::createFromFormat( '!Y-m-d', $date, new \DateTimeZone( 'UTC' ) );
        return $parsed && $parsed->format( 'Y-m-d' ) === $date ? $date : '';
    }

    private function normalize_status( mixed $status ): string {
        $status  = sanitize_key( (string) $status );
        $allowed = [ 'healthy', 'attention', 'issue', 'collecting', 'unmeasured' ];
        return in_array( $status, $allowed, true ) ? $status : 'collecting';
    }

    private function normalize_confidence( mixed $confidence ): string {
        $confidence = sanitize_key( (string) $confidence );
        return in_array( $confidence, [ 'none', 'low', 'medium', 'high' ], true ) ? $confidence : 'none';
    }

    private function cache_key( int $period_days, string $score_version, string $as_of ): string {
        $version_hash = substr( hash( 'sha256', $score_version ), 0, 12 );
        return 'cartlane_health_history_' . sanitize_key( $period_days . '_' . $version_hash . '_' . $as_of );
    }

    private function write_cache_key( int $period_days, string $score_version, string $snapshot_date ): string {
        return $this->cache_key( $period_days, $score_version, $snapshot_date ) . '_write';
    }
}
