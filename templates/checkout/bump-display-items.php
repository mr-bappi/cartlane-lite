<?php
defined( 'ABSPATH' ) || exit;

$cartlane_allowed_display_order = [ 'headline', 'product_summary', 'timer', 'description', 'cta_button' ];
$cartlane_requested_order       = isset( $cartlane_settings['display_order'] ) && is_array( $cartlane_settings['display_order'] )
    ? array_values( array_intersect( array_map( 'sanitize_key', $cartlane_settings['display_order'] ), $cartlane_allowed_display_order ) )
    : [];
$cartlane_display_order         = array_values( array_unique( array_merge( $cartlane_requested_order, $cartlane_allowed_display_order ) ) );

foreach ( $cartlane_display_order as $cartlane_display_item ) :
    switch ( $cartlane_display_item ) :
        case 'headline':
            ?>
            <div class="cartlane-bump-headline">
                <strong><?php echo esc_html( $cartlane_headline ); ?></strong>
            </div>
            <?php
            break;

        case 'product_summary':
            ?>
            <div class="cartlane-bump-product-info">
                <span class="cartlane-bump-product-name"><?php echo esc_html( $product->get_name() ); ?></span>
                <span class="cartlane-bump-product-price">
                    <?php echo wp_kses_post( $product->get_price_html() ); ?>
                </span>
            </div>
            <?php
            break;

        case 'description':
            ?>
            <p class="cartlane-bump-description"><?php echo esc_html( $cartlane_description ); ?></p>
            <?php
            break;

        case 'timer':
            if ( empty( $cartlane_timer_enabled ) ) {
                break;
            }
            ?>
            <div class="cartlane-bump-timer" aria-live="polite">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <circle cx="12" cy="13" r="8"></circle>
                    <path d="M12 9v4l2 2"></path>
                    <path d="M9 2h6"></path>
                </svg>
                <span class="cartlane-bump-timer-label"><?php esc_html_e( 'Offer ends in', 'cartlane' ); ?></span>
                <span class="cartlane-bump-timer-value">
                    <span class="cartlane-bump-timer-mins"><?php echo esc_html( str_pad( (string) $cartlane_timer_minutes, 2, '0', STR_PAD_LEFT ) ); ?></span>:<span class="cartlane-bump-timer-secs">00</span>
                </span>
            </div>
            <div class="cartlane-bump-expired-label" hidden><?php esc_html_e( 'Offer expired', 'cartlane' ); ?></div>
            <?php
            break;

        case 'cta_button':
            ?>
            <div class="cartlane-bump-cta">
                <span class="cartlane-bump-cta-text"><?php echo esc_html( $cartlane_cta_text ); ?></span>
            </div>
            <?php
            break;

        default:
            break;
    endswitch;
endforeach;
