<?php
namespace CartLane\Modules\Analytics\Dashboard\Attribution;

defined( 'ABSPATH' ) || exit;

// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching

final class Order_Bump_Provider implements Provider_Interface {

    public function get_key(): string {
        return 'order_bump';
    }

    /**
     * @param array<string,mixed> $period Dashboard period window.
     * @return array<string,mixed>
     */
    public function get_contribution( array $period ): array {
        global $wpdb;

        $from = $this->date( $period['from_utc'] ?? null );
        $to   = $this->date( $period['to_utc'] ?? null );

        if ( '' === $from || '' === $to || ! is_object( $wpdb ) || ! method_exists( $wpdb, 'get_results' ) ) {
            return $this->unavailable( 'period_or_database_unavailable' );
        }

        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT
                    order_id,
                    COALESCE(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.bump_id')), '0') AS object_id,
                    COALESCE(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.currency')), %s) AS currency,
                    MAX(revenue) AS amount,
                    COUNT(*) AS event_count
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE event_type = %s
                   AND order_id > 0
                   AND revenue > 0
                   AND created_at >= %s
                   AND created_at <= %s
                 GROUP BY order_id, object_id, currency",
                \CartLane\Core\Currency::code(),
                'bump_converted',
                $from,
                $to
            ),
            ARRAY_A
        );

        return $this->ready( $this->contributions( is_array( $rows ) ? $rows : [] ) );
    }

    /**
     * @param array<int,array<string,mixed>> $rows
     * @return array<int,array<string,mixed>>
     */
    private function contributions( array $rows ): array {
        $contributions = [];

        foreach ( $rows as $row ) {
            $order_id  = absint( $row['order_id'] ?? 0 );
            $object_id = absint( $row['object_id'] ?? 0 );
            $amount    = round( max( 0, (float) ( $row['amount'] ?? 0 ) ), 2 );

            if ( $order_id <= 0 || $amount <= 0 ) {
                continue;
            }

            $dedupe = 'order_bump:' . $order_id . ':' . $object_id;

            $contributions[] = [
                'key'                => $dedupe,
                'provider'           => $this->get_key(),
                'order_id'           => $order_id,
                'object_id'          => $object_id,
                'amount'             => $amount,
                'currency'           => \CartLane\Core\Currency::code( (string) ( $row['currency'] ?? '' ) ),
                'source'             => 'order_bump_paid_conversion',
                'attribution_method' => 'direct_order_bump_conversion_event',
                'deduplication_key'  => $dedupe,
                'overlap_key'        => 'order:' . $order_id,
                'evidence_count'     => absint( $row['event_count'] ?? 0 ),
            ];
        }

        return $contributions;
    }

    /**
     * @param array<int,array<string,mixed>> $contributions
     * @return array<string,mixed>
     */
    private function ready( array $contributions ): array {
        return [
            'key'                => $this->get_key(),
            'schema_version'     => '1.0',
            'status'             => 'ready',
            'source'             => 'order_bump_paid_conversion',
            'attribution_method' => 'direct_order_bump_conversion_event',
            'coverage'           => 'complete',
            'contributions'      => $contributions,
        ];
    }

    /**
     * @return array<string,mixed>
     */
    private function unavailable( string $reason ): array {
        return [
            'key'                => $this->get_key(),
            'schema_version'     => '1.0',
            'status'             => 'unavailable',
            'reason_code'        => sanitize_key( $reason ),
            'source'             => 'order_bump_paid_conversion',
            'attribution_method' => 'direct_order_bump_conversion_event',
            'coverage'           => 'unavailable',
            'contributions'      => [],
        ];
    }

    private function date( mixed $value ): string {
        $value = is_scalar( $value ) ? trim( (string) $value ) : '';

        return 1 === preg_match( '/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $value ) ? $value : '';
    }
}
