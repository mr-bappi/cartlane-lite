import { BadgePercent } from 'lucide-react';
import { __, _x, sprintf } from '../../lib/i18n.js';
import { DISCOUNT_OPTIONS, EMPTY_FORM, RULE_OPTIONS } from './config.js';

export function normalizeRule(rule = {}) {
  const conditions = { ...EMPTY_FORM.conditions, ...(rule.conditions || {}) };
  const actions = { ...EMPTY_FORM.actions, ...(rule.actions || {}) };

  conditions.productIds = listToText(conditions.productIds);
  conditions.categoryIds = listToText(conditions.categoryIds);
  conditions.customerRoles = listToText(conditions.customerRoles);
  actions.buyQuantity = String(actions.buyQuantity || '');
  actions.getQuantity = String(actions.getQuantity || '');

  return {
    ...EMPTY_FORM,
    id: rule.id || null,
    planBlocked: Boolean(rule.planBlocked),
    effective: Boolean(rule.effective),
    freeCompatible: rule.freeCompatible !== false,
    title: rule.title || '',
    status: rule.status || 'draft',
    ruleType: rule.ruleType || 'percentage',
    discountType: rule.discountType || 'percentage',
    discountValue: String(rule.discountValue ?? 10),
    priority: String(rule.priority ?? 10),
    conditions,
    actions,
    scheduleSettings: { ...EMPTY_FORM.scheduleSettings, ...(rule.scheduleSettings || {}) },
    usageLimits: { ...EMPTY_FORM.usageLimits, ...(rule.usageLimits || {}) },
  };
}

export function listToText(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean).join(', ');
  }

  return String(value || '');
}

export function listToNumbers(value) {
  return String(value || '')
    .split(',')
    .map((item) => Number(item.trim()))
    .filter(Boolean);
}

export function payloadFromForm(form) {
  return {
    title: form.title.trim(),
    status: form.status,
    ruleType: form.ruleType,
    discountType: form.discountType,
    discountValue: Number(form.discountValue || 0),
    priority: Number(form.priority || 0),
    conditions: {
      ...form.conditions,
      productIds: listToNumbers(form.conditions.productIds),
      categoryIds: listToNumbers(form.conditions.categoryIds),
      customerRoles: String(form.conditions.customerRoles || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      minQuantity: Number(form.conditions.minQuantity || 0),
      minSubtotal: Number(form.conditions.minSubtotal || 0),
    },
    actions: {
      ...form.actions,
      buyQuantity: Number(form.actions.buyQuantity || 0),
      getQuantity: Number(form.actions.getQuantity || 0),
    },
    scheduleSettings: form.scheduleSettings,
    usageLimits: {
      maxUses: Number(form.usageLimits.maxUses || 0),
      perCustomer: Number(form.usageLimits.perCustomer || 0),
    },
  };
}

export function getPricingStats(items, filteredItems) {
  const active = items.filter((rule) => rule.status === 'active' && !rule.planBlocked).length;
  const planBlocked = items.filter((rule) => rule.planBlocked).length;
  const draft = items.filter((rule) => rule.status === 'draft').length;
  const archived = items.filter((rule) => rule.status === 'archived').length;
  const bogo = items.filter((rule) => rule.ruleType === 'bogo').length;

  return { active, draft, archived, bogo, planBlocked, total: items.length, filtered: filteredItems.length };
}

export function getTypeCounts(items) {
  return RULE_OPTIONS.map((option) => ({
    ...option,
    count: items.filter((rule) => rule.ruleType === option.value).length,
  }));
}

export function getRuleTypeIcon(ruleType) {
  return RULE_OPTIONS.find((option) => option.value === ruleType)?.icon || BadgePercent;
}

export function getRuleTypeLabel(ruleType) {
  return RULE_OPTIONS.find((option) => option.value === ruleType)?.label || ruleType || __('Rule', 'cartlane');
}

export function getDiscountTypeLabel(discountType) {
  return DISCOUNT_OPTIONS.find((option) => option.value === discountType)?.label || discountType || __('Discount', 'cartlane');
}

export function formatRuleSubtitle(rule) {
  return sprintf(
    /* translators: 1: rule priority, 2: pricing scope, 3: discount type. */
    __('Priority %1$s · %2$s · %3$s action', 'cartlane'),
    String(rule.priority ?? 0),
    formatScope(rule.conditions),
    getDiscountTypeLabel(rule.discountType)
  );
}

export function formatRuleOffer(rule) {
  if (rule.ruleType === 'bogo' || rule.discountType === 'free') {
    return sprintf(
      /* translators: 1: buy quantity, 2: get quantity. */
      __('Buy %1$d, get %2$d free', 'cartlane'),
      Number(rule.actions?.buyQuantity || rule.conditions?.minQuantity || 1),
      Number(rule.actions?.getQuantity || 1)
    );
  }

  return sprintf(
    /* translators: 1: discount value, 2: discount type. */
    __('%1$s using %2$s pricing', 'cartlane'),
    formatDiscountValue(rule),
    getDiscountTypeLabel(rule.discountType)
  );
}

export function formatRuleCopy(rule) {
  const scope = formatScopeDetail(rule.conditions);
  const roles = normalizeList(rule.conditions?.customerRoles);

  if (roles.length > 0) {
    return sprintf(
      /* translators: 1: rule scope, 2: customer roles. */
      __('Applies to %1$s for customer roles: %2$s.', 'cartlane'),
      scope,
      roles.join(', ')
    );
  }

  return sprintf(
    /* translators: %s is the pricing rule scope. */
    __('Applies to %s for eligible customers.', 'cartlane'),
    scope
  );
}

export function formatDiscountValue(rule) {
  const value = Number(rule.discountValue || 0);

  if (rule.discountType === 'percentage') {
    return sprintf(
      /* translators: %s is a discount percentage. */
      __('%s%%', 'cartlane'),
      value.toFixed(2)
    );
  }

  if (rule.discountType === 'free') {
    return __('Free item', 'cartlane');
  }

  return value.toFixed(2);
}

export function formatScope(conditions = {}) {
  if (conditions.scope === 'product_ids') {
    return __('Product IDs', 'cartlane');
  }

  if (conditions.scope === 'category_ids') {
    return __('Category IDs', 'cartlane');
  }

  return __('All products', 'cartlane');
}

export function formatScopeDetail(conditions = {}) {
  const productIds = normalizeList(conditions.productIds);
  const categoryIds = normalizeList(conditions.categoryIds);

  if (conditions.scope === 'product_ids' && productIds.length > 0) {
    return sprintf(
      /* translators: %d is the number of product IDs. */
      __('%d selected products', 'cartlane'),
      productIds.length
    );
  }

  if (conditions.scope === 'category_ids' && categoryIds.length > 0) {
    return sprintf(
      /* translators: %d is the number of category IDs. */
      __('%d selected categories', 'cartlane'),
      categoryIds.length
    );
  }

  return __('all products', 'cartlane');
}

export function formatLimit(usageLimits = {}) {
  const maxUses = Number(usageLimits.maxUses || 0);
  const perCustomer = Number(usageLimits.perCustomer || 0);

  if (maxUses > 0 && perCustomer > 0) {
    return sprintf(
      /* translators: 1: maximum total uses, 2: per customer uses. */
      __('%1$d total, %2$d per customer', 'cartlane'),
      maxUses,
      perCustomer
    );
  }

  if (maxUses > 0) {
    return sprintf(
      /* translators: %d is the maximum total uses. */
      _x('%d total', 'pricing rule maximum total uses', 'cartlane'),
      maxUses
    );
  }

  if (perCustomer > 0) {
    return sprintf(
      /* translators: %d is the per customer usage limit. */
      __('%d per customer', 'cartlane'),
      perCustomer
    );
  }

  return __('Unlimited', 'cartlane');
}

export function formatSchedule(schedule = {}) {
  if (schedule.endsAt) {
    return sprintf(
      /* translators: %s is the rule end date/time. */
      __('Runs until %s', 'cartlane'),
      schedule.endsAt
    );
  }

  if (schedule.startsAt) {
    return sprintf(
      /* translators: %s is the rule start date/time. */
      __('Starts %s', 'cartlane'),
      schedule.startsAt
    );
  }

  return __('No end date', 'cartlane');
}

export function getConditionChips(rule) {
  const conditions = rule.conditions || {};
  const chips = [formatScope(conditions)];
  const minQuantity = Number(conditions.minQuantity || 0);
  const minSubtotal = Number(conditions.minSubtotal || 0);
  const roles = normalizeList(conditions.customerRoles);

  if (minQuantity > 0) {
    chips.push(sprintf(
      /* translators: %d is the minimum quantity required. */
      __('Min qty: %d', 'cartlane'),
      minQuantity
    ));
  }

  if (minSubtotal > 0) {
    chips.push(sprintf(
      /* translators: %s is the minimum subtotal required. */
      __('Min subtotal: %s', 'cartlane'),
      minSubtotal.toFixed(2)
    ));
  }

  if (roles.length > 0) {
    chips.push(sprintf(
      /* translators: %s is a comma-separated list of customer roles. */
      __('Roles: %s', 'cartlane'),
      roles.join(', ')
    ));
  } else {
    chips.push(__('All customers', 'cartlane'));
  }

  return chips;
}

export function normalizeList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function sanitizeClassName(value) {
  return String(value || 'default').replace(/[^a-z0-9_-]/gi, '-').toLowerCase();
}
