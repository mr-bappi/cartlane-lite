<?php
namespace CartLane\Modules\Checkout;

defined( 'ABSPATH' ) || exit;

class Field_Editor {

    public function __construct() {
        add_filter( 'woocommerce_checkout_fields', [ $this, 'modify_checkout_fields' ] );
        add_filter( 'woocommerce_default_address_fields', [ $this, 'reorder_address_fields' ] );
    }

    public function modify_checkout_fields( array $fields ): array {
        $settings = get_option( 'cartlane_field_settings', [] );

        if ( empty( $settings ) || ! is_array( $settings ) ) {
            return $fields;
        }

        foreach ( $fields as $group => $group_fields ) {
            foreach ( $group_fields as $key => $field ) {
                $setting_keys = $this->setting_keys( (string) $group, (string) $key );

                if ( $this->setting_enabled( $settings, 'hidden', $setting_keys ) ) {
                    unset( $fields[ $group ][ $key ] );
                    continue;
                }

                $required = $this->setting_value( $settings, 'required', $setting_keys );
                if ( $required['found'] ) {
                    $fields[ $group ][ $key ]['required'] = (bool) $required['value'];
                }

                $label = $this->setting_value( $settings, 'labels', $setting_keys );
                if ( $label['found'] && '' !== trim( (string) $label['value'] ) ) {
                    $fields[ $group ][ $key ]['label'] = sanitize_text_field( (string) $label['value'] );
                }

                $priority = $this->setting_value( $settings, 'priority', $setting_keys );
                if ( $priority['found'] ) {
                    $fields[ $group ][ $key ]['priority'] = (int) $priority['value'];
                }
            }
        }

        return $fields;
    }

    public function reorder_address_fields( array $fields ): array {
        // Sensible default ordering: first name before last name, etc.
        $order = [
            'first_name' => 10,
            'last_name'  => 20,
            'company'    => 30,
            'address_1'  => 40,
            'address_2'  => 50,
            'city'       => 60,
            'postcode'   => 70,
            'state'      => 80,
            'country'    => 90,
        ];

        foreach ( $order as $key => $priority ) {
            if ( isset( $fields[ $key ] ) ) {
                $fields[ $key ]['priority'] = $priority;
            }
        }

        return $fields;
    }

    /**
     * Return the CartLane field-editor operations supported by stable Checkout Blocks APIs.
     *
     * Classic checkout keeps full field customization. Checkout Blocks do not expose
     * stable equivalents for these stored classic operations in this runtime, so the
     * Block path reports them as unsupported instead of attempting DOM mutations.
     *
     * @return array<string,bool>
     */
    public function blocks_capabilities(): array {
        return [
            'hidden'   => false,
            'required' => false,
            'label'    => false,
            'priority' => false,
        ];
    }

    private function setting_keys( string $group, string $key ): array {
        $canonical = str_starts_with( $key, $group . '_' ) ? $key : $group . '_' . $key;
        $legacy    = $group . '_' . $key;

        return array_values( array_unique( [ $canonical, $legacy ] ) );
    }

    private function setting_enabled( array $settings, string $section, array $keys ): bool {
        $value = $this->setting_value( $settings, $section, $keys );
        return $value['found'] && ! empty( $value['value'] );
    }

    private function setting_value( array $settings, string $section, array $keys ): array {
        if ( ! isset( $settings[ $section ] ) || ! is_array( $settings[ $section ] ) ) {
            return [ 'found' => false, 'value' => null ];
        }

        foreach ( $keys as $key ) {
            if ( array_key_exists( $key, $settings[ $section ] ) ) {
                return [ 'found' => true, 'value' => $settings[ $section ][ $key ] ];
            }
        }

        return [ 'found' => false, 'value' => null ];
    }
}
