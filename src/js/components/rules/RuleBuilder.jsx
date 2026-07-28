import { __ } from '../../lib/i18n.js';
import { ConditionGroup } from './ConditionGroup.jsx';
import { RuleSummary } from './RuleSummary.jsx';

const EMPTY_GROUP = {
  relation: 'and',
  conditions: [],
  groups: [],
};

function parseIdList(value) {
  if (!value) return [];
  return Array.from(
    new Set(
      String(value)
        .split(/[\s,]+/)
        .map((item) => Number.parseInt(item, 10))
        .filter((item) => Number.isInteger(item) && item > 0)
    )
  );
}

function parseKeyList(value) {
  if (!value) return [];
  return Array.from(
    new Set(
      String(value)
        .split(/[\s,]+/)
        .map((item) => item.trim().toLowerCase().replace(/[^a-z0-9_-]/g, ''))
        .filter(Boolean)
    )
  );
}

function normalizeDateRange(value) {
  const source = value && typeof value === 'object' ? value : {};
  return {
    start: source.start || '',
    end: source.end || '',
  };
}

function normalizeCondition(condition) {
  const type = condition?.type || 'cart_subtotal';
  let value = condition?.value;

  if (type === 'cart_subtotal') {
    value = value === '' || value === null || typeof value === 'undefined' ? '' : Number.parseFloat(value);
  }

  if (type === 'cart_item_count') {
    value = value === '' || value === null || typeof value === 'undefined' ? '' : Number.parseInt(value, 10);
  }

  if (type === 'cart_product_includes' || type === 'cart_category_includes') {
    value = Array.isArray(value) ? value : parseIdList(value);
  }

  if (type === 'customer_role') {
    value = Array.isArray(value) ? value : parseKeyList(value);
  }

  if (type === 'customer_logged_in') {
    value = value !== false;
  }

  if (type === 'date_range') {
    value = normalizeDateRange(value);
  }

  return {
    type,
    operator: condition?.operator || defaultOperator(type),
    value,
  };
}

function defaultOperator(type) {
  if (type === 'customer_logged_in') return 'is';
  if (type === 'date_range') return 'between';
  if (type === 'cart_product_includes' || type === 'cart_category_includes' || type === 'customer_role') return 'contains_any';
  return 'gte';
}

function normalizeGroup(group) {
  return {
    relation: group?.relation === 'or' ? 'or' : 'and',
    conditions: Array.isArray(group?.conditions) ? group.conditions.map(normalizeCondition) : [],
    groups: Array.isArray(group?.groups) ? group.groups.map(normalizeGroup) : [],
  };
}

export function emptyRuleGroup() {
  return { ...EMPTY_GROUP, conditions: [], groups: [] };
}

export function ruleGroupFromConditions(conditions) {
  if (!conditions || typeof conditions !== 'object') return emptyRuleGroup();

  if (Array.isArray(conditions.conditions) || Array.isArray(conditions.groups)) {
    return normalizeGroup(conditions);
  }

  const group = emptyRuleGroup();

  if (conditions.minSubtotal || conditions.cartSubtotalMin) {
    group.conditions.push({ type: 'cart_subtotal', operator: 'gte', value: String(conditions.minSubtotal ?? conditions.cartSubtotalMin) });
  }

  if (conditions.minCartItems || conditions.cartItemCountMin) {
    group.conditions.push({ type: 'cart_item_count', operator: 'gte', value: String(conditions.minCartItems ?? conditions.cartItemCountMin) });
  }

  if (Array.isArray(conditions.cartProductIncludes) && conditions.cartProductIncludes.length > 0) {
    group.conditions.push({ type: 'cart_product_includes', operator: 'contains_any', value: conditions.cartProductIncludes });
  }

  if (Array.isArray(conditions.cartCategoryIncludes) && conditions.cartCategoryIncludes.length > 0) {
    group.conditions.push({ type: 'cart_category_includes', operator: 'contains_any', value: conditions.cartCategoryIncludes });
  }

  return group;
}

export function normalizeRuleGroup(group) {
  const normalized = normalizeGroup(group || EMPTY_GROUP);
  return {
    relation: normalized.relation,
    conditions: normalized.conditions.filter((condition) => !isEmptyCondition(condition)),
    groups: normalized.groups,
  };
}

export function getRuleValidationErrors(group) {
  const errors = [];
  const normalized = normalizeGroup(group || EMPTY_GROUP);

  normalized.conditions.forEach((condition) => {
    if (condition.type === 'cart_subtotal' && (condition.value === '' || Number.isNaN(condition.value) || condition.value < 0)) {
      errors.push(__('Cart subtotal rules need a zero-or-higher value.', 'cartlane'));
    }

    if (condition.type === 'cart_item_count' && (condition.value === '' || !Number.isInteger(condition.value) || condition.value < 0)) {
      errors.push(__('Cart item count rules need a zero-or-higher whole number.', 'cartlane'));
    }

    if ((condition.type === 'cart_product_includes' || condition.type === 'cart_category_includes') && condition.value.length === 0) {
      errors.push(__('Product and category rules need at least one ID.', 'cartlane'));
    }

    if (condition.type === 'customer_role' && condition.value.length === 0) {
      errors.push(__('Customer role rules need at least one role key.', 'cartlane'));
    }

    if (condition.type === 'date_range' && !condition.value.start && !condition.value.end) {
      errors.push(__('Date range rules need a start or end date.', 'cartlane'));
    }
  });

  return Array.from(new Set(errors));
}

function isEmptyCondition(condition) {
  if (condition.type === 'cart_subtotal' || condition.type === 'cart_item_count') {
    return condition.value === '' || Number.isNaN(condition.value);
  }

  if (condition.type === 'cart_product_includes' || condition.type === 'cart_category_includes' || condition.type === 'customer_role') {
    return !Array.isArray(condition.value) || condition.value.length === 0;
  }

  if (condition.type === 'date_range') {
    return !condition.value?.start && !condition.value?.end;
  }

  return false;
}

export function RuleBuilder({ value, onChange, errors = [] }) {
  const normalizedValue = normalizeGroup(value || EMPTY_GROUP);

  return (
    <div className="cartlane-rule-builder">
      <RuleSummary value={normalizedValue} errors={errors} />
      <ConditionGroup value={normalizedValue} onChange={onChange} />
    </div>
  );
}
