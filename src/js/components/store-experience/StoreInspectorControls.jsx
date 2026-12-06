import { Check } from 'lucide-react';
import { cn } from '../../lib/utils.js';

export function StoreInspectorPanel({ title, description, badge, badgeClassName, children, className }) {
  return (
    <section className={cn('cartlane-store-inspector-panel', className)}>
      <header className="cartlane-store-inspector-panel__header">
        <div>
          <h2 className="cartlane-store-inspector-panel__title cartlane-type-heading-sm">{title}</h2>
          {description ? (
            <p className="cartlane-store-inspector-panel__description cartlane-type-meta-xs">{description}</p>
          ) : null}
        </div>
        {badge ? <span className={cn('cartlane-store-inspector-panel__badge cartlane-type-label', badgeClassName)}>{badge}</span> : null}
      </header>
      <div className="cartlane-store-inspector-panel__body">{children}</div>
    </section>
  );
}

export function StoreSettingRow({ icon: Icon, label, description, control, children, className }) {
  return (
    <div className={cn('cartlane-store-setting-row', children && 'has-children', className)}>
      <div className="cartlane-store-setting-row__main">
        {Icon ? (
          <span className="cartlane-store-setting-row__icon" aria-hidden="true">
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
        <span className="cartlane-store-setting-row__copy">
          <span className="cartlane-store-setting-row__label cartlane-type-button">{label}</span>
          {description ? (
            <span className="cartlane-store-setting-row__description cartlane-type-meta-xs">{description}</span>
          ) : null}
        </span>
      </div>
      {control ? <div className="cartlane-store-setting-row__control">{control}</div> : null}
      {children ? <div className="cartlane-store-setting-row__children">{children}</div> : null}
    </div>
  );
}

export function StoreControlGroup({ label, helper, icon: Icon, children, className }) {
  return (
    <div className={cn('cartlane-store-control-group', className)}>
      <div className="cartlane-store-control-group__header">
        <span className="cartlane-store-control-group__label cartlane-type-label">
          {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
          {label}
        </span>
      </div>
      {children}
      {helper ? <p className="cartlane-store-control-group__helper cartlane-type-meta-xs">{helper}</p> : null}
    </div>
  );
}

export function StoreChoiceGroup({
  ariaLabel,
  value,
  onChange,
  options,
  columns = 'auto',
  compact = false,
  className,
}) {
  return (
    <div
      className={cn(
        'cartlane-store-choice-group',
        columns === 2 && 'is-two',
        columns === 3 && 'is-three',
        compact && 'is-compact',
        className,
      )}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const Icon = option.icon;
        const active = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            className={cn('cartlane-store-choice', active && 'is-active')}
            aria-pressed={active}
            onClick={() => onChange(option.value)}
          >
            {Icon ? (
              <span className="cartlane-store-choice__icon" aria-hidden="true">
                <Icon className="h-3.5 w-3.5" />
              </span>
            ) : null}
            <span className="cartlane-store-choice__label cartlane-type-button">{option.label}</span>
            {active ? <Check className="cartlane-store-choice__check h-3.5 w-3.5" aria-hidden="true" /> : null}
          </button>
        );
      })}
    </div>
  );
}

export function StoreMultiChoiceGroup({ ariaLabel, values = [], onChange, options, columns = 2 }) {
  const selected = Array.isArray(values) ? values : [];

  return (
    <div
      className={cn('cartlane-store-multi-choice-group', columns === 2 && 'is-two')}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const Icon = option.icon;
        const active = selected.includes(option.value);

        return (
          <button
            key={option.value}
            type="button"
            className={cn('cartlane-store-multi-choice', active && 'is-active')}
            aria-pressed={active}
            onClick={() => onChange(option.value, !active)}
          >
            {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
            <span>{option.label}</span>
            {active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
          </button>
        );
      })}
    </div>
  );
}

export function StoreSwitch({ checked, onChange, ariaLabel }) {
  return (
    <label className="cartlane-store-switch">
      <input
        className="sr-only"
        type="checkbox"
        checked={checked}
        aria-label={ariaLabel}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={cn('cartlane-store-switch__track', checked && 'is-checked')} aria-hidden="true">
        <span />
      </span>
    </label>
  );
}

export function StoreUnitField({ ariaLabel, value, onChange, prefix, suffix, min, max, placeholder, type = 'number' }) {
  return (
    <div className="cartlane-store-unit-field">
      {prefix ? <span className="cartlane-store-unit-field__addon cartlane-type-code">{prefix}</span> : null}
      <input
        aria-label={ariaLabel}
        className="cartlane-store-unit-field__input cartlane-type-body"
        type={type}
        value={value}
        min={min}
        max={max}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {suffix ? <span className="cartlane-store-unit-field__addon cartlane-type-code">{suffix}</span> : null}
    </div>
  );
}

export function selectedOptionDescription(options, value) {
  return options.find((option) => option.value === value)?.description || '';
}
