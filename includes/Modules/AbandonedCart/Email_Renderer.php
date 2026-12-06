<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

final class Email_Renderer {

    public function render( int $email_number, array $context ): string {
        $email_number = max( 1, min( Recovery_Sequence_Registry::MAX_STEPS, $email_number ) );
        $template_file = $email_number <= 3
            ? CARTLANE_PATH . "templates/emails/abandoned-cart-{$email_number}.php"
            : CARTLANE_PATH . 'templates/emails/abandoned-cart.php';

        if ( ! file_exists( $template_file ) ) {
            $template_file = CARTLANE_PATH . 'templates/emails/abandoned-cart.php';
        }

        $subject         = (string) ( $context['subject'] ?? '' );
        $email_preheader = (string) ( $context['email_preheader'] ?? '' );
        $email_headline  = (string) ( $context['email_headline'] ?? '' );
        $email_body_html = (string) ( $context['email_body_html'] ?? '' );
        $expiry_notice   = (string) ( $context['expiry_notice'] ?? '' );
        $recovery_url    = (string) ( $context['recovery_url'] ?? '' );
        $unsubscribe_url = (string) ( $context['unsubscribe_url'] ?? '' );
        $site_name       = (string) ( $context['site_name'] ?? '' );
        $site_url        = (string) ( $context['site_url'] ?? '' );
        $logo_url        = (string) ( $context['logo_url'] ?? '' );
        $theme                   = is_array( $context['theme'] ?? null ) ? $context['theme'] : [];
        $cartlane_email_number   = $email_number;

        ob_start();
        include $template_file;

        return (string) ob_get_clean();
    }

    public function render_message_body( string $body, array $context ): string {
        $site_name     = (string) ( $context['site_name'] ?? get_bloginfo( 'name' ) );
        $customer_name = (string) ( $context['customer_name'] ?? cartlane_i18n_text( 'there', 'cartlane' ) );
        $coupon_code   = trim( (string) ( $context['coupon_code'] ?? '' ) );
        $cta_text      = (string) ( $context['cta_text'] ?? cartlane_i18n_text( 'Return to checkout', 'cartlane' ) );
        $recovery_url  = (string) ( $context['recovery_url'] ?? home_url( '/' ) );
        $theme         = is_array( $context['theme'] ?? null ) ? $context['theme'] : [];

        $body = str_replace(
            [ '[Customer Name]', '[Store Name]' ],
            [ $customer_name, $site_name ],
            $body
        );

        $escaped = $this->render_body_lines( $body );
        $button_html = sprintf(
            '<table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" style="padding:8px 0 12px"><a href="%1$s" style="display:inline-block;padding:14px 24px;border-radius:999px;background:%2$s;color:%3$s;font-family:Arial,sans-serif;font-size:14px;line-height:18px;font-weight:700;text-decoration:none">%4$s</a></td></tr></table>',
            esc_url( $recovery_url ),
            esc_attr( (string) ( $theme['cta_background'] ?? '#315640' ) ),
            esc_attr( (string) ( $theme['cta_text'] ?? '#FFFFFF' ) ),
            esc_html( $cta_text )
        );
        $coupon_html = '';

        if ( '' !== $coupon_code ) {
            $coupon_html = sprintf(
                '<table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0"><tr><td style="padding:15px 16px;border:1px dashed %1$s;border-radius:10px;background:%2$s;color:%3$s;font-family:Arial,sans-serif;font-size:14px;line-height:20px">%4$s <strong style="font-size:18px;letter-spacing:.04em;color:%3$s">%5$s</strong></td></tr></table>',
                esc_attr( (string) ( $theme['brand_color'] ?? '#B85C28' ) ),
                esc_attr( (string) ( $theme['soft_background'] ?? '#FFF7ED' ) ),
                esc_attr( (string) ( $theme['text_color'] ?? '#26352D' ) ),
                esc_html__( 'Use coupon code:', 'cartlane' ),
                esc_html( strtoupper( $coupon_code ) )
            );
        }

        return strtr(
            $escaped,
            [
                esc_html( '[Cart Items Summary]' )         => (string) ( $context['cart_items_html'] ?? '' ),
                esc_html( '[Coupon Code]' )                => $coupon_html,
                esc_html( '[Button: Return to checkout]' ) => $button_html,
            ]
        );
    }

    private function render_body_lines( string $body ): string {
        $parts  = preg_split( '/(\r\n|\r|\n){2,}/', trim( $body ) );
        $output = '';

        if ( ! is_array( $parts ) ) {
            return '';
        }

        foreach ( $parts as $part ) {
            $part = trim( (string) $part );
            if ( '' === $part ) {
                continue;
            }

            $escaped_part = nl2br( esc_html( $part ) );

            if ( in_array( $part, [ '[Cart Items Summary]', '[Coupon Code]', '[Button: Return to checkout]' ], true ) ) {
                $output .= $escaped_part;
                continue;
            }

            $output .= sprintf(
                '<p style="margin:0 0 15px;color:inherit;font-family:Arial,sans-serif;font-size:14px;line-height:22px;font-weight:400">%s</p>',
                $escaped_part
            );
        }

        return $output;
    }

    public function render_cart_items( object $cart, array $theme ): string {
        $items = json_decode( (string) ( $cart->cart_contents ?? '' ), true );
        if ( ! is_array( $items ) || [] === $items ) {
            return '';
        }

        $rows = '';
        foreach ( $items as $item ) {
            $product = wc_get_product( $item['product_id'] ?? 0 );
            if ( ! $product ) {
                continue;
            }

            $quantity  = max( 1, absint( $item['quantity'] ?? 1 ) );
            $image_id  = $product->get_image_id();
            $image_url = $image_id ? wp_get_attachment_image_url( $image_id, 'thumbnail' ) : wc_placeholder_img_src( 'thumbnail' );
            $rows     .= sprintf(
                '<tr><td width="80" valign="middle" style="padding:14px;border-bottom:1px solid %1$s"><img src="%2$s" width="64" height="64" alt="%3$s" style="display:block;width:64px;height:64px;border:0;border-radius:8px;background:#EEF3EC"></td><td valign="middle" style="padding:14px 8px 14px 0;border-bottom:1px solid %1$s;color:%4$s;font-family:Arial,sans-serif;font-size:14px;line-height:20px;font-weight:700">%5$s<br><span style="color:%6$s;font-size:12px;font-weight:400">%7$s</span></td><td width="120" align="right" valign="middle" style="padding:14px;border-bottom:1px solid %1$s;color:%4$s;font-family:Arial,sans-serif;font-size:14px;line-height:20px;font-weight:700;white-space:nowrap">%8$s</td></tr>',
                esc_attr( (string) ( $theme['border_color'] ?? '#D9E2D8' ) ),
                esc_url( (string) $image_url ),
                esc_attr( $product->get_name() ),
                esc_attr( (string) ( $theme['text_color'] ?? '#26352D' ) ),
                esc_html( $product->get_name() ),
                esc_attr( (string) ( $theme['muted_color'] ?? '#66756B' ) ),
                esc_html(
                    sprintf(
                        /* translators: %d: cart item quantity. */
                        cartlane_i18n_text( 'Qty: %d', 'cartlane' ),
                        $quantity
                    )
                ),
                wp_kses_post( wc_price( (float) $product->get_price() * $quantity ) )
            );
        }

        if ( '' === $rows ) {
            return '';
        }

        return sprintf(
            '<table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0" style="width:100%%;margin:4px 0 22px;border:1px solid %1$s;border-radius:10px;border-collapse:separate;border-spacing:0;background:#FBFCFA">%2$s</table>',
            esc_attr( (string) ( $theme['border_color'] ?? '#D9E2D8' ) ),
            $rows
        );
    }
}
