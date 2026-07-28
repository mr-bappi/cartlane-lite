<?php
namespace CartLane\Modules\Analytics;

defined( 'ABSPATH' ) || exit;

/**
 * Canonical deterministic customer-segment definitions owned by CartLane Free.
 */
final class Customer_Segment_Definitions {

    public const SCHEMA_VERSION = '1.0';

    private const DEFAULT_MINIMUM_POPULATION = 5;
    private const MAXIMUM_MINIMUM_POPULATION = 100;
    private const DEFAULT_HISTORY_DAYS       = 730;

    /**
     * Return the stable segment vocabulary exposed by the aggregate API.
     *
     * @return array<string,array<string,mixed>>
     */
    public static function all(): array {
        return [
            'new_customer' => self::definition(
                'new_customer',
                'customer_recency',
                cartlane_i18n_text( 'New customers', 'cartlane' ),
                cartlane_i18n_text(
                    'Registered customers with no completed order observed by CartLane before the selected period.',
                    'cartlane'
                ),
                'customers'
            ),
            'returning_customer' => self::definition(
                'returning_customer',
                'customer_recency',
                cartlane_i18n_text( 'Returning customers', 'cartlane' ),
                cartlane_i18n_text(
                    'Registered customers with a completed order observed by CartLane before the selected period.',
                    'cartlane'
                ),
                'customers'
            ),
            'guest_customer' => self::definition(
                'guest_customer',
                'account_type',
                cartlane_i18n_text( 'Guest customers', 'cartlane' ),
                cartlane_i18n_text( 'Commerce sessions and completed orders without a registered customer ID.', 'cartlane' ),
                'customers'
            ),
            'registered_customer' => self::definition(
                'registered_customer',
                'account_type',
                cartlane_i18n_text( 'Registered customers', 'cartlane' ),
                cartlane_i18n_text( 'Commerce activity linked to a registered WordPress customer account.', 'cartlane' ),
                'customers'
            ),
            'first_order' => self::definition(
                'first_order',
                'order_recency',
                cartlane_i18n_text( 'First orders', 'cartlane' ),
                cartlane_i18n_text(
                    'Completed registered-customer orders with no completed order observed before the selected period.',
                    'cartlane'
                ),
                'orders'
            ),
            'repeat_order' => self::definition(
                'repeat_order',
                'order_recency',
                cartlane_i18n_text( 'Repeat orders', 'cartlane' ),
                cartlane_i18n_text(
                    'Completed registered-customer orders following an order observed before or earlier in the selected period.',
                    'cartlane'
                ),
                'orders'
            ),
            'high_value_customer' => self::definition(
                'high_value_customer',
                'customer_value',
                cartlane_i18n_text( 'High-value customers', 'cartlane' ),
                cartlane_i18n_text( 'Registered customers in the top observed revenue quartile for the selected period.', 'cartlane' ),
                'customers'
            ),
            'discount_sensitive_customer' => self::definition(
                'discount_sensitive_customer',
                'purchase_behavior',
                cartlane_i18n_text( 'Discount-sensitive customers', 'cartlane' ),
                cartlane_i18n_text( 'Customers or sessions with an observed coupon or recovery-discount signal.', 'cartlane' ),
                'customers'
            ),
            'recovered_customer' => self::definition(
                'recovered_customer',
                'recovery_behavior',
                cartlane_i18n_text( 'Recovered customers', 'cartlane' ),
                cartlane_i18n_text( 'Customers or sessions linked to a recovered abandoned cart.', 'cartlane' ),
                'customers'
            ),
            'high_cart_value_session' => self::definition(
                'high_cart_value_session',
                'session_value',
                cartlane_i18n_text( 'High cart-value sessions', 'cartlane' ),
                cartlane_i18n_text( 'Commerce sessions in the top observed cart-value quartile for the selected period.', 'cartlane' ),
                'sessions'
            ),
            'product_category_affinity' => self::definition(
                'product_category_affinity',
                'catalog_affinity',
                cartlane_i18n_text( 'Top product or category affinity', 'cartlane' ),
                cartlane_i18n_text( 'The product or category engaging the largest minimum-safe observed audience.', 'cartlane' ),
                'customers'
            ),
        ];
    }

    /**
     * Return the canonical filter keys accepted by Analytics APIs.
     *
     * @return array<int,string>
     */
    public static function keys(): array {
        return array_keys( self::all() );
    }

    public static function normalize_key( mixed $key ): string {
        $key = sanitize_key( (string) $key );

        return in_array( $key, self::keys(), true ) ? $key : '';
    }

    public static function is_valid_key( mixed $key ): bool {
        return '' !== self::normalize_key( $key );
    }

    public static function minimum_population(): int {
        $minimum = (int) apply_filters(
            'cartlane_customer_segment_minimum_population',
            self::DEFAULT_MINIMUM_POPULATION
        );

        return min( self::MAXIMUM_MINIMUM_POPULATION, max( self::DEFAULT_MINIMUM_POPULATION, $minimum ) );
    }

    public static function history_lookback_days(): int {
        $days = (int) apply_filters(
            'cartlane_customer_segment_history_lookback_days',
            self::DEFAULT_HISTORY_DAYS
        );

        return min( 1095, max( 30, $days ) );
    }

    /**
     * @return array<string,mixed>
     */
    private static function definition(
        string $key,
        string $family,
        string $label,
        string $description,
        string $population_unit
    ): array {
        return [
            'key'                    => $key,
            'family'                 => $family,
            'label'                  => $label,
            'description'            => $description,
            'population_unit'        => $population_unit,
            'privacy_classification' => 'commerce_behavior',
            'aggregate_only'         => true,
        ];
    }

    private function __construct() {}
}
