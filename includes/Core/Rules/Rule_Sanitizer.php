<?php
namespace CartLane\Core\Rules;

defined( 'ABSPATH' ) || exit;

class Rule_Sanitizer {

    private const CONDITION_TYPES = [
        'cart_subtotal',
        'cart_item_count',
        'cart_product_includes',
        'cart_category_includes',
        'customer_logged_in',
        'customer_role',
        'date_range',
    ];

    public function sanitize( mixed $rules ): array {
        if ( is_string( $rules ) ) {
            $decoded = json_decode( $rules, true );
            $rules   = is_array( $decoded ) ? $decoded : [];
        }

        if ( ! is_array( $rules ) || empty( $rules ) ) {
            return $this->empty_group();
        }

        if ( $this->looks_like_legacy_conditions( $rules ) ) {
            return $this->legacy_to_group( $rules );
        }

        return $this->sanitize_group( $rules );
    }

    public function empty_group(): array {
        return [
            'relation'   => 'and',
            'conditions' => [],
            'groups'     => [],
        ];
    }

    private function sanitize_group( array $group ): array {
        $relation   = sanitize_key( (string) ( $group['relation'] ?? 'and' ) );
        $conditions = [];
        $groups     = [];

        foreach ( (array) ( $group['conditions'] ?? [] ) as $condition ) {
            if ( ! is_array( $condition ) ) {
                continue;
            }

            $conditions[] = $this->sanitize_condition( $condition );
        }

        foreach ( (array) ( $group['groups'] ?? [] ) as $nested_group ) {
            if ( ! is_array( $nested_group ) ) {
                continue;
            }

            $groups[] = $this->sanitize_group( $nested_group );
        }

        return [
            'relation'   => in_array( $relation, [ 'and', 'or' ], true ) ? $relation : 'and',
            'conditions' => $conditions,
            'groups'     => $groups,
        ];
    }

    private function sanitize_condition( array $condition ): array {
        $type     = sanitize_key( (string) ( $condition['type'] ?? '' ) );
        $operator = sanitize_key( (string) ( $condition['operator'] ?? $this->default_operator_for_type( $type ) ) );

        if ( ! in_array( $type, self::CONDITION_TYPES, true ) ) {
            return [
                'type'     => 'unknown',
                'operator' => 'invalid',
                'value'    => null,
            ];
        }

        return [
            'type'     => $type,
            'operator' => $this->sanitize_operator( $type, $operator ),
            'value'    => $this->sanitize_value( $type, $condition['value'] ?? null ),
        ];
    }

    private function sanitize_operator( string $type, string $operator ): string {
        $operators = [
            'cart_subtotal'          => [ 'gte', 'lte' ],
            'cart_item_count'        => [ 'gte', 'lte' ],
            'cart_product_includes'  => [ 'contains_any', 'contains_all' ],
            'cart_category_includes' => [ 'contains_any', 'contains_all' ],
            'customer_logged_in'     => [ 'is' ],
            'customer_role'          => [ 'contains_any', 'contains_all' ],
            'date_range'             => [ 'between' ],
        ];

        return in_array( $operator, $operators[ $type ] ?? [], true ) ? $operator : $this->default_operator_for_type( $type );
    }

    private function default_operator_for_type( string $type ): string {
        if ( 'cart_subtotal' === $type || 'cart_item_count' === $type ) {
            return 'gte';
        }

        if ( 'customer_logged_in' === $type ) {
            return 'is';
        }

        if ( 'date_range' === $type ) {
            return 'between';
        }

        return 'contains_any';
    }

    private function sanitize_value( string $type, mixed $value ): mixed {
        if ( 'cart_subtotal' === $type ) {
            return max( 0, (float) $value );
        }

        if ( 'cart_item_count' === $type ) {
            return absint( $value );
        }

        if ( 'cart_product_includes' === $type || 'cart_category_includes' === $type ) {
            return $this->normalize_int_list( $value );
        }

        if ( 'customer_logged_in' === $type ) {
            return (bool) $value;
        }

        if ( 'customer_role' === $type ) {
            return $this->normalize_key_list( $value );
        }

        if ( 'date_range' === $type ) {
            return [
                'start' => $this->sanitize_datetime( is_array( $value ) ? ( $value['start'] ?? '' ) : '' ),
                'end'   => $this->sanitize_datetime( is_array( $value ) ? ( $value['end'] ?? '' ) : '' ),
            ];
        }

        return null;
    }

    private function looks_like_legacy_conditions( array $conditions ): bool {
        foreach ( [ 'minSubtotal', 'cartSubtotalMin', 'minCartItems', 'cartItemCountMin', 'cartProductIncludes', 'productIdsInCart', 'cartCategoryIncludes', 'categoryIdsInCart' ] as $legacy_key ) {
            if ( array_key_exists( $legacy_key, $conditions ) ) {
                return true;
            }
        }

        return false;
    }

    private function legacy_to_group( array $conditions ): array {
        $group = $this->empty_group();

        $subtotal = (float) ( $conditions['minSubtotal'] ?? $conditions['cartSubtotalMin'] ?? 0 );
        if ( $subtotal > 0 ) {
            $group['conditions'][] = $this->sanitize_condition(
                [
                    'type'     => 'cart_subtotal',
                    'operator' => 'gte',
                    'value'    => $subtotal,
                ]
            );
        }

        $item_count = absint( $conditions['minCartItems'] ?? $conditions['cartItemCountMin'] ?? 0 );
        if ( $item_count > 0 ) {
            $group['conditions'][] = $this->sanitize_condition(
                [
                    'type'     => 'cart_item_count',
                    'operator' => 'gte',
                    'value'    => $item_count,
                ]
            );
        }

        $product_ids = $this->normalize_int_list( $conditions['cartProductIncludes'] ?? $conditions['productIdsInCart'] ?? [] );
        if ( ! empty( $product_ids ) ) {
            $group['conditions'][] = $this->sanitize_condition(
                [
                    'type'     => 'cart_product_includes',
                    'operator' => 'contains_any',
                    'value'    => $product_ids,
                ]
            );
        }

        $category_ids = $this->normalize_int_list( $conditions['cartCategoryIncludes'] ?? $conditions['categoryIdsInCart'] ?? [] );
        if ( ! empty( $category_ids ) ) {
            $group['conditions'][] = $this->sanitize_condition(
                [
                    'type'     => 'cart_category_includes',
                    'operator' => 'contains_any',
                    'value'    => $category_ids,
                ]
            );
        }

        return $group;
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

    private function sanitize_datetime( mixed $value ): string {
        $value = sanitize_text_field( (string) $value );
        if ( '' === $value ) {
            return '';
        }

        $timestamp = strtotime( $value );
        return false === $timestamp ? '' : gmdate( 'Y-m-d H:i:s', $timestamp );
    }
}
