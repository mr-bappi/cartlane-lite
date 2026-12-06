import { useState } from 'react';
import { Asterisk, ChevronDown, ChevronUp, Eye, EyeOff, Type } from 'lucide-react';
import { Input } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { CheckoutPanel } from './CheckoutShared.jsx';

const CHECKOUT_FIELDS = [
  { key: 'billing_first_name', label: __('First name', 'cartlane'), group: __('Contact', 'cartlane'), required: true, priority: 10 },
  { key: 'billing_last_name', label: __('Last name', 'cartlane'), group: __('Contact', 'cartlane'), required: true, priority: 20 },
  { key: 'billing_email', label: __('Email address', 'cartlane'), group: __('Contact', 'cartlane'), required: true, priority: 30 },
  { key: 'billing_phone', label: __('Phone', 'cartlane'), group: __('Contact', 'cartlane'), required: false, priority: 40 },
  { key: 'billing_company', label: __('Company', 'cartlane'), group: __('Address', 'cartlane'), required: false, priority: 50 },
  { key: 'billing_country', label: __('Country / region', 'cartlane'), group: __('Address', 'cartlane'), required: true, priority: 60 },
  { key: 'billing_address_1', label: __('Street address', 'cartlane'), group: __('Address', 'cartlane'), required: true, priority: 70 },
  { key: 'billing_address_2', label: __('Apartment, suite, etc.', 'cartlane'), group: __('Address', 'cartlane'), required: false, priority: 80 },
  { key: 'billing_city', label: __('Town / city', 'cartlane'), group: __('Address', 'cartlane'), required: true, priority: 90 },
  { key: 'billing_state', label: __('State / county', 'cartlane'), group: __('Address', 'cartlane'), required: true, priority: 100 },
  { key: 'billing_postcode', label: __('Postcode / ZIP', 'cartlane'), group: __('Address', 'cartlane'), required: true, priority: 110 },
  { key: 'order_order_comments', label: __('Order notes', 'cartlane'), group: __('Order', 'cartlane'), required: false, priority: 120 },
];

export function CheckoutFieldsPanel({ fieldSettings, onChange }) {
  const [expandedField, setExpandedField] = useState(null);
  const normalized = normalizeFieldSettings(fieldSettings);
  const orderedFields = [...CHECKOUT_FIELDS].sort(
    (left, right) => getPriority(normalized, left) - getPriority(normalized, right),
  );

  const updateSection = (section, fieldKey, value) => {
    const next = normalizeFieldSettings(normalized);
    next[section] = { ...(next[section] || {}) };

    if (value === undefined || value === null || value === '') {
      delete next[section][fieldKey];
    } else {
      next[section][fieldKey] = value;
    }

    if (Object.keys(next[section]).length === 0) {
      delete next[section];
    }

    onChange(next);
  };

  const moveField = (fieldKey, direction) => {
    const index = orderedFields.findIndex((field) => field.key === fieldKey);
    const swapIndex = index + direction;
    if (index < 0 || swapIndex < 0 || swapIndex >= orderedFields.length) return;

    const current = orderedFields[index];
    const swap = orderedFields[swapIndex];
    const next = normalizeFieldSettings(normalized);
    next.priority = { ...(next.priority || {}) };
    const currentPriority = getPriority(next, current);
    const swapPriority = getPriority(next, swap);
    next.priority[current.key] = swapPriority;
    next.priority[swap.key] = currentPriority;
    onChange(next);
  };

  return (
    <CheckoutPanel
      title={__('Fields', 'cartlane')}
      description={__('Choose the fields shoppers complete.', 'cartlane')}
    >
      <div className="cartlane-checkout-fields" role="list">
        {orderedFields.map((field, index) => {
          const hidden = Boolean(normalized.hidden?.[field.key]);
          const required = normalized.required?.[field.key] ?? field.required;
          const customLabel = normalized.labels?.[field.key] || '';
          const label = customLabel || field.label;
          const expanded = expandedField === field.key;

          return (
            <div key={field.key} className={cn('cartlane-checkout-field-row', hidden && 'is-hidden')} role="listitem">
              <div className="cartlane-checkout-field-row__main">
                <div className="cartlane-checkout-field-row__copy">
                  <strong>{label}</strong>
                </div>

                <div className="cartlane-checkout-field-row__actions">
                  <button
                    type="button"
                    className={cn('cartlane-checkout-field-row__icon-button', required && 'is-active')}
                    aria-label={required
                      ? sprintf(__('Make %s optional', 'cartlane'), label)
                      : sprintf(__('Make %s required', 'cartlane'), label)}
                    aria-pressed={required}
                    onClick={() => updateSection('required', field.key, !required)}
                  >
                    <Asterisk className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={cn('cartlane-checkout-field-row__icon-button', !hidden && 'is-active')}
                    aria-label={hidden
                      ? sprintf(__('Show %s', 'cartlane'), label)
                      : sprintf(__('Hide %s', 'cartlane'), label)}
                    aria-pressed={!hidden}
                    onClick={() => updateSection('hidden', field.key, !hidden)}
                  >
                    {hidden ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    className={cn('cartlane-checkout-field-row__icon-button', expanded && 'is-active')}
                    aria-label={sprintf(__('Edit %s label', 'cartlane'), label)}
                    aria-expanded={expanded}
                    onClick={() => setExpandedField(expanded ? null : field.key)}
                  >
                    <Type className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="cartlane-checkout-field-row__order">
                <button
                  type="button"
                  aria-label={sprintf(__('Move %s up', 'cartlane'), label)}
                  disabled={index === 0}
                  onClick={() => moveField(field.key, -1)}
                >
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={sprintf(__('Move %s down', 'cartlane'), label)}
                  disabled={index === orderedFields.length - 1}
                  onClick={() => moveField(field.key, 1)}
                >
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {expanded ? (
                <div className="cartlane-checkout-field-row__editor">
                  <Input
                    label={__('Custom label', 'cartlane')}
                    value={customLabel}
                    placeholder={field.label}
                    maxLength={120}
                    onChange={(value) => updateSection('labels', field.key, value.trim() ? value : undefined)}
                    description={__('Leave blank to use the WooCommerce field label.', 'cartlane')}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <p className="cartlane-checkout-fields__note cartlane-type-meta-xs">
        {__('Classic WooCommerce checkout only.', 'cartlane')}
      </p>
    </CheckoutPanel>
  );
}

export function normalizeFieldSettings(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return {
    ...(source.hidden ? { hidden: { ...source.hidden } } : {}),
    ...(source.required ? { required: { ...source.required } } : {}),
    ...(source.labels ? { labels: { ...source.labels } } : {}),
    ...(source.priority ? { priority: { ...source.priority } } : {}),
  };
}

export function getVisibleCheckoutFields(fieldSettings) {
  const normalized = normalizeFieldSettings(fieldSettings);
  return [...CHECKOUT_FIELDS]
    .sort((left, right) => getPriority(normalized, left) - getPriority(normalized, right))
    .filter((field) => !normalized.hidden?.[field.key])
    .map((field) => ({
      ...field,
      label: normalized.labels?.[field.key] || field.label,
      required: normalized.required?.[field.key] ?? field.required,
    }));
}

function getPriority(fieldSettings, field) {
  const value = Number(fieldSettings.priority?.[field.key]);
  return Number.isFinite(value) ? value : field.priority;
}
