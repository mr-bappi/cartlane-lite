<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

class Email_Recovery {

    public function send_email( object $cart, int $email_number ): bool {
        if ( empty( $cart->email ) || ! is_email( $cart->email ) ) {
            return false;
        }

        $subject   = $this->get_subject( $email_number, $cart );
        $body      = $this->get_body( $cart, $email_number );
        $from_name = sanitize_text_field( (string) get_option( 'cartlane_abandon_email_from_name', get_bloginfo( 'name' ) ) );
        if ( '' === $from_name ) {
            $from_name = sanitize_text_field( (string) get_bloginfo( 'name' ) );
        }

        $from_email = sanitize_email( (string) get_option( 'cartlane_abandon_email_from_email', get_option( 'admin_email' ) ) );
        if ( ! is_email( $from_email ) ) {
            $from_email = sanitize_email( (string) get_option( 'admin_email' ) );
        }

        $headers   = [
            'Content-Type: text/html; charset=UTF-8',
            "From: {$from_name} <{$from_email}>",
        ];

        $reply_to = sanitize_email( (string) get_option( 'cartlane_abandon_reply_to_email', '' ) );
        if ( is_email( $reply_to ) ) {
            $headers[] = "Reply-To: {$reply_to}";
        }

        $sent = wp_mail(
            $cart->email,
            $subject,
            $body,
            $headers
        );

        if ( ! $sent ) {
            cartlane_log( 'CartLane: Failed to send abandoned cart email.', 'error' );
        }

        if ( $sent ) {
            \CartLane\Modules\Analytics\Analytics_Recorder::record(
                'abandon_email_sent',
                [
                    'cart_id'      => absint( $cart->id ),
                    'email_number' => max( 1, $email_number ),
                ]
            );
        }

        return $sent;
    }

    private function get_subject( int $email_number, ?object $cart = null ): string {
        $defaults = $this->get_email_defaults( $email_number );
        $subject  = sanitize_text_field(
            (string) get_option(
                "cartlane_abandon_email_{$email_number}_subject",
                $defaults['subject']
            )
        );
        $subject  = $this->replace_text_tokens(
            '' !== $subject ? $subject : $defaults['subject'],
            [
                'customer_name' => $cart ? $this->get_customer_name( $cart ) : cartlane_i18n_text( 'there', 'cartlane' ),
                'site_name'     => get_bloginfo( 'name' ),
            ]
        );

        return apply_filters(
            "cartlane_abandon_email_{$email_number}_subject",
            $subject
        );
    }

    private function get_body( object $cart, int $email_number ): string {
        $recovery_token    = (string) ( $cart->recovery_url_token ?? $cart->recovery_token ?? '' );
        $unsubscribe_token = (string) ( $cart->unsubscribe_url_token ?? $cart->recovery_token ?? '' );

        $recovery_url = add_query_arg(
            [
                'cartlane_recover' => $recovery_token,
            ],
            home_url( '/' )
        );
        $unsubscribe_url = add_query_arg(
            [
                'cartlane_unsubscribe' => $unsubscribe_token,
            ],
            home_url( '/' )
        );

        $coupon_html = '';
        $coupon_code = get_option( "cartlane_abandon_coupon_{$email_number}", '' );
        if ( $coupon_code ) {
            $coupon_html = sprintf(
                '<p class="coupon-block">%s <strong>%s</strong></p>',
                esc_html__( 'Use coupon code:', 'cartlane' ),
                esc_html( strtoupper( $coupon_code ) )
            );
        }

        $cart_items_html = $this->render_cart_items_html( $cart );
        $site_name       = get_bloginfo( 'name' );
        $site_url        = esc_url_raw( (string) get_option( 'cartlane_abandon_store_url', home_url( '/' ) ) );
        if ( '' === $site_url ) {
            $site_url = home_url( '/' );
        }
        $logo_url        = esc_url_raw( (string) get_option( 'cartlane_abandon_logo_url', get_site_icon_url( 64 ) ) );
        if ( '' === $logo_url ) {
            $logo_url = get_site_icon_url( 64 );
        }
        $defaults        = $this->get_email_defaults( $email_number );
        $email_preheader = sanitize_text_field(
            (string) get_option( "cartlane_abandon_email_{$email_number}_preheader", $defaults['preheader'] )
        );
        $email_headline  = sanitize_text_field(
            (string) get_option( "cartlane_abandon_email_{$email_number}_headline", $defaults['headline'] )
        );
        $email_cta_text  = sanitize_text_field(
            (string) get_option( "cartlane_abandon_email_{$email_number}_cta", $defaults['cta'] )
        );
        $email_body_text = sanitize_textarea_field(
            (string) get_option( "cartlane_abandon_email_{$email_number}_body", $defaults['body'] )
        );

        if ( '' === $email_preheader ) {
            $email_preheader = $defaults['preheader'];
        }
        if ( '' === $email_headline ) {
            $email_headline = $defaults['headline'];
        }
        if ( '' === $email_cta_text ) {
            $email_cta_text = $defaults['cta'];
        }
        if ( '' === $email_body_text ) {
            $email_body_text = $defaults['body'];
        }

        $text_token_context = [
            'customer_name' => $this->get_customer_name( $cart ),
            'site_name'     => $site_name,
        ];
        $email_preheader    = $this->replace_text_tokens( $email_preheader, $text_token_context );
        $email_headline     = $this->replace_text_tokens( $email_headline, $text_token_context );
        $email_cta_text     = $this->replace_text_tokens( $email_cta_text, $text_token_context );

        $email_body_html = $this->render_email_body_html(
            $email_body_text,
            [
                'cart'            => $cart,
                'cart_items_html' => $cart_items_html,
                'coupon_html'     => $coupon_html,
                'coupon_code'     => (string) $coupon_code,
                'customer_name'   => $this->get_customer_name( $cart ),
                'recovery_url'    => $recovery_url,
                'site_name'       => $site_name,
                'cta_text'        => $email_cta_text,
            ]
        );

        $template_file = CARTLANE_PATH . "templates/emails/abandoned-cart-{$email_number}.php";
        if ( ! file_exists( $template_file ) ) {
            $template_file = CARTLANE_PATH . 'templates/emails/abandoned-cart-1.php';
        }

        ob_start();

        include $template_file;

        return ob_get_clean();
    }

    private function get_email_defaults( int $email_number ): array {
        $site_name = get_bloginfo( 'name' );
        $defaults  = [
            1 => [
                'subject'   => sprintf(
                    /* translators: %s: site name */
                    cartlane_i18n_text( 'You left something behind at %s', 'cartlane' ),
                    sanitize_text_field( $site_name )
                ),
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
                'subject'   => cartlane_i18n_text( "Still thinking? Here's a little discount for you", 'cartlane' ),
                'preheader' => cartlane_i18n_text( 'A saved cart and a small offer are waiting for you.', 'cartlane' ),
                'headline'  => cartlane_i18n_text( 'Still thinking?', 'cartlane' ),
                'body'      => implode( "\n", [
                    cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
                    '',
                    cartlane_i18n_text( "We noticed you didn't complete your purchase. We want to make it easier with a discount for your cart.", 'cartlane' ),
                    '',
                    '[Cart Items Summary]',
                    '',
                    '[Coupon Code]',
                    '',
                    '[Button: Return to checkout]',
                    '',
                    cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
                ] ),
                'cta'       => cartlane_i18n_text( 'Claim My Discount Now', 'cartlane' ),
            ],
            3 => [
                'subject'   => cartlane_i18n_text( 'Last chance - your cart expires soon!', 'cartlane' ),
                'preheader' => cartlane_i18n_text( 'Your saved cart may not be available much longer.', 'cartlane' ),
                'headline'  => cartlane_i18n_text( 'This is your final reminder.', 'cartlane' ),
                'body'      => implode( "\n", [
                    cartlane_i18n_text( 'Hi [Customer Name],', 'cartlane' ),
                    '',
                    cartlane_i18n_text( "Your cart is about to expire. After tonight, we can't guarantee these items will still be available.", 'cartlane' ),
                    '',
                    '[Cart Items Summary]',
                    '',
                    '[Coupon Code]',
                    '',
                    '[Button: Return to checkout]',
                    '',
                    cartlane_i18n_text( 'The [Store Name] Team', 'cartlane' ),
                ] ),
                'cta'       => cartlane_i18n_text( 'Complete My Order Now', 'cartlane' ),
            ],
        ];

        return $defaults[ $email_number ] ?? $defaults[1];
    }

    private function render_email_body_html( string $body, array $context ): string {
        $site_name     = (string) ( $context['site_name'] ?? get_bloginfo( 'name' ) );
        $customer_name = (string) ( $context['customer_name'] ?? cartlane_i18n_text( 'there', 'cartlane' ) );
        $coupon_code   = trim( (string) ( $context['coupon_code'] ?? '' ) );
        $cta_text      = (string) ( $context['cta_text'] ?? cartlane_i18n_text( 'Return to checkout', 'cartlane' ) );
        $recovery_url  = (string) ( $context['recovery_url'] ?? home_url( '/' ) );

        $body = str_replace(
            [ '[Customer Name]', '[Store Name]' ],
            [ $customer_name, $site_name ],
            $body
        );

        $escaped = nl2br( esc_html( $body ) );

        $button_html = sprintf(
            '<div class="cta-section"><a href="%s" class="cta-btn">%s</a></div>',
            esc_url( $recovery_url ),
            esc_html( $cta_text )
        );
        $coupon_html = $coupon_code
            ? (string) ( $context['coupon_html'] ?? '' )
            : sprintf(
                '<p class="coupon-block">%s</p>',
                esc_html__( 'Complete your order today and save.', 'cartlane' )
            );

        $replacements = [
            esc_html( '[Cart Items Summary]' )        => (string) ( $context['cart_items_html'] ?? '' ),
            esc_html( '[Coupon Code]' )               => $coupon_html,
            esc_html( '[Button: Return to checkout]' ) => $button_html,
        ];

        return strtr( $escaped, $replacements );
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

    private function render_cart_items_html( object $cart ): string {
        $items = json_decode( $cart->cart_contents, true );
        if ( ! is_array( $items ) ) {
            return '';
        }

        $html = '<table class="cart-items" cellpadding="0" cellspacing="0">';
        foreach ( $items as $item ) {
            $product = wc_get_product( $item['product_id'] ?? 0 );
            if ( ! $product ) {
                continue;
            }

            $image_id  = $product->get_image_id();
            $image_url = $image_id
                ? wp_get_attachment_image_url( $image_id, 'thumbnail' )
                : wc_placeholder_img_src( 'thumbnail' );

            $html .= sprintf(
                '<tr>
                    <td class="item-img"><img src="%s" width="64" height="64" alt="%s"></td>
                    <td class="item-name">%s<br><small>%s</small></td>
                    <td class="item-price">%s</td>
                </tr>',
                esc_url( $image_url ),
                esc_attr( $product->get_name() ),
                esc_html( $product->get_name() ),
                esc_html(
                    sprintf(
                        /* translators: %d: cart item quantity. */
                        cartlane_i18n_text( 'Qty: %d', 'cartlane' ),
                        absint( $item['quantity'] ?? 1 )
                    )
                ),
                wp_kses_post( wc_price( (float) $product->get_price() * ( $item['quantity'] ?? 1 ) ) )
            );
        }
        $html .= '</table>';

        return $html;
    }

    public function send_test_email( string $email, int $email_number = 1 ): bool {
        $cart        = $this->build_preview_cart( $email );

        return $this->send_email( $cart, $email_number );
    }

    public function render_preview( int $email_number = 1 ): array {
        $email_number = max( 1, min( 3, $email_number ) );
        $cart         = $this->build_preview_cart( 'preview@example.com' );

        return [
            'email_number' => $email_number,
            'subject'      => $this->get_subject( $email_number, $cart ),
            'html'         => $this->get_body( $cart, $email_number ),
        ];
    }

    private function build_preview_cart( string $email ): \stdClass {
        $cart                 = new \stdClass();
        $cart->id             = 0;
        $cart->email          = sanitize_email( $email );
        $cart->cart_total     = 99.00;
        $cart->recovery_token = 'preview_token';
        $cart->recovery_url_token = 'preview_recovery_token';
        $cart->unsubscribe_url_token = 'preview_unsubscribe_token';
        $cart->cart_contents  = wp_json_encode( [] );

        return $cart;
    }
}
