import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import {
  StoreControlGroup,
  StoreInspectorPanel,
  StoreSettingRow,
  StoreSwitch,
  StoreUnitField,
} from '../store-experience/StoreInspectorControls.jsx';

export function CheckoutPanel({ title, description, badge, badgeClassName, children }) {
  return (
    <StoreInspectorPanel
      title={title}
      description={description}
      badge={badge}
      badgeClassName={badgeClassName}
    >
      {children}
    </StoreInspectorPanel>
  );
}

export function ControlBlock({ label, icon, helper, children }) {
  return (
    <StoreControlGroup label={label} icon={icon} helper={helper}>
      {children}
    </StoreControlGroup>
  );
}

export function ToggleRow({ icon, label, description, checked, onChange }) {
  return (
    <StoreSettingRow
      icon={icon}
      label={label}
      description={description}
      control={(
        <StoreSwitch
          checked={checked}
          ariaLabel={label}
          onChange={onChange}
        />
      )}
    />
  );
}

export function UnitField({ value, suffix, prefix, min, max, ariaLabel, onChange }) {
  return (
    <StoreUnitField
      value={value}
      suffix={suffix}
      prefix={prefix}
      min={min}
      max={max}
      ariaLabel={ariaLabel}
      onChange={onChange}
    />
  );
}

export function StatusPill({ enabled, compact = false }) {
  return (
    <div className={cn('cartlane-checkout-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled', compact && 'is-compact')}>
      <span aria-hidden="true" />
      {enabled ? __('Optimization active', 'cartlane') : __('Optimization paused', 'cartlane')}
    </div>
  );
}
