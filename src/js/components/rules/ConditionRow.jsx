import { X } from 'lucide-react';
import { Button, FormField, Select, UIInput } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';

export const CONDITION_OPTIONS = [
  { value: 'cart_subtotal', label: __('Cart subtotal', 'cartlane') },
  { value: 'cart_item_count', label: __('Cart item count', 'cartlane') },
  { value: 'cart_product_includes', label: __('Products in cart', 'cartlane') },
  { value: 'cart_category_includes', label: __('Categories in cart', 'cartlane') },
  { value: 'customer_logged_in', label: __('Customer logged in', 'cartlane') },
  { value: 'customer_role', label: __('Customer role', 'cartlane') },
  { value: 'date_range', label: __('Date range', 'cartlane') },
];

const OPERATOR_OPTIONS = {
  cart_subtotal: [
    { value: 'gte', label: __('is at least', 'cartlane') },
    { value: 'lte', label: __('is at most', 'cartlane') },
  ],
  cart_item_count: [
    { value: 'gte', label: __('is at least', 'cartlane') },
    { value: 'lte', label: __('is at most', 'cartlane') },
  ],
  cart_product_includes: [
    { value: 'contains_any', label: __('contains any', 'cartlane') },
    { value: 'contains_all', label: __('contains all', 'cartlane') },
  ],
  cart_category_includes: [
    { value: 'contains_any', label: __('contains any', 'cartlane') },
    { value: 'contains_all', label: __('contains all', 'cartlane') },
  ],
  customer_logged_in: [
    { value: 'is', label: __('is', 'cartlane') },
  ],
  customer_role: [
    { value: 'contains_any', label: __('contains any', 'cartlane') },
    { value: 'contains_all', label: __('contains all', 'cartlane') },
  ],
  date_range: [
    { value: 'between', label: __('is between', 'cartlane') },
  ],
};

function defaultOperator(type) {
  return OPERATOR_OPTIONS[type]?.[0]?.value || 'gte';
}

function TextAreaValue({ value, onChange, placeholder }) {
  return (
    <textarea
      value={Array.isArray(value) ? value.join(', ') : String(value || '')}
      onChange={(event) => onChange(event.target.value)}
      rows={2}
      placeholder={placeholder}
      className="cartlane-rule-row__textarea cartlane-type-body"
    />
  );
}

function ConditionValue({ condition, onChange }) {
  const updateValue = (value) => onChange({ ...condition, value });

  if (condition.type === 'cart_subtotal') {
    return (
      <UIInput
        type="number"
        min="0"
        step="0.01"
        value={condition.value ?? ''}
        onChange={(event) => updateValue(event.target.value)}
        placeholder="100"
      />
    );
  }

  if (condition.type === 'cart_item_count') {
    return (
      <UIInput
        type="number"
        min="0"
        value={condition.value ?? ''}
        onChange={(event) => updateValue(event.target.value)}
        placeholder="2"
      />
    );
  }

  if (condition.type === 'cart_product_includes' || condition.type === 'cart_category_includes') {
    return (
      <TextAreaValue
        value={condition.value}
        onChange={updateValue}
        placeholder={__('101, 102', 'cartlane')}
      />
    );
  }

  if (condition.type === 'customer_logged_in') {
    return (
      <Select
        value={condition.value === false ? 'false' : 'true'}
        onChange={(value) => updateValue(value === 'true')}
        options={[
          { value: 'true', label: __('Yes', 'cartlane') },
          { value: 'false', label: __('No', 'cartlane') },
        ]}
      />
    );
  }

  if (condition.type === 'customer_role') {
    return (
      <TextAreaValue
        value={condition.value}
        onChange={updateValue}
        placeholder={__('customer, wholesale_customer', 'cartlane')}
      />
    );
  }

  if (condition.type === 'date_range') {
    const value = condition.value && typeof condition.value === 'object' ? condition.value : {};
    return (
      <div className="cartlane-rule-row__date-grid">
        <UIInput
          type="datetime-local"
          value={value.start || ''}
          onChange={(event) => updateValue({ ...value, start: event.target.value })}
          aria-label={__('Rule start date', 'cartlane')}
        />
        <UIInput
          type="datetime-local"
          value={value.end || ''}
          onChange={(event) => updateValue({ ...value, end: event.target.value })}
          aria-label={__('Rule end date', 'cartlane')}
        />
      </div>
    );
  }

  return null;
}

export function ConditionRow({ condition, index, onChange, onRemove }) {
  const type = condition.type || 'cart_subtotal';
  const operators = OPERATOR_OPTIONS[type] || OPERATOR_OPTIONS.cart_subtotal;

  const updateType = (nextType) => {
    let nextValue = '';
    if (nextType === 'customer_logged_in') {
      nextValue = true;
    } else if (nextType === 'date_range') {
      nextValue = { start: '', end: '' };
    }

    onChange({
      type: nextType,
      operator: defaultOperator(nextType),
      value: nextValue,
    });
  };

  return (
    <div className="cartlane-rule-row">
      <div className="cartlane-rule-row__index cartlane-type-label" aria-hidden="true">{index + 1}</div>
      <FormField label={__('Condition', 'cartlane')}>
        <Select value={type} onChange={updateType} options={CONDITION_OPTIONS} />
      </FormField>
      <FormField label={__('Operator', 'cartlane')}>
        <Select
          value={condition.operator || defaultOperator(type)}
          onChange={(operator) => onChange({ ...condition, operator })}
          options={operators}
        />
      </FormField>
      <FormField label={__('Value', 'cartlane')}>
        <ConditionValue condition={{ ...condition, type }} onChange={onChange} />
      </FormField>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onRemove}
        aria-label={__('Remove condition', 'cartlane')}
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
