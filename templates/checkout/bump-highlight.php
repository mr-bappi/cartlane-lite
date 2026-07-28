<?php
defined( 'ABSPATH' ) || exit;
/**
 * Order Bump - Highlight Template
 *
 * Variables available:
 * @var object     $bump
 * @var WC_Product $product
 */

require __DIR__ . '/bump-context.php';
?>

<article class="cartlane-order-bump cartlane-bump-highlight"
     data-bump-id="<?php echo esc_attr( $bump->id ); ?>"
     data-product-id="<?php echo esc_attr( $cartlane_add_product_id ); ?>"
     <?php if ( $cartlane_timer_enabled ) : ?>
     data-timer-enabled="1"
     data-timer-mode="<?php echo esc_attr( $cartlane_timer_mode ); ?>"
     data-timer-minutes="<?php echo esc_attr( $cartlane_timer_minutes ); ?>"
     data-timer-expiry-behavior="<?php echo esc_attr( $cartlane_timer_behavior ); ?>"
     <?php endif; ?>>

    <?php if ( $cartlane_badge_text ) : ?>
    <div class="cartlane-bump-badge"><?php echo esc_html( $cartlane_badge_text ); ?></div>
    <?php endif; ?>

    <div class="cartlane-bump-inner">
        <label class="cartlane-bump-checkbox-label" for="cartlane-bump-<?php echo esc_attr( $bump->id ); ?>">
            <input type="checkbox"
                   id="cartlane-bump-<?php echo esc_attr( $bump->id ); ?>"
                   class="cartlane-bump-checkbox"
                   name="cartlane_bump_<?php echo esc_attr( $bump->id ); ?>"
                   value="1"
                   data-bump-id="<?php echo esc_attr( $bump->id ); ?>"
                   data-product-id="<?php echo esc_attr( $cartlane_add_product_id ); ?>">
            <span class="cartlane-bump-checkmark"></span>
        </label>

        <div class="cartlane-bump-image">
            <img src="<?php echo esc_url( $cartlane_image_url ); ?>"
                 alt="<?php echo esc_attr( $product->get_name() ); ?>"
                 width="80" height="80" loading="lazy">
        </div>

        <div class="cartlane-bump-content">
            <?php require __DIR__ . '/bump-display-items.php'; ?>
        </div>
    </div>

    <div class="cartlane-bump-adding" aria-live="polite" hidden>
        <span class="cartlane-spinner-small"></span>
        <?php esc_html_e( 'Adding to order...', 'cartlane' ); ?>
    </div>
    <div class="cartlane-bump-added" hidden>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M20 6 9 17l-5-5"></path>
        </svg>
        <?php esc_html_e( 'Added to your order!', 'cartlane' ); ?>
    </div>
</article>
