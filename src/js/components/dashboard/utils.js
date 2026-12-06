import { __, sprintf } from "../../lib/i18n.js";
import { DAY_OPTIONS } from "./config.jsx";

const cfg = typeof window !== 'undefined' ? window.cartlaneAdmin || {} : {};
const currencySymbol = decodeHtmlEntities(cfg.currency?.symbol || '$');
const numberFormatter = new Intl.NumberFormat();
const compactNumberFormatter = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 1,
  notation: 'compact'
});

export function getDashboardStats(overview) {
  return {
    store_revenue: formatMoney(overview?.store_revenue ?? overview?.revenue),
    orders: formatInt(overview?.orders),
    aov: formatMoney(overview?.aov),
    checkout_views: formatInt(overview?.checkout_views),
    bump_rate: formatPercent(overview?.bump_rate),
    conversion_rate: overview?.conversion_status === 'incomplete'
      ? __('Tracking incomplete', 'cartlane')
      : formatPercent(overview?.conversion_rate),
    recovered_carts: formatInt(overview?.recovered_carts)
  };
}

export function getDashboardMetricCards(overview) {
  const primary = overview?.primary_metrics || {};
  const supporting = overview?.supporting_metrics || {};
  const checkoutSummary = dashboardCheckoutSummary(overview?.checkout_journey);

  return [
    metricCard(
      primary.store_revenue,
      __("Store revenue", "cartlane"),
      'revenue',
      __("Completed order revenue", "cartlane")
    ),
    metricCard(
      primary.orders,
      __("Orders", "cartlane"),
      'orders',
      __("Completed orders", "cartlane")
    ),
    metricCard(
      primary.checkout_conversion,
      __("Checkout conversion", "cartlane"),
      'checkout',
      checkoutSummary || __("Verified checkout sessions", "cartlane"),
      null,
      '/analytics'
    ),
    metricCard(
      primary.tracked_revenue_impact,
      __("Attributed revenue", "cartlane"),
      'target',
      __("Verified bump and recovery revenue included in store revenue", "cartlane"),
      __("Bumps + recovery", "cartlane")
    ),
    metricCard(
      supporting.aov,
      __("Avg. order value", "cartlane"),
      'aov',
      __("Revenue per eligible order", "cartlane")
    ),
  ];
}

function metricCard(metric, fallbackLabel, icon, description = '', scopeLabel = null, href = '') {
  const safe = metric && typeof metric === 'object' ? metric : {};
  return {
    key: safe.key || fallbackLabel.toLowerCase().replace(/\s+/g, '_'),
    icon,
    label: fallbackLabel,
    description,
    value: formatMetricValue(safe),
    isDataState: Boolean(safe.status && !['ready', 'actual_zero'].includes(safe.status)),
    stateLabel: metricStateLabel(safe),
    scopeLabel,
    href,
    trend: metricTrend(safe, fallbackLabel)
  };
}

function dashboardCheckoutSummary(journey) {
  const sessions = finiteMetric(journey?.tracked_checkout_sessions);
  const orders = finiteMetric(journey?.matched_completed_orders);

  if (sessions === null || orders === null) {
    return '';
  }

  return sprintf(
    /* translators: 1: verified order count, 2: tracked checkout session count. */
    __('%1$s orders · %2$s sessions', 'cartlane'),
    formatInt(orders),
    formatInt(sessions)
  );
}

function finiteMetric(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export function formatMetricValue(metric) {
  if (!metric || typeof metric !== 'object') return '—';
  if (metric.status && !['ready', 'actual_zero'].includes(metric.status)) {
    return metricStateLabel(metric);
  }

  if (metric.value === null || metric.value === undefined) {
    return '—';
  }

  if (metric.value_type === 'currency') return formatMoney(metric.value);
  if (metric.value_type === 'percent') return formatPercent(metric.value);
  if (metric.value_type === 'integer') return formatInt(metric.value);
  return formatNumber(metric.value);
}

export function metricStateLabel(metric) {
  const status = String(metric?.status || metric?.data_state || 'unavailable');
  const labels = {
    ready: __("Ready", "cartlane"),
    actual_zero: __("Measured zero", "cartlane"),
    no_previous_activity: __("New activity", "cartlane"),
    insufficient_data: __("Collecting data", "cartlane"),
    tracking_incomplete: __("Tracking incomplete", "cartlane"),
    not_applicable: __("Not applicable", "cartlane"),
    unavailable: __("Unavailable", "cartlane"),
    partial_coverage: __("Partial coverage", "cartlane"),
  };

  return labels[status] || __("Unavailable", "cartlane");
}

export function metricTrend(metric, label) {
  if (!metric || typeof metric !== 'object') return null;
  if (metric.comparison_status === 'no_previous_activity') {
    return {
      ariaLabel: replaceCount(
        /* translators: %s is the metric label. */
        __("%s has new activity this period with no previous activity to compare.", "cartlane"),
        label
      ),
      icon: metric.direction === 'down' ? 'trend-down' : 'trend-up',
      label: __("New activity this period", "cartlane"),
      tone: metric.sentiment || 'neutral',
    };
  }

  if (metric.comparison_status && metric.comparison_status !== 'ready') return null;

  const changeType = metric.change_type === 'percentage_points' ? 'points' : 'percent';
  const value = changeType === 'points' ? metric.point_change : metric.percent_change;
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return null;

  const direction = ['up', 'down', 'unchanged'].includes(metric.direction) ? metric.direction : 'unchanged';
  const icon = direction === 'up' ? 'trend-up' : direction === 'down' ? 'trend-down' : 'trend-flat';
  const useAbsoluteComparison = changeType === 'percent' && shouldUseAbsoluteTrendLabel(metric, value);
  const numeric = useAbsoluteComparison
    ? absoluteTrendLabel(metric)
    : changeType === 'points'
    ? replaceCount(__("%s pts", "cartlane"), formatSignedNumber(value))
    : replaceCount(__("%s%", "cartlane"), formatSignedNumber(value));
  const aria = useAbsoluteComparison
    ? replaceCount(
      /* translators: 1: metric label, 2: current metric value, 3: previous metric value. */
      __("%1$s changed from %3$s to %2$s compared with the previous equal period.", "cartlane"),
      [label, formatMetricValue(metric), formatMetricValue({ ...metric, value: metric.previous_value })]
    )
    : changeType === 'points'
    ? replaceCount(
      /* translators: 1: metric label, 2: numeric percentage-point change. */
      __("%1$s changed by %2$s percentage points compared with the previous equal period.", "cartlane"),
      [label, formatSignedNumber(value)]
    )
    : replaceCount(
      /* translators: 1: metric label, 2: numeric percent change. */
      __("%1$s changed by %2$s percent compared with the previous equal period.", "cartlane"),
      [label, formatSignedNumber(value)]
    );

  return {
    ariaLabel: aria,
    icon,
    label: numeric,
    tone: metric.sentiment || 'neutral',
  };
}

export function attentionReasonTitle(reasonCode) {
  const labels = {
    recovery_disabled: __("Recovery is disabled while abandoned carts exist", "cartlane"),
    recovery_email_failures: __("Recovery emails have delivery failures", "cartlane"),
    background_jobs_missing: __("Background jobs need attention", "cartlane"),
    order_bump_missing: __("Checkout traffic has no active order bump", "cartlane"),
    checkout_conversion_low: __("Checkout conversion is below target", "cartlane"),
    order_bump_acceptance_low: __("Order bump acceptance is below target", "cartlane"),
    recovery_rate_low: __("Cart recovery rate is below target", "cartlane"),
    smart_offers_missing: __("Smart Offers need setup", "cartlane"),
    smart_offers_inactive: __("Smart Offers are inactive", "cartlane"),
    funnels_missing: __("Funnels need setup", "cartlane"),
    funnels_inactive: __("Funnels are inactive", "cartlane"),
    upsells_missing: __("Upsells need setup", "cartlane"),
    upsells_inactive: __("Upsells are inactive", "cartlane"),
    upsell_payment_failures: __("Upsell payments need attention", "cartlane"),
    upsell_acceptance_low: __("Upsell acceptance is below target", "cartlane"),
    pricing_rules_missing: __("Pricing rules need setup", "cartlane"),
    pricing_rules_inactive: __("Pricing rules are inactive", "cartlane"),
    experiments_missing: __("A/B tests need setup", "cartlane"),
    experiments_inactive: __("A/B tests are inactive", "cartlane"),
  };

  return labels[String(reasonCode || '')] || __("Revenue Intelligence item needs review", "cartlane");
}

export function getMetricSeries(rows, metricKey) {
  if (!Array.isArray(rows) || rows.length === 0) return [];

  return rows.map((row) => {
    const revenue = Number(row?.store_revenue ?? row?.revenue ?? 0);
    const orders = Number(row?.orders ?? 0);
    const checkoutViews = Number(row?.checkout_sessions ?? row?.checkout_views ?? 0);
    const bumpImpressions = Number(row?.bump_impressions ?? 0);
    const bumpAccepted = Number(row?.bump_accepted ?? 0);
    const recoveredCarts = Number(row?.recovered_carts ?? 0);

    switch (metricKey) {
      case 'store_revenue':
      case 'revenue':
        return revenue;
      case 'orders':
        return orders;
      case 'aov':
        return orders > 0 ? revenue / orders : 0;
      case 'checkout_views':
        return checkoutViews;
      case 'bump_rate':
        return bumpImpressions > 0 ? bumpAccepted / bumpImpressions * 100 : 0;
      case 'conversion_rate':
        return checkoutViews > 0 ? orders / checkoutViews * 100 : 0;
      case 'recovered_carts':
        return recoveredCarts;
      default:
        return 0;
    }
  });
}

export function getDashboardTrendHighlights(series, chartRows = null, days = 7, granularity = null) {
  const rows = Array.isArray(chartRows)
    ? chartRows.filter((row) => row?.store_revenue !== null || row?.orders !== null)
    : Array.isArray(series?.current?.points)
    ? series.current.points.filter((row) => row?.state === 'measured')
    : [];
  const summary = series?.summary?.current || {};
  const measuredBuckets = rows.length;
  const totalRevenue = safeSeriesTotal(summary?.store_revenue, rows, 'store_revenue');
  const totalOrders = safeSeriesTotal(summary?.orders, rows, 'orders');
  const peak = peakMeasuredValue(rows, 'store_revenue');
  const normalizedGranularity = String(granularity || series?.granularity || 'day');
  const completeDailyCoverage = normalizedGranularity === 'day'
    && series?.coverage?.current?.status === 'complete';
  const averageLabel = completeDailyCoverage
    ? __('Average / day', 'cartlane')
    : __('Average / displayed bucket', 'cartlane');
  const averageMeta = measuredBuckets > 0
    ? replaceCount(
      /* translators: %s is the number of chart buckets with verified values. */
      __('%s verified chart buckets', 'cartlane'),
      formatInt(measuredBuckets)
    )
    : __('No verified chart buckets', 'cartlane');

  return [
    {
      label: __('Peak verified revenue', 'cartlane'),
      value: formatMoney(peak.value),
      meta: peak.label,
    },
    {
      label: averageLabel,
      value: formatMoney(totalRevenue / Math.max(measuredBuckets, 1)),
      meta: averageMeta,
    },
    {
      label: __('Orders in range', 'cartlane'),
      value: formatInt(totalOrders),
      meta: periodLabel(days),
    },
  ];
}

export function getRevenueHighlights(series) {
  const [peak, average, orders] = getDashboardTrendHighlights(
    series,
    null,
    Number(series?.current?.points?.length || 7),
    series?.granularity
  );

  return {
    peakDay: peak.meta,
    peakRevenue: peak.value,
    averageLabel: average.label,
    averageMeta: average.meta,
    averageRevenue: average.value,
    totalOrders: orders.value,
  };
}

function peakMeasuredValue(rows, key) {
  if (rows.length === 0) {
    return {
      label: __('No peak yet', 'cartlane'),
      value: 0,
    };
  }

  return rows.reduce((best, row) => {
    const value = Number(row?.[key]);
    if (!Number.isFinite(value) || value < best.value) return best;

    return {
      label: String(row?.label || __('Measured bucket', 'cartlane')),
      value,
    };
  }, { label: __('No peak yet', 'cartlane'), value: -Infinity });
}

function safeSeriesTotal(summaryValue, rows, key) {
  const summaryNumber = Number(summaryValue);
  if (summaryValue !== null && summaryValue !== undefined && summaryValue !== '' && Number.isFinite(summaryNumber)) {
    return summaryNumber;
  }

  return rows.reduce((total, row) => {
    const value = Number(row?.[key]);
    return total + (Number.isFinite(value) ? value : 0);
  }, 0);
}

export function formatMoney(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return `${currencySymbol}${number.toFixed(2)}`;
}

export function formatPercent(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  return `${Number.isFinite(number) ? number.toFixed(1).replace(/\.0$/, '') : '—'}%`;
}

export function formatInt(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  return Number.isFinite(number) ? numberFormatter.format(number) : '—';
}

export function formatNumber(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  return Number.isFinite(number) ? numberFormatter.format(number) : '—';
}

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(String(value).replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function eventLabel(value) {
  return String(value || 'event').split('_').join(' ');
}

export function errorMessage(error) {
  return error?.message || __("CartLane could not load this dashboard data. Refresh the page or check REST API access.", "cartlane");
}

export function formatRevenueAxis(value) {
  const number = Number(value ?? 0);
  if (!Number.isFinite(number)) return `${currencySymbol}0`;
  const normalized = Math.abs(number) >= 1000 ? compactNumberFormatter.format(number) : numberFormatter.format(number);
  return `${currencySymbol}${normalized}`;
}

export function formatRevenueTooltip(value) {
  return `${currencySymbol}${Number(value ?? 0).toFixed(2)}`;
}

export function periodLabel(days) {
  const option = DAY_OPTIONS.find((item) => item.value === days);
  return option?.label || __("7 days", "cartlane");
}

export function subtitleCopy() {
  return __("Revenue, conversion, and verified CartLane outcomes.", "cartlane");
}

export function formatPeriodRange(period) {
  const current = period?.current || {};
  const previous = period?.previous || {};
  const currentLabel = formatShortDate(current.from) && formatShortDate(current.to)
    ? replaceCount(
      /* translators: 1: current period start, 2: current period end. */
      __("Current: %1$s - %2$s", "cartlane"),
      [formatShortDate(current.from), formatShortDate(current.to)]
    )
    : __("Current period unavailable", "cartlane");
  const previousLabel = formatShortDate(previous.from) && formatShortDate(previous.to)
    ? replaceCount(
      /* translators: 1: previous period start, 2: previous period end. */
      __("Previous: %1$s - %2$s", "cartlane"),
      [formatShortDate(previous.from), formatShortDate(previous.to)]
    )
    : __("Previous period unavailable", "cartlane");

  return `${currentLabel} · ${previousLabel}`;
}

export function formatShortDate(value) {
  if (!value) return '';
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function formatSignedNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '0';
  const formatted = Math.abs(number).toFixed(1).replace(/\.0$/, '');
  if (number > 0) return `+${formatted}`;
  if (number < 0) return `-${formatted}`;
  return '0';
}

function shouldUseAbsoluteTrendLabel(metric, percentChange) {
  const previous = Number(metric.previous_value);
  const current = Number(metric.value);

  if (!Number.isFinite(previous) || !Number.isFinite(current)) return false;
  if (previous === 0) return false;

  return Math.abs(Number(percentChange)) >= 1000 || Math.abs(previous) < 1;
}

function absoluteTrendLabel(metric) {
  return replaceCount(
    /* translators: 1: current metric value, 2: previous metric value. */
    __("%1$s vs %2$s", "cartlane"),
    [formatMetricValue(metric), formatMetricValue({ ...metric, value: metric.previous_value })]
  );
}

export function replaceCount(template, value) {
  if (Array.isArray(value)) {
    return value.reduce((result, item, index) => {
      const token = new RegExp(`%${index + 1}\\$s`, 'g');
      return result.replace(token, String(item));
    }, String(template || ''));
  }

  return String(template || '').replace('%s', String(value));
}

function decodeHtmlEntities(value) {
  if (typeof document === 'undefined') return String(value ?? '');
  const element = document.createElement('textarea');
  element.innerHTML = String(value ?? '');
  return element.value.replace(/\u00a0/g, ' ').trim();
}
