import '../../../css/components/admin-rail-layout.css';
import { cn } from '../../lib/utils.js';

const RAIL_VARIANTS = new Set(['insight', 'preview']);

export function AdminRailLayout({
  children,
  rail,
  ariaLabel,
  className,
  contentClassName,
  railClassName,
  railVariant = 'insight',
}) {
  const variant = RAIL_VARIANTS.has(railVariant) ? railVariant : 'insight';

  return (
    <section
      className={cn('cartlane-admin-rail-container', className)}
      aria-label={ariaLabel}
    >
      <div className={cn('cartlane-admin-rail-layout', !rail && 'is-single')}>
        <div className={cn('cartlane-admin-rail-layout__content', contentClassName)}>
          {children}
        </div>

        {rail ? (
          <div
            className={cn(
              'cartlane-admin-rail-layout__rail',
              `is-${variant}`,
              railClassName,
            )}
          >
            {rail}
          </div>
        ) : null}
      </div>
    </section>
  );
}
