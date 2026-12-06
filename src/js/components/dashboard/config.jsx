import { __ } from "../../lib/i18n.js";

export const THEME_PRIMARY_200 = 'rgb(var(--cartlane-primary-200-rgb))';
export const THEME_PRIMARY_500 = 'rgb(var(--cartlane-primary-500-rgb))';
export const THEME_PRIMARY_600 = 'rgb(var(--cartlane-primary-600-rgb))';
export const CHART_GRID_STROKE = 'var(--cartlane-color-chart-grid)';
export const CHART_AXIS_TEXT = 'var(--cartlane-color-chart-axis)';

export const DASHBOARD_STATS = [
  { key: 'store_revenue', label: __("Store revenue", "cartlane"), icon: 'revenue' },
  { key: 'orders', label: __("Orders", "cartlane"), icon: 'orders' },
  { key: 'checkout_conversion', label: __("Checkout conversion", "cartlane"), icon: 'checkout' },
  { key: 'tracked_revenue_impact', label: __("Attributed revenue", "cartlane"), icon: 'target' },
  { key: 'aov', label: __("Avg. order value", "cartlane"), icon: 'aov' }
];

export const DAY_OPTIONS = [
  { value: 7, label: __("7 days", "cartlane") },
  { value: 30, label: __("30 days", "cartlane") },
  { value: 90, label: __("90 days", "cartlane") },
  { value: 365, label: __("1 year", "cartlane") }
];
