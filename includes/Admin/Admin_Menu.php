<?php
namespace CartLane\Admin;

defined( 'ABSPATH' ) || exit;

class Admin_Menu {

    public function __construct() {
        add_action( 'admin_menu', [ $this, 'register_menus' ] );
        add_action( 'admin_enqueue_scripts', [ $this, 'enqueue_assets' ] );
    }

    public function register_menus(): void {
        // Main menu
        add_menu_page(
            cartlane_i18n_text( 'CartLane', 'cartlane' ),
            cartlane_i18n_text( 'CartLane', 'cartlane' ),
            'manage_woocommerce',
            'cartlane',
            [ $this, 'render_spa' ],
            $this->get_menu_icon(),
            56
        );

        // Sub pages (they all render the same SPA, React Router handles routing)
        $sub_pages = [
            'cartlane'               => cartlane_i18n_text( 'Dashboard', 'cartlane' ),
            'cartlane-side-cart'     => cartlane_i18n_text( 'Side Cart', 'cartlane' ),
            'cartlane-checkout'      => cartlane_i18n_text( 'Checkout', 'cartlane' ),
            'cartlane-order-bumps'   => cartlane_i18n_text( 'Order Bumps', 'cartlane' ),
            'cartlane-abandoned-cart'=> cartlane_i18n_text( 'Abandoned Cart', 'cartlane' ),
            'cartlane-analytics'     => cartlane_i18n_text( 'Analytics', 'cartlane' ),
            'cartlane-settings'      => cartlane_i18n_text( 'Settings', 'cartlane' ),
            'cartlane-integrations'  => cartlane_i18n_text( 'Integrations', 'cartlane' ),
            'cartlane-recommendations' => cartlane_i18n_text( 'Smart Offers', 'cartlane' ),
            'cartlane-upgrade'       => cartlane_i18n_text( 'Upgrade to Pro', 'cartlane' ),
        ];

        $first = true;
        foreach ( $sub_pages as $slug => $title ) {
            if ( $first ) {
                // First sub page replaces the parent "CartLane" label
                add_submenu_page( 'cartlane', $title, $title, 'manage_woocommerce', $slug, [ $this, 'render_spa' ] );
                $first = false;
            } else {
                add_submenu_page( 'cartlane', $title, $title, 'manage_woocommerce', $slug, [ $this, 'render_spa' ] );
            }
        }
    }

    public function render_spa(): void {
        $admin_color_preset = $this->get_admin_color_preset();
        ?>
        <div
            id="cartlane-admin-app"
            class="cartlane-admin-wrapper cartlane-admin-theme"
            data-cartlane-preset="<?php echo esc_attr( $admin_color_preset ); ?>"
        >
            <div class="cartlane-loading-screen">
                <div class="cartlane-spinner"></div>
                <p><?php esc_html_e( 'Loading CartLane...', 'cartlane' ); ?></p>
            </div>
        </div>
        <?php
    }

    public function enqueue_assets( string $hook ): void {
        if ( strpos( $hook, 'cartlane' ) === false ) {
            return;
        }

        // React SPA
        $asset_file = CARTLANE_PATH . 'assets/js/admin-app.asset.php';
        $deps       = [ 'wp-element', 'wp-i18n', 'wp-api-fetch' ];
        $version    = $this->asset_version( 'assets/js/admin-app.js' );

        if ( file_exists( $asset_file ) ) {
            $asset   = require $asset_file;
            $deps    = $asset['dependencies'];
            $version = isset( $asset['version'] ) && $asset['version']
                ? (string) $asset['version']
                : $this->asset_version( 'assets/js/admin-app.js' );
        }

        /**
         * Filters dependencies for the shared CartLane admin SPA runtime.
         *
         * Commercial extensions may register a lightweight route manifest here.
         *
         * @param string[] $deps Script handles that must load before the SPA host.
         */
        $deps = apply_filters( 'cartlane_admin_script_dependencies', $deps );
        $deps = is_array( $deps ) ? array_values( array_unique( array_map( 'sanitize_key', $deps ) ) ) : [];

        wp_dequeue_style( 'cartlane-admin' );
        wp_deregister_style( 'cartlane-admin' );
        wp_dequeue_script( 'cartlane-admin-app' );
        wp_deregister_script( 'cartlane-admin-app' );

        wp_enqueue_style(
            'cartlane-admin-ui',
            CARTLANE_URL . 'assets/css/admin-app.css',
            [ 'wp-components' ],
            $this->asset_version( 'assets/css/admin-app.css' )
        );

        wp_enqueue_script(
            'cartlane-admin-app-runtime',
            CARTLANE_URL . 'assets/js/admin-app.js',
            $deps,
            $version,
            true
        );

        wp_set_script_translations( 'cartlane-admin-app-runtime', 'cartlane', CARTLANE_PATH . 'languages' );

        wp_localize_script( 'cartlane-admin-app-runtime', 'cartlaneAdmin', $this->get_script_data() );
    }

    private function asset_version( string $relative_path ): string {
        $file = CARTLANE_PATH . ltrim( $relative_path, '/' );
        if ( file_exists( $file ) ) {
            $mtime     = (string) filemtime( $file );
            $file_hash = sha1_file( $file );
            $hash      = substr( is_string( $file_hash ) ? $file_hash : '', 0, 8 );
            return $hash ? "{$mtime}-{$hash}" : $mtime;
        }

        return CARTLANE_VERSION;
    }

    private function get_script_data(): array {
        return [
            'apiUrl'           => rest_url( 'cartlane/v1' ),
            'ajaxUrl'          => admin_url( 'admin-ajax.php' ),
            'nonce'            => wp_create_nonce( 'wp_rest' ),
            'noticeNonce'      => wp_create_nonce( 'cartlane_nonce' ),
            'isProInstalled' => defined( 'CARTLANE_PRO_VERSION' ),
            'isPro'            => cartlane_is_pro(),
            'plan'             => cartlane_is_pro() ? 'pro' : 'free',
            'features'         => cartlane_feature_access_map(),
            'upgradeUrl'       => \CartLane\Core\Feature_Access::upgrade_url(),
            'docsUrl'          => 'https://wordpress.org/plugins/cartlane/',
            'pluginUrl'        => CARTLANE_URL,
            'version'          => CARTLANE_VERSION,
            'adminUrl'         => admin_url( 'admin.php' ),
            'siteUrl'          => get_site_url(),
            'adminColorPreset' => $this->get_admin_color_preset(),
            'currency'         => \CartLane\Core\Currency::meta(),
            'woocommerce'      => [
                'active'  => class_exists( 'WooCommerce' ),
                'version' => defined( 'WC_VERSION' ) ? WC_VERSION : '',
            ],
            'wc'         => [
                'active'      => class_exists( 'WooCommerce' ),
                'version'     => defined( 'WC_VERSION' ) ? WC_VERSION : '',
                'checkoutUrl' => wc_get_checkout_url(),
                'cartUrl'     => wc_get_cart_url(),
            ],
        ];
    }

    private function get_admin_color_preset(): string {
        $preset  = sanitize_key( (string) get_option( 'cartlane_admin_color_preset', 'emerald' ) );
        $allowed = [ 'emerald', 'sky', 'violet', 'amber', 'rose' ];

        return in_array( $preset, $allowed, true ) ? $preset : 'emerald';
    }

    private function get_menu_icon(): string {
        return 'dashicons-cart';
    }
}
