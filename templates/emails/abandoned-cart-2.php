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
      <h1><?php echo esc_html( $site_name ); ?></h1>
    </div>
    <div class="discount-hero"><?php echo isset( $email_headline ) ? esc_html( $email_headline ) : esc_html__( 'Still thinking?', 'cartlane' ); ?></div>
    <div class="discount-sub"><?php echo isset( $email_preheader ) ? esc_html( $email_preheader ) : esc_html__( "Here's a special discount just for you", 'cartlane' ); ?></div>
    <div class="body">
      <?php echo wp_kses_post( $email_body_html ?? '' ); ?>
      <p><?php esc_html_e( 'Offer expires in 48 hours.', 'cartlane' ); ?></p>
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
                esc_html__( 'Shop at %s', 'cartlane' ),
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
