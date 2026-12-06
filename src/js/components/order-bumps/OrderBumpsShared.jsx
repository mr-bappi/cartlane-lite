import { useState } from 'react';
import { Lock } from 'lucide-react';
import { cn } from "../../lib/utils.js";
import { __, sprintf } from "../../lib/i18n.js";
import { TEMPLATES } from "./config.js";
import { openUpgradePage } from "./utils.js";
import { Badge } from '../UI/index.jsx';

export function FieldRow({ label, note = '', children }) {
  return (
    <label className="cartlane-order-bumps-field-row">
      <span className="cartlane-order-bumps-field-row__label cartlane-type-label">{label}</span>
      {children}
      {note && <span className="cartlane-order-bumps-field-row__note cartlane-type-meta-xs">{note}</span>}
    </label>
  );
}

export function TemplatePicker({ value, onChange, canUseHighlight = false }) {
  const [lockedTemplate, setLockedTemplate] = useState(null);

  return (
    <div className="cartlane-order-bumps-field-row">
      <span className="cartlane-order-bumps-field-row__label cartlane-type-label">{__("Template", "cartlane")}</span>
      <div className="cartlane-order-bumps-template-grid">
        {TEMPLATES.map((template) => {
          const locked = Boolean(template.pro && !canUseHighlight);
          const selected = value === template.value;

          return (
            <button
              key={template.value}
              type="button"
              onClick={() => {
                if (locked) {
                  setLockedTemplate(template);
                  return;
                }
                setLockedTemplate(null);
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
      {lockedTemplate ? (
        <ProUpgradeHint>
          {sprintf(
            /* translators: %s is an order bump template name. */
            __("%s template is available in CartLane Pro.", "cartlane"),
            lockedTemplate.label
          )}
        </ProUpgradeHint>
      ) : null}
    </div>
  );
}

export function LockedFeatureCard({ title, description }) {
  return (
    <div className="cartlane-order-bumps-locked-card" role="status">
      <span>
        <Lock className="h-4 w-4" aria-hidden="true" />
      </span>
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <button type="button" className="cartlane-order-bumps-pro-action cartlane-type-button" onClick={openUpgradePage}>
        {__("View Pro", "cartlane")}
      </button>
    </div>
  );
}

function ProUpgradeHint({ children }) {
  return (
    <div className="cartlane-order-bumps-pro-hint" role="status">
      <span className="cartlane-order-bumps-pro-hint__icon" aria-hidden="true">
        <Lock className="h-3 w-3" />
      </span>
      <span>{children}</span>
      <button type="button" className="cartlane-order-bumps-pro-action cartlane-type-button" onClick={openUpgradePage}>
        {__("View Pro", "cartlane")}
      </button>
    </div>
  );
}
