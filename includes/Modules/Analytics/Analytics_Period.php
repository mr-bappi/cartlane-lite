<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Builds site-timezone-aware current and previous equal comparison windows.
 */
final class Analytics_Period {

    private const MAX_DAYS = 365;

    private \DateTimeZone $timezone;

    private \DateTimeImmutable $now;

    public function __construct( ?\DateTimeZone $timezone = null, ?\DateTimeImmutable $now = null ) {
        $this->timezone = $timezone ?? ( function_exists( 'wp_timezone' ) ? wp_timezone() : new \DateTimeZone( 'UTC' ) );
        $this->now      = ( $now ?? new \DateTimeImmutable( 'now', $this->timezone ) )->setTimezone( $this->timezone );
    }

    /**
     * @return array<string,mixed>
     */
    public function for_days( int $days ): array {
        $days = min( self::MAX_DAYS, max( 1, $days ) );

        $current_end   = $this->now;
        $current_start = $current_end->setTime( 0, 0, 0 )->modify( '-' . ( $days - 1 ) . ' days' );
        $previous_end  = $current_end->modify( '-' . $days . ' days' );
        $previous_start = $current_start->modify( '-' . $days . ' days' );

        return [
            'type'     => 'previous_equal_period',
            'days'     => $days,
            'timezone' => $this->timezone->getName(),
            'current'  => $this->window( $current_start, $current_end ),
            'previous' => $this->window( $previous_start, $previous_end ),
        ];
    }

    /**
     * @return array<string,string>
     */
    private function window( \DateTimeImmutable $from, \DateTimeImmutable $to ): array {
        $utc = new \DateTimeZone( 'UTC' );

        return [
            'from'     => $from->format( DATE_ATOM ),
            'to'       => $to->format( DATE_ATOM ),
            'from_utc' => $from->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
            'to_utc'   => $to->setTimezone( $utc )->format( 'Y-m-d H:i:s' ),
        ];
    }
}
