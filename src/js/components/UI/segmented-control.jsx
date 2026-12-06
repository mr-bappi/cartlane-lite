import { cn } from '../../lib/utils.js';

export function SegmentedControl({
  ariaLabel,
  className,
  fullWidth = false,
  onChange,
  options = [],
  size = 'md',
  value,
  variant = 'pill',
}) {
  return (
    <div
      className={cn(
        'cartlane-segmented-control',
        `cartlane-segmented-control--${size}`,
        `cartlane-segmented-control--${variant}`,
        fullWidth && 'is-full-width',
        className
      )}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const active = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            className={cn('cartlane-segmented-control__item', active && 'is-active')}
            aria-label={option.ariaLabel}
            aria-pressed={active}
            disabled={option.disabled}
            onClick={() => onChange?.(option.value)}
          >
            <span className="cartlane-segmented-control__label">{option.label}</span>
            {option.count !== undefined ? (
              <span className="cartlane-segmented-control__count cartlane-type-number">
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
