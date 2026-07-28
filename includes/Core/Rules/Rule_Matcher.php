<?php
namespace CartLane\Core\Rules;

defined( 'ABSPATH' ) || exit;

class Rule_Matcher {

    private Rule_Sanitizer $sanitizer;

    public function __construct( ?Rule_Sanitizer $sanitizer = null ) {
        $this->sanitizer = $sanitizer ?? new Rule_Sanitizer();
    }

    public function matches( mixed $rules, array|Rule_Context $context = [] ): bool {
        $rule_group = $this->sanitizer->sanitize( $rules );
        $context    = $context instanceof Rule_Context ? $context : Rule_Context::from_array( $context );

        return $this->matches_group( $rule_group, $context );
    }

    private function matches_group( array $group, Rule_Context $context ): bool {
        $relation = 'or' === ( $group['relation'] ?? 'and' ) ? 'or' : 'and';
        $results  = [];

        foreach ( (array) ( $group['conditions'] ?? [] ) as $condition ) {
            $results[] = $this->matches_condition( is_array( $condition ) ? $condition : [], $context );
        }

        foreach ( (array) ( $group['groups'] ?? [] ) as $nested_group ) {
            if ( is_array( $nested_group ) ) {
                $results[] = $this->matches_group( $nested_group, $context );
            }
        }

        if ( empty( $results ) ) {
            return true;
        }

        return 'or' === $relation ? in_array( true, $results, true ) : ! in_array( false, $results, true );
    }

    private function matches_condition( array $condition, Rule_Context $context ): bool {
        $type     = sanitize_key( (string) ( $condition['type'] ?? '' ) );
        $operator = sanitize_key( (string) ( $condition['operator'] ?? '' ) );
        $value    = $condition['value'] ?? null;

        if ( 'cart_subtotal' === $type ) {
            return $this->compare_number( $context->cart_subtotal(), (float) $value, $operator );
        }

        if ( 'cart_item_count' === $type ) {
            return $this->compare_number( $context->cart_item_count(), (float) absint( $value ), $operator );
        }

        if ( 'cart_product_includes' === $type ) {
            return $this->matches_list( $context->cart_product_ids(), $this->normalize_int_list( $value ), $operator );
        }

        if ( 'cart_category_includes' === $type ) {
            return $this->matches_list( $context->cart_category_ids(), $this->normalize_int_list( $value ), $operator );
        }

        if ( 'customer_logged_in' === $type ) {
            return $context->customer_logged_in() === (bool) $value;
        }

        if ( 'customer_role' === $type ) {
            return $this->matches_list( $context->customer_roles(), $this->normalize_key_list( $value ), $operator );
        }

        if ( 'date_range' === $type ) {
            return $this->matches_date_range( is_array( $value ) ? $value : [], $context->now() );
        }

        return false;
    }

    private function compare_number( float $actual, float $expected, string $operator ): bool {
        if ( 'lte' === $operator ) {
            return $actual <= $expected;
        }

        return $actual >= $expected;
    }

    private function matches_list( array $actual, array $required, string $operator ): bool {
        if ( empty( $required ) ) {
            return true;
        }

        $matches = array_intersect( $required, $actual );
        return 'contains_all' === $operator ? count( $matches ) === count( $required ) : ! empty( $matches );
    }

    private function matches_date_range( array $value, int $now ): bool {
        $start = (string) ( $value['start'] ?? '' );
        $end   = (string) ( $value['end'] ?? '' );

        if ( '' !== $start ) {
            $start_timestamp = strtotime( $start );
            if ( false !== $start_timestamp && $now < $start_timestamp ) {
                return false;
            }
        }

        if ( '' !== $end ) {
            $end_timestamp = strtotime( $end );
            if ( false !== $end_timestamp && $now > $end_timestamp ) {
                return false;
            }
        }

        return true;
    }

    private function normalize_int_list( mixed $value ): array {
        if ( is_string( $value ) ) {
            $decoded = json_decode( $value, true );
            $value   = is_array( $decoded ) ? $decoded : preg_split( '/[,\s]+/', $value );
        }

        if ( ! is_array( $value ) ) {
            $value = [ $value ];
        }

        return array_values(
            array_unique(
                array_filter(
                    array_map( 'absint', $value )
                )
            )
        );
    }

    private function normalize_key_list( mixed $value ): array {
        if ( is_string( $value ) ) {
            $decoded = json_decode( $value, true );
            $value   = is_array( $decoded ) ? $decoded : preg_split( '/[,\s]+/', $value );
        }

        if ( ! is_array( $value ) ) {
            $value = [ $value ];
        }

        return array_values(
            array_filter(
                array_unique(
                    array_map(
                        static function( mixed $item ): string {
                            return sanitize_key( (string) $item );
                        },
                        $value
                    )
                )
            )
        );
    }
}
