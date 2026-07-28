<?php
namespace CartLane\Core;

defined( 'ABSPATH' ) || exit;

class Gateway_Adapter_Readiness {

    private const ADAPTERS = [
        'woo_payments'       => [
            'method'     => 'woo_payments',
            'gatewayIds' => [ 'woocommerce_payments' ],
            'tokenKeys'  => [ '_wcpay_customer_id', '_wcpay_payment_method_id', '_wcpay_intent_id', '_stripe_customer_id', '_stripe_source_id', '_stripe_payment_method_id' ],
        ],
        'woocommerce_stripe' => [
            'method'     => 'woocommerce_stripe',
            'gatewayIds' => [ 'stripe' ],
            'tokenKeys'  => [ '_stripe_customer_id', '_stripe_source_id', '_stripe_payment_method_id', '_stripe_intent_id' ],
        ],
        'paypal_payments'    => [
            'method'     => 'paypal_payments',
            'gatewayIds' => [ 'ppcp-gateway', 'paypal', 'paypal_express' ],
            'tokenKeys'  => [ '_ppcp_paypal_order_id', '_ppcp_paypal_vault_id', '_paypal_subscription_id', '_billing_agreement_id', '_paypal_billing_agreement_id' ],
        ],
    ];

    public static function all(): array {
        return [
            'wooPayments'       => self::woo_payments(),
            'woocommerceStripe' => self::woocommerce_stripe(),
            'paypalPayments'    => self::paypal_payments(),
        ];
    }

    public static function woo_payments(): array {
        $gateway = self::gateway_by_ids( [ 'woocommerce_payments' ] );

        return self::payload(
            'woocommerce_payments',
            cartlane_i18n_text( 'WooPayments', 'cartlane' ),
            self::plugin_active( 'woocommerce-payments/woocommerce-payments.php' ),
            $gateway,
            [
                'plugin'  => cartlane_i18n_text( 'WooPayments plugin is active.', 'cartlane' ),
                'gateway' => cartlane_i18n_text( 'WooPayments gateway is enabled.', 'cartlane' ),
                'token'   => cartlane_i18n_text( 'Reusable payment method context must exist on the original order.', 'cartlane' ),
            ],
            self::woo_payments_diagnostics( $gateway )
        );
    }

    public static function woocommerce_stripe(): array {
        $gateway = self::gateway_by_ids( [ 'stripe' ] );

        return self::payload(
            'woocommerce_stripe',
            cartlane_i18n_text( 'WooCommerce Stripe Gateway', 'cartlane' ),
            self::plugin_active( 'woocommerce-gateway-stripe/woocommerce-gateway-stripe.php' ),
            $gateway,
            [
                'plugin'  => cartlane_i18n_text( 'WooCommerce Stripe Gateway plugin is active.', 'cartlane' ),
                'gateway' => cartlane_i18n_text( 'Stripe gateway is enabled.', 'cartlane' ),
                'token'   => cartlane_i18n_text( 'Reusable Stripe customer/payment method must exist on the original order.', 'cartlane' ),
            ],
            self::stripe_diagnostics( $gateway )
        );
    }

    public static function paypal_payments(): array {
        $gateway = self::gateway_by_ids( [ 'ppcp-gateway', 'paypal', 'paypal_express' ] );

        return self::payload(
            'paypal_payments',
            cartlane_i18n_text( 'WooCommerce PayPal Payments', 'cartlane' ),
            self::plugin_active( 'woocommerce-paypal-payments/woocommerce-paypal-payments.php' ),
            $gateway,
            [
                'plugin'  => cartlane_i18n_text( 'WooCommerce PayPal Payments plugin is active.', 'cartlane' ),
                'gateway' => cartlane_i18n_text( 'PayPal gateway is enabled.', 'cartlane' ),
                'token'   => cartlane_i18n_text( 'Billing agreement or reference transaction must exist on the original order.', 'cartlane' ),
            ],
            self::paypal_diagnostics( $gateway )
        );
    }

    public static function for_order( \WC_Order $order, string $adapter = '' ): array {
        $adapter = sanitize_key( $adapter );
        $items   = [
            'wooPayments'       => self::order_payload( $order, self::woo_payments(), self::ADAPTERS['woo_payments'] ),
            'woocommerceStripe' => self::order_payload( $order, self::woocommerce_stripe(), self::ADAPTERS['woocommerce_stripe'] ),
            'paypalPayments'    => self::order_payload( $order, self::paypal_payments(), self::ADAPTERS['paypal_payments'] ),
        ];

        if ( '' === $adapter ) {
            return $items;
        }

        foreach ( $items as $key => $item ) {
            if ( $adapter === sanitize_key( $key ) || $adapter === $item['id'] || $adapter === $item['gatewayId'] || $adapter === $item['adapter'] ) {
                return $item;
            }
        }

        return [
            'id'         => $adapter,
            'adapter'    => $adapter,
            'available'  => false,
            'chargeable' => false,
            'status'     => 'unsupported_adapter',
            'reasons'    => [ cartlane_i18n_text( 'Unsupported gateway adapter.', 'cartlane' ) ],
            'checks'     => [],
            'context'    => self::empty_order_context( $order ),
        ];
    }

    private static function payload( string $id, string $label, bool $plugin_active, ?\WC_Payment_Gateway $gateway, array $messages, array $diagnostics = [] ): array {
        $gateway_enabled = $gateway instanceof \WC_Payment_Gateway && 'yes' === (string) $gateway->enabled;
        $reasons         = [];

        if ( ! $plugin_active ) {
            $reasons[] = cartlane_i18n_text( 'Gateway plugin is inactive.', 'cartlane' );
        }

        if ( ! $gateway_enabled ) {
            $reasons[] = cartlane_i18n_text( 'WooCommerce gateway is not enabled.', 'cartlane' );
        }

        $available = $plugin_active && $gateway_enabled;

        return [
            'id'             => sanitize_key( $id ),
            'label'          => sanitize_text_field( $label ),
            'pluginActive'   => $plugin_active,
            'gatewayEnabled' => $gateway_enabled,
            'gatewayId'      => $gateway instanceof \WC_Payment_Gateway ? sanitize_key( (string) $gateway->id ) : '',
            'available'      => $available,
            'chargeable'     => false,
            'status'         => $available ? 'needs_order_token' : 'unavailable',
            'reasons'        => $available ? [ $messages['token'] ] : $reasons,
            'diagnostics'    => $diagnostics,
            'checks'         => [
                [
                    'id'      => 'plugin',
                    'passed'  => $plugin_active,
                    'message' => $plugin_active ? $messages['plugin'] : cartlane_i18n_text( 'Gateway plugin is inactive.', 'cartlane' ),
                ],
                [
                    'id'      => 'gateway',
                    'passed'  => $gateway_enabled,
                    'message' => $gateway_enabled ? $messages['gateway'] : cartlane_i18n_text( 'WooCommerce gateway is not enabled.', 'cartlane' ),
                ],
                [
                    'id'      => 'order_token',
                    'passed'  => false,
                    'message' => $messages['token'],
                ],
            ],
        ];
    }

    private static function woo_payments_diagnostics( ?\WC_Payment_Gateway $gateway ): array {
        $settings = get_option( 'woocommerce_woocommerce_payments_settings', [] );
        $settings = is_array( $settings ) ? $settings : [];

        return self::diagnostics_payload(
            $gateway,
            [
                'settingsOption'  => 'woocommerce_woocommerce_payments_settings',
                'testMode'        => self::yes_no_flag( $settings['test_mode'] ?? 'no' ),
                'savedCards'      => self::yes_no_flag( $settings['saved_cards'] ?? 'no' ),
                'adapterSurface'  => class_exists( '\WC_Payments' ) && class_exists( '\WC_Payments_API_Client' ),
                'nextAction'      => self::woo_payments_next_action( $gateway, $settings ),
            ]
        );
    }

    private static function stripe_diagnostics( ?\WC_Payment_Gateway $gateway ): array {
        $settings = get_option( 'woocommerce_stripe_settings', [] );
        $settings = is_array( $settings ) ? $settings : [];

        return self::diagnostics_payload(
            $gateway,
            [
                'settingsOption' => 'woocommerce_stripe_settings',
                'testMode'       => self::yes_no_flag( $settings['testmode'] ?? $settings['test_mode'] ?? 'no' ),
                'savedCards'     => self::yes_no_flag( $settings['saved_cards'] ?? 'no' ),
                'adapterSurface' => class_exists( '\WC_Stripe_API' ) || class_exists( '\WC_Stripe' ),
                'nextAction'     => self::stripe_next_action( $gateway, $settings ),
            ]
        );
    }

    private static function paypal_diagnostics( ?\WC_Payment_Gateway $gateway ): array {
        return self::diagnostics_payload(
            $gateway,
            [
                'settingsOption' => 'woocommerce_ppcp-gateway_settings',
                // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- Third-party WooCommerce PayPal Payments hook name.
                'vaulting'       => apply_filters( 'woocommerce_paypal_payments_save_payment_methods_eligible', false ),
                'adapterSurface' => class_exists( '\WooCommerce\PayPalCommerce\PPCP' ),
                'nextAction'     => self::paypal_next_action( $gateway ),
            ]
        );
    }

    private static function diagnostics_payload( ?\WC_Payment_Gateway $gateway, array $extra ): array {
        return array_merge(
            [
                'gatewayClass' => $gateway instanceof \WC_Payment_Gateway ? sanitize_text_field( get_class( $gateway ) ) : '',
            ],
            $extra
        );
    }

    private static function yes_no_flag( mixed $value ): bool {
        return true === $value || 1 === $value || 'yes' === $value || '1' === $value;
    }

    private static function woo_payments_next_action( ?\WC_Payment_Gateway $gateway, array $settings ): string {
        if ( ! self::plugin_active( 'woocommerce-payments/woocommerce-payments.php' ) ) {
            return cartlane_i18n_text( 'Activate WooPayments.', 'cartlane' );
        }

        if ( ! $gateway instanceof \WC_Payment_Gateway || 'yes' !== (string) $gateway->enabled ) {
            return cartlane_i18n_text( 'Enable WooPayments in WooCommerce payment settings.', 'cartlane' );
        }

        if ( ! self::yes_no_flag( $settings['test_mode'] ?? 'no' ) ) {
            return cartlane_i18n_text( 'Enable WooPayments test mode before adapter QA.', 'cartlane' );
        }

        if ( ! self::yes_no_flag( $settings['saved_cards'] ?? 'no' ) ) {
            return cartlane_i18n_text( 'Enable saved cards/tokenization for reusable payment context.', 'cartlane' );
        }

        return cartlane_i18n_text( 'Create a tokenized test order and run order readiness.', 'cartlane' );
    }

    private static function stripe_next_action( ?\WC_Payment_Gateway $gateway, array $settings ): string {
        if ( ! self::plugin_active( 'woocommerce-gateway-stripe/woocommerce-gateway-stripe.php' ) ) {
            return cartlane_i18n_text( 'Install and activate WooCommerce Stripe Gateway.', 'cartlane' );
        }

        if ( ! $gateway instanceof \WC_Payment_Gateway || 'yes' !== (string) $gateway->enabled ) {
            return cartlane_i18n_text( 'Enable Stripe in WooCommerce payment settings.', 'cartlane' );
        }

        if ( ! self::yes_no_flag( $settings['testmode'] ?? $settings['test_mode'] ?? 'no' ) ) {
            return cartlane_i18n_text( 'Enable Stripe test mode before adapter QA.', 'cartlane' );
        }

        if ( ! self::yes_no_flag( $settings['saved_cards'] ?? 'no' ) ) {
            return cartlane_i18n_text( 'Enable saved cards/tokenization for reusable payment context.', 'cartlane' );
        }

        return cartlane_i18n_text( 'Create a tokenized Stripe test order and run order readiness.', 'cartlane' );
    }

    private static function paypal_next_action( ?\WC_Payment_Gateway $gateway ): string {
        if ( ! self::plugin_active( 'woocommerce-paypal-payments/woocommerce-paypal-payments.php' ) ) {
            return cartlane_i18n_text( 'Activate WooCommerce PayPal Payments.', 'cartlane' );
        }

        if ( ! $gateway instanceof \WC_Payment_Gateway || 'yes' !== (string) $gateway->enabled ) {
            return cartlane_i18n_text( 'Enable PayPal Payments in WooCommerce payment settings.', 'cartlane' );
        }

        // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- Third-party WooCommerce PayPal Payments hook name.
        if ( ! apply_filters( 'woocommerce_paypal_payments_save_payment_methods_eligible', false ) ) {
            return cartlane_i18n_text( 'Enable PayPal vaulting/reference transaction support.', 'cartlane' );
        }

        return cartlane_i18n_text( 'Create a vaulted PayPal test order and run order readiness.', 'cartlane' );
    }

    private static function order_payload( \WC_Order $order, array $base, array $adapter_config ): array {
        $payment_method      = sanitize_key( (string) $order->get_payment_method() );
        $gateway_ids         = array_map( 'sanitize_key', (array) $adapter_config['gatewayIds'] );
        $gateway_match       = in_array( $payment_method, $gateway_ids, true );
        $token_context       = self::token_context( $order, $gateway_ids, (array) $adapter_config['tokenKeys'] );
        $available           = ! empty( $base['available'] );
        $has_reusable_method = self::has_reusable_method_for_adapter( (string) $adapter_config['method'], $token_context );
        $has_payment_context = self::has_chargeable_payment_context( (string) $adapter_config['method'], $token_context );
        $chargeable          = $available && $gateway_match && $has_payment_context;
        $reasons             = [];

        if ( ! $available ) {
            $reasons = (array) ( $base['reasons'] ?? [] );
        }

        if ( $available && ! $gateway_match ) {
            $reasons[] = cartlane_i18n_text( 'Original order was paid with a different gateway.', 'cartlane' );
        }

        if ( $available && $gateway_match && ! $has_payment_context ) {
            $reasons[] = cartlane_i18n_text( 'Original order does not expose a reusable payment context.', 'cartlane' );
        }

        $checks = (array) ( $base['checks'] ?? [] );
        foreach ( $checks as $index => $check ) {
            if ( isset( $check['id'] ) && 'order_token' === $check['id'] ) {
                $checks[ $index ]['passed']  = $has_payment_context;
                $checks[ $index ]['message'] = $has_payment_context
                    ? cartlane_i18n_text( 'Reusable payment context was detected on the original order.', 'cartlane' )
                    : (string) $check['message'];
            }
        }

        $checks[] = [
            'id'      => 'payment_method',
            'passed'  => $gateway_match,
            'message' => $gateway_match
                ? cartlane_i18n_text( 'Original order payment method matches this adapter.', 'cartlane' )
                : cartlane_i18n_text( 'Original order payment method does not match this adapter.', 'cartlane' ),
        ];

        $status = 'unavailable';
        if ( $chargeable ) {
            $status = 'chargeable';
        } elseif ( $available ) {
            $status = 'needs_order_context';
        }

        return array_merge(
            $base,
            [
                'adapter'    => sanitize_key( (string) $adapter_config['method'] ),
                'chargeable' => $chargeable,
                'status'     => $status,
                'reasons'    => $chargeable ? [] : $reasons,
                'checks'     => $checks,
                'context'    => [
                    'orderId'                  => absint( $order->get_id() ),
                    'paymentMethod'            => $payment_method,
                    'paymentMethodMatches'     => $gateway_match,
                    'hasCustomer'              => (bool) $token_context['hasCustomer'],
                    'hasReusablePaymentMethod' => $has_reusable_method,
                    'tokenCount'               => absint( $token_context['tokenCount'] ),
                    'metaSignals'              => array_map( 'sanitize_key', (array) $token_context['metaSignals'] ),
                ],
            ]
        );
    }

    private static function has_chargeable_payment_context( string $adapter, array $token_context ): bool {
        $adapter             = sanitize_key( $adapter );
        $has_reusable_method = self::has_reusable_method_for_adapter( $adapter, $token_context );

        if ( 'paypal_payments' === $adapter ) {
            return $has_reusable_method;
        }

        return ! empty( $token_context['hasCustomer'] ) && $has_reusable_method;
    }

    private static function has_reusable_method_for_adapter( string $adapter, array $token_context ): bool {
        $adapter     = sanitize_key( $adapter );
        $meta_signals = array_map( 'sanitize_key', (array) ( $token_context['metaSignals'] ?? [] ) );
        $token_count = absint( $token_context['tokenCount'] ?? 0 );

        if ( 'paypal_payments' === $adapter ) {
            return ! empty( $token_context['hasReusablePaymentMethod'] );
        }

        if ( 'woocommerce_stripe' === $adapter ) {
            return in_array( 'stripe_payment_method_id', $meta_signals, true ) || $token_count > 0;
        }

        if ( 'woo_payments' === $adapter ) {
            return in_array( 'wcpay_payment_method_id', $meta_signals, true )
                || in_array( 'stripe_payment_method_id', $meta_signals, true )
                || $token_count > 0;
        }

        return ! empty( $token_context['hasReusablePaymentMethod'] );
    }

    private static function empty_order_context( \WC_Order $order ): array {
        return [
            'orderId'                  => absint( $order->get_id() ),
            'paymentMethod'            => sanitize_key( (string) $order->get_payment_method() ),
            'paymentMethodMatches'     => false,
            'hasCustomer'              => false,
            'hasReusablePaymentMethod' => false,
            'tokenCount'               => 0,
            'metaSignals'              => [],
        ];
    }

    private static function token_context( \WC_Order $order, array $gateway_ids, array $meta_keys ): array {
        $meta_signals = [];
        $has_customer = false;
        $has_method   = false;

        foreach ( $meta_keys as $meta_key ) {
            $meta_key = sanitize_key( (string) $meta_key );
            $value    = method_exists( $order, 'get_meta' ) ? $order->get_meta( $meta_key, true ) : '';

            if ( '' === (string) $value ) {
                continue;
            }

            $meta_signals[] = ltrim( $meta_key, '_' );

            if ( str_contains( $meta_key, 'customer' ) ) {
                $has_customer = true;
            }

            if ( str_contains( $meta_key, 'payment_method' ) || str_contains( $meta_key, 'source' ) || str_contains( $meta_key, 'vault' ) || str_contains( $meta_key, 'agreement' ) ) {
                $has_method = true;
            }
        }

        $token_count = self::matching_token_count( $order, $gateway_ids );
        if ( $token_count > 0 ) {
            $has_method = true;
        }

        return [
            'hasCustomer'              => $has_customer,
            'hasReusablePaymentMethod' => $has_method,
            'tokenCount'               => $token_count,
            'metaSignals'              => array_values( array_unique( $meta_signals ) ),
        ];
    }

    private static function matching_token_count( \WC_Order $order, array $gateway_ids ): int {
        if ( ! class_exists( '\WC_Payment_Tokens' ) || ! method_exists( '\WC_Payment_Tokens', 'get_order_tokens' ) ) {
            return 0;
        }

        $tokens = \WC_Payment_Tokens::get_order_tokens( absint( $order->get_id() ) );
        if ( ! is_array( $tokens ) ) {
            return 0;
        }

        $count = 0;
        foreach ( $tokens as $token ) {
            if ( ! is_object( $token ) || ! method_exists( $token, 'get_gateway_id' ) ) {
                continue;
            }

            if ( in_array( sanitize_key( (string) $token->get_gateway_id() ), $gateway_ids, true ) ) {
                ++$count;
            }
        }

        return $count;
    }

    private static function gateway_by_ids( array $ids ): ?\WC_Payment_Gateway {
        if ( ! function_exists( 'WC' ) ) {
            return null;
        }

        $woocommerce = WC();
        if ( ! is_object( $woocommerce ) || ! is_callable( [ $woocommerce, 'payment_gateways' ] ) ) {
            return null;
        }

        $gateway_manager = $woocommerce->payment_gateways();
        if ( ! is_object( $gateway_manager ) || ! is_callable( [ $gateway_manager, 'payment_gateways' ] ) ) {
            return null;
        }

        $gateways = $gateway_manager->payment_gateways();
        if ( ! is_array( $gateways ) ) {
            return null;
        }

        foreach ( $ids as $id ) {
            $id = sanitize_key( (string) $id );
            if ( isset( $gateways[ $id ] ) && $gateways[ $id ] instanceof \WC_Payment_Gateway ) {
                return $gateways[ $id ];
            }
        }

        return null;
    }

    private static function plugin_active( string $basename ): bool {
        if ( ! function_exists( 'is_plugin_active' ) ) {
            require_once ABSPATH . 'wp-admin/includes/plugin.php';
        }

        return function_exists( 'is_plugin_active' ) && is_plugin_active( $basename );
    }
}
