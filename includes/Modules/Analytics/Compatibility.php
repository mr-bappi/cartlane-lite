<?php
namespace CartLane\Modules\Analytics;

use CartLane\Modules\Analytics\Core\Cache_Version;
use CartLane\Modules\Analytics\Core\Query;
use CartLane\Modules\Analytics\Core\Recorder;

defined( 'ABSPATH' ) || exit;

/**
 * Preserves Analytics class names consumed outside the module boundary.
 *
 * @internal Remove aliases only after a documented major-version deprecation cycle.
 */
final class Compatibility {

    /**
     * Legacy class names mapped to their current implementations.
     *
     * @var array<string, class-string>
     */
    private const CLASS_ALIASES = [
        __NAMESPACE__ . '\\Analytics_Cache_Version' => Cache_Version::class,
        __NAMESPACE__ . '\\Analytics_Query'         => Query::class,
        __NAMESPACE__ . '\\Analytics_Recorder'      => Recorder::class,
    ];

    /**
     * Whether the compatibility autoloader is registered.
     *
     * @var bool
     */
    private static bool $registered = false;

    /**
     * Register the lazy legacy-class bridge without loading implementations eagerly.
     */
    public static function register(): void {
        if ( self::$registered ) {
            return;
        }

        spl_autoload_register( [ self::class, 'autoload' ], true, true );
        self::$registered = true;
    }

    /**
     * Resolve a supported legacy class name on first use.
     */
    public static function autoload( string $class_name ): void {
        if ( ! isset( self::CLASS_ALIASES[ $class_name ] ) || class_exists( $class_name, false ) ) {
            return;
        }

        class_alias( self::CLASS_ALIASES[ $class_name ], $class_name );
    }

    private function __construct() {}
}
