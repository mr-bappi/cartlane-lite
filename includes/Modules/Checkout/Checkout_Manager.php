<?php
namespace CartLane\Modules\Checkout;

defined( 'ABSPATH' ) || exit;

class Checkout_Manager {

    public function __construct() {
        if ( 'yes' !== get_option( 'cartlane_checkout_optimized', 'yes' ) ) {
            return;
        }

        new Trust_Signals();
        new Field_Editor();

        add_filter( 'body_class', [ $this, 'add_checkout_preset_class' ] );

        // Multi-step checkout
        if ( 'yes' === get_option( 'cartlane_checkout_multistep', 'no' ) ) {
            add_filter( 'body_class', [ $this, 'add_multistep_class' ] );
        }

        // Countdown timer
        if ( 'yes' === get_option( 'cartlane_checkout_countdown', 'no' ) ) {
            add_action( 'woocommerce_before_checkout_form', [ $this, 'render_countdown_timer' ] );
        }

        // Step indicators (always on)
        add_action( 'woocommerce_checkout_before_customer_details', [ $this, 'render_step_indicators' ] );

        // Stock scarcity
        if ( 'yes' === get_option( 'cartlane_checkout_stock_scarcity', 'yes' ) ) {
            add_action( 'woocommerce_review_order_before_submit', [ $this, 'render_stock_scarcity' ] );
        }
    }

    public function add_multistep_class( array $classes ): array {
        if ( is_checkout() ) {
            $classes[] = 'cartlane-multistep-checkout';
        }
        return $classes;
    }

    public function add_checkout_preset_class( array $classes ): array {
        if ( ! is_checkout() ) {
            return $classes;
        }

        $preset  = sanitize_key( (string) get_option( 'cartlane_checkout_color_preset', 'sky' ) );
        $allowed = cartlane_is_pro()
            ? [ 'sky', 'emerald', 'violet', 'amber', 'rose' ]
            : [ 'sky', 'emerald' ];
        $preset  = in_array( $preset, $allowed, true ) ? $preset : 'sky';

        $classes[] = 'cartlane-checkout-preset-' . $preset;
        return $classes;
    }

    public function render_countdown_timer(): void {
        $minutes = (int) get_option( 'cartlane_checkout_countdown_mins', 15 );
        $minutes = max( 1, min( 120, $minutes ) );
        ?>
        <div class="cartlane-countdown-banner" data-minutes="<?php echo esc_attr( $minutes ); ?>">
            <span class="cartlane-countdown-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="13" r="8"></circle>
                    <path d="M12 9v4l2.5 2.5"></path>
                    <path d="M9 2h6"></path>
                </svg>
            </span>
            <span class="cartlane-countdown-text">
                <?php esc_html_e( 'Complete your order in', 'cartlane' ); ?>
            </span>
            <span class="cartlane-countdown-timer" id="cartlane-countdown">
                <span class="cartlane-countdown-mins"><?php echo esc_html( str_pad( $minutes, 2, '0', STR_PAD_LEFT ) ); ?></span>:<span class="cartlane-countdown-secs">00</span>
            </span>
        </div>
        <?php
    }

    public function render_step_indicators(): void {
        ?>
        <div class="cartlane-checkout-steps">
            <div class="cartlane-step cartlane-step--active" data-step="1">
                <div class="cartlane-step__number">1</div>
                <div class="cartlane-step__label"><?php esc_html_e( 'Contact', 'cartlane' ); ?></div>
            </div>
            <div class="cartlane-step-divider"></div>
            <div class="cartlane-step" data-step="2">
                <div class="cartlane-step__number">2</div>
                <div class="cartlane-step__label"><?php esc_html_e( 'Shipping', 'cartlane' ); ?></div>
            </div>
            <div class="cartlane-step-divider"></div>
            <div class="cartlane-step" data-step="3">
                <div class="cartlane-step__number">3</div>
                <div class="cartlane-step__label"><?php esc_html_e( 'Payment', 'cartlane' ); ?></div>
            </div>
        </div>
        <?php
    }

    public function render_stock_scarcity(): void {
        if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
            return;
        }

        $threshold = min( 50, max( 1, (int) get_option( 'cartlane_checkout_stock_threshold', 5 ) ) );

        foreach ( WC()->cart->get_cart() as $item ) {
            $product = $item['data'];
            if ( $product && $product->managing_stock() ) {
                $stock = $product->get_stock_quantity();
                if ( $stock !== null && $stock <= $threshold && $stock > 0 ) {
                    echo '<div class="cartlane-stock-warning">';
                    echo '<span class="cartlane-stock-icon" aria-hidden="true">';
                    echo '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">';
                    echo '<path d="M12 2s4 4 4 8a4 4 0 0 1-8 0c0-4 4-8 4-8Z"></path>';
                    echo '<path d="M12 10s2 2 2 4a2 2 0 0 1-4 0c0-2 2-4 2-4Z"></path>';
                    echo '</svg>';
                    echo '</span> ';
                    echo '<strong>' . esc_html( $product->get_name() ) . '</strong> ';
                    echo esc_html(
                        sprintf(
                            /* translators: %d: stock quantity */
                            cartlane_i18n_text( '- Only %d left in stock!', 'cartlane' ),
                            (int) $stock
                        )
                    );
                    echo '</div>';
                }
            }
        }
    }
}
