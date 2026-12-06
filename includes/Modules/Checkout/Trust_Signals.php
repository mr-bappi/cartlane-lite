<?php
namespace CartLane\Modules\Checkout;

defined( 'ABSPATH' ) || exit;

class Trust_Signals {

    public function __construct() {
        if ( 'yes' !== get_option( 'cartlane_checkout_trust_badges', 'yes' ) ) {
            return;
        }
        add_action( 'woocommerce_review_order_before_submit', [ $this, 'render_trust_badges' ], 5 );
    }

    public function render_trust_badges(): void {
        $badges = $this->get_badges();
        if ( empty( $badges ) ) {
            return;
        }
        ?>
        <div class="cartlane-trust-badges">
            <?php foreach ( $badges as $badge ) : ?>
            <div class="cartlane-trust-badge">
                <span class="cartlane-trust-badge__icon" aria-hidden="true">
                    <?php echo wp_kses( $this->get_icon_svg( (string) $badge['icon'] ), $this->svg_allowed_tags() ); ?>
                </span>
                <span class="cartlane-trust-badge__text"><?php echo esc_html( $badge['text'] ); ?></span>
            </div>
            <?php endforeach; ?>
        </div>
        <?php
    }

    private function get_badges(): array {
        $selected = get_option( 'cartlane_checkout_trust_items', [ 'secure', 'ssl', 'payment' ] );
        if ( ! is_array( $selected ) ) {
            $selected = [ 'secure', 'ssl', 'payment' ];
        }

        $catalog = [
            'secure'  => [ 'icon' => 'lock', 'text' => cartlane_i18n_text( 'Secure Checkout', 'cartlane' ) ],
            'ssl'     => [ 'icon' => 'shield', 'text' => cartlane_i18n_text( 'SSL Encrypted', 'cartlane' ) ],
            'payment' => [ 'icon' => 'star', 'text' => cartlane_i18n_text( 'Protected Payment', 'cartlane' ) ],
            'returns' => [ 'icon' => 'return', 'text' => cartlane_i18n_text( 'Returns Policy', 'cartlane' ) ],
        ];
        $badges  = [];

        foreach ( $selected as $key ) {
            $key = sanitize_key( (string) $key );
            if ( isset( $catalog[ $key ] ) ) {
                $badges[] = $catalog[ $key ];
            }
        }

        /**
         * Filters checkout trust badges after CartLane settings are applied.
         *
         * @param array $badges Selected trust badge payloads.
         */
        return apply_filters( 'cartlane_trust_badges', $badges );
    }

    private function get_icon_svg( string $icon ): string {
        $icons = [
            'lock' => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="11" width="16" height="10" rx="2" ry="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>',
            'shield' => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
            'return' => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-1a7 7 0 0 0-7-7H4"></path></svg>',
            'star' => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polygon points="12 2 15.1 8.3 22 9.3 17 14.2 18.2 21 12 17.8 5.8 21 7 14.2 2 9.3 8.9 8.3 12 2"></polygon></svg>',
        ];

        return isset( $icons[ $icon ] ) ? $icons[ $icon ] : $icons['lock'];
    }

    private function svg_allowed_tags(): array {
        return [
            'svg'      => [
                'xmlns'            => true,
                'viewbox'          => true,
                'fill'             => true,
                'stroke'           => true,
                'stroke-width'     => true,
                'stroke-linecap'   => true,
                'stroke-linejoin'  => true,
                'aria-hidden'      => true,
                'focusable'        => true,
            ],
            'path'     => [ 'd' => true ],
            'rect'     => [ 'x' => true, 'y' => true, 'width' => true, 'height' => true, 'rx' => true, 'ry' => true ],
            'polyline' => [ 'points' => true ],
            'polygon'  => [ 'points' => true ],
        ];
    }
}
