<?php
namespace CartLane\Modules\OrderBump;

defined( 'ABSPATH' ) || exit;

final class Presentation {
    private const TEMPLATES = [ 'classic', 'minimal', 'highlight' ];
    private const DISPLAY_ORDER = [ 'headline', 'product_summary', 'timer', 'description', 'cta_button' ];

    public static function normalize(
        array $settings,
        string $template = 'classic',
        bool $global_timer_enabled = false,
        int $global_timer_minutes = 15
    ): array {
        $template = self::key( $template );
        if ( ! in_array( $template, self::TEMPLATES, true ) ) {
            $template = 'classic';
        }

        $timer_mode = self::key( $settings['timer_mode'] ?? '' );
        if ( ! in_array( $timer_mode, [ 'off', 'global', 'custom' ], true ) ) {
            $timer_mode = ! empty( $settings['timer_enabled'] ) ? 'custom' : 'off';
        }

        $timer_minutes = 'global' === $timer_mode
            ? self::minutes( $global_timer_minutes, 15 )
            : self::minutes( $settings['timer_minutes'] ?? 10, 10 );
        $timer_behavior = self::key( $settings['timer_expiry_behavior'] ?? 'hide' );
        if ( ! in_array( $timer_behavior, [ 'hide', 'disable', 'badge' ], true ) ) {
            $timer_behavior = 'hide';
        }

        return [
            'template'     => $template,
            'headline'     => self::text( $settings['headline'] ?? self::translated( 'Wait! Special One-Time Offer' ) ),
            'description'  => self::text( $settings['description'] ?? self::translated( 'Add this to your order now!' ) ),
            'ctaText'      => self::text( $settings['cta_text'] ?? self::translated( 'Yes! Add to my order' ) ),
            'badgeText'    => self::text( $settings['badge_text'] ?? self::translated( 'Special Offer' ) ),
            'displayOrder' => self::display_order( $settings['display_order'] ?? [] ),
            'timer'        => [
                'enabled'        => 'custom' === $timer_mode || ( 'global' === $timer_mode && $global_timer_enabled ),
                'mode'           => $timer_mode,
                'minutes'        => $timer_minutes,
                'expiryBehavior' => $timer_behavior,
            ],
        ];
    }

    private static function display_order( $value ): array {
        $incoming = is_array( $value ) ? $value : [];
        $ordered  = [];
        foreach ( $incoming as $item ) {
            $item = self::key( $item );
            if ( in_array( $item, self::DISPLAY_ORDER, true ) && ! in_array( $item, $ordered, true ) ) {
                $ordered[] = $item;
            }
        }
        return array_values( array_merge( $ordered, array_diff( self::DISPLAY_ORDER, $ordered ) ) );
    }

    private static function minutes( $value, int $fallback ): int {
        $minutes = is_numeric( $value ) ? (int) $value : $fallback;
        return max( 1, min( 120, $minutes ) );
    }

    private static function key( $value ): string {
        $value = strtolower( trim( (string) $value ) );
        $sanitized = preg_replace( '/[^a-z0-9_-]/', '', $value );
        return null !== $sanitized ? $sanitized : '';
    }

    private static function text( $value ): string {
        $value = (string) $value;
        if ( function_exists( 'sanitize_text_field' ) ) {
            return sanitize_text_field( $value );
        }
        if ( function_exists( 'wp_strip_all_tags' ) ) {
            return trim( wp_strip_all_tags( $value ) );
        }
        $sanitized = preg_replace( '/<[^>]*>/', '', $value );
        return trim( null !== $sanitized ? $sanitized : '' );
    }

    private static function translated( string $text ): string {
        return function_exists( 'cartlane_i18n_text' ) ? cartlane_i18n_text( $text, 'cartlane' ) : $text;
    }
}
