<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

/**
 * Currency compatibility helpers.
 *
 * This is not a currency switcher. It reads WooCommerce's currently active
 * currency context so third-party multi-currency plugins can keep applying
 * their own filters/conversions.
 */
class Currency {

    private const POSITIONS = [ 'left', 'right', 'left_space', 'right_space' ];

    public static function code( ?string $currency = null ): string {
        $code = $currency;

        if ( null === $code || '' === trim( $code ) ) {
            $code = function_exists( 'get_woocommerce_currency' ) ? (string) get_woocommerce_currency() : 'USD';
        }

        $code = strtoupper( sanitize_text_field( (string) $code ) );
        $normalized_code = preg_replace( '/[^A-Z0-9_]/', '', $code );
        $code            = $normalized_code ? $normalized_code : 'USD';

        /**
         * Filters the CartLane currency code used for price display metadata.
         *
         * @param string $code Active WooCommerce currency code.
         */
        return (string) apply_filters( 'cartlane_currency_code', $code );
    }

    public static function symbol( ?string $currency = null ): string {
        $code   = self::code( $currency );
        $symbol = function_exists( 'get_woocommerce_currency_symbol' )
            ? (string) get_woocommerce_currency_symbol( $code )
            : $code;

        /**
         * Filters the CartLane currency symbol used in frontend metadata.
         *
         * @param string $symbol Active currency symbol.
         * @param string $code   Active currency code.
         */
        return (string) apply_filters( 'cartlane_currency_symbol', $symbol, $code );
    }

    public static function position(): string {
        $position = sanitize_key( (string) get_option( 'woocommerce_currency_pos', 'left' ) );

        return in_array( $position, self::POSITIONS, true ) ? $position : 'left';
    }

    public static function decimals(): int {
        $decimals = function_exists( 'wc_get_price_decimals' ) ? (int) wc_get_price_decimals() : 2;

        return max( 0, min( 8, $decimals ) );
    }

    public static function decimal_separator(): string {
        return function_exists( 'wc_get_price_decimal_separator' )
            ? (string) wc_get_price_decimal_separator()
            : '.';
    }

    public static function thousand_separator(): string {
        return function_exists( 'wc_get_price_thousand_separator' )
            ? (string) wc_get_price_thousand_separator()
            : ',';
    }

    public static function meta( ?string $currency = null ): array {
        $code = self::code( $currency );

        return [
            'code'              => $code,
            'symbol'            => self::symbol( $code ),
            'position'          => self::position(),
            'decimals'          => self::decimals(),
            'decimalSeparator'  => self::decimal_separator(),
            'thousandSeparator' => self::thousand_separator(),
        ];
    }

    public static function normalize_amount( float|int|string $amount ): float {
        return round( max( 0, (float) $amount ), self::decimals() );
    }

    public static function format( float|int|string $amount, ?string $currency = null, array $args = [] ): string {
        $code   = self::code( $currency );
        $amount = self::normalize_amount( $amount );
        $args   = array_merge( [ 'currency' => $code ], $args );

        if ( function_exists( 'wc_price' ) ) {
            $formatted = wc_price( $amount, $args );
        } else {
            $formatted = $code . ' ' . number_format( $amount, self::decimals(), self::decimal_separator(), self::thousand_separator() );
        }

        /**
         * Filters the formatted CartLane price HTML.
         *
         * @param string $formatted Formatted price HTML/text.
         * @param float  $amount    Normalized display amount.
         * @param string $code      Active currency code.
         * @param array  $args      wc_price arguments.
         */
        return (string) apply_filters( 'cartlane_formatted_price', $formatted, $amount, $code, $args );
    }

    public static function format_plain( float|int|string $amount, ?string $currency = null, array $args = [] ): string {
        $charset = function_exists( 'get_bloginfo' ) ? (string) \get_bloginfo( 'charset' ) : 'UTF-8';

        return html_entity_decode( wp_strip_all_tags( self::format( $amount, $currency, $args ) ), ENT_QUOTES, $charset );
    }

    public static function product_display_price( \WC_Product $product, float|int|string|null $price = null ): float {
        $raw_price = null === $price && method_exists( $product, 'get_price' )
            ? $product->get_price()
            : $price;

        $raw_price = (float) $raw_price;
        $display   = function_exists( 'wc_get_price_to_display' )
            ? (float) wc_get_price_to_display( $product, [ 'price' => $raw_price ] )
            : $raw_price;

        /**
         * Filters a product display price after WooCommerce display tax/currency filters run.
         *
         * @param float       $display Display amount.
         * @param WC_Product  $product Product object.
         * @param float       $raw_price Raw product price.
         */
        return self::normalize_amount( (float) apply_filters( 'cartlane_product_display_price', $display, $product, $raw_price ) );
    }

    public static function product_regular_display_price( \WC_Product $product ): float {
        $regular_price = method_exists( $product, 'get_regular_price' ) ? $product->get_regular_price() : 0;

        return self::product_display_price( $product, $regular_price );
    }

    public static function order_currency( \WC_Order $order ): string {
        return method_exists( $order, 'get_currency' ) ? self::code( (string) $order->get_currency() ) : self::code();
    }
}
