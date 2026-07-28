import { ChevronDown, Lock } from 'lucide-react';
import { cn } from "../../lib/utils.js";
import { __, sprintf } from "../../lib/i18n.js";
import { TEMPLATES } from "./config.js";
import { openUpgradePage } from "./utils.js";
import { Badge } from '../UI/index.jsx';

export function ToolbarSelect({ value, onChange, options, minWidthClass = 'min-w-[128px]', ariaLabel = __("Filter options", "cartlane") }) {
  return (
    <div className={`cartlane-order-bumps-select ${minWidthClass}`}>
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="cartlane-select-reset">
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="h-4 w-4" aria-hidden="true" />
    </div>
  );
}

export function BumpStat({ label, value, accent = false, tone = '' }) {
  return (
    <div className={cn('cartlane-order-bumps-stat', accent && 'is-accent', tone && `is-${tone}`)}>
      <span className="cartlane-type-label">{label}</span>
      <strong className="cartlane-type-metric-sm cartlane-type-number">{value}</strong>
    </div>
  );
}

export function FieldRow({ label, note = '', children }) {
  return (
    <label className="cartlane-order-bumps-field-row">
      <span className="cartlane-order-bumps-field-row__label cartlane-type-label">{label}</span>
      {children}
      {note && <span className="cartlane-order-bumps-field-row__note cartlane-type-meta-xs">{note}</span>}
    </label>
  );
}

export function TemplatePicker({ value, onChange, isPro }) {
  return (
    <div className="cartlane-order-bumps-field-row">
      <span className="cartlane-order-bumps-field-row__label cartlane-type-label">{__("Template", "cartlane")}</span>
      <div className="cartlane-order-bumps-template-grid">
        {TEMPLATES.map((template) => {
          const locked = Boolean(template.pro && !isPro);
          const selected = value === template.value;

          return (
            <button
              key={template.value}
              type="button"
              onClick={() => {
                if (locked) {
                  openUpgradePage();
                  return;
                }
                onChange(template.value);
              }}
              className={cn('cartlane-order-bumps-template-card', selected && 'is-selected', locked && 'is-locked')}
              aria-label={locked ? sprintf(
                /* translators: %s is an order bump template name. */
                __("%s template is a Pro feature", "cartlane"),
                template.label
              ) : template.label}>
              <span>
                <span>
                  <strong>{template.label}</strong>
                  <Badge
                    variant={template.pro ? 'primary' : 'neutral'}
                    rounded="full"
                    size="xs"
                  >
                    {template.badge}
                  </Badge>
                </span>
                <em>{template.description}</em>
              </span>
              {locked && <Lock className="h-4 w-4" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LockedFeatureCard({ title, description }) {
  return (
    <button
      type="button"
      onClick={openUpgradePage}
      className="cartlane-order-bumps-locked-card">
      <span>
        <Lock className="h-4 w-4" aria-hidden="true" />
      </span>
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
    </button>
  );
}
