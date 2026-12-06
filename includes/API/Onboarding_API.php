<?php
namespace CartLane\API;

use CartLane\Core\Onboarding_Provider;
use CartLane\Core\Onboarding_State;
use CartLane\Core\Onboarding_Test_Session;

defined( 'ABSPATH' ) || exit;

/**
 * Free-owned onboarding and activation REST contract.
 */
final class Onboarding_API extends REST_Controller {

    private const ACTIONS = [
        'set_step',
        'apply_recommended',
        'start_test_session',
        'end_test_session',
        'skip',
        'complete',
        'dismiss_prompt',
    ];

    public function register_routes(): void {
        register_rest_route(
            $this->namespace,
            '/onboarding',
            [
                [
                    'methods'             => \WP_REST_Server::READABLE,
                    'callback'            => [ $this, 'get_onboarding' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                ],
                [
                    'methods'             => \WP_REST_Server::CREATABLE,
                    'callback'            => [ $this, 'update_onboarding' ],
                    'permission_callback' => [ $this, 'get_permissions_check' ],
                    'args'                => [
                        'action' => [
                            'required'          => true,
                            'sanitize_callback' => 'sanitize_key',
                            'validate_callback' => static function ( $value ): bool {
                                return in_array( (string) $value, self::ACTIONS, true );
                            },
                        ],
                        'step'   => [
                            'required'          => false,
                            'sanitize_callback' => 'sanitize_key',
                            'validate_callback' => static function ( $value ): bool {
                                return '' === (string) $value || in_array( (string) $value, Onboarding_State::steps(), true );
                            },
                        ],
                        'prompt' => [
                            'required'          => false,
                            'sanitize_callback' => 'sanitize_key',
                            'validate_callback' => static function ( $value ): bool {
                                return '' === (string) $value || in_array( (string) $value, Onboarding_State::prompts(), true );
                            },
                        ],
                    ],
                ],
            ]
        );
    }

    public function get_onboarding( \WP_REST_Request $request ): \WP_REST_Response {
        unset( $request );
        return $this->success( ( new Onboarding_Provider() )->get() );
    }

    public function update_onboarding( \WP_REST_Request $request ): \WP_REST_Response {
        $data     = $this->request_data( $request );
        $action   = sanitize_key( (string) ( $data['action'] ?? '' ) );
        $provider = new Onboarding_Provider();

        if ( ! in_array( $action, self::ACTIONS, true ) ) {
            return $this->error(
                cartlane_i18n_text( 'Unsupported onboarding action.', 'cartlane' ),
                400,
                'cartlane_onboarding_invalid_action'
            );
        }

        if ( 'set_step' === $action ) {
            $step = sanitize_key( (string) ( $data['step'] ?? '' ) );
            if ( ! in_array( $step, Onboarding_State::steps(), true ) ) {
                return $this->error(
                    cartlane_i18n_text( 'Choose a valid onboarding step.', 'cartlane' ),
                    400,
                    'cartlane_onboarding_invalid_step'
                );
            }
            Onboarding_State::set_step( $step );
        }

        if ( 'apply_recommended' === $action ) {
            $provider->apply_recommended_setup();
            Onboarding_State::set_step( 'test_flow' );
        }

        if ( 'start_test_session' === $action ) {
            Onboarding_Test_Session::start();
            Onboarding_State::set_step( 'test_flow' );
        }

        if ( 'end_test_session' === $action ) {
            Onboarding_Test_Session::stop();
        }

        if ( 'skip' === $action ) {
            Onboarding_Test_Session::stop();
            Onboarding_State::skip();
        }

        if ( 'dismiss_prompt' === $action ) {
            $prompt = sanitize_key( (string) ( $data['prompt'] ?? '' ) );
            if ( ! in_array( $prompt, Onboarding_State::prompts(), true ) ) {
                return $this->error(
                    cartlane_i18n_text( 'Choose a valid setup prompt.', 'cartlane' ),
                    400,
                    'cartlane_onboarding_invalid_prompt'
                );
            }
            Onboarding_State::dismiss_prompt( $prompt );
        }

        if ( 'complete' === $action ) {
            $payload = $provider->get();
            if ( ! $provider->required_milestones_complete( $payload['steps'] ) ) {
                return $this->error(
                    cartlane_i18n_text( 'Complete the required setup and storefront test before going live.', 'cartlane' ),
                    409,
                    'cartlane_onboarding_incomplete'
                );
            }
            Onboarding_Test_Session::complete();
            Onboarding_State::complete();
        }

        return $this->success( $provider->get() );
    }
}
