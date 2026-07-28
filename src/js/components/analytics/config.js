import { __ } from "../../lib/i18n.js";

export const THEME_PRIMARY_200 = 'rgb(var(--cartlane-primary-200-rgb))';
export const THEME_PRIMARY_500 = 'rgb(var(--cartlane-primary-500-rgb))';
export const THEME_PRIMARY_600 = 'rgb(var(--cartlane-primary-600-rgb))';
export const AXIS_TEXT = 'var(--cartlane-color-chart-axis)';
export const GRID_STROKE = 'var(--cartlane-color-chart-grid)';

export const DAY_OPTIONS = [
  { v: 7, l: __("7 days", "cartlane") },
  { v: 30, l: __("30 days", "cartlane") },
  { v: 90, l: __("90 days", "cartlane") },
  { v: 365, l: __("1 year", "cartlane") }
];

export const CUSTOMER_SEGMENT_KEYS = [
  'new_customer',
  'returning_customer',
  'guest_customer',
  'registered_customer',
  'first_order',
  'repeat_order',
  'high_value_customer',
  'discount_sensitive_customer',
  'recovered_customer',
  'high_cart_value_session',
  'product_category_affinity'
];

export function normalizeAnalyticsDays(value, fallback = 7) {
  const days = Number(value);
  return DAY_OPTIONS.some((option) => option.v === days) ? days : fallback;
}

export function normalizeCustomerSegment(value) {
  const key = String(value || '');
  return CUSTOMER_SEGMENT_KEYS.includes(key) ? key : '';
}
