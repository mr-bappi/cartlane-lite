<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

/**
 * Carries a verified recovery click from WooCommerce session state to order metadata.
 */
final class Recovery_Context {

    public const ORDER_META_CART_ID            = '_cartlane_recovery_cart_id';
    public const ORDER_META_TOKEN_VERSION      = '_cartlane_recovery_token_version';
    public const ORDER_META_EMAIL_STEP         = '_cartlane_recovery_email_step';
    public const ORDER_META_CLICKED_AT         = '_cartlane_recovery_clicked_at';
    public const ORDER_META_ATTRIBUTION_SOURCE = '_cartlane_recovery_attribution_source';
    public const ORDER_META_RECORDED            = '_cartlane_recovery_attribution_recorded';

    public const SOURCE_EXACT  = 'exact_recovery_context';
    public const SOURCE_LEGACY = 'legacy_email_fallback';

    private const WC_SESSION_KEY = 'cartlane_recovery_context_v1';
    private const CONTEXT_VERSION = 1;
    private const CONTEXT_TTL = 86400;

    public function store( object $cart, int $token_version, int $email_step, string $clicked_at ): bool {
        $session = $this->wc_session();
        $cart_id = absint( $cart->id ?? 0 );
        $clicked_at = $this->normalize_mysql_datetime( $clicked_at );

        if ( ! $session || $cart_id <= 0 || '' === $clicked_at ) {
            return false;
        }

        $cart_expiry = $this->timestamp( (string) ( $cart->expires_at ?? '' ) );
        $expires_at  = min(
            $cart_expiry > time() ? $cart_expiry : time() + self::CONTEXT_TTL,
            time() + self::CONTEXT_TTL
        );

        $session->set(
            self::WC_SESSION_KEY,
            [
                'context_version' => self::CONTEXT_VERSION,
                'cart_id'         => $cart_id,
                'token_version'   => max( 0, $token_version ),
                'email_step'      => $this->normalize_email_step( $email_step ),
                'clicked_at'      => $clicked_at,
                'expires_at'      => $expires_at,
            ]
        );

        return true;
    }

    public function persist_to_order( \WC_Order $order, bool $save_meta = false ): bool {
        if ( ! $this->is_checkout_order( $order ) ) {
            return false;
        }

        if ( absint( $order->get_meta( self::ORDER_META_CART_ID, true ) ) > 0 ) {
            $this->clear();
            return true;
        }

        $context = $this->active_context();
        if ( empty( $context ) || ! $this->validate_context( $context ) ) {
            $this->clear();
            return false;
        }

        $metadata = [
            self::ORDER_META_CART_ID            => $context['cart_id'],
            self::ORDER_META_TOKEN_VERSION      => $context['token_version'],
            self::ORDER_META_EMAIL_STEP         => $context['email_step'],
            self::ORDER_META_CLICKED_AT         => $context['clicked_at'],
            self::ORDER_META_ATTRIBUTION_SOURCE => self::SOURCE_EXACT,
        ];
        $dirty = false;

        foreach ( $metadata as $key => $value ) {
            if ( (string) $value === (string) $order->get_meta( $key, true ) ) {
                continue;
            }

            $order->update_meta_data( $key, $value );
            $dirty = true;
        }

        if ( $dirty && $save_meta ) {
            $this->save_order_meta( $order );
        }

        $this->clear();
        return true;
    }

    /**
     * @return array{cart_id:int,token_version:int,email_step:int,clicked_at:string,attribution_source:string,recorded:bool}
     */
    public function from_order( \WC_Order $order ): array {
        $source = sanitize_key( (string) $order->get_meta( self::ORDER_META_ATTRIBUTION_SOURCE, true ) );
        if ( ! in_array( $source, [ self::SOURCE_EXACT, self::SOURCE_LEGACY ], true ) ) {
            $source = '';
        }

        return [
            'cart_id'            => absint( $order->get_meta( self::ORDER_META_CART_ID, true ) ),
            'token_version'      => max( 0, (int) $order->get_meta( self::ORDER_META_TOKEN_VERSION, true ) ),
            'email_step'         => $this->normalize_email_step( (int) $order->get_meta( self::ORDER_META_EMAIL_STEP, true ) ),
            'clicked_at'         => $this->normalize_mysql_datetime( (string) $order->get_meta( self::ORDER_META_CLICKED_AT, true ) ),
            'attribution_source' => $source,
            'recorded'           => 'yes' === (string) $order->get_meta( self::ORDER_META_RECORDED, true ),
        ];
    }

    public function mark_recorded( \WC_Order $order, array $context ): void {
        $metadata = [
            self::ORDER_META_CART_ID            => absint( $context['cart_id'] ?? 0 ),
            self::ORDER_META_TOKEN_VERSION      => max( 0, (int) ( $context['token_version'] ?? 0 ) ),
            self::ORDER_META_EMAIL_STEP         => $this->normalize_email_step( (int) ( $context['email_step'] ?? 0 ) ),
            self::ORDER_META_CLICKED_AT         => $this->normalize_mysql_datetime( (string) ( $context['clicked_at'] ?? '' ) ),
            self::ORDER_META_ATTRIBUTION_SOURCE => $this->normalize_source( (string) ( $context['attribution_source'] ?? '' ) ),
            self::ORDER_META_RECORDED            => 'yes',
        ];

        foreach ( $metadata as $key => $value ) {
            $order->update_meta_data( $key, $value );
        }

        $this->save_order_meta( $order );
        $this->clear();
    }

    public function clear(): void {
        $session = $this->wc_session();
        if ( $session ) {
            $session->set( self::WC_SESSION_KEY, null );
        }
    }

    /**
     * @return array{cart_id:int,token_version:int,email_step:int,clicked_at:string,expires_at:int}|array{}
     */
    private function active_context(): array {
        $session = $this->wc_session();
        if ( ! $session ) {
            return [];
        }

        $raw = $session->get( self::WC_SESSION_KEY );
        if ( ! is_array( $raw ) || self::CONTEXT_VERSION !== absint( $raw['context_version'] ?? 0 ) ) {
            return [];
        }

        $context = [
            'cart_id'       => absint( $raw['cart_id'] ?? 0 ),
            'token_version' => max( 0, (int) ( $raw['token_version'] ?? 0 ) ),
            'email_step'    => $this->normalize_email_step( (int) ( $raw['email_step'] ?? 0 ) ),
            'clicked_at'    => $this->normalize_mysql_datetime( (string) ( $raw['clicked_at'] ?? '' ) ),
            'expires_at'    => absint( $raw['expires_at'] ?? 0 ),
        ];

        if ( $context['cart_id'] <= 0 || '' === $context['clicked_at'] || $context['expires_at'] <= time() ) {
            return [];
        }

        return $context;
    }

    private function validate_context( array $context ): bool {
        global $wpdb;

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching -- Recovery context is validated against one exact internal cart row.
        $cart = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT id, status, recovered_at, recovery_token_version, recovery_clicked_at, recovery_email_step, expires_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE id = %d
                 LIMIT 1",
                $context['cart_id']
            )
        );

        if ( ! is_object( $cart ) || ! empty( $cart->recovered_at ) ) {
            return false;
        }

        if ( ! in_array( sanitize_key( (string) $cart->status ), [ 'active', 'abandoned' ], true ) ) {
            return false;
        }

        if ( $this->normalize_mysql_datetime( (string) $cart->recovery_clicked_at ) !== $context['clicked_at'] ) {
            return false;
        }

        if ( $this->normalize_email_step( (int) $cart->recovery_email_step ) !== $context['email_step'] ) {
            return false;
        }

        if ( $context['token_version'] > 0
            && absint( $cart->recovery_token_version ?? 0 ) !== $context['token_version'] ) {
            return false;
        }

        $cart_expiry = $this->timestamp( (string) ( $cart->expires_at ?? '' ) );
        return 0 === $cart_expiry || $cart_expiry >= time();
    }

    private function is_checkout_order( \WC_Order $order ): bool {
        if ( ! method_exists( $order, 'get_created_via' ) ) {
            return true;
        }

        return in_array(
            sanitize_key( (string) $order->get_created_via() ),
            [ 'checkout', 'store-api' ],
            true
        );
    }

    private function save_order_meta( \WC_Order $order ): void {
        if ( method_exists( $order, 'save_meta_data' ) ) {
            $order->save_meta_data();
            return;
        }

        $order->save();
    }

    private function normalize_source( string $source ): string {
        $source = sanitize_key( $source );
        return in_array( $source, [ self::SOURCE_EXACT, self::SOURCE_LEGACY ], true )
            ? $source
            : self::SOURCE_LEGACY;
    }

    private function normalize_email_step( int $email_step ): int {
        return $email_step >= 1 && $email_step <= Recovery_Sequence_Registry::MAX_STEPS ? $email_step : 0;
    }

    private function normalize_mysql_datetime( string $value ): string {
        $value = sanitize_text_field( $value );
        return 1 === preg_match( '/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $value ) ? $value : '';
    }

    private function timestamp( string $value ): int {
        $value = $this->normalize_mysql_datetime( $value );
        if ( '' === $value ) {
            return 0;
        }

        $timestamp = strtotime( $value . ' UTC' );
        return false === $timestamp ? 0 : $timestamp;
    }

    private function wc_session(): ?object {
        if ( ! function_exists( 'WC' ) || ! WC() || ! WC()->session ) {
            return null;
        }

        $session = WC()->session;
        return method_exists( $session, 'get' ) && method_exists( $session, 'set' )
            ? $session
            : null;
    }
}
