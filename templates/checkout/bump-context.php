<?php
defined( 'ABSPATH' ) || exit;

/**
 * Prepare shared order bump template variables.
 *
 * Variables available:
 * @var object     $bump
 * @var WC_Product $product
 */

$cartlane_settings    = json_decode( $bump->display_settings ?? '{}', true );
$cartlane_headline    = $cartlane_settings['headline'] ?? cartlane_i18n_text( 'Wait! Special One-Time Offer', 'cartlane' );
$cartlane_description = $cartlane_settings['description'] ?? cartlane_i18n_text( 'Add this to your order now and save!', 'cartlane' );
$cartlane_cta_text    = $cartlane_settings['cta_text'] ?? cartlane_i18n_text( 'Yes! Add this to my order', 'cartlane' );
$cartlane_badge_text  = $cartlane_settings['badge_text'] ?? '';
$cartlane_timer_mode  = isset( $cartlane_settings['timer_mode'] )
    ? sanitize_key( (string) $cartlane_settings['timer_mode'] )
    : '';

if ( ! in_array( $cartlane_timer_mode, [ 'off', 'global', 'custom' ], true ) ) {
    $cartlane_timer_mode = ! empty( $cartlane_settings['timer_enabled'] ) ? 'custom' : 'off';
}

$cartlane_global_timer_enabled = 'yes' === get_option( 'cartlane_checkout_countdown', 'no' );
$cartlane_timer_enabled        = 'custom' === $cartlane_timer_mode
    || ( 'global' === $cartlane_timer_mode && $cartlane_global_timer_enabled );
$cartlane_timer_minutes        = 10;

if ( 'global' === $cartlane_timer_mode ) {
    $cartlane_timer_minutes = max( 1, absint( get_option( 'cartlane_checkout_countdown_mins', 15 ) ) );
} elseif ( isset( $cartlane_settings['timer_minutes'] ) ) {
    $cartlane_timer_minutes = max( 1, min( 120, absint( $cartlane_settings['timer_minutes'] ) ) );
}

$cartlane_timer_behavior = isset( $cartlane_settings['timer_expiry_behavior'] )
    ? sanitize_key( (string) $cartlane_settings['timer_expiry_behavior'] )
    : 'hide';
$cartlane_timer_behavior = in_array( $cartlane_timer_behavior, [ 'hide', 'disable', 'badge' ], true )
    ? $cartlane_timer_behavior
    : 'hide';
$cartlane_image_id       = $product->get_image_id();
$cartlane_image_url      = $cartlane_image_id
    ? wp_get_attachment_image_url( $cartlane_image_id, 'woocommerce_thumbnail' )
    : wc_placeholder_img_src( 'woocommerce_thumbnail' );
$cartlane_add_product_id = isset( $cartlane_add_product_id )
    ? absint( $cartlane_add_product_id )
    : $product->get_id();
