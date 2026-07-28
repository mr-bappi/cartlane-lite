import { __, sprintf } from '../../lib/i18n.js';

const TYPE_LABELS = {
  cart_subtotal: __('Cart subtotal', 'cartlane'),
  cart_item_count: __('Cart item count', 'cartlane'),
  cart_product_includes: __('Products in cart', 'cartlane'),
  cart_category_includes: __('Categories in cart', 'cartlane'),
  customer_logged_in: __('Customer logged in', 'cartlane'),
  customer_role: __('Customer role', 'cartlane'),
  date_range: __('Date range', 'cartlane'),
};

function createLabelItems(labels) {
  const occurrences = new Map();

  return labels.map((label) => {
    const occurrence = (occurrences.get(label) || 0) + 1;
    occurrences.set(label, occurrence);

    return {
      key: `${label}-${occurrence}`,
      label,
    };
  });
}

function countConditions(group) {
  const ownCount = Array.isArray(group?.conditions) ? group.conditions.length : 0;
  const nestedCount = Array.isArray(group?.groups)
    ? group.groups.reduce((total, nestedGroup) => total + countConditions(nestedGroup), 0)
    : 0;

  return ownCount + nestedCount;
}

export function RuleSummary({ value, errors = [] }) {
  const conditionCount = countConditions(value);
  const relation = value?.relation === 'or' ? __('Any rule can match', 'cartlane') : __('All rules must match', 'cartlane');
  const labels = Array.isArray(value?.conditions)
    ? value.conditions.map((condition) => TYPE_LABELS[condition.type]).filter(Boolean)
    : [];
  const labelItems = createLabelItems(labels);

  return (
    <div className="cartlane-rule-summary" aria-live="polite">
      <div>
        <span className="cartlane-type-label">{__('Targeting summary', 'cartlane')}</span>
        <strong className="cartlane-type-heading-sm">
          {conditionCount > 0
            ? sprintf(
              /* translators: %d is the number of targeting rules. */
              __('%d targeting rule configured', 'cartlane'),
              conditionCount
            )
            : __('No targeting rules configured', 'cartlane')}
        </strong>
        <p className="cartlane-type-meta-xs">
          {conditionCount > 0 ? relation : __('Campaign can match any eligible shopper context.', 'cartlane')}
        </p>
      </div>
      {labels.length > 0 && (
        <ul className="cartlane-rule-summary__chips" aria-label={__('Configured rule types', 'cartlane')}>
          {labelItems.map((item) => (
            <li key={item.key} className="cartlane-type-label">{item.label}</li>
          ))}
        </ul>
      )}
      {errors.length > 0 && (
        <ul className="cartlane-rule-summary__errors" aria-label={__('Rule validation errors', 'cartlane')}>
          {errors.map((error) => (
            <li key={error} className="cartlane-type-meta-xs">{error}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
