<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

class Email_Recovery {

    private Email_Theme $theme;
    private Email_Renderer $renderer;
    private Recovery_Coupon_Registry $coupon_registry;

    public function __construct(
        ?Email_Theme $theme = null,
        ?Email_Renderer $renderer = null,
        ?Recovery_Coupon_Registry $coupon_registry = null
    ) {
        $this->theme           = $theme ?? new Email_Theme();
        $this->renderer        = $renderer ?? new Email_Renderer();
        $this->coupon_registry = $coupon_registry ?? Recovery_Coupon_Registry::instance();
    }

    public function send_email( object $cart, int $email_number ): bool {
        if ( empty( $cart->email ) || ! is_email( $cart->email ) ) {
            return false;
        }

        $email = $this->build_email( $cart, $email_number );
        if ( empty( $email ) ) {
            cartlane_log( 'CartLane: Recovery email coupon resolution failed.', 'error' );
            return false;
        }

        $theme   = $email['theme'];
        $headers = [
            'Content-Type: text/html; charset=UTF-8',
            sprintf( 'From: %s <%s>', $theme['from_name'], $theme['from_email'] ),
        ];

        if ( '' !== $theme['reply_to'] ) {
            $headers[] = sprintf( 'Reply-To: %s', $theme['reply_to'] );
        }

        $sent = wp_mail(
            $cart->email,
            $email['subject'],
            $email['html'],
            $headers
        );

        if ( ! $sent ) {
            cartlane_log( 'CartLane: Failed to send abandoned cart email.', 'error' );
        }

        if ( $sent ) {
            \CartLane\Modules\Analytics\Core\Recorder::record(
                'abandon_email_sent',
                [
                    'cart_id'      => absint( $cart->id ),
                    'email_number' => max( 1, $email_number ),
                ]
            );
        }

        return $sent;
    }

    public function send_test_email( string $email, int $email_number = 1 ): bool {
        return $this->send_email( $this->build_preview_cart( $email ), $email_number );
    }

    public function render_preview( int $email_number = 1 ): array {
        $email_number = max( 1, min( Recovery_Sequence_Registry::MAX_STEPS, $email_number ) );
        $email        = $this->build_email( $this->build_preview_cart( 'preview@example.com' ), $email_number );

        return [
            'email_number' => $email_number,
            'subject'      => $email['subject'],
            'html'         => $email['html'],
            'from_name'    => $email['theme']['from_name'],
            'diagnostics'  => $this->get_preview_diagnostics( $email_number ),
        ];
    }

    public function render_sequence_preview( array $step ): array {
        $position = max( 1, min( Recovery_Sequence_Registry::MAX_STEPS, absint( $step['position'] ?? 1 ) ) );
        $cart     = $this->build_preview_cart( 'preview@example.com' );
        $cart->recovery_sequence_step = $step + [ 'position' => $position ];
        $email = $this->build_email( $cart, $position );

        return [
            'email_number' => $position,
            'subject'      => $email['subject'],
            'html'         => $email['html'],
            'from_name'    => $email['theme']['from_name'],
            'diagnostics'  => $this->get_sequence_diagnostics( $step ),
        ];
    }

    private function build_email( object $cart, int $email_number ): array {
        $email_number = max( 1, min( Recovery_Sequence_Registry::MAX_STEPS, $email_number ) );
        $step         = is_array( $cart->recovery_sequence_step ?? null ) ? $cart->recovery_sequence_step : [];
        $theme        = $this->theme->resolve();
        $subject      = $this->get_subject( $email_number, $cart, $step );
        $context      = $this->build_render_context( $cart, $email_number, $subject, $theme, $step );
        if ( is_wp_error( $context ) ) {
            return [];
        }

        return [
            'subject' => $subject,
            'html'    => $this->renderer->render( $email_number, $context ),
            'theme'   => $theme,
        ];
    }

    private function build_render_context( object $cart, int $email_number, string $subject, array $theme, array $step = [] ): array|\WP_Error {
        $recovery_token    = (string) ( $cart->recovery_url_token ?? $cart->recovery_token ?? '' );
        $unsubscribe_token = (string) ( $cart->unsubscribe_url_token ?? $cart->recovery_token ?? '' );
        $recovery_args     = [
            'cartlane_recover' => $recovery_token,
        ];
        $recovery_step     = absint( $cart->recovery_url_email_step ?? 0 );
        $step_signature    = sanitize_text_field( (string) ( $cart->recovery_url_step_signature ?? '' ) );

        if ( $recovery_step > 0 && '' !== $step_signature ) {
            $recovery_args['cartlane_recovery_step']     = $recovery_step;
            $recovery_args['cartlane_recovery_step_sig'] = $step_signature;
        }

        $unsubscribe_url = add_query_arg(
            [
                'cartlane_unsubscribe' => $unsubscribe_token,
            ],
            home_url( '/' )
        );
        $coupon      = $this->coupon_registry->resolve( $cart, $step + [ 'position' => $email_number ] );
        $coupon_code = sanitize_text_field( (string) ( $coupon['code'] ?? '' ) );
        if ( ! empty( $coupon['required'] ) && '' === $coupon_code ) {
            return new \WP_Error(
                sanitize_key( (string) ( $coupon['error'] ?? 'cartlane_recovery_coupon_unavailable' ) ),
                cartlane_i18n_text( 'A required recovery coupon could not be prepared.', 'cartlane' )
            );
        }

        if ( '' !== $coupon_code ) {
            $coupon_email_step = $recovery_step > 0 ? $recovery_step : $email_number;
            $coupon_signature  = ( new Recovery_Token_Service() )->sign_coupon( $recovery_token, $coupon_email_step, $coupon_code );
            if ( '' !== $coupon_signature ) {
                $recovery_args['cartlane_recovery_coupon']     = $coupon_code;
                $recovery_args['cartlane_recovery_coupon_sig'] = $coupon_signature;
            }
        }

        $recovery_url = add_query_arg( $recovery_args, home_url( '/' ) );
        $defaults     = $this->get_email_defaults( $email_number );
        $preheader   = $this->get_message_value( $email_number, 'preheader', $defaults['preheader'], true, $step );
        $headline    = $this->get_message_value( $email_number, 'headline', $defaults['headline'], true, $step );
        $cta_text    = $this->get_message_value( $email_number, 'cta_text', $defaults['cta'], true, $step );
        $body_text   = $this->get_message_value( $email_number, 'body', $defaults['body'], false, $step );
        $customer    = $this->get_customer_name( $cart );
        $tokens      = [
            'customer_name' => $customer,
            'site_name'     => $theme['store_name'],
        ];

        $preheader = $this->replace_text_tokens( $preheader, $tokens );
        $headline  = $this->replace_text_tokens( $headline, $tokens );
        $cta_text  = $this->replace_text_tokens( $cta_text, $tokens );
        $cart_items_html = $this->renderer->render_cart_items( $cart, $theme );
        $body_html       = $this->renderer->render_message_body(
            $body_text,
            [
                'cart_items_html' => $cart_items_html,
                'coupon_code'     => $coupon_code,
                'customer_name'   => $customer,
                'recovery_url'    => $recovery_url,
                'site_name'       => $theme['store_name'],
                'cta_text'        => $cta_text,
                'theme'           => $theme,
            ]
        );

        return [
            'subject'         => $subject,
            'email_number'    => $email_number,
            'email_preheader' => $preheader,
            'email_headline'  => $headline,
            'email_body_html' => $body_html,
            'expiry_notice'   => $this->get_expiry_notice( $cart, $coupon_code, (string) ( $coupon['expires_at'] ?? '' ) ),
            'recovery_url'    => $recovery_url,
            'unsubscribe_url' => $unsubscribe_url,
            'site_name'       => $theme['store_name'],
            'site_url'        => $theme['store_url'],
            'logo_url'        => $theme['logo_url'],
            'theme'           => $theme,
        ];
    }

    private function get_subject( int $email_number, ?object $cart = null, array $step = [] ): string {
        $defaults = $this->get_email_defaults( $email_number );
        $subject  = $this->get_message_value( $email_number, 'subject', $defaults['subject'], true, $step );
        $subject  = $this->replace_text_tokens(
            $subject,
            [
                'customer_name' => $cart ? $this->get_customer_name( $cart ) : cartlane_i18n_text( 'there', 'cartlane' ),
                'site_name'     => get_bloginfo( 'name' ),
            ]
        );

        return apply_filters( "cartlane_abandon_email_{$email_number}_subject", $subject );
    }


    private function get_message_value(
        int $email_number,
        string $field,
        string $fallback,
        bool $single_line,
        array $step
    ): string {
        $step_value = (string) ( $step[ $field ] ?? '' );
        if ( '' !== trim( $step_value ) ) {
            return $single_line ? sanitize_text_field( $step_value ) : sanitize_textarea_field( $step_value );
        }

        $option_field = 'cta_text' === $field ? 'cta' : $field;
        return $this->get_message_option( $email_number, $option_field, $fallback, $single_line );
    }

    private function get_message_option( int $email_number, string $field, string $fallback, bool $single_line ): string {
        $value = (string) get_option( "cartlane_abandon_email_{$email_number}_{$field}", $fallback );
        $value = $single_line ? sanitize_text_field( $value ) : sanitize_textarea_field( $value );

        return '' !== $value ? $value : $fallback;
    }

    private function get_email_defaults( int $email_number ): array {
        $defaults = [
            1 => [
                'subject'   => cartlane_i18n_text( 'You left something behind at [Store Name]', 'cartlane' ),
                'preheader' => cartlane_i18n_text( 'We saved your items. Complete your order before they sell out.', 'cartlane' ),
                'headline'  => cartlane_i18n_text( 'You left something behind!', 'cartlane' ),
                'body'      => implode( "\n", [
                    cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
                    '',
                    cartlane_i18n_text( "You left some great items in your cart at [Store Name]. They're still waiting for you.", 'cartlane' ),
                    '',
                    '[Cart Items Summary]',
                    '',
                    cartlane_i18n_text( 'Ready to finish your order?', 'cartlane' ),
                    '',
                    '[Button: Return to checkout]',
                    '',
                    cartlane_i18n_text( "Need a hand? Just reply to this email - we're here.", 'cartlane' ),
                    '',
                    cartlane_i18n_text( 'Thanks,', 'cartlane' ),
                    cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
                ] ),
                'cta'       => cartlane_i18n_text( 'Complete My Order', 'cartlane' ),
            ],
            2 => [
                'subject'   => cartlane_i18n_text( 'A reminder about your saved cart', 'cartlane' ),
                'preheader' => cartlane_i18n_text( 'Your saved items are ready when you are.', 'cartlane' ),
                'headline'  => cartlane_i18n_text( 'Still thinking it over?', 'cartlane' ),
                'body'      => implode( "\n", [
                    cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
                    '',
                    cartlane_i18n_text( 'Your saved items are still available when stock permits. Return to your cart whenever you are ready to continue checkout.', 'cartlane' ),
                    '',
                    '[Cart Items Summary]',
                    '',
                    '[Coupon Code]',
                    '',
                    '[Button: Return to checkout]',
                    '',
                    cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
                ] ),
                'cta'       => cartlane_i18n_text( 'Return to My Cart', 'cartlane' ),
            ],
            3 => [
                'subject'   => cartlane_i18n_text( 'A final reminder about your saved cart', 'cartlane' ),
                'preheader' => cartlane_i18n_text( 'Your saved items are still available when stock permits.', 'cartlane' ),
                'headline'  => cartlane_i18n_text( 'Your saved cart is waiting.', 'cartlane' ),
                'body'      => implode( "\n", [
                    cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
                    '',
                    cartlane_i18n_text( 'This is a final reminder about the items you saved at [Store Name]. Availability can change, so return to your cart when you are ready.', 'cartlane' ),
                    '',
                    '[Cart Items Summary]',
                    '',
                    '[Coupon Code]',
                    '',
                    '[Button: Return to checkout]',
                    '',
                    cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
                ] ),
                'cta'       => cartlane_i18n_text( 'Return to My Cart', 'cartlane' ),
            ],
        ];

        return $defaults[ $email_number ] ?? $defaults[1];
    }

    private function get_expiry_notice( object $cart, string $coupon_code, string $provided_expiry = '' ): string {
        $coupon_expiry = $this->parse_timestamp( $provided_expiry );
        if ( $coupon_expiry <= 0 ) {
            $coupon_expiry = $this->get_coupon_expiry_timestamp( $coupon_code );
        }
        if ( $coupon_expiry > time() ) {
            return sprintf(
                /* translators: %s: coupon expiry date. */
                cartlane_i18n_text( 'This coupon is available until %s.', 'cartlane' ),
                wp_date( (string) get_option( 'date_format', 'F j, Y' ), $coupon_expiry )
            );
        }

        $cart_expiry = $this->parse_timestamp( (string) ( $cart->expires_at ?? '' ) );
        if ( $cart_expiry > time() ) {
            return sprintf(
                /* translators: %s: saved cart expiry date. */
                cartlane_i18n_text( 'Your saved cart is available until %s.', 'cartlane' ),
                wp_date( (string) get_option( 'date_format', 'F j, Y' ), $cart_expiry )
            );
        }

        return '';
    }

    private function get_coupon_expiry_timestamp( string $coupon_code ): int {
        if ( '' === $coupon_code || ! class_exists( '\\WC_Coupon' ) ) {
            return 0;
        }

        try {
            $coupon = new \WC_Coupon( $coupon_code );
            $expiry = $coupon->get_date_expires();

            return $expiry ? absint( $expiry->getTimestamp() ) : 0;
        } catch ( \Throwable ) {
            return 0;
        }
    }

    private function parse_timestamp( string $value ): int {
        if ( '' === trim( $value ) ) {
            return 0;
        }

        $timestamp = strtotime( $value );

        return false === $timestamp ? 0 : $timestamp;
    }

    private function get_preview_diagnostics( int $email_number ): array {
        $fields = [ 'subject', 'preheader', 'headline', 'body' ];
        foreach ( $fields as $field ) {
            $value = (string) get_option( "cartlane_abandon_email_{$email_number}_{$field}", '' );
            if ( '' !== $value && preg_match( '/\b(tonight|expires?|expiring|cleared|\d+\s*(hours?|days?))\b/i', $value ) ) {
                return [
                    [
                        'code'    => 'unsupported_time_claim',
                        'message' => cartlane_i18n_text( 'Review time-based claims. CartLane only confirms an expiry when the cart or coupon has a real expiry date.', 'cartlane' ),
                    ],
                ];
            }
        }

        return [];
    }

    private function get_sequence_diagnostics( array $step ): array {
        foreach ( [ 'subject', 'preheader', 'headline', 'body' ] as $field ) {
            $value = (string) ( $step[ $field ] ?? '' );
            if ( '' !== $value && preg_match( '/\b(tonight|expires?|expiring|cleared|\d+\s*(hours?|days?))\b/i', $value ) ) {
                return [
                    [
                        'code'    => 'unsupported_time_claim',
                        'message' => cartlane_i18n_text( 'Review time-based claims. CartLane only confirms an expiry when the cart or coupon has a real expiry date.', 'cartlane' ),
                    ],
                ];
            }
        }

        return [];
    }

    private function replace_text_tokens( string $text, array $context ): string {
        return str_replace(
            [ '[Customer Name]', '[Store Name]' ],
            [
                (string) ( $context['customer_name'] ?? cartlane_i18n_text( 'there', 'cartlane' ) ),
                (string) ( $context['site_name'] ?? get_bloginfo( 'name' ) ),
            ],
            $text
        );
    }

    private function get_customer_name( object $cart ): string {
        if ( ! empty( $cart->customer_name ) ) {
            return sanitize_text_field( (string) $cart->customer_name );
        }

        if ( ! empty( $cart->email ) && is_email( $cart->email ) ) {
            $local = strstr( (string) $cart->email, '@', true );
            if ( $local ) {
                return sanitize_text_field( ucfirst( str_replace( [ '.', '_', '-' ], ' ', $local ) ) );
            }
        }

        return cartlane_i18n_text( 'there', 'cartlane' );
    }

    private function build_preview_cart( string $email ): \stdClass {
        $cart                         = new \stdClass();
        $cart->id                     = 0;
        $cart->email                  = sanitize_email( $email );
        $cart->cart_total             = 99.00;
        $cart->recovery_token         = 'preview_token';
        $cart->recovery_url_token     = 'preview_recovery_token';
        $cart->unsubscribe_url_token  = 'preview_unsubscribe_token';
        $cart->cart_contents          = wp_json_encode( [] );

        return $cart;
    }
}
