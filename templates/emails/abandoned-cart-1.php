<?php defined( 'ABSPATH' ) || exit; ?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title><?php echo esc_html( $subject ?? '' ); ?></title>
<?php // phpcs:ignore WordPress.WP.EnqueuedResources.NonEnqueuedStylesheet -- This is a standalone HTML email document, not a WordPress-rendered page. ?>
<link rel="stylesheet" href="<?php echo esc_url( CARTLANE_URL . 'assets/css/email-recovery.css' ); ?>">
</head>
<body>
<div class="preheader"><?php echo esc_html( $email_preheader ?? '' ); ?></div>
<div class="wrapper">
  <div class="card">
    <div class="header">
      <?php if ( $logo_url ) : ?>
      <img src="<?php echo esc_url( $logo_url ); ?>" height="48" alt="<?php echo esc_attr( $site_name ); ?>">
      <?php endif; ?>
      <h1><?php echo esc_html( $site_name ); ?></h1>
      <p><?php echo isset( $email_headline ) ? esc_html( $email_headline ) : esc_html__( 'You left something behind!', 'cartlane' ); ?></p>
    </div>
    <div class="body">
      <?php echo wp_kses_post( $email_body_html ?? '' ); ?>
      <p>
        <?php esc_html_e( 'Button not working? Copy this link:', 'cartlane' ); ?><br>
        <a href="<?php echo esc_url( $recovery_url ); ?>"><?php echo esc_url( $recovery_url ); ?></a>
      </p>
    </div>
    <div class="footer">
      <p>
        <?php
        $cartlane_store_link = sprintf(
            '<a href="%1$s">%2$s</a>',
            esc_url( $site_url ),
            esc_html( $site_name )
        );
        echo wp_kses(
            sprintf(
                /* translators: %s: linked store name. */
                esc_html__( 'You\'re receiving this email because you shopped at %s.', 'cartlane' ),
                $cartlane_store_link
            ),
            [ 'a' => [ 'href' => true ] ]
        );
        ?>
      </p>
      <p>
        <a href="<?php echo esc_url( $unsubscribe_url ); ?>"><?php esc_html_e( 'Unsubscribe from cart reminders', 'cartlane' ); ?></a>
      </p>
    </div>
  </div>
</div>
</body>
</html>
