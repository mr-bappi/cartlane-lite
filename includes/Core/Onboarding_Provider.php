<?php
namespace CartLane\Core;

use CartLane\Modules\Analytics\Core\Cache_Version;

defined( 'ABSPATH' ) || exit;

/**
 * Builds the shared first-run onboarding and activation payload.
 */
final class Onboarding_Provider {

    private const TEST_EVENTS = [ 'add_to_cart', 'side_cart_open', 'checkout_view', 'bump_impression' ];

    private const FIRST_VALUE_EVENTS = [
        'side_cart_open',
        'checkout_view',
        'order_completed',
        'bump_converted',
        'cart_recovered',
        'recommendation_revenue',
        'upsell_revenue',
        'downsell_revenue',
    ];

    /**
     * @return array<string,mixed>
     */
    public function get(): array {
        $state        = Onboarding_State::get();
        $active_bumps = $this->active_order_bump_count();
        $readiness    = $this->store_readiness();
        $essentials   = $this->essential_modules( $active_bumps );
        $links        = $this->links();
        $test_flow    = $this->test_flow( $state, $active_bumps, $links['storefront'] );
        $steps        = $this->steps( $state, $readiness, $essentials, $test_flow );
        $completed    = count( array_filter( $steps, static fn( array $step ): bool => ! empty( $step['complete'] ) ) );
        $next_step    = $this->next_step( $steps );
        $first_value  = 'complete' === $state['status']
            ? $this->first_value_milestones( $state )
            : $this->empty_first_value( $state );
        $advanced     = 'complete' === $state['status']
            ? $this->advanced_setup_extension( $state, $first_value )
            : $this->empty_advanced_setup();

        return [
            'schema_version' => '1.3',
            'state'          => $state,
            'progress'       => [
                'completed' => $completed,
                'total'     => count( $steps ),
                'percent'   => (int) round( ( $completed / max( 1, count( $steps ) ) ) * 100 ),
            ],
            'steps'          => $steps,
            'next_step'      => $next_step,
            'readiness'      => $readiness,
            'essentials'     => $essentials,
            'test_flow'      => $test_flow,
            'summary'        => $this->summary( $essentials ),
            'first_value'    => $first_value,
            'advanced_setup' => $advanced,
            'links'          => $links,
            'plan'           => cartlane_is_pro() ? 'pro' : 'free',
        ];
    }

    /**
     * Returns only the data required by the Dashboard activation card.
     *
     * Completed stores avoid the readiness, essential-module, and guided-test
     * queries used by the full onboarding workspace. A single grouped event
     * query keeps the first-value milestone card current.
     *
     * @return array<string,mixed>
     */
    public function get_activation_journey(): array {
        $state = Onboarding_State::get();

        if ( 'complete' !== $state['status'] ) {
            return $this->get();
        }

        $steps       = $this->completed_steps();
        $first_value = $this->first_value_milestones( $state );

        return [
            'schema_version' => '1.2',
            'state'          => $state,
            'progress'       => [
                'completed' => count( $steps ),
                'total'     => count( $steps ),
                'percent'   => 100,
            ],
            'steps'          => $steps,
            'next_step'      => $steps[ count( $steps ) - 1 ],
            'first_value'    => $first_value,
            'advanced_setup' => $this->advanced_setup_extension( $state, $first_value ),
            'links'          => $this->links(),
        ];
    }

    public function apply_recommended_setup(): void {
        update_option( 'cartlane_side_cart_enabled', 'yes', false );
        update_option( 'cartlane_side_cart_show_reward', 'yes', false );
        update_option( 'cartlane_side_cart_show_coupon', 'yes', false );
        Cache_Version::bump();
    }

    /**
     * @param array<int,array<string,mixed>> $steps
     */
    public function required_milestones_complete( array $steps ): bool {
        foreach ( $steps as $step ) {
            if ( 'go_live' !== $step['key'] && empty( $step['complete'] ) ) {
                return false;
            }
        }

        return true;
    }

    /**
     * @return array<string,mixed>
     */
    private function store_readiness(): array {
        $woocommerce_active = class_exists( 'WooCommerce' );
        $cart_page_id       = function_exists( 'wc_get_page_id' ) ? absint( wc_get_page_id( 'cart' ) ) : 0;
        $checkout_page_id   = function_exists( 'wc_get_page_id' ) ? absint( wc_get_page_id( 'checkout' ) ) : 0;
        $cart_page_ready    = $cart_page_id > 0 && 'publish' === get_post_status( $cart_page_id );
        $checkout_ready     = $checkout_page_id > 0 && 'publish' === get_post_status( $checkout_page_id );
        $cron_ready         = false !== wp_next_scheduled( 'cartlane_check_abandoned_carts' );
        $permalinks_ready   = '' !== (string) get_option( 'permalink_structure', '' );

        $checks = [
            $this->readiness_check(
                'woocommerce',
                cartlane_i18n_text( 'WooCommerce', 'cartlane' ),
                $woocommerce_active,
                $woocommerce_active
                    ? sprintf(
                        /* translators: %s: WooCommerce version. */
                        cartlane_i18n_text( 'Version %s detected.', 'cartlane' ),
                        defined( 'WC_VERSION' ) ? WC_VERSION : ''
                    )
                    : cartlane_i18n_text( 'Install and activate WooCommerce to use CartLane.', 'cartlane' ),
                true
            ),
            $this->readiness_check(
                'cart_page',
                cartlane_i18n_text( 'Cart page', 'cartlane' ),
                $cart_page_ready,
                $cart_page_ready
                    ? cartlane_i18n_text( 'The WooCommerce cart page is published.', 'cartlane' )
                    : cartlane_i18n_text( 'Choose a published cart page in WooCommerce settings.', 'cartlane' ),
                true
            ),
            $this->readiness_check(
                'checkout_page',
                cartlane_i18n_text( 'Checkout page', 'cartlane' ),
                $checkout_ready,
                $checkout_ready
                    ? cartlane_i18n_text( 'The WooCommerce checkout page is published.', 'cartlane' )
                    : cartlane_i18n_text( 'Choose a published checkout page in WooCommerce settings.', 'cartlane' ),
                true
            ),
            $this->readiness_check(
                'background_jobs',
                cartlane_i18n_text( 'Background processing', 'cartlane' ),
                $cron_ready,
                $cron_ready
                    ? cartlane_i18n_text( 'Cart recovery checks are scheduled.', 'cartlane' )
                    : cartlane_i18n_text( 'Cart recovery processing needs attention.', 'cartlane' ),
                false
            ),
            $this->readiness_check(
                'permalinks',
                cartlane_i18n_text( 'Permalinks', 'cartlane' ),
                $permalinks_ready,
                $permalinks_ready
                    ? cartlane_i18n_text( 'Friendly store URLs are enabled.', 'cartlane' )
                    : cartlane_i18n_text( 'Plain permalinks can make storefront testing harder.', 'cartlane' ),
                false
            ),
        ];

        $blocking = array_filter(
            $checks,
            static fn( array $check ): bool => ! empty( $check['required'] ) && 'ready' !== $check['status']
        );

        return [
            'status'      => empty( $blocking ) ? 'ready' : 'needs_attention',
            'ready_count' => count( array_filter( $checks, static fn( array $check ): bool => 'ready' === $check['status'] ) ),
            'total_count' => count( $checks ),
            'checks'      => $checks,
        ];
    }

    /**
     * @param int $active_bumps Active Order Bump count.
     * @return array<string,mixed>
     */
    private function essential_modules( int $active_bumps ): array {
        $items = [
            [
                'key'         => 'side_cart',
                'label'       => cartlane_i18n_text( 'Side Cart', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Your first visible CartLane result: a fast cart drawer on the storefront.', 'cartlane' ),
                'status'      => 'yes' === get_option( 'cartlane_side_cart_enabled', 'yes' ) ? 'active' : 'inactive',
                'required'    => true,
                'route'       => '/side-cart',
            ],
            [
                'key'         => 'checkout',
                'label'       => cartlane_i18n_text( 'Checkout improvements', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Optional trust and urgency controls for the next step after cart.', 'cartlane' ),
                'status'      => 'yes' === get_option( 'cartlane_checkout_optimized', 'yes' ) ? 'active' : 'optional',
                'required'    => false,
                'route'       => '/checkout',
            ],
            [
                'key'         => 'cart_recovery',
                'label'       => cartlane_i18n_text( 'Cart recovery', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Optional follow-up workflow for shoppers who leave after sharing an email.', 'cartlane' ),
                'status'      => 'yes' === get_option( 'cartlane_abandon_enabled', 'yes' ) ? 'active' : 'optional',
                'required'    => false,
                'route'       => '/abandoned-cart',
            ],
            [
                'key'         => 'order_bump',
                'label'       => cartlane_i18n_text( 'Order Bump', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Add a relevant checkout offer after choosing a product.', 'cartlane' ),
                'status'      => $active_bumps > 0 ? 'active' : 'optional',
                'required'    => false,
                'count'       => $active_bumps,
                'route'       => '/order-bumps',
            ],
        ];

        $required_incomplete = array_filter(
            $items,
            static fn( array $item ): bool => ! empty( $item['required'] ) && 'active' !== $item['status']
        );

        return [
            'status' => empty( $required_incomplete ) ? 'ready' : 'needs_setup',
            'items'  => $items,
        ];
    }

    /**
     * @param array<string,mixed> $state          Current onboarding state.
     * @param int                 $active_bumps   Active Order Bump count.
     * @param string              $storefront_url Storefront launch URL.
     * @return array<string,mixed>
     */
    private function test_flow( array $state, int $active_bumps, string $storefront_url ): array {
        $session = Onboarding_Test_Session::public_payload( $storefront_url );
        $legacy  = 'complete' === $state['status'] && 'idle' === $session['status'];
        $counts  = '' !== $session['id']
            ? $this->test_event_counts( (string) $session['id'], (string) $session['started_at'] )
            : array_fill_keys( self::TEST_EVENTS, 0 );

        $checks = [
            [
                'key'         => 'add_to_cart',
                'label'       => cartlane_i18n_text( 'Product added to cart', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Add any published product from the storefront.', 'cartlane' ),
                'status'      => $legacy || ( $counts['add_to_cart'] ?? 0 ) > 0 ? 'complete' : 'pending',
                'required'    => true,
            ],
            [
                'key'         => 'side_cart_open',
                'label'       => cartlane_i18n_text( 'Side Cart opened', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Confirm the CartLane Side Cart opens after the product is added.', 'cartlane' ),
                'status'      => $legacy || ( $counts['side_cart_open'] ?? 0 ) > 0 ? 'complete' : 'pending',
                'required'    => true,
            ],
            [
                'key'         => 'checkout_view',
                'label'       => cartlane_i18n_text( 'Checkout reached', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Optional: continue from the Side Cart to WooCommerce checkout.', 'cartlane' ),
                'status'      => $legacy || ( $counts['checkout_view'] ?? 0 ) > 0 ? 'complete' : 'optional',
                'required'    => false,
            ],
            [
                'key'         => 'bump_impression',
                'label'       => cartlane_i18n_text( 'Order Bump displayed', 'cartlane' ),
                'description' => $active_bumps > 0
                    ? cartlane_i18n_text( 'Confirm the active checkout offer appears.', 'cartlane' )
                    : cartlane_i18n_text( 'Optional until an Order Bump is published.', 'cartlane' ),
                'status'      => $legacy
                    ? 'complete'
                    : ( $active_bumps <= 0
                        ? 'optional'
                        : ( ( $counts['bump_impression'] ?? 0 ) > 0 ? 'complete' : 'pending' ) ),
                'required'    => false,
            ],
        ];
        $required_pending = array_filter(
            $checks,
            static fn( array $check ): bool => ! empty( $check['required'] ) && 'complete' !== $check['status']
        );

        if ( empty( $required_pending ) && 'active' === $session['status'] ) {
            Onboarding_Test_Session::complete();
            $session = Onboarding_Test_Session::public_payload( $storefront_url );
        }

        return [
            'status'  => empty( $required_pending ) ? 'complete' : 'pending',
            'checks'  => $checks,
            'session' => array_merge( $session, [ 'legacy_evidence' => $legacy ] ),
        ];
    }

    /**
     * @param array<string,mixed> $state
     * @param array<string,mixed> $readiness
     * @param array<string,mixed> $essentials
     * @param array<string,mixed> $test_flow
     * @return array<int,array<string,mixed>>
     */
    private function steps( array $state, array $readiness, array $essentials, array $test_flow ): array {
        $definitions = [
            'store_check' => [
                'label'       => cartlane_i18n_text( 'Store check', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Confirm the WooCommerce foundation.', 'cartlane' ),
                'complete'    => 'ready' === $readiness['status'],
            ],
            'essentials'  => [
                'label'       => cartlane_i18n_text( 'Side Cart', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Prepare the first storefront result.', 'cartlane' ),
                'complete'    => 'ready' === $essentials['status'],
            ],
            'test_flow'   => [
                'label'       => cartlane_i18n_text( 'Test Side Cart', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Verify add-to-cart and Side Cart activity.', 'cartlane' ),
                'complete'    => 'complete' === $test_flow['status'],
            ],
            'go_live'     => [
                'label'       => cartlane_i18n_text( 'Go live', 'cartlane' ),
                'description' => cartlane_i18n_text( 'Finish setup and start measuring.', 'cartlane' ),
                'complete'    => 'complete' === $state['status'],
            ],
        ];

        $steps = [];
        foreach ( Onboarding_State::steps() as $key ) {
            $steps[] = array_merge( [ 'key' => $key ], $definitions[ $key ] );
        }

        return $steps;
    }

    /**
     * @return array<int,array<string,mixed>>
     */
    private function completed_steps(): array {
        $definitions = [
            'store_check' => cartlane_i18n_text( 'Store check', 'cartlane' ),
            'essentials'  => cartlane_i18n_text( 'Essentials', 'cartlane' ),
            'test_flow'   => cartlane_i18n_text( 'Test flow', 'cartlane' ),
            'go_live'     => cartlane_i18n_text( 'Go live', 'cartlane' ),
        ];

        $steps = [];
        foreach ( Onboarding_State::steps() as $key ) {
            $steps[] = [
                'key'      => $key,
                'label'    => $definitions[ $key ],
                'complete' => true,
            ];
        }

        return $steps;
    }

    /**
     * @param array<string,mixed> $essentials
     * @return array<int,array<string,mixed>>
     */
    private function summary( array $essentials ): array {
        $summary = [];
        foreach ( $essentials['items'] as $item ) {
            $summary[] = [
                'key'    => $item['key'],
                'label'  => $item['label'],
                'status' => $item['status'],
                'count'  => isset( $item['count'] ) ? absint( $item['count'] ) : null,
            ];
        }

        $summary[] = [
            'key'    => 'analytics',
            'label'  => cartlane_i18n_text( 'Analytics', 'cartlane' ),
            'status' => 'collecting',
            'count'  => null,
        ];

        return $summary;
    }

    /**
     * @return array<string,string>
     */
    private function links(): array {
        $shop_page_id = function_exists( 'wc_get_page_id' ) ? absint( wc_get_page_id( 'shop' ) ) : 0;
        $storefront   = $shop_page_id > 0 ? get_permalink( $shop_page_id ) : home_url( '/' );

        return [
            'storefront'           => esc_url_raw( $storefront ),
            'woocommerce_settings' => esc_url_raw( admin_url( 'admin.php?page=wc-settings&tab=advanced' ) ),
            'dashboard'            => '/',
        ];
    }

    /**
     * @param array<int,array<string,mixed>> $steps
     * @return array<string,mixed>
     */
    private function next_step( array $steps ): array {
        foreach ( $steps as $step ) {
            if ( empty( $step['complete'] ) ) {
                return $step;
            }
        }

        $last_step = end( $steps );

        return false !== $last_step ? $last_step : [ 'key' => 'go_live' ];
    }

    /**
     * @param array<string,mixed> $state Current onboarding state.
     * @return array<string,mixed>
     */
    private function first_value_milestones( array $state ): array {
        $events = $this->first_value_event_counts();
        $assist = $this->combined_event_evidence(
            $events,
            [ 'bump_converted', 'cart_recovered', 'recommendation_revenue', 'upsell_revenue', 'downsell_revenue' ]
        );

        $items = [
            $this->first_value_item(
                'live_side_cart',
                cartlane_i18n_text( 'First live Side Cart interaction', 'cartlane' ),
                cartlane_i18n_text( 'A real shopper opened the CartLane Side Cart outside the guided test session.', 'cartlane' ),
                $events['side_cart_open'] ?? [],
                true,
                '/analytics/events'
            ),
            $this->first_value_item(
                'live_checkout',
                cartlane_i18n_text( 'First live checkout reached', 'cartlane' ),
                cartlane_i18n_text( 'A real shopper continued into WooCommerce checkout.', 'cartlane' ),
                $events['checkout_view'] ?? [],
                true,
                '/analytics/events'
            ),
            $this->first_value_item(
                'completed_order',
                cartlane_i18n_text( 'First completed order tracked', 'cartlane' ),
                cartlane_i18n_text( 'CartLane recorded the first authoritative paid or completed order.', 'cartlane' ),
                $events['order_completed'] ?? [],
                true,
                '/analytics'
            ),
            $this->first_value_item(
                'cartlane_assist',
                cartlane_i18n_text( 'First CartLane revenue assist', 'cartlane' ),
                cartlane_i18n_text( 'An Order Bump, recovery, recommendation, or post-purchase offer contributed revenue.', 'cartlane' ),
                $assist,
                false,
                '/analytics'
            ),
        ];

        $required = array_values( array_filter( $items, static fn( array $item ): bool => ! empty( $item['required'] ) ) );
        $completed_required = count(
            array_filter( $required, static fn( array $item ): bool => 'complete' === $item['status'] )
        );
        $next = null;
        foreach ( $required as $item ) {
            if ( 'complete' !== $item['status'] ) {
                $next = $item;
                break;
            }
        }

        return [
            'status'         => $completed_required === count( $required ) ? 'complete' : ( $completed_required > 0 ? 'in_progress' : 'pending' ),
            'visible'        => ! in_array( 'first_value', $state['dismissed_prompts'] ?? [], true ),
            'completed'      => $completed_required,
            'total'          => count( $required ),
            'percent'        => (int) round( ( $completed_required / max( 1, count( $required ) ) ) * 100 ),
            'items'          => $items,
            'next_milestone' => $next,
        ];
    }

    /**
     * @param array<string,mixed> $state Current onboarding state.
     * @return array<string,mixed>
     */
    private function empty_first_value( array $state ): array {
        return [
            'status'         => 'locked',
            'visible'        => ! in_array( 'first_value', $state['dismissed_prompts'] ?? [], true ),
            'completed'      => 0,
            'total'          => 3,
            'percent'        => 0,
            'items'          => [],
            'next_milestone' => null,
        ];
    }

    /**
     * @param array<string,mixed> $state       Current onboarding state.
     * @param array<string,mixed> $first_value First-value milestone payload.
     * @return array<string,mixed>
     */
    private function advanced_setup_extension( array $state, array $first_value ): array {
        $default = $this->empty_advanced_setup();
        $context = [
            'state'       => $state,
            'first_value' => $first_value,
            'plan'        => cartlane_is_pro() ? 'pro' : 'free',
        ];

        /**
         * Filters the optional advanced setup extension shown after core onboarding.
         *
         * CartLane Pro may return presentation metadata only after authoritative
         * entitlement verification. The Free plugin remains the owner of the
         * onboarding route, state, and renderer.
         *
         * @param array<string,mixed> $default Default unavailable extension.
         * @param array<string,mixed> $context Core onboarding context.
         */
        $extension = apply_filters( 'cartlane_onboarding_advanced_setup', $default, $context );

        return $this->normalize_advanced_setup( is_array( $extension ) ? $extension : $default );
    }

    /**
     * @return array<string,mixed>
     */
    private function empty_advanced_setup(): array {
        return [
            'status'      => 'unavailable',
            'source'      => 'free',
            'title'       => '',
            'description' => '',
            'items'       => [],
        ];
    }

    /**
     * @param array<string,mixed> $extension Extension payload.
     * @return array<string,mixed>
     */
    private function normalize_advanced_setup( array $extension ): array {
        $status = sanitize_key( (string) ( $extension['status'] ?? 'unavailable' ) );
        $items  = [];

        foreach ( is_array( $extension['items'] ?? null ) ? $extension['items'] : [] as $item ) {
            if ( ! is_array( $item ) ) {
                continue;
            }

            $route = (string) ( $item['route'] ?? '' );
            if ( '' !== $route && ! str_starts_with( $route, '/' ) ) {
                $route = '';
            }

            $item_status = sanitize_key( (string) ( $item['status'] ?? 'ready' ) );
            if ( ! in_array( $item_status, [ 'ready', 'active', 'complete' ], true ) ) {
                $item_status = 'ready';
            }

            $items[] = [
                'key'         => sanitize_key( (string) ( $item['key'] ?? '' ) ),
                'label'       => sanitize_text_field( (string) ( $item['label'] ?? '' ) ),
                'description' => sanitize_text_field( (string) ( $item['description'] ?? '' ) ),
                'status'      => $item_status,
                'count'       => absint( $item['count'] ?? 0 ),
                'route'       => sanitize_text_field( $route ),
                'action_label'  => sanitize_text_field( (string) ( $item['action_label'] ?? '' ) ),
            ];
        }

        return [
            'status'      => 'available' === $status && ! empty( $items ) ? 'available' : 'unavailable',
            'source'      => sanitize_key( (string) ( $extension['source'] ?? 'free' ) ),
            'title'       => sanitize_text_field( (string) ( $extension['title'] ?? '' ) ),
            'description' => sanitize_text_field( (string) ( $extension['description'] ?? '' ) ),
            'items'       => $items,
        ];
    }

    /**
     * @param array<string,array<string,mixed>> $events Event evidence indexed by event type.
     * @param array<int,string>                  $types  Event types to combine.
     * @return array<string,mixed>
     */
    private function combined_event_evidence( array $events, array $types ): array {
        $count = 0;
        $first = '';

        foreach ( $types as $type ) {
            $evidence = is_array( $events[ $type ] ?? null ) ? $events[ $type ] : [];
            $count   += absint( $evidence['count'] ?? 0 );
            $seen     = sanitize_text_field( (string) ( $evidence['first_seen_at'] ?? '' ) );
            if ( '' !== $seen && ( '' === $first || strcmp( $seen, $first ) < 0 ) ) {
                $first = $seen;
            }
        }

        return [
            'count'         => $count,
            'first_seen_at' => $first,
        ];
    }

    /**
     * @param array<string,mixed> $evidence Event evidence.
     * @return array<string,mixed>
     */
    private function first_value_item(
        string $key,
        string $label,
        string $description,
        array $evidence,
        bool $required,
        string $route
    ): array {
        $count = absint( $evidence['count'] ?? 0 );

        return [
            'key'           => $key,
            'label'         => $label,
            'description'   => $description,
            'status'        => $count > 0 ? 'complete' : ( $required ? 'pending' : 'optional' ),
            'required'      => $required,
            'count'         => $count,
            'first_seen_at' => sanitize_text_field( (string) ( $evidence['first_seen_at'] ?? '' ) ),
            'route'         => $route,
        ];
    }

    /**
     * @return array<string,array<string,mixed>>
     */
    private function first_value_event_counts(): array {
        global $wpdb;
        $test_marker = '%"onboarding_test":true%';

        // Event names are fixed constants and every placeholder has an explicit value.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT event_type, COUNT(*) AS event_count, MIN(created_at) AS first_seen_at
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE event_type IN (%s, %s, %s, %s, %s, %s, %s, %s)
                   AND (meta IS NULL OR meta NOT LIKE %s)
                 GROUP BY event_type",
                self::FIRST_VALUE_EVENTS[0],
                self::FIRST_VALUE_EVENTS[1],
                self::FIRST_VALUE_EVENTS[2],
                self::FIRST_VALUE_EVENTS[3],
                self::FIRST_VALUE_EVENTS[4],
                self::FIRST_VALUE_EVENTS[5],
                self::FIRST_VALUE_EVENTS[6],
                self::FIRST_VALUE_EVENTS[7],
                $test_marker
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared

        $events = [];
        foreach ( self::FIRST_VALUE_EVENTS as $event_type ) {
            $events[ $event_type ] = [
                'count'         => 0,
                'first_seen_at' => '',
            ];
        }

        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $event_type = sanitize_key( (string) ( $row['event_type'] ?? '' ) );
            if ( ! array_key_exists( $event_type, $events ) ) {
                continue;
            }

            $events[ $event_type ] = [
                'count'         => absint( $row['event_count'] ?? 0 ),
                'first_seen_at' => sanitize_text_field( (string) ( $row['first_seen_at'] ?? '' ) ),
            ];
        }

        return $events;
    }

    /**
     * @return array<string,mixed>
     */
    private function readiness_check( string $key, string $label, bool $ready, string $description, bool $required ): array {
        return [
            'key'         => $key,
            'label'       => $label,
            'description' => $description,
            'status'      => $ready ? 'ready' : 'needs_attention',
            'required'    => $required,
        ];
    }

    private function active_order_bump_count(): int {
        global $wpdb;
        // The table name uses the trusted WordPress prefix and the query has no external values.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:disable WordPress.DB.PreparedSQL.NotPrepared
        $count = $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}wcf_order_bumps WHERE status = 1" );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        // phpcs:enable WordPress.DB.PreparedSQL.NotPrepared

        return absint( $count );
    }

    /**
     * @return array<string,int>
     */
    private function test_event_counts( string $session_id, string $started_at ): array {
        global $wpdb;
        $session_like = '%"onboarding_test_session_id":"' . $wpdb->esc_like( $session_id ) . '"%';

        // Event names are fixed constants and every placeholder has an explicit value.
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
        // phpcs:disable WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
        $rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT event_type, COUNT(*) AS event_count
                 FROM {$wpdb->prefix}wcf_analytics
                 WHERE event_type IN (%s, %s, %s, %s)
                   AND created_at >= %s
                   AND meta LIKE %s
                 GROUP BY event_type",
                self::TEST_EVENTS[0],
                self::TEST_EVENTS[1],
                self::TEST_EVENTS[2],
                self::TEST_EVENTS[3],
                $started_at,
                $session_like
            ),
            ARRAY_A
        );
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.DirectQuery
        // phpcs:enable WordPress.DB.DirectDatabaseQuery.NoCaching
        // phpcs:enable WordPress.DB.PreparedSQL.InterpolatedNotPrepared

        $counts = array_fill_keys( self::TEST_EVENTS, 0 );
        foreach ( is_array( $rows ) ? $rows : [] as $row ) {
            $event_type = sanitize_key( (string) ( $row['event_type'] ?? '' ) );
            if ( array_key_exists( $event_type, $counts ) ) {
                $counts[ $event_type ] = absint( $row['event_count'] ?? 0 );
            }
        }

        return $counts;
    }
}
