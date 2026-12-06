<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

final class Email_Theme {

    private const DEFAULT_BRAND_COLOR = '#B85C28';
    private const SAFE_LINK_COLOR = '#315640';
    private const DARK_TEXT_COLOR = '#1D2A23';
    private const LIGHT_TEXT_COLOR = '#FFFFFF';
    private const MINIMUM_TEXT_CONTRAST = 4.5;

    public function resolve( array $overrides = [] ): array {
        $brand_color = $this->sanitize_hex(
            (string) ( $overrides['brand_color'] ?? get_option( 'cartlane_abandon_brand_color', self::DEFAULT_BRAND_COLOR ) )
        );
        $cta_text = $this->best_text_color( $brand_color );
        $cta_background = $brand_color;

        if ( $this->contrast_ratio( $cta_background, $cta_text ) < self::MINIMUM_TEXT_CONTRAST ) {
            $cta_background = self::SAFE_LINK_COLOR;
            $cta_text       = self::LIGHT_TEXT_COLOR;
        }

        $link_color = $this->contrast_ratio( $brand_color, self::LIGHT_TEXT_COLOR ) >= self::MINIMUM_TEXT_CONTRAST
            ? $brand_color
            : self::SAFE_LINK_COLOR;

        $store_name = sanitize_text_field(
            (string) ( $overrides['store_name'] ?? get_bloginfo( 'name' ) )
        );
        if ( '' === $store_name ) {
            $store_name = cartlane_i18n_text( 'Your store', 'cartlane' );
        }

        $store_url = esc_url_raw(
            (string) ( $overrides['store_url'] ?? get_option( 'cartlane_abandon_store_url', home_url( '/' ) ) )
        );
        if ( '' === $store_url ) {
            $store_url = home_url( '/' );
        }

        $logo_url = $this->public_asset_url(
            (string) ( $overrides['logo_url'] ?? get_option( 'cartlane_abandon_logo_url', get_site_icon_url( 96 ) ) )
        );

        $from_name = sanitize_text_field(
            (string) ( $overrides['from_name'] ?? get_option( 'cartlane_abandon_email_from_name', $store_name ) )
        );
        if ( '' === $from_name ) {
            $from_name = $store_name;
        }

        $from_email = sanitize_email(
            (string) ( $overrides['from_email'] ?? get_option( 'cartlane_abandon_email_from_email', get_option( 'admin_email' ) ) )
        );
        if ( ! is_email( $from_email ) ) {
            $from_email = sanitize_email( (string) get_option( 'admin_email' ) );
        }

        $reply_to = sanitize_email(
            (string) ( $overrides['reply_to'] ?? get_option( 'cartlane_abandon_reply_to_email', '' ) )
        );
        if ( ! is_email( $reply_to ) ) {
            $reply_to = '';
        }

        return [
            'brand_color'   => $brand_color,
            'cta_background' => $cta_background,
            'cta_text'      => $cta_text,
            'link_color'    => $link_color,
            'store_name'    => $store_name,
            'store_url'     => $store_url,
            'logo_url'      => $logo_url,
            'from_name'     => $from_name,
            'from_email'    => $from_email,
            'reply_to'      => $reply_to,
            'page_background' => '#F3F5F1',
            'card_background' => '#FFFFFF',
            'header_background' => '#F8FBF5',
            'soft_background' => '#FFF7ED',
            'border_color'  => '#D9E2D8',
            'text_color'    => '#26352D',
            'muted_color'   => '#66756B',
        ];
    }

    public function contrast_ratio( string $first, string $second ): float {
        $first_luminance  = $this->relative_luminance( $this->sanitize_hex( $first ) );
        $second_luminance = $this->relative_luminance( $this->sanitize_hex( $second ) );
        $lighter          = max( $first_luminance, $second_luminance );
        $darker           = min( $first_luminance, $second_luminance );

        return ( $lighter + 0.05 ) / ( $darker + 0.05 );
    }

    private function best_text_color( string $background ): string {
        $light_ratio = $this->contrast_ratio( $background, self::LIGHT_TEXT_COLOR );
        $dark_ratio  = $this->contrast_ratio( $background, self::DARK_TEXT_COLOR );

        return $light_ratio >= $dark_ratio ? self::LIGHT_TEXT_COLOR : self::DARK_TEXT_COLOR;
    }

    private function sanitize_hex( string $color ): string {
        $color = strtoupper( trim( $color ) );

        return preg_match( '/^#[0-9A-F]{6}$/', $color ) ? $color : self::DEFAULT_BRAND_COLOR;
    }

    private function public_asset_url( string $url ): string {
        $url = esc_url_raw( trim( $url ) );
        if ( '' === $url ) {
            return '';
        }

        $host = strtolower( (string) wp_parse_url( $url, PHP_URL_HOST ) );
        if ( '' === $host || 'localhost' === $host || str_ends_with( $host, '.local' ) || str_ends_with( $host, '.test' ) ) {
            return '';
        }

        $ip = filter_var( $host, FILTER_VALIDATE_IP );
        if ( false !== $ip && false === filter_var( $ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE ) ) {
            return '';
        }

        return $url;
    }

    private function relative_luminance( string $color ): float {
        $red   = hexdec( substr( $color, 1, 2 ) ) / 255;
        $green = hexdec( substr( $color, 3, 2 ) ) / 255;
        $blue  = hexdec( substr( $color, 5, 2 ) ) / 255;

        $channels = array_map(
            static function( float $channel ): float {
                return $channel <= 0.03928
                    ? $channel / 12.92
                    : ( ( $channel + 0.055 ) / 1.055 ) ** 2.4;
            },
            [ $red, $green, $blue ]
        );

        return ( 0.2126 * $channels[0] ) + ( 0.7152 * $channels[1] ) + ( 0.0722 * $channels[2] );
    }
}
