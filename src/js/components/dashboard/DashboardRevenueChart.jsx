import { lazy, Suspense, useState } from 'react';
import { Icon } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import { errorMessage, getDashboardTrendHighlights, periodLabel } from './utils.js';
import { LoadingPanel } from './LoadingPanel.jsx';
import { DashboardCardHeader } from './DashboardCardHeader.jsx';

const DashboardRevenueChartPlot = lazy(() =>
  import('./DashboardRevenueChartPlot.jsx').then((module) => ({ default: module.DashboardRevenueChartPlot }))
);

const TREND_MODES = [
  { key: 'revenue', label: __('Revenue', 'cartlane') },
  { key: 'orders', label: __('Orders', 'cartlane') },
];

export function DashboardRevenueChart({ revenueSeries, days, loadingChart, chartError }) {
  const [mode, setMode] = useState('revenue');
  const preparedChartSeries = normalizeChartRows(revenueSeries);
  const hasMeasuredData = preparedChartSeries.some((row) => hasMeasuredMetric(row, mode));
  const unavailable = !loadingChart && !chartError && revenueSeries?.status === 'unavailable';
  const empty = !loadingChart && !chartError && revenueSeries?.status === 'empty';
  const partial = revenueSeries?.status === 'partial_coverage';
  const presentation = trendPresentation(mode);
  const highlights = getDashboardTrendHighlights(revenueSeries, mode);
  let chartContent;

  if (loadingChart) {
    chartContent = <LoadingPanel compact />;
  } else if (chartError) {
    chartContent = <DashboardInlineError message={errorMessage(chartError)} />;
  } else if (unavailable) {
    chartContent = <DashboardChartUnavailable mode={mode} />;
  } else if (hasMeasuredData) {
    chartContent = (
      <Suspense fallback={<LoadingPanel compact />}>
        <DashboardRevenueChartPlot chartSeries={preparedChartSeries} mode={mode} />
      </Suspense>
    );
  } else if (empty) {
    chartContent = <DashboardChartEmpty mode={mode} />;
  } else {
    chartContent = <DashboardChartUnavailable mode={mode} />;
  }

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-card--chart">
      <DashboardCardHeader
        action={(
          <div className="cartlane-dashboard-chart__header-actions">
            <TrendModeControl mode={mode} onChange={setMode} />
            <div className="cartlane-dashboard-card__badge cartlane-type-label">{periodLabel(days)}</div>
          </div>
        )}
        className="cartlane-dashboard-card__header--chart"
        icon={mode === 'orders' ? 'orders' : 'revenue'}
        meta={presentation.meta}
        title={presentation.title}
        tooltip={presentation.tooltip}
      />
      <div className={cn('cartlane-dashboard-chart', !loadingChart && !chartError && !hasMeasuredData && 'is-empty')}>
        {chartContent}
        {partial && hasMeasuredData ? (
          <p className="cartlane-dashboard-chart__coverage-note cartlane-type-meta-sm" role="status">
            {__('Some time buckets have no verified measurement and are shown as gaps.', 'cartlane')}
          </p>
        ) : null}
      </div>
      {!loadingChart && !chartError && hasMeasuredData ? (
        <div className="cartlane-dashboard-chart__highlights" aria-label={presentation.summaryLabel}>
          {highlights.map((highlight, index) => (
            <ChartHighlight
              key={highlight.label}
              label={highlight.label}
              value={highlight.value}
              meta={highlight.meta}
              tone={index === 0 ? 'primary' : 'default'}
            />
          ))}
        </div>
      ) : null}
    </article>
  );
}

function TrendModeControl({ mode, onChange }) {
  return (
    <div className="cartlane-dashboard-chart-mode" role="group" aria-label={__('Trend metric', 'cartlane')}>
      {TREND_MODES.map((option) => (
        <button
          key={option.key}
          type="button"
          className={cn('cartlane-dashboard-chart-mode__button cartlane-type-label', mode === option.key && 'is-active')}
          aria-pressed={mode === option.key}
          onClick={() => onChange(option.key)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function DashboardChartUnavailable({ mode }) {
  const label = mode === 'orders'
    ? __('Order series unavailable', 'cartlane')
    : __('Revenue series unavailable', 'cartlane');

  return (
    <div className="cartlane-dashboard-chart__empty" role="status">
      <span className="cartlane-dashboard-chart__empty-icon" aria-hidden="true"><Icon name="info" size={20} /></span>
      <strong className="cartlane-type-heading-sm">{label}</strong>
      <p className="cartlane-type-body">{__('This range does not have a verified trend series.', 'cartlane')}</p>
    </div>
  );
}

function ChartHighlight({ label, value, meta, tone = 'default' }) {
  return (
    <div className={cn('cartlane-dashboard-chart__highlight', tone === 'primary' && 'is-primary')}>
      <span className="cartlane-type-label">{label}</span>
      <strong className="cartlane-type-heading-sm cartlane-type-number">{value}</strong>
      <small className="cartlane-type-meta-xs">{meta}</small>
    </div>
  );
}

function DashboardChartEmpty({ mode }) {
  const title = mode === 'orders'
    ? __('No tracked orders in this range', 'cartlane')
    : __('No tracked order revenue in this range', 'cartlane');

  return (
    <div className="cartlane-dashboard-chart__empty" role="status">
      <span className="cartlane-dashboard-chart__empty-icon" aria-hidden="true"><Icon name={mode === 'orders' ? 'orders' : 'revenue'} size={20} /></span>
      <strong className="cartlane-type-heading-sm">{title}</strong>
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

function trendPresentation(mode) {
  if (mode === 'orders') {
    return {
      title: __('Order volume trend', 'cartlane'),
      meta: __('Source-backed completed order volume for the current and previous equal periods.', 'cartlane'),
      tooltip: __('This chart compares tracked completed order counts. Missing buckets remain gaps and are not assumed to be zero.', 'cartlane'),
      summaryLabel: __('Order trend summary', 'cartlane'),
    };
  }

  return {
    title: __('Store revenue trend', 'cartlane'),
    meta: __('Source-backed completed order revenue for the current and previous equal periods.', 'cartlane'),
    tooltip: __('This chart compares tracked gross order revenue captured by CartLane. Missing buckets remain gaps and are not assumed to be zero.', 'cartlane'),
    summaryLabel: __('Revenue trend summary', 'cartlane'),
  };
}

function hasMeasuredMetric(row, mode) {
  if (mode === 'orders') {
    return row.orders !== null || row.previous_orders !== null;
  }

  return row.store_revenue !== null || row.previous_store_revenue !== null;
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
    };
  });
}
