<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

/**
 * Keeps abandoned-cart retention long enough for the configured Free sequence.
 */
final class Recovery_Retention {
    private const DAY_MINUTES = 1440;

    public static function configured_days(): int {
        return max( 1, (int) get_option( 'cartlane_abandon_retention_days', 90 ) );
    }

    public static function minimum_sequence_days(): int {
        $delays = [
            max( 0, (int) get_option( 'cartlane_abandon_email_1_delay', 60 ) ),
            max( 0, (int) get_option( 'cartlane_abandon_email_2_delay', 1440 ) ),
            max( 0, (int) get_option( 'cartlane_abandon_email_3_delay', 4320 ) ),
        ];
        $max_delay_minutes = max( $delays );
        $minimum_days      = max( 1, (int) ceil( $max_delay_minutes / self::DAY_MINUTES ) + 1 );

        /**
         * Filters the minimum retention needed by extension recovery sequences.
         *
         * @param int $minimum_days Minimum number of days required by CartLane Free.
         */
        return max( 1, (int) apply_filters( 'cartlane_recovery_minimum_retention_days', $minimum_days ) );
    }

    public static function effective_days(): int {
        return max( self::configured_days(), self::minimum_sequence_days() );
    }
}
