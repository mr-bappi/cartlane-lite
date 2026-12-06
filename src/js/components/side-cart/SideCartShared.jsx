import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import {
  StoreControlGroup,
  StoreInspectorPanel,
  StoreSettingRow,
  StoreSwitch,
  StoreUnitField,
} from '../store-experience/StoreInspectorControls.jsx';

export function Panel({ title, description, badge, children }) {
  return (
    <StoreInspectorPanel title={title} description={description} badge={badge}>
      {children}
    </StoreInspectorPanel>
  );
}

export function ControlGroup({ label, helper, children }) {
  return (
    <StoreControlGroup label={label} helper={helper}>
      {children}
    </StoreControlGroup>
  );
}

export function ToggleRow({ checked, description, icon, label, onChange }) {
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

export function UnitInput({ ariaLabel, value, onChange, prefix, suffix, type = 'text', placeholder, min, max }) {
  return (
    <StoreUnitField
      ariaLabel={ariaLabel}
      value={value}
      onChange={onChange}
      prefix={prefix}
      suffix={suffix}
      type={type}
      placeholder={placeholder}
      min={min}
      max={max}
    />
  );
}

export function StatusPill({ enabled }) {
  return (
    <div className={cn('cartlane-sidecart-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled')}>
      <span aria-hidden="true" />
      {enabled ? __('Enabled', 'cartlane') : __('Disabled', 'cartlane')}
    </div>
  );
}
