<?php
defined( 'ABSPATH' ) || exit;

/**
 * Prepare shared order bump template variables.
 *
 * Variables available:
 * @var object     $bump
 * @var WC_Product $product
 */

$cartlane_settings     = json_decode( $bump->display_settings ?? '{}', true );
$cartlane_settings     = is_array( $cartlane_settings ) ? $cartlane_settings : [];
$cartlane_presentation = \CartLane\Modules\OrderBump\Presentation::normalize(
    $cartlane_settings,
    (string) ( $bump->template ?? 'classic' ),
    'yes' === get_option( 'cartlane_checkout_countdown', 'no' ),
    (int) get_option( 'cartlane_checkout_countdown_mins', 15 )
);

$cartlane_headline       = $cartlane_presentation['headline'];
$cartlane_description    = $cartlane_presentation['description'];
$cartlane_cta_text       = $cartlane_presentation['ctaText'];
$cartlane_badge_text     = $cartlane_presentation['badgeText'];
$cartlane_display_order  = $cartlane_presentation['displayOrder'];
$cartlane_timer_mode     = $cartlane_presentation['timer']['mode'];
$cartlane_timer_enabled  = $cartlane_presentation['timer']['enabled'];
$cartlane_timer_minutes  = $cartlane_presentation['timer']['minutes'];
$cartlane_timer_behavior = $cartlane_presentation['timer']['expiryBehavior'];
$cartlane_image_id       = $product->get_image_id();
$cartlane_image_url      = $cartlane_image_id
    ? wp_get_attachment_image_url( $cartlane_image_id, 'woocommerce_thumbnail' )
    : wc_placeholder_img_src( 'woocommerce_thumbnail' );
$cartlane_add_product_id = isset( $cartlane_add_product_id )
    ? absint( $cartlane_add_product_id )
    : $product->get_id();
