<?php
namespace CartLane\Modules\AbandonedCart;

defined( 'ABSPATH' ) || exit;

class Privacy {

    private const EXPORTER_SLUG = 'cartlane-abandoned-carts';

    public function __construct() {
        add_filter( 'wp_privacy_personal_data_exporters', [ $this, 'register_exporter' ] );
        add_filter( 'wp_privacy_personal_data_erasers', [ $this, 'register_eraser' ] );
        add_action( 'admin_init', [ $this, 'register_privacy_policy_content' ] );
    }

    public function register_exporter( array $exporters ): array {
        $exporters[ self::EXPORTER_SLUG ] = [
            'exporter_friendly_name' => cartlane_i18n_text( 'CartLane abandoned carts', 'cartlane' ),
            'callback'               => [ $this, 'export_personal_data' ],
        ];

        return $exporters;
    }

    public function register_eraser( array $erasers ): array {
        $erasers[ self::EXPORTER_SLUG ] = [
            'eraser_friendly_name' => cartlane_i18n_text( 'CartLane abandoned carts', 'cartlane' ),
            'callback'             => [ $this, 'erase_personal_data' ],
        ];

        return $erasers;
    }

    public function export_personal_data( string $email_address, int $page = 1 ): array {
        global $wpdb;

        $email_address = sanitize_email( $email_address );
        $page          = max( 1, absint( $page ) );
        $per_page      = 50;
        $offset        = ( $page - 1 ) * $per_page;

        if ( ! is_email( $email_address ) ) {
            return [
                'data' => [],
                'done' => true,
            ];
        }

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $records = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT id, email, phone, cart_contents, cart_total, recovered_revenue, currency, status, emails_sent, last_activity, recovered_at, consent_status, source, order_id, email_1_sent_at, email_2_sent_at, email_3_sent_at, last_email_error, failed_email_attempts, unsubscribed_at, expires_at, created_at, updated_at
                 FROM {$wpdb->prefix}wcf_abandoned_carts
                 WHERE email = %s
                 ORDER BY last_activity DESC
                 LIMIT %d OFFSET %d",
                $email_address,
                $per_page,
                $offset
            ),
            ARRAY_A
        );

        $data = [];
        foreach ( $records as $record ) {
            $data[] = [
                'group_id'    => self::EXPORTER_SLUG,
                'group_label' => cartlane_i18n_text( 'CartLane abandoned carts', 'cartlane' ),
                'item_id'     => 'cartlane-abandoned-cart-' . absint( $record['id'] ),
                'data'        => $this->format_export_record( $record ),
            ];
        }

        return [
            'data' => $data,
            'done' => count( $records ) < $per_page,
        ];
    }

    // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed -- WordPress personal-data eraser callbacks must accept the page argument.
    public function erase_personal_data( string $email_address, int $page = 1 ): array {
        global $wpdb;

        $email_address = sanitize_email( $email_address );
        if ( ! is_email( $email_address ) ) {
            return [
                'items_removed'  => false,
                'items_retained' => false,
                'messages'       => [],
                'done'           => true,
            ];
        }

        $suppression_retained = Cart_Tracker::retain_email_suppression_hash( $email_address );

        // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery,WordPress.DB.DirectDatabaseQuery.NoCaching
        $deleted = $wpdb->delete(
            $wpdb->prefix . 'wcf_abandoned_carts',
            [ 'email' => $email_address ],
            [ '%s' ]
        );

        return [
            'items_removed'  => false !== $deleted && $deleted > 0,
            'items_retained' => $suppression_retained,
            'messages'       => false !== $deleted && $deleted > 0 && $suppression_retained
                ? [ cartlane_i18n_text( 'CartLane removed abandoned cart records and retained a non-reversible suppression hash to prevent future cart reminders.', 'cartlane' ) ]
                : [],
            'done'           => true,
        ];
    }

    public function register_privacy_policy_content(): void {
        if ( ! function_exists( 'wp_add_privacy_policy_content' ) ) {
            return;
        }

        $content = wp_kses_post(
            wpautop(
                esc_html__(
                    'CartLane may capture checkout email address, phone number, cart contents, cart total, currency, recovery status, email send timestamps, recovery order ID, and unsubscribe status for abandoned cart recovery. This data is used to send cart reminder emails, restore carts from recovery links, measure recovery performance, honor unsubscribe requests, and remove stale records according to the configured retention period. When personal data is erased, CartLane removes abandoned cart records and may retain a non-reversible suppression hash to avoid sending future cart reminders to the erased address.',
                    'cartlane'
                )
            )
        );

        wp_add_privacy_policy_content( 'CartLane', $content );
    }

    private function format_export_record( array $record ): array {
        $items = $this->summarize_cart_contents( (string) ( $record['cart_contents'] ?? '' ) );

        return [
            [
                'name'  => cartlane_i18n_text( 'Email address', 'cartlane' ),
                'value' => sanitize_email( (string) ( $record['email'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Phone number', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['phone'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Cart items', 'cartlane' ),
                'value' => implode( ', ', $items ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Cart total', 'cartlane' ),
                'value' => (string) (float) ( $record['cart_total'] ?? 0 ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Recovered revenue', 'cartlane' ),
                'value' => (string) (float) ( $record['recovered_revenue'] ?? 0 ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Currency', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['currency'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Recovery status', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['status'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Emails sent', 'cartlane' ),
                'value' => (string) absint( $record['emails_sent'] ?? 0 ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Consent status', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['consent_status'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Capture source', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['source'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Recovered order ID', 'cartlane' ),
                'value' => (string) absint( $record['order_id'] ?? 0 ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Last activity', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['last_activity'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Email 1 sent at', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['email_1_sent_at'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Email 2 sent at', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['email_2_sent_at'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Email 3 sent at', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['email_3_sent_at'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Recovered at', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['recovered_at'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Unsubscribed at', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['unsubscribed_at'] ?? '' ) ),
            ],
            [
                'name'  => cartlane_i18n_text( 'Expires at', 'cartlane' ),
                'value' => sanitize_text_field( (string) ( $record['expires_at'] ?? '' ) ),
            ],
        ];
    }

    private function summarize_cart_contents( string $cart_contents ): array {
        $decoded = json_decode( $cart_contents, true );
        if ( ! is_array( $decoded ) ) {
            return [];
        }

        $items = [];
        foreach ( $decoded as $item ) {
            if ( ! is_array( $item ) ) {
                continue;
            }

            $product_id          = absint( $item['product_id'] ?? 0 );
            $variation_id        = absint( $item['variation_id'] ?? 0 );
            $quantity            = max( 1, absint( $item['quantity'] ?? 1 ) );
            $resolved_product_id = $variation_id > 0 ? $variation_id : $product_id;
            $product             = null;

            if ( function_exists( 'wc_get_product' ) ) {
                $product = wc_get_product( $resolved_product_id );
            }
            $name         = $product ? wp_strip_all_tags( $product->get_name() ) : cartlane_i18n_text( 'Unavailable product', 'cartlane' );

            $items[] = sprintf(
                /* translators: 1: product name, 2: quantity */
                cartlane_i18n_text( '%1$s (qty: %2$d)', 'cartlane' ),
                $name,
                absint( $quantity )
            );
        }

        return $items;
    }
}
