import { Check } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export function Panel({ title, badge, children }) {
  return (
    <section className="cartlane-sidecart-panel">
      <div className="cartlane-sidecart-panel__header">
        <h2 className="cartlane-sidecart-panel__title cartlane-type-heading-sm">{title}</h2>
        {badge && <span className="cartlane-sidecart-panel__badge cartlane-type-label">{badge}</span>}
      </div>
      <div className="cartlane-sidecart-panel__body">{children}</div>
    </section>
  );
}

export function ControlGroup({ label, children }) {
  return (
    <div className="cartlane-sidecart-control">
      <div className="cartlane-sidecart-control__label cartlane-type-label">{label}</div>
      {children}
    </div>
  );
}

export function OptionCard({ active, compact = false, description, icon: Icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn('cartlane-sidecart-option', compact && 'is-compact', active && 'is-active')}>
      <span className="cartlane-sidecart-option__icon" aria-hidden="true"><Icon className="h-4 w-4" /></span>
      <span className="cartlane-sidecart-option__copy">
        <span className="cartlane-sidecart-option__label cartlane-type-button">{label}</span>
        {description && <span className="cartlane-sidecart-option__description cartlane-type-meta-xs">{description}</span>}
      </span>
      {active && <Check className="cartlane-sidecart-option__check h-4 w-4" aria-hidden="true" />}
    </button>
  );
}

export function ToggleRow({ checked, label, description, onChange }) {
  return (
    <label className="cartlane-sidecart-toggle">
      <span>
        <span className="cartlane-sidecart-toggle__title cartlane-type-button">{label}</span>
        <span className="cartlane-sidecart-toggle__description cartlane-type-meta-xs">{description}</span>
      </span>
      <input
        className="sr-only"
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={cn('cartlane-sidecart-switch', checked && 'is-checked')} aria-hidden="true"><span /></span>
    </label>
  );
}

export function UnitInput({ value, onChange, prefix, type = 'text', placeholder }) {
  return (
    <div className="cartlane-sidecart-unit-field">
      {prefix && <span className="cartlane-sidecart-unit-field__addon cartlane-type-code">{prefix}</span>}
      <input
        className="cartlane-sidecart-unit-field__input cartlane-type-body"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export function StatusPill({ enabled }) {
  return (
    <div className={cn('cartlane-sidecart-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled')}>
      <span aria-hidden="true" />
      {enabled ? __("Enabled", "cartlane") : __("Disabled", "cartlane")}
    </div>
  );
}
