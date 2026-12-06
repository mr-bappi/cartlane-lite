<?php
defined( 'ABSPATH' ) || exit;

$cartlane_layout = get_option( 'cartlane_side_cart_layout', 'premium' );
$cartlane_theme  = get_option( 'cartlane_side_cart_theme', 'light' );
$cartlane_radius = get_option( 'cartlane_side_cart_radius', 'balanced' );
$cartlane_accent = get_option( 'cartlane_side_cart_accent', 'emerald' );
$cartlane_position = get_option( 'cartlane_side_cart_position', 'right' );
$cartlane_width = get_option( 'cartlane_side_cart_width', 'standard' );
$cartlane_show_reward = 'yes' === get_option( 'cartlane_side_cart_show_reward', 'yes' );
$cartlane_show_coupon = 'yes' === get_option( 'cartlane_side_cart_show_coupon', 'yes' );
$cartlane_show_view_cart = 'yes' === get_option( 'cartlane_side_cart_show_view_cart', 'yes' );
$cartlane_is_empty = WC()->cart->is_empty();
$cartlane_applied_coupons = WC()->cart->get_applied_coupons();
$cartlane_discount_total = WC()->cart->get_discount_total();
$cartlane_shipping_needed = WC()->cart->needs_shipping();
$cartlane_shipping_total  = (float) WC()->cart->get_shipping_total();
$cartlane_shop_url        = wc_get_page_permalink( 'shop' );

$cartlane_layout = in_array( $cartlane_layout, [ 'premium', 'minimal', 'compact' ], true ) ? $cartlane_layout : 'premium';
$cartlane_theme  = in_array( $cartlane_theme, [ 'light', 'graphite' ], true ) ? $cartlane_theme : 'light';
$cartlane_radius = in_array( $cartlane_radius, [ 'soft', 'balanced', 'expressive' ], true ) ? $cartlane_radius : 'balanced';
$cartlane_accent = in_array( $cartlane_accent, [ 'emerald', 'black', 'sky' ], true ) ? $cartlane_accent : 'emerald';
$cartlane_position = in_array( $cartlane_position, [ 'right', 'left' ], true ) ? $cartlane_position : 'right';
$cartlane_width = in_array( $cartlane_width, [ 'narrow', 'standard', 'wide' ], true ) ? $cartlane_width : 'standard';
?>
<!-- CartLane Side Cart Drawer -->
<div id="cartlane-cart-overlay" class="cartlane-cart-overlay" aria-hidden="true" hidden></div>

<div id="cartlane-cart-drawer"
     class="cartlane-cart-drawer cartlane-layout-<?php echo esc_attr( $cartlane_layout ); ?> cartlane-theme-<?php echo esc_attr( $cartlane_theme ); ?> cartlane-radius-<?php echo esc_attr( $cartlane_radius ); ?> cartlane-accent-<?php echo esc_attr( $cartlane_accent ); ?> cartlane-position-<?php echo esc_attr( $cartlane_position ); ?> cartlane-width-<?php echo esc_attr( $cartlane_width ); ?>"
     role="dialog"
     aria-modal="true"
     aria-label="<?php esc_attr_e( 'Shopping Cart', 'cartlane' ); ?>"
     aria-hidden="true"
     tabindex="-1"
     hidden>

    <!-- Header -->
    <div class="cartlane-cart-header">
        <h2 class="cartlane-cart-title">
            <?php esc_html_e( 'Your Cart', 'cartlane' ); ?>
            <span class="cartlane-cart-count-badge">
                <?php echo esc_html( WC()->cart->get_cart_contents_count() ); ?>
            </span>
        </h2>
        <button type="button" class="cartlane-cart-close"
                aria-label="<?php esc_attr_e( 'Close cart', 'cartlane' ); ?>">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    </div>

    <?php
    // Free shipping progress bar
    $cartlane_free_goal  = (float) get_option( 'cartlane_side_cart_free_shipping', 0 );
    $cartlane_cart_total = (float) WC()->cart->get_cart_contents_total();
    $cartlane_free_shipping_unlocked = $cartlane_free_goal > 0 && $cartlane_cart_total >= $cartlane_free_goal;
    if ( $cartlane_show_reward && $cartlane_free_goal > 0 && ! $cartlane_is_empty ) :
        $cartlane_progress   = min( 100, ( $cartlane_cart_total / $cartlane_free_goal ) * 100 );
        $cartlane_remaining  = max( 0, $cartlane_free_goal - $cartlane_cart_total );
        $cartlane_unlocked   = $cartlane_free_shipping_unlocked;
        $cartlane_remaining_display = wp_strip_all_tags( wc_price( $cartlane_remaining ) );
    ?>
    <div class="cartlane-shipping-bar <?php echo esc_attr( $cartlane_unlocked ? 'cartlane-shipping-bar--unlocked' : '' ); ?>">
        <div class="cartlane-shipping-bar__meta">
            <span class="cartlane-shipping-bar__icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 7h11v8H3z"></path>
                    <path d="M14 10h3l4 3v2h-7z"></path>
                    <circle cx="8" cy="17" r="2"></circle>
                    <circle cx="18" cy="17" r="2"></circle>
                </svg>
            </span>
            <div class="cartlane-shipping-bar__copy">
                <p class="cartlane-shipping-bar__eyebrow"><?php esc_html_e( 'Shipping Reward', 'cartlane' ); ?></p>
                <p class="cartlane-shipping-bar__text">
                    <?php if ( $cartlane_unlocked ) : ?>
                        <?php esc_html_e( 'You qualify for free shipping', 'cartlane' ); ?>
                    <?php else : ?>
                        <?php esc_html_e( 'Add more to qualify for free shipping', 'cartlane' ); ?>
                    <?php endif; ?>
                </p>
            </div>
            <span class="cartlane-shipping-bar__pill<?php echo esc_attr( $cartlane_unlocked ? ' is-unlocked' : '' ); ?>">
                <?php if ( $cartlane_unlocked ) : ?>
                    <?php esc_html_e( 'Qualified', 'cartlane' ); ?>
                <?php else : ?>
                    <span class="cartlane-shipping-bar__remaining" data-cartlane-shipping-remaining>
                        <?php echo esc_html( $cartlane_remaining_display ); ?>
                    </span>
                    <span class="cartlane-shipping-bar__pill-label"><?php esc_html_e( 'left', 'cartlane' ); ?></span>
                <?php endif; ?>
            </span>
        </div>
        <div class="cartlane-shipping-bar__track">
            <div class="cartlane-shipping-bar__fill" data-progress="<?php echo esc_attr( $cartlane_progress ); ?>"></div>
        </div>
    </div>
    <?php endif; ?>

    <!-- Cart Items -->
    <div class="cartlane-cart-body" id="cartlane-cart-items-wrapper">
        <?php if ( WC()->cart->is_empty() ) : ?>
        <div class="cartlane-cart-empty">
            <div class="cartlane-cart-empty__art" aria-hidden="true">
                <svg class="cartlane-cart-empty__svg" width="112" height="112" viewBox="0 0 112 112" fill="none" focusable="false">
                    <circle class="cartlane-cart-empty__halo" cx="56" cy="56" r="48"/>
                    <path class="cartlane-cart-empty__shadow" d="M35 82.5C35 79.5 39.8 77 46 77H68C74.2 77 79 79.5 79 82.5C79 85.5 74.2 88 68 88H46C39.8 88 35 85.5 35 82.5Z"/>
                    <path class="cartlane-cart-empty__basket" d="M33.5 41H82.5L77.8 70.5C77.1 75.1 73.2 78.5 68.6 78.5H47.4C42.8 78.5 38.9 75.1 38.2 70.5L33.5 41Z"/>
                    <path class="cartlane-cart-empty__basket-lip" d="M31 41H85"/>
                    <path class="cartlane-cart-empty__handle" d="M43.5 41C45.8 31.8 50.1 27 56 27C61.9 27 66.2 31.8 68.5 41"/>
                    <path class="cartlane-cart-empty__line" d="M47 52H69"/>
                    <path class="cartlane-cart-empty__line cartlane-cart-empty__line--short" d="M49 62H63"/>
                    <circle class="cartlane-cart-empty__dot" cx="39" cy="31" r="3.5"/>
                    <circle class="cartlane-cart-empty__dot cartlane-cart-empty__dot--muted" cx="77" cy="30" r="2.5"/>
                    <path class="cartlane-cart-empty__spark" d="M82 54L85 57L82 60L79 57L82 54Z"/>
                </svg>
            </div>
            <p><?php esc_html_e( 'Your cart is empty', 'cartlane' ); ?></p>
            <a class="cartlane-btn cartlane-btn--outline cartlane-cart-browse-btn"
               href="<?php echo esc_url( $cartlane_shop_url ); ?>">
                <?php esc_html_e( 'Browse products', 'cartlane' ); ?>
            </a>
        </div>
        <?php else : ?>
        <ul class="cartlane-cart-items" role="list">
            <?php foreach ( WC()->cart->get_cart() as $cartlane_cart_item_key => $cartlane_cart_item ) :
                $cartlane_product  = $cartlane_cart_item['data'];
                if ( ! $cartlane_product ) {
                    continue;
                }
                $cartlane_image_id  = $cartlane_product->get_image_id();
                $cartlane_image_url = $cartlane_image_id
                    ? wp_get_attachment_image_url( $cartlane_image_id, 'woocommerce_thumbnail' )
                    : wc_placeholder_img_src( 'woocommerce_thumbnail' );
                $cartlane_max_qty   = $cartlane_product->managing_stock() ? $cartlane_product->get_stock_quantity() : 99;
                $cartlane_display_name = $cartlane_product->get_name();
                if ( ! empty( $cartlane_cart_item['variation_id'] ) && ! empty( $cartlane_cart_item['product_id'] ) ) {
                    $cartlane_parent_product = wc_get_product( (int) $cartlane_cart_item['product_id'] );
                    if ( $cartlane_parent_product instanceof WC_Product && '' !== trim( (string) $cartlane_parent_product->get_name() ) ) {
                        $cartlane_display_name = $cartlane_parent_product->get_name();
                    }
                }
                $cartlane_quantity      = (float) $cartlane_cart_item['quantity'];
                $cartlane_line_subtotal = isset( $cartlane_cart_item['line_subtotal'] )
                    ? (float) $cartlane_cart_item['line_subtotal']
                    : (float) $cartlane_product->get_price() * $cartlane_quantity;
                $cartlane_regular_price = method_exists( $cartlane_product, 'get_regular_price' ) ? (float) $cartlane_product->get_regular_price() : 0;
                $cartlane_price_value   = (float) $cartlane_product->get_price();
                $cartlane_is_on_sale    = $cartlane_regular_price > 0 && $cartlane_price_value > 0 && $cartlane_regular_price > $cartlane_price_value;
                $cartlane_line_regular  = $cartlane_is_on_sale ? $cartlane_regular_price * $cartlane_quantity : 0;
            ?>
            <li class="cartlane-cart-item" data-key="<?php echo esc_attr( $cartlane_cart_item_key ); ?>">
                <div class="cartlane-cart-item__image">
                    <a href="<?php echo esc_url( get_permalink( $cartlane_cart_item['product_id'] ) ); ?>">
                        <img src="<?php echo esc_url( $cartlane_image_url ); ?>"
                             alt="<?php echo esc_attr( $cartlane_display_name ); ?>"
                             width="80" height="80" loading="lazy">
                    </a>
                </div>

                <div class="cartlane-cart-item__details">
                    <div class="cartlane-cart-item__top">
                        <a class="cartlane-cart-item__name"
                           href="<?php echo esc_url( get_permalink( $cartlane_cart_item['product_id'] ) ); ?>">
                            <?php echo esc_html( $cartlane_display_name ); ?>
                        </a>
                        <button type="button" class="cartlane-cart-item__remove"
                                data-key="<?php echo esc_attr( $cartlane_cart_item_key ); ?>"
                                aria-label="<?php esc_attr_e( 'Remove item', 'cartlane' ); ?>">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>

                    <?php if ( ! empty( $cartlane_cart_item['variation'] ) ) : ?>
                    <div class="cartlane-cart-item__variation">
                        <?php foreach ( $cartlane_cart_item['variation'] as $cartlane_attr => $cartlane_val ) : ?>
                        <?php
                        $cartlane_attr_taxonomy = str_replace( 'attribute_', '', $cartlane_attr );
                        $cartlane_attr_value    = trim( (string) $cartlane_val );
                        if ( function_exists( 'taxonomy_exists' ) && taxonomy_exists( $cartlane_attr_taxonomy ) && function_exists( 'get_term_by' ) ) {
                            $cartlane_attr_term = get_term_by( 'slug', $cartlane_attr_value, $cartlane_attr_taxonomy );
                            if ( $cartlane_attr_term && ! is_wp_error( $cartlane_attr_term ) && isset( $cartlane_attr_term->name ) ) {
                                $cartlane_attr_value = (string) $cartlane_attr_term->name;
                            }
                        }
                        if ( '' === $cartlane_attr_value ) {
                            continue;
                        }
                        ?>
                        <span><?php echo esc_html( wc_attribute_label( $cartlane_attr_taxonomy ) ); ?>: <?php echo esc_html( $cartlane_attr_value ); ?></span>
                        <?php endforeach; ?>
                    </div>
                    <?php endif; ?>

                    <div class="cartlane-cart-item__bottom">
                        <div class="cartlane-qty-control"
                             data-key="<?php echo esc_attr( $cartlane_cart_item_key ); ?>"
                             data-max="<?php echo esc_attr( $cartlane_max_qty ); ?>">
                            <button type="button" class="cartlane-qty-btn cartlane-qty-minus" aria-label="<?php esc_attr_e( 'Decrease quantity', 'cartlane' ); ?>">−</button>
                            <span class="cartlane-qty-value"><?php echo esc_html( $cartlane_cart_item['quantity'] ); ?></span>
                            <button type="button" class="cartlane-qty-btn cartlane-qty-plus" aria-label="<?php esc_attr_e( 'Increase quantity', 'cartlane' ); ?>">+</button>
                        </div>
                        <span class="cartlane-cart-item__price">
                            <span class="cartlane-cart-item__price-current">
                                <?php echo wp_kses_post( wc_price( $cartlane_line_subtotal ) ); ?>
                            </span>
                            <?php if ( $cartlane_line_regular > $cartlane_line_subtotal ) : ?>
                                <del class="cartlane-cart-item__price-regular">
                                    <?php echo wp_kses_post( wc_price( $cartlane_line_regular ) ); ?>
                                </del>
                            <?php endif; ?>
                        </span>
                    </div>
                </div>
            </li>
            <?php endforeach; ?>
        </ul>
        <?php endif; ?>
    </div>

    <div
        id="cartlane-cart-recommendations"
        class="cartlane-cart-recommendations cartlane-cart-section--hidden"
        aria-live="polite">
    </div>

    <!-- Coupon -->
    <?php if ( $cartlane_show_coupon ) : ?>
    <div id="cartlane-cart-coupon-section" class="cartlane-cart-coupon<?php echo esc_attr( $cartlane_is_empty ? ' cartlane-cart-section--hidden' : '' ); ?>">
        <button
            type="button"
            id="cartlane-coupon-toggle"
            class="cartlane-coupon-toggle"
            aria-expanded="false"
            aria-controls="cartlane-coupon-panel">
            <span><?php esc_html_e( 'Have a coupon?', 'cartlane' ); ?></span>
            <span class="cartlane-coupon-toggle__action"><?php esc_html_e( 'Apply code', 'cartlane' ); ?></span>
        </button>
        <div id="cartlane-coupon-panel" class="cartlane-coupon-panel" hidden>
            <div class="cartlane-coupon-form" id="cartlane-coupon-form">
                <input type="text"
                       id="cartlane-coupon-input"
                       class="cartlane-coupon-input"
                       placeholder="<?php esc_attr_e( 'Coupon code', 'cartlane' ); ?>"
                       autocomplete="off">
                <button type="button" id="cartlane-coupon-apply" class="cartlane-btn cartlane-btn--secondary">
                    <?php esc_html_e( 'Apply', 'cartlane' ); ?>
                </button>
            </div>
        </div>
        <div id="cartlane-applied-coupons" class="cartlane-applied-coupons<?php echo esc_attr( empty( $cartlane_applied_coupons ) ? ' cartlane-cart-section--hidden' : '' ); ?>">
            <?php foreach ( $cartlane_applied_coupons as $cartlane_coupon_code ) : ?>
            <span class="cartlane-coupon-tag">
                <?php echo esc_html( $cartlane_coupon_code ); ?>
                <button type="button"
                    class="cartlane-coupon-remove"
                    data-coupon="<?php echo esc_attr( $cartlane_coupon_code ); ?>"
                    aria-label="<?php
                    /* translators: %s: coupon code. */
                    echo esc_attr( sprintf( cartlane_i18n_text( 'Remove coupon %s', 'cartlane' ), $cartlane_coupon_code ) );
                    ?>">
                    ×
                </button>
            </span>
            <?php endforeach; ?>
        </div>
        <div id="cartlane-coupon-msg" class="cartlane-coupon-msg" aria-live="polite"></div>
    </div>
    <?php endif; ?>

    <!-- Footer -->
    <div id="cartlane-cart-footer-section" class="cartlane-cart-footer<?php echo esc_attr( $cartlane_is_empty ? ' cartlane-cart-section--hidden' : '' ); ?>">
        <div class="cartlane-cart-totals">
            <div class="cartlane-cart-row cartlane-cart-row--subtotal">
                <span><?php esc_html_e( 'Subtotal', 'cartlane' ); ?></span>
                <span id="cartlane-subtotal"><?php echo wp_kses_post( WC()->cart->get_cart_subtotal() ); ?></span>
            </div>
            <div id="cartlane-discount-row" class="cartlane-cart-row<?php echo esc_attr( $cartlane_discount_total > 0 ? '' : ' cartlane-cart-section--hidden' ); ?>">
                <span><?php esc_html_e( 'Discount', 'cartlane' ); ?></span>
                <span id="cartlane-discount-value" class="cartlane-discount">−<?php echo wp_kses_post( wc_price( $cartlane_discount_total ) ); ?></span>
            </div>
            <div id="cartlane-shipping-row" class="cartlane-cart-row cartlane-cart-row--shipping<?php echo esc_attr( $cartlane_shipping_needed ? '' : ' cartlane-cart-section--hidden' ); ?>">
                <span><?php esc_html_e( 'Shipping', 'cartlane' ); ?></span>
                <span id="cartlane-shipping-value">
                    <?php
                    if ( $cartlane_shipping_total > 0 ) {
                        echo wp_kses_post( wc_price( $cartlane_shipping_total ) );
                    } else {
                        esc_html_e( 'Calculated at checkout', 'cartlane' );
                    }
                    ?>
                </span>
            </div>
            <p class="cartlane-taxes-note">
                <?php
                if ( WC()->cart->display_prices_including_tax() ) {
                    esc_html_e( 'Including taxes', 'cartlane' );
                } else {
                    esc_html_e( 'Taxes calculated at checkout', 'cartlane' );
                }
                ?>
            </p>
        </div>

        <a href="<?php echo esc_url( wc_get_checkout_url() ); ?>"
           class="cartlane-btn cartlane-btn--primary cartlane-checkout-btn">
            <?php esc_html_e( 'Proceed to Checkout', 'cartlane' ); ?>
            <span class="cartlane-btn-total"><?php echo wp_kses_post( WC()->cart->get_cart_total() ); ?></span>
        </a>

        <?php if ( $cartlane_show_view_cart ) : ?>
        <a href="<?php echo esc_url( wc_get_cart_url() ); ?>"
           class="cartlane-view-cart-link">
            <?php esc_html_e( 'View full cart', 'cartlane' ); ?>
        </a>
        <?php endif; ?>
    </div>

    <!-- Toast notification -->
    <div id="cartlane-toast" class="cartlane-toast" role="alert" aria-live="assertive"></div>
    <div id="cartlane-cart-live" class="cartlane-sr-only" aria-live="polite" aria-atomic="true"></div>
</div>

<!-- Cart trigger button (floating) -->
<button type="button" id="cartlane-cart-trigger"
        class="cartlane-cart-trigger cartlane-accent-<?php echo esc_attr( $cartlane_accent ); ?> cartlane-position-<?php echo esc_attr( $cartlane_position ); ?>"
        aria-label="<?php esc_attr_e( 'Open cart', 'cartlane' ); ?>"
        aria-expanded="false">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
    <?php if ( WC()->cart->get_cart_contents_count() > 0 ) : ?>
    <span class="cartlane-cart-count" aria-label="<?php echo esc_attr( WC()->cart->get_cart_contents_count() ); ?> <?php esc_attr_e( 'items in cart', 'cartlane' ); ?>">
        <?php echo esc_html( WC()->cart->get_cart_contents_count() ); ?>
    </span>
    <?php endif; ?>
</button>
