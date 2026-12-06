<?php
defined( 'ABSPATH' ) || exit;

$cartlane_email_theme = is_array( $theme ?? null ) ? $theme : [];
$cartlane_brand_color = (string) ( $cartlane_email_theme['brand_color'] ?? '#B85C28' );
$cartlane_link_color = (string) ( $cartlane_email_theme['link_color'] ?? '#315640' );
$cartlane_page_background = (string) ( $cartlane_email_theme['page_background'] ?? '#F3F5F1' );
$cartlane_card_background = (string) ( $cartlane_email_theme['card_background'] ?? '#FFFFFF' );
$cartlane_header_background = (string) ( $cartlane_email_theme['header_background'] ?? '#F8FBF5' );
$cartlane_soft_background = (string) ( $cartlane_email_theme['soft_background'] ?? '#FFF7ED' );
$cartlane_border_color = (string) ( $cartlane_email_theme['border_color'] ?? '#D9E2D8' );
$cartlane_text_color = (string) ( $cartlane_email_theme['text_color'] ?? '#26352D' );
$cartlane_muted_color = (string) ( $cartlane_email_theme['muted_color'] ?? '#66756B' );
$cartlane_step_label = '';
$cartlane_logo_source = preg_replace( '/[^A-Za-z0-9]/', '', (string) ( $site_name ?? '' ) );
$cartlane_logo_source = is_string( $cartlane_logo_source ) && '' !== $cartlane_logo_source ? $cartlane_logo_source : 'S';
$cartlane_logo_letter = strtoupper( substr( $cartlane_logo_source, 0, 1 ) );
$cartlane_email_allowed_html = [
    'a'      => [ 'href' => true, 'style' => true ],
    'br'     => [],
    'img'    => [ 'src' => true, 'width' => true, 'height' => true, 'alt' => true, 'style' => true, 'border' => true ],
    'p'      => [ 'style' => true ],
    'span'   => [ 'style' => true ],
    'strong' => [ 'style' => true ],
    'table'  => [ 'role' => true, 'width' => true, 'cellspacing' => true, 'cellpadding' => true, 'border' => true, 'style' => true ],
    'tbody'  => [],
    'td'     => [ 'width' => true, 'align' => true, 'valign' => true, 'style' => true ],
    'tr'     => [],
];

if ( 2 === (int) ( $cartlane_email_number ?? 1 ) ) {
    $cartlane_step_label = cartlane_i18n_text( 'Saved cart reminder', 'cartlane' );
} elseif ( 3 === (int) ( $cartlane_email_number ?? 1 ) ) {
    $cartlane_step_label = cartlane_i18n_text( 'Final saved cart reminder', 'cartlane' );
}
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="x-apple-disable-message-reformatting">
<title><?php echo esc_html( $subject ?? '' ); ?></title>
</head>
<body bgcolor="<?php echo esc_attr( $cartlane_page_background ); ?>" style="margin:0;padding:0;background:<?php echo esc_attr( $cartlane_page_background ); ?>;color:<?php echo esc_attr( $cartlane_text_color ); ?>;font-family:Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;line-height:1px;font-size:1px">
    <?php echo esc_html( $email_preheader ?? '' ); ?>
</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="<?php echo esc_attr( $cartlane_page_background ); ?>" style="width:100%;background:<?php echo esc_attr( $cartlane_page_background ); ?>;border-collapse:collapse">
<tr>
<td align="center" style="padding:28px 12px">
<table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0" bgcolor="<?php echo esc_attr( $cartlane_card_background ); ?>" style="width:100%;max-width:620px;background:<?php echo esc_attr( $cartlane_card_background ); ?>;border:1px solid <?php echo esc_attr( $cartlane_border_color ); ?>;border-top:4px solid <?php echo esc_attr( $cartlane_brand_color ); ?>;border-radius:14px;border-collapse:separate;overflow:hidden">
<tr>
<td style="padding:30px 34px 24px;background:<?php echo esc_attr( $cartlane_header_background ); ?>;border-bottom:1px solid <?php echo esc_attr( $cartlane_border_color ); ?>">
    <?php if ( ! empty( $logo_url ) ) : ?>
        <img src="<?php echo esc_url( $logo_url ); ?>" width="96" alt="<?php echo esc_attr( $site_name ?? '' ); ?>" style="display:block;max-width:150px;height:auto;margin:0 0 18px;border:0">
    <?php else : ?>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px;border-collapse:collapse">
        <tr>
        <td width="42" height="42" align="center" valign="middle" style="width:42px;height:42px;border-radius:12px;background:<?php echo esc_attr( $cartlane_brand_color ); ?>;color:<?php echo esc_attr( (string) ( $cartlane_email_theme['cta_text'] ?? '#FFFFFF' ) ); ?>;font-family:Arial,sans-serif;font-size:18px;line-height:42px;font-weight:700">
            <?php echo esc_html( $cartlane_logo_letter ); ?>
        </td>
        <td valign="middle" style="padding-left:12px;color:<?php echo esc_attr( $cartlane_text_color ); ?>;font-family:Arial,sans-serif;font-size:14px;line-height:18px;font-weight:700">
            <?php echo esc_html( $site_name ?? '' ); ?>
        </td>
        </tr>
        </table>
    <?php endif; ?>
    <?php if ( '' !== $cartlane_step_label ) : ?>
        <p style="margin:0 0 8px;color:<?php echo esc_attr( $cartlane_link_color ); ?>;font-size:12px;line-height:16px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">
            <?php echo esc_html( $cartlane_step_label ); ?>
        </p>
    <?php endif; ?>
    <h1 style="margin:0 0 10px;color:<?php echo esc_attr( $cartlane_text_color ); ?>;font-size:24px;line-height:30px;font-weight:700">
        <?php echo esc_html( $site_name ?? '' ); ?>
    </h1>
    <p style="margin:0;color:<?php echo esc_attr( $cartlane_text_color ); ?>;font-size:20px;line-height:28px;font-weight:700">
        <?php echo esc_html( $email_headline ?? '' ); ?>
    </p>
</td>
</tr>
<tr>
<td style="padding:28px 34px 20px;color:<?php echo esc_attr( $cartlane_text_color ); ?>;font-size:15px;line-height:26px">
    <?php echo wp_kses( $email_body_html ?? '', $cartlane_email_allowed_html ); ?>
    <?php if ( ! empty( $expiry_notice ) ) : ?>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:8px 0 18px;border-collapse:collapse">
        <tr>
        <td style="padding:13px 15px;border-left:4px solid <?php echo esc_attr( $cartlane_brand_color ); ?>;background:<?php echo esc_attr( $cartlane_soft_background ); ?>;color:<?php echo esc_attr( $cartlane_text_color ); ?>;font-size:13px;line-height:20px">
            <?php echo esc_html( $expiry_notice ); ?>
        </td>
        </tr>
        </table>
    <?php endif; ?>
    <p style="margin:18px 0 0;color:<?php echo esc_attr( $cartlane_muted_color ); ?>;font-size:12px;line-height:19px">
        <?php esc_html_e( 'Button not working? Copy this link:', 'cartlane' ); ?><br>
        <a href="<?php echo esc_url( $recovery_url ?? '' ); ?>" style="color:<?php echo esc_attr( $cartlane_link_color ); ?>;text-decoration:underline;word-break:break-all"><?php echo esc_html( $recovery_url ?? '' ); ?></a>
    </p>
</td>
</tr>
<tr>
<td style="padding:22px 34px 28px;background:<?php echo esc_attr( $cartlane_header_background ); ?>;border-top:1px solid <?php echo esc_attr( $cartlane_border_color ); ?>;color:<?php echo esc_attr( $cartlane_muted_color ); ?>;font-size:12px;line-height:19px">
    <p style="margin:0 0 10px">
        <?php
        $cartlane_store_link = sprintf(
            '<a href="%1$s" style="color:%3$s;text-decoration:underline">%2$s</a>',
            esc_url( $site_url ?? '' ),
            esc_html( $site_name ?? '' ),
            esc_attr( $cartlane_link_color )
        );
        echo wp_kses(
            sprintf(
                /* translators: %s: linked store name. */
                esc_html__( 'You are receiving this email because you started shopping at %s.', 'cartlane' ),
                $cartlane_store_link
            ),
            [
                'a' => [
                    'href'  => true,
                    'style' => true,
                ],
            ]
        );
        ?>
    </p>
    <p style="margin:0">
        <a href="<?php echo esc_url( $unsubscribe_url ?? '' ); ?>" style="color:<?php echo esc_attr( $cartlane_link_color ); ?>;text-decoration:underline"><?php esc_html_e( 'Unsubscribe from cart reminders', 'cartlane' ); ?></a>
    </p>
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>
