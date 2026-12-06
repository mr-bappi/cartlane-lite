<?php
namespace CartLane\Core;

use DateTimeImmutable;
use DateTimeZone;
use Throwable;

defined( 'ABSPATH' ) || exit;

final class Store_Time {
    private const INPUT_FORMAT = 'Y-m-d\\TH:i';

    public static function site_input_to_utc_iso( mixed $value ): string {
        $date = self::parse_site_value( $value );
        return $date ? $date->setTimezone( self::utc_timezone() )->format( 'Y-m-d\\TH:i:s\\Z' ) : '';
    }

    public static function site_input_to_utc_mysql( mixed $value ): ?string {
        $source = trim( (string) $value );
        if ( '' === $source ) {
            return null;
        }

        $date = self::parse_site_value( $source );
        return $date ? $date->setTimezone( self::utc_timezone() )->format( 'Y-m-d H:i:s' ) : null;
    }

    public static function schedule_timestamp( mixed $value ): ?int {
        $source = trim( (string) $value );
        if ( '' === $source ) {
            return null;
        }

        $date = self::has_explicit_timezone( $source )
            ? self::parse_value( $source, self::utc_timezone() )
            : self::parse_value( $source, self::site_timezone() );

        return $date ? $date->getTimestamp() : null;
    }

    public static function schedule_to_site_input( mixed $value ): string {
        $source = trim( (string) $value );
        if ( '' === $source ) {
            return '';
        }

        if ( ! self::has_explicit_timezone( $source ) ) {
            $legacy = self::parse_value( $source, self::site_timezone() );
            return $legacy ? $legacy->format( self::INPUT_FORMAT ) : '';
        }

        $date = self::parse_value( $source, self::utc_timezone() );
        return $date ? $date->setTimezone( self::site_timezone() )->format( self::INPUT_FORMAT ) : '';
    }

    public static function utc_mysql_to_site_input( mixed $value ): string {
        $source = trim( (string) $value );
        if ( '' === $source ) {
            return '';
        }

        $date = self::parse_value( $source, self::utc_timezone() );
        return $date ? $date->setTimezone( self::site_timezone() )->format( self::INPUT_FORMAT ) : '';
    }

    private static function parse_site_value( mixed $value ): ?DateTimeImmutable {
        $source = trim( (string) $value );
        if ( '' === $source ) {
            return null;
        }

        return self::has_explicit_timezone( $source )
            ? self::parse_value( $source, self::utc_timezone() )
            : self::parse_value( $source, self::site_timezone() );
    }

    private static function parse_value( string $value, DateTimeZone $timezone ): ?DateTimeImmutable {
        try {
            return new DateTimeImmutable( $value, $timezone );
        } catch ( Throwable ) {
            return null;
        }
    }

    private static function has_explicit_timezone( string $value ): bool {
        return 1 === preg_match( '/(Z|[+-]\\d{2}:?\\d{2})$/i', $value );
    }

    private static function site_timezone(): DateTimeZone {
        if ( function_exists( 'wp_timezone' ) ) {
            $timezone = wp_timezone();
            if ( $timezone instanceof DateTimeZone ) {
                return $timezone;
            }
        }

        return self::utc_timezone();
    }

    private static function utc_timezone(): DateTimeZone {
        static $timezone = null;
        if ( ! $timezone instanceof DateTimeZone ) {
            $timezone = new DateTimeZone( 'UTC' );
        }
        return $timezone;
    }

    private function __construct() {}
}
