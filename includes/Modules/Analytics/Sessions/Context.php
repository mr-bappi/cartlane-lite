<?php
namespace CartLane\Modules\Analytics\Sessions;

defined( 'ABSPATH' ) || exit;

/**
 * Captures privacy-safe request and cart context for analytics session intelligence.
 */
final class Context {

    private const CART_ITEM_LIMIT = 10;
    private const TEXT_LIMIT      = 120;

    /**
     * Add normalized session context without replacing event-specific metadata.
     */
    public static function enrich_meta( string $event_type, array $meta ): array {
        $context = self::capture( $event_type, $meta );
        if ( [] !== $context ) {
            $meta['session_context'] = $context;
        }

        return $meta;
    }

    /**
     * Capture only fields needed by the investigation UI. Raw user agents and full URLs are never stored.
     */
    private static function capture( string $event_type, array $meta ): array {
        $context = [];
        $device  = self::device_context();
        $page    = self::page_context( $meta );

        if ( [] !== $device ) {
            $context['device'] = $device;
        }

        if ( [] !== $page['page'] ) {
            $context['page'] = $page['page'];
        }

        if ( [] !== $page['acquisition'] ) {
            $context['acquisition'] = $page['acquisition'];
        }

        if ( self::should_capture_cart( $event_type ) ) {
            $cart = self::cart_snapshot();
            if ( [] !== $cart ) {
                $context['cart_snapshot'] = $cart;
            }
        }

        return $context;
    }

    private static function device_context(): array {
        $user_agent = self::server_value( 'HTTP_USER_AGENT', 512 );
        if ( '' === $user_agent ) {
            return [];
        }

        $device_type = 'desktop';
        if ( preg_match( '/bot|crawler|spider|slurp|headless/i', $user_agent ) ) {
            $device_type = 'bot';
        } elseif ( preg_match( '/ipad|tablet|kindle|silk/i', $user_agent ) ) {
            $device_type = 'tablet';
        } elseif ( preg_match( '/mobile|iphone|ipod|android.*mobile|windows phone/i', $user_agent ) ) {
            $device_type = 'mobile';
        }

        $browser = self::browser_from_user_agent( $user_agent );

        return array_filter(
            [
                'type'    => $device_type,
                'browser' => $browser['name'],
                'version' => $browser['version'],
            ],
            static fn( string $value ): bool => '' !== $value
        );
    }

    private static function browser_from_user_agent( string $user_agent ): array {
        $browsers = [
            'Edge'             => [ '/EdgA\/([0-9.]+)/i', '/Edg\/([0-9.]+)/i' ],
            'Opera'            => [ '/OPR\/([0-9.]+)/i' ],
            'Samsung Internet' => [ '/SamsungBrowser\/([0-9.]+)/i' ],
            'Chrome'           => [ '/Chrome\/([0-9.]+)/i', '/CriOS\/([0-9.]+)/i' ],
            'Firefox'          => [ '/Firefox\/([0-9.]+)/i', '/FxiOS\/([0-9.]+)/i' ],
            'Safari'           => [ '/Version\/([0-9.]+).*Safari/i' ],
        ];

        foreach ( $browsers as $name => $patterns ) {
            foreach ( $patterns as $pattern ) {
                if ( preg_match( $pattern, $user_agent, $matches ) ) {
                    return [
                        'name'    => $name,
                        'version' => self::major_version( (string) ( $matches[1] ?? '' ) ),
                    ];
                }
            }
        }

        if ( preg_match( '/MSIE ([0-9.]+)/i', $user_agent, $matches )
            || preg_match( '/Trident\/.*rv:([0-9.]+)/i', $user_agent, $matches ) ) {
            return [
                'name'    => 'Internet Explorer',
                'version' => self::major_version( (string) ( $matches[1] ?? '' ) ),
            ];
        }

        return [ 'name' => cartlane_i18n_text( 'Unknown', 'cartlane' ), 'version' => '' ];
    }

    private static function major_version( string $version ): string {
        $parts = explode( '.', sanitize_text_field( $version ) );
        return substr( (string) ( $parts[0] ?? '' ), 0, 8 );
    }

    /**
     * Return a normalized path and acquisition attribution without query-string PII.
     */
    private static function page_context( array $meta ): array {
        $request_uri = self::server_value( 'REQUEST_URI', 2048 );
        $referrer    = self::server_value( 'HTTP_REFERER', 2048 );
        $explicit    = self::first_text_value( $meta, [ 'page_url', 'page_path', 'current_url' ], 2048 );
        $is_ajax     = function_exists( 'wp_doing_ajax' ) && wp_doing_ajax();

        if ( '' === $explicit && ( $is_ajax || str_contains( $request_uri, '/wp-admin/admin-ajax.php' ) ) && '' !== $referrer ) {
            $explicit = $referrer;
        }

        if ( '' === $explicit ) {
            $explicit = $request_uri;
        }

        $path = self::normalized_path( $explicit );
        if ( '' === $path && '' === $referrer ) {
            return [ 'page' => [], 'acquisition' => [] ];
        }

        $current_host  = self::normalize_host( self::server_value( 'HTTP_HOST', 255 ) );
        $referrer_host = self::normalize_host( self::url_host( $referrer ) );
        $page           = [];

        if ( '' !== $path ) {
            $page['path'] = $path;
        }

        if ( '' !== $referrer_host && $referrer_host !== $current_host ) {
            $page['referrer_host'] = $referrer_host;
        }

        return [
            'page'        => $page,
            'acquisition' => self::acquisition_context( $explicit, $referrer_host, $current_host ),
        ];
    }

    private static function acquisition_context( string $current_url, string $referrer_host, string $current_host ): array {
        $query = [];
        $raw   = wp_parse_url( $current_url, PHP_URL_QUERY );
        if ( is_string( $raw ) && '' !== $raw ) {
            parse_str( $raw, $query );
        }

        $source   = self::query_value( $query, 'utm_source' );
        $medium   = self::query_value( $query, 'utm_medium' );
        $campaign = self::query_value( $query, 'utm_campaign' );

        if ( '' === $source && isset( $query['gclid'] ) ) {
            $source = 'google';
            $medium = '' !== $medium ? $medium : 'cpc';
        } elseif ( '' === $source && isset( $query['fbclid'] ) ) {
            $source = 'facebook';
            $medium = '' !== $medium ? $medium : 'social';
        }

        if ( '' === $source && '' !== $referrer_host && $referrer_host !== $current_host ) {
            $source = self::source_from_host( $referrer_host );
            $medium = '' !== $medium ? $medium : self::medium_from_host( $referrer_host );
        }

        if ( '' === $source && '' !== $current_url ) {
            $source = '' !== $referrer_host && $referrer_host === $current_host ? 'internal' : 'direct';
            $medium = '' !== $medium ? $medium : 'none';
        }

        return array_filter(
            [
                'source'        => self::bounded_text( $source ),
                'medium'        => self::bounded_text( $medium ),
                'campaign'      => self::bounded_text( $campaign ),
                'referrer_host' => $referrer_host !== $current_host ? self::bounded_text( $referrer_host ) : '',
            ],
            static fn( string $value ): bool => '' !== $value
        );
    }

    private static function source_from_host( string $host ): string {
        $known_sources = [
            'google.'       => 'google',
            'bing.'         => 'bing',
            'yahoo.'        => 'yahoo',
            'duckduckgo.'   => 'duckduckgo',
            'facebook.'     => 'facebook',
            'instagram.'    => 'instagram',
            'linkedin.'     => 'linkedin',
            'pinterest.'    => 'pinterest',
            'youtube.'      => 'youtube',
            't.co'          => 'x',
        ];

        foreach ( $known_sources as $needle => $source ) {
            if ( str_contains( $host, $needle ) ) {
                return $source;
            }
        }

        return $host;
    }

    private static function medium_from_host( string $host ): string {
        if ( preg_match( '/google\.|bing\.|yahoo\.|duckduckgo\./', $host ) ) {
            return 'organic';
        }

        if ( preg_match( '/facebook\.|instagram\.|linkedin\.|pinterest\.|youtube\.|^t\.co$/', $host ) ) {
            return 'social';
        }

        return 'referral';
    }

    private static function should_capture_cart( string $event_type ): bool {
        $event_type = sanitize_key( $event_type );
        if ( in_array( $event_type, [ 'add_to_cart', 'checkout_view', 'order_placed', 'order_completed', 'cart_recovered' ], true ) ) {
            return true;
        }

        return str_contains( $event_type, 'accepted' )
            || str_contains( $event_type, 'converted' )
            || str_contains( $event_type, 'addon' );
    }

    private static function cart_snapshot(): array {
        if ( ! function_exists( 'WC' ) || ! WC() || ! isset( WC()->cart ) || ! is_object( WC()->cart ) ) {
            return [];
        }

        $cart       = WC()->cart;
        $cart_items = method_exists( $cart, 'get_cart' ) ? $cart->get_cart() : [];
        $items      = [];

        foreach ( is_array( $cart_items ) ? $cart_items : [] as $cart_item ) {
            if ( count( $items ) >= self::CART_ITEM_LIMIT || ! is_array( $cart_item ) ) {
                break;
            }

            $product = $cart_item['data'] ?? null;
            $name    = is_object( $product ) && is_callable( [ $product, 'get_name' ] )
                ? self::bounded_text( (string) $product->get_name() )
                : '';

            $items[] = [
                'product_id'   => absint( $cart_item['product_id'] ?? 0 ),
                'variation_id' => absint( $cart_item['variation_id'] ?? 0 ),
                'name'         => $name,
                'quantity'     => max( 0, absint( $cart_item['quantity'] ?? 0 ) ),
                'line_total'   => max( 0, (float) ( $cart_item['line_total'] ?? 0 ) ),
            ];
        }

        $totals = method_exists( $cart, 'get_totals' ) ? $cart->get_totals() : [];
        $count  = method_exists( $cart, 'get_cart_contents_count' )
            ? absint( $cart->get_cart_contents_count() )
            : array_sum( array_column( $items, 'quantity' ) );
        $subtotal = method_exists( $cart, 'get_subtotal' ) ? (float) $cart->get_subtotal() : (float) ( $totals['subtotal'] ?? 0 );
        $total    = (float) ( $totals['total'] ?? $subtotal );
        $currency = function_exists( 'get_woocommerce_currency' ) ? get_woocommerce_currency() : '';

        if ( 0 === $count && [] === $items ) {
            return [];
        }

        return [
            'item_count' => $count,
            'subtotal'   => max( 0, $subtotal ),
            'total'      => max( 0, $total ),
            'currency'   => sanitize_text_field( (string) $currency ),
            'items'      => $items,
            'truncated'  => is_array( $cart_items ) && count( $cart_items ) > self::CART_ITEM_LIMIT,
        ];
    }

    private static function first_text_value( array $values, array $keys, int $limit ): string {
        foreach ( $keys as $key ) {
            if ( isset( $values[ $key ] ) && is_scalar( $values[ $key ] ) ) {
                $value = sanitize_text_field( (string) $values[ $key ] );
                if ( '' !== $value ) {
                    return substr( $value, 0, $limit );
                }
            }
        }

        return '';
    }

    private static function query_value( array $query, string $key ): string {
        if ( ! isset( $query[ $key ] ) || ! is_scalar( $query[ $key ] ) ) {
            return '';
        }

        return self::bounded_text( (string) $query[ $key ] );
    }

    private static function normalized_path( string $value ): string {
        if ( '' === $value ) {
            return '';
        }

        $path = wp_parse_url( $value, PHP_URL_PATH );
        if ( ! is_string( $path ) || '' === $path ) {
            $path = str_starts_with( $value, '/' ) ? strtok( $value, '?' ) : '';
        }

        $path = sanitize_text_field( (string) $path );
        if ( '' === $path ) {
            return '';
        }

        return substr( '/' . ltrim( $path, '/' ), 0, 512 );
    }

    private static function url_host( string $url ): string {
        $host = wp_parse_url( $url, PHP_URL_HOST );
        return is_string( $host ) ? $host : '';
    }

    private static function normalize_host( string $host ): string {
        $host = strtolower( preg_replace( '/:\d+$/', '', trim( $host ) ) ?? '' );
        return str_starts_with( $host, 'www.' ) ? substr( $host, 4 ) : $host;
    }

    private static function bounded_text( string $value ): string {
        return substr( sanitize_text_field( $value ), 0, self::TEXT_LIMIT );
    }

    private static function server_value( string $key, int $limit ): string {
        if ( ! isset( $_SERVER[ $key ] ) || ! is_scalar( $_SERVER[ $key ] ) ) {
            return '';
        }

        // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- The dynamic server value is unslashed and sanitized immediately below.
        $value = wp_unslash( (string) $_SERVER[ $key ] );

        return substr( sanitize_text_field( $value ), 0, $limit );
    }
}
