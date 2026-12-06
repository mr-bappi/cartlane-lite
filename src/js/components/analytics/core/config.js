import { __ } from "../../../lib/i18n.js";

export const THEME_PRIMARY_200 = 'rgb(var(--cartlane-primary-200-rgb))';
export const THEME_PRIMARY_500 = 'rgb(var(--cartlane-primary-500-rgb))';
export const THEME_PRIMARY_600 = 'rgb(var(--cartlane-primary-600-rgb))';
export const AXIS_TEXT = 'var(--cartlane-color-chart-axis)';
export const GRID_STROKE = 'var(--cartlane-color-chart-grid)';

export const DAY_OPTIONS = [
  { v: 7, l: __("7 days", "cartlane") },
  { v: 30, l: __("30 days", "cartlane") },
  { v: 90, l: __("90 days", "cartlane") },
  { v: 365, l: __("1 year", "cartlane"), pro: true }
];

export const ANALYTICS_SECTIONS = [
  { key: 'overview', label: __('Overview', 'cartlane') },
  { key: 'revenue', label: __('Revenue', 'cartlane') },
  { key: 'offers', label: __('Offers', 'cartlane') },
  { key: 'customers', label: __('Customers', 'cartlane') },
  { key: 'activity', label: __('Timeline', 'cartlane') },
];

export function normalizeAnalyticsDays(value, fallback = 7, isPro = true) {
  const days = Number(value);
  const valid = DAY_OPTIONS.some((option) => option.v === days);
  if (!valid) return fallback;
  return !isPro && days > 90 ? 90 : days;
}

export function normalizeAnalyticsSection(value) {
  const section = String(value || 'overview');
  return ANALYTICS_SECTIONS.some((item) => item.key === section) ? section : 'overview';
}
