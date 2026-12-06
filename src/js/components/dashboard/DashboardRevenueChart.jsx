import { lazy, Suspense } from 'react';
import { Icon } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import {
  errorMessage,
  formatInt,
  periodLabel,
  replaceCount,
} from './utils.js';
import { LoadingPanel } from './LoadingPanel.jsx';
import { DashboardCardHeader } from './DashboardCardHeader.jsx';

const DashboardRevenueChartPlot = lazy(() =>
  import('./DashboardRevenueChartPlot.jsx').then((module) => ({ default: module.DashboardRevenueChartPlot }))
);

const SPARSE_DAILY_THRESHOLD = 0.6;
const WEEKLY_GROUP_SIZE = 7;

export function DashboardRevenueChart({ revenueSeries, days, loadingChart, chartError }) {
  const presentation = prepareDashboardTrend(revenueSeries, days);
  const hasMeasuredData = presentation.rows.some(hasMeasuredMetric);
  const unavailable = !loadingChart && !chartError && revenueSeries?.status === 'unavailable';
  const empty = !loadingChart && !chartError && revenueSeries?.status === 'empty';
  const partial = revenueSeries?.status === 'partial_coverage'
    || presentation.rows.some((row) => row.current_state !== 'measured');
  let chartContent;

  if (loadingChart) {
    chartContent = <LoadingPanel compact />;
  } else if (chartError) {
    chartContent = <DashboardInlineError message={errorMessage(chartError)} />;
  } else if (unavailable) {
    chartContent = <DashboardChartUnavailable />;
  } else if (hasMeasuredData) {
    chartContent = (
      <Suspense fallback={<LoadingPanel compact />}>
        <DashboardRevenueChartPlot chartSeries={presentation.rows} />
      </Suspense>
    );
  } else if (empty) {
    chartContent = <DashboardChartEmpty />;
  } else {
    chartContent = <DashboardChartUnavailable />;
  }

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-card--chart">
      <DashboardCardHeader
        action={(
          <div className="cartlane-dashboard-chart__header-actions">
            {presentation.adaptive ? (
              <div className="cartlane-dashboard-card__badge is-adaptive cartlane-type-label">
                {__('Weekly view', 'cartlane')}
              </div>
            ) : null}
            <div className="cartlane-dashboard-card__badge cartlane-type-label">{periodLabel(days)}</div>
          </div>
        )}
        className="cartlane-dashboard-card__header--chart"
        icon="revenue"
        title={__('Revenue and orders trend', 'cartlane')}
        tooltip={__('Revenue is shown as a line and orders as bars. Missing measurements are never treated as zero.', 'cartlane')}
      />
      <div className={cn('cartlane-dashboard-chart', !loadingChart && !chartError && !hasMeasuredData && 'is-empty')}>
        {chartContent}
        {partial && hasMeasuredData ? (
          <details className="cartlane-dashboard-chart__coverage-details">
            <summary className="cartlane-type-meta-xs">{coverageSummary(revenueSeries, presentation)}</summary>
            <p className="cartlane-dashboard-chart__coverage-note cartlane-type-meta-sm" role="status">
              {coverageMessage(revenueSeries, presentation)}
            </p>
          </details>
        ) : null}
      </div>
    </article>
  );
}

function DashboardChartUnavailable() {
  return (
    <div className="cartlane-dashboard-chart__empty" role="status">
      <span className="cartlane-dashboard-chart__empty-icon" aria-hidden="true"><Icon name="info" size={20} /></span>
      <strong className="cartlane-type-heading-sm">{__('Trend series unavailable', 'cartlane')}</strong>
      <p className="cartlane-type-body">{__('This range does not have a verified revenue and order trend series.', 'cartlane')}</p>
    </div>
  );
}

function DashboardChartEmpty() {
  return (
    <div className="cartlane-dashboard-chart__empty" role="status">
      <span className="cartlane-dashboard-chart__empty-icon" aria-hidden="true"><Icon name="revenue" size={20} /></span>
      <strong className="cartlane-type-heading-sm">{__('No tracked revenue or orders in this range', 'cartlane')}</strong>
      <p className="cartlane-type-body">{__('The trend will appear after CartLane records a completed order event.', 'cartlane')}</p>
    </div>
  );
}

function DashboardInlineError({ message }) {
  return (
    <div className="cartlane-dashboard-inline-error" role="alert">
      <strong className="cartlane-type-button">{__('Store trend unavailable', 'cartlane')}</strong>
      <p className="cartlane-type-body">{message}</p>
    </div>
  );
}

function hasMeasuredMetric(row) {
  return row.store_revenue !== null || row.orders !== null;
}

function coverageCounts(series) {
  const measured = Number(
    series?.coverage?.current?.measured_buckets
    ?? series?.summary?.current?.measured_buckets
    ?? 0
  );
  const missing = Number(
    series?.coverage?.current?.missing_buckets
    ?? series?.summary?.current?.missing_buckets
    ?? 0
  );

  return { measured, total: Math.max(0, measured + missing) };
}

function coverageSummary(series, presentation) {
  const { measured, total } = coverageCounts(series);
  if (presentation.adaptive) return __('Verified days grouped weekly', 'cartlane');
  if (total <= 0) return __('Coverage details', 'cartlane');

  return replaceCount(
    /* translators: 1: verified days, 2: total days in the selected range. */
    __('%1$s of %2$s days verified', 'cartlane'),
    [formatInt(measured), formatInt(total)]
  );
}

function coverageMessage(series, presentation) {
  const { measured, total } = coverageCounts(series);
  if (presentation.adaptive) {
    return __('Sparse daily data is grouped weekly. Only verified days are included; missing days are shown as gaps, not zero.', 'cartlane');
  }
  if (total <= 0) return __('Missing days are shown as gaps, not zero.', 'cartlane');

  return replaceCount(
    /* translators: 1: verified days, 2: total days in the selected range. */
    __('Revenue data is available for %1$s of the last %2$s days. Missing days are shown as gaps, not zero.', 'cartlane'),
    [formatInt(measured), formatInt(total)]
  );
}

export function prepareDashboardTrend(series, days) {
  const rows = normalizeChartRows(series);
  const granularity = String(series?.granularity || defaultGranularity(days));
  const measuredRows = rows.filter(hasMeasuredMetric).length;
  const coverageRatio = rows.length > 0 ? measuredRows / rows.length : 0;
  const adaptive = Number(days) === 30
    && granularity === 'day'
    && rows.length >= 21
    && measuredRows > 0
    && coverageRatio < SPARSE_DAILY_THRESHOLD;

  return {
    adaptive,
    granularity: adaptive ? '7_day' : granularity,
    rows: adaptive ? aggregateChartRows(rows, WEEKLY_GROUP_SIZE) : rows,
  };
}

export function normalizeChartRows(series) {
  const current = Array.isArray(series?.current?.points) ? series.current.points : [];
  const previous = Array.isArray(series?.previous?.points) ? series.previous.points : [];
  const count = Math.max(current.length, previous.length);

  return Array.from({ length: count }, (_, index) => {
    const currentPoint = current[index] || {};
    const previousPoint = previous[index] || {};
    const currentMeasured = currentPoint?.state === 'measured';
    const previousMeasured = previousPoint?.state === 'measured';

    return {
      index,
      label: String(currentPoint?.label || previousPoint?.label || ''),
      previous_label: String(previousPoint?.label || ''),
      store_revenue: currentMeasured && Number.isFinite(Number(currentPoint?.store_revenue))
        ? Number(currentPoint.store_revenue)
        : null,
      previous_store_revenue: previousMeasured && Number.isFinite(Number(previousPoint?.store_revenue))
        ? Number(previousPoint.store_revenue)
        : null,
      orders: currentMeasured && Number.isFinite(Number(currentPoint?.orders))
        ? Number(currentPoint.orders)
        : null,
      previous_orders: previousMeasured && Number.isFinite(Number(previousPoint?.orders))
        ? Number(previousPoint.orders)
        : null,
      current_state: currentMeasured ? 'measured' : 'missing',
      previous_state: previousMeasured ? 'measured' : 'missing',
      source_bucket_count: 1,
      measured_bucket_count: currentMeasured ? 1 : 0,
      missing_bucket_count: currentMeasured ? 0 : 1,
    };
  });
}

export function aggregateChartRows(rows, groupSize = WEEKLY_GROUP_SIZE) {
  const groups = [];

  for (let offset = 0; offset < rows.length; offset += groupSize) {
    const group = rows.slice(offset, offset + groupSize);
    const currentMeasured = group.filter((row) => row.current_state === 'measured');
    const previousMeasured = group.filter((row) => row.previous_state === 'measured');
    const first = group[0] || {};
    const last = group[group.length - 1] || first;

    groups.push({
      index: groups.length,
      label: rangeLabel(first.label, last.label),
      previous_label: rangeLabel(first.previous_label, last.previous_label),
      store_revenue: summedMetric(currentMeasured, 'store_revenue'),
      previous_store_revenue: summedMetric(previousMeasured, 'previous_store_revenue'),
      orders: summedMetric(currentMeasured, 'orders'),
      previous_orders: summedMetric(previousMeasured, 'previous_orders'),
      current_state: aggregateState(currentMeasured.length, group.length),
      previous_state: aggregateState(previousMeasured.length, group.length),
      source_bucket_count: group.length,
      measured_bucket_count: currentMeasured.length,
      missing_bucket_count: Math.max(0, group.length - currentMeasured.length),
    });
  }

  return groups;
}

function summedMetric(rows, key) {
  const values = rows
    .map((row) => Number(row?.[key]))
    .filter((value) => Number.isFinite(value));

  return values.length > 0 ? values.reduce((total, value) => total + value, 0) : null;
}

function aggregateState(measured, total) {
  if (measured === 0) {
    return 'missing';
  }

  return measured === total ? 'measured' : 'partial';
}

function rangeLabel(from, to) {
  if (!from) {
    return String(to || '');
  }

  return !to || from === to ? String(from) : `${from}–${to}`;
}

function defaultGranularity(days) {
  if (Number(days) <= 30) {
    return 'day';
  }

  return Number(days) <= 90 ? '7_day' : '30_day';
}
