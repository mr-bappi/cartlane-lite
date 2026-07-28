import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export function CheckoutPanel({ title, badge, badgeClassName, children }) {
  return (
    <section className="cartlane-checkout-panel">
      <div className="cartlane-checkout-panel__header">
        <h2 className="cartlane-checkout-panel__title cartlane-type-heading-sm">{title}</h2>
        {badge && <span className={cn('cartlane-checkout-panel__badge cartlane-type-label', badgeClassName)}>{badge}</span>}
      </div>
      <div className="cartlane-checkout-panel__body">{children}</div>
    </section>
  );
}

export function ControlBlock({ label, icon: Icon, children }) {
  return (
    <div className="cartlane-checkout-control">
      <div className="cartlane-checkout-control__label cartlane-type-label">
        {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
        {label}
      </div>
      {children}
    </div>
  );
}

export function ToggleRow({ icon: Icon, label, description, checked, onChange }) {
  return (
    <label className="cartlane-checkout-toggle">
      <span className="cartlane-checkout-toggle__icon" aria-hidden="true">
        <Icon className="h-4 w-4" />
      </span>
      <span className="cartlane-checkout-toggle__copy">
        <span className="cartlane-checkout-toggle__title cartlane-type-button">{label}</span>
        <span className="cartlane-checkout-toggle__description cartlane-type-meta-xs">{description}</span>
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span className={cn('cartlane-checkout-switch', checked && 'is-checked')} aria-hidden="true"><span /></span>
    </label>
  );
}

export function UnitField({ value, suffix, min, onChange }) {
  return (
    <div className={cn('cartlane-checkout-unit-field', suffix && 'has-suffix')}>
      <input
        className="cartlane-checkout-unit-field__input cartlane-type-body"
        type="number"
        min={min}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {suffix && <span className="cartlane-checkout-unit-field__addon cartlane-type-code">{suffix}</span>}
    </div>
  );
}

export function StatusPill({ enabled }) {
  return (
    <div className={cn('cartlane-checkout-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled')}>
      <span aria-hidden="true" />
      {enabled ? __('Optimization active', 'cartlane') : __('Optimization paused', 'cartlane')}
    </div>
  );
}
