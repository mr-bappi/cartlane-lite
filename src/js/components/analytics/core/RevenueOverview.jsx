import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { __ } from '../../../lib/i18n.js';
import { Icon, SectionCard } from '../../UI/index.jsx';
import { AnalyticsSummary } from './Summary.jsx';
import { AXIS_TEXT, GRID_STROKE } from './config.js';
import { normalizeTrendRows } from '../shared/TrendChart.jsx';
import {
  formatInt,
  formatMoney,
  formatNumber,
  formatPercent,
  periodLabel,
  sprintfSafe,
} from '../shared/utils.js';

const REVENUE_BAR_FILL = 'var(--cartlane-color-primary)';

function finiteRevenueNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function revenueSourceShare(amount, total) {
  if (total <= 0 || amount <= 0) return 0;
  return Math.min(100, Math.max(0, (amount / total) * 100));
}

function sourceSegments(sources) {
  let offset = 0;
  return sources.map((source) => {
    const width = Math.max(0, Math.min(100 - offset, source.share));
    const segment = { ...source, offset, width };
    offset += width;
    return segment;
  });
}

function comparisonMetric(comparison, key) {
  const metric = comparison?.metrics?.[key];
  if (!metric || typeof metric !== 'object') return null;
  return metric;
}

export function AnalyticsRevenueWorkspace({
  chartRows,
  comparison,
  days,
  intelligence,
  loadingChart,
  loadingOverview,
  overview,
}) {
  const revenue = finiteRevenueNumber(overview?.revenue ?? overview?.store_revenue);
  const orders = finiteRevenueNumber(overview?.orders);
  const aov = finiteRevenueNumber(overview?.aov);
  const attributed = finiteRevenueNumber(overview?.tracked_cartlane_revenue);
  const bumpRevenue = finiteRevenueNumber(overview?.bump_revenue);
  const recoveredRevenue = finiteRevenueNumber(overview?.recovered_revenue);
  const otherRevenue = Math.max(0, revenue - bumpRevenue - recoveredRevenue);
  const summary = [
    {
      key: 'revenue',
      label: __('Revenue', 'cartlane'),
      value: formatMoney(revenue),
      sub: sprintfSafe(__('From %s completed orders', 'cartlane'), formatInt(orders)),
      comparison: comparisonMetric(comparison, 'store_revenue'),
      primary: true,
    },
    {
      key: 'aov',
      label: __('Average order value', 'cartlane'),
      value: formatMoney(aov),
      sub: __('Revenue divided by completed orders', 'cartlane'),
      comparison: comparisonMetric(comparison, 'aov'),
    },
    {
      key: 'tracked',
      label: __('CartLane-attributed revenue', 'cartlane'),
      value: formatMoney(attributed),
      sub: __('Order bump and recovery revenue', 'cartlane'),
      comparison: comparisonMetric(comparison, 'tracked_revenue_impact'),
    },
    {
      key: 'orders',
      label: __('Orders', 'cartlane'),
      value: formatInt(orders),
      sub: sprintfSafe(__('%s orders per day', 'cartlane'), formatNumber(orders / Math.max(1, days), 1)),
      comparison: comparisonMetric(comparison, 'orders'),
    },
  ];
  const sources = [
    {
      key: 'order-bumps',
      label: __('Order bumps', 'cartlane'),
      description: __('Paid add-ons at checkout.', 'cartlane'),
      amount: bumpRevenue,
      share: revenueSourceShare(bumpRevenue, revenue),
      icon: 'gift',
    },
    {
      key: 'recovery',
      label: __('Cart recovery', 'cartlane'),
      description: __('Recovered abandoned carts.', 'cartlane'),
      amount: recoveredRevenue,
      share: revenueSourceShare(recoveredRevenue, revenue),
      icon: 'recovery',
    },
    {
      key: 'other',
      label: __('Other completed-order revenue', 'cartlane'),
      description: __('Not attributed to order bumps or recovery.', 'cartlane'),
      amount: otherRevenue,
      share: revenueSourceShare(otherRevenue, revenue),
      icon: 'orders',
    },
  ];

  return (
    <section className="cartlane-analytics-view is-revenue" aria-label={__('Revenue analytics', 'cartlane')}>
      <AnalyticsSummary loading={loadingOverview} summary={summary} />
      <div className="cartlane-analytics-revenue-overview-grid">
        <RevenueCompositionCard days={days} revenue={revenue} sources={sources} />
        <RevenueTrendCard
          chartRows={chartRows}
          comparison={comparisonMetric(comparison, 'store_revenue')}
          days={days}
          loading={loadingChart}
          revenue={revenue}
        />
      </div>
      {intelligence ? <div className="cartlane-analytics-revenue-intelligence-slot">{intelligence}</div> : null}
    </section>
  );
}

function RevenueCompositionCard({ days, revenue, sources }) {
  const segments = sourceSegments(sources);
  const summary = sprintfSafe(
    /* translators: 1: order-bump revenue share, 2: cart-recovery revenue share, 3: other completed-order revenue share. */
    __('Revenue composition: %1$s order bumps, %2$s recovery, and %3$s other completed-order revenue.', 'cartlane'),
    formatPercent(sources[0]?.share),
    formatPercent(sources[1]?.share),
    formatPercent(sources[2]?.share)
  );

  return (
    <SectionCard
      className="cartlane-analytics-revenue-composition"
      icon={<Icon name="target" size={16} />}
      title={__('Revenue composition', 'cartlane')}
      meta={periodLabel(days)}
    >
      <div className="cartlane-analytics-revenue-composition__body">
        <svg
          className="cartlane-analytics-revenue-composition__bar"
          viewBox="0 0 100 6"
          preserveAspectRatio="none"
          role="img"
          aria-label={summary}
        >
          <rect className="cartlane-analytics-revenue-composition__track" x="0" y="0" width="100" height="6" rx="3" />
          {segments.map((segment) => (
            segment.width > 0 ? (
              <rect
                key={segment.key}
                className={`cartlane-analytics-revenue-composition__segment is-${segment.key}`}
                x={segment.offset}
                y="0"
                width={segment.width}
                height="6"
              />
            ) : null
          ))}
        </svg>
        <div className="cartlane-analytics-revenue-composition__list">
          {sources.map((source) => (
            <article key={source.key} className="cartlane-analytics-revenue-composition__row">
              <span className={`cartlane-analytics-revenue-composition__dot is-${source.key}`} aria-hidden="true" />
              <div className="cartlane-analytics-revenue-composition__copy">
                <strong className="cartlane-type-heading-sm">{source.label}</strong>
                <span className="cartlane-type-meta-xs">{source.description}</span>
              </div>
              <div className="cartlane-analytics-revenue-composition__metric">
                <strong className="cartlane-type-data-sm cartlane-type-number">{formatMoney(source.amount)}</strong>
                <span className="cartlane-type-meta-xs">{formatPercent(source.share)}</span>
              </div>
            </article>
          ))}
          <div className="cartlane-analytics-revenue-composition__total">
            <span className="cartlane-type-meta-sm">{__('Total', 'cartlane')}</span>
            <strong className="cartlane-type-data-sm cartlane-type-number">{formatMoney(revenue)}</strong>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function RevenueTrendCard({ chartRows, comparison, days, loading, revenue }) {
  const rows = normalizeTrendRows(chartRows);
  const measuredRows = rows.filter((row) => row.state !== 'missing' && row.revenue !== null);
  const summary = measuredRows.length
    ? sprintfSafe(
      /* translators: 1: number of measured daily buckets, 2: total verified revenue. */
      __('Revenue trend contains %1$s measured daily buckets totaling %2$s.', 'cartlane'),
      formatInt(measuredRows.length),
      formatMoney(revenue)
    )
    : __('No verified revenue measurements are available for this period.', 'cartlane');

  return (
    <SectionCard
      className="cartlane-analytics-revenue-trend"
      icon={<Icon name="revenue" size={16} />}
      title={__('Revenue trend', 'cartlane')}
      meta={periodLabel(days)}
    >
      <div className="cartlane-analytics-revenue-trend__body">
        <div className="cartlane-analytics-revenue-trend__summary">
          <strong className="cartlane-type-data-md cartlane-type-number">{formatMoney(revenue)}</strong>
          <RevenueComparison comparison={comparison} />
        </div>
        {loading ? (
          <div className="cartlane-analytics-revenue-trend__loading" role="status">
            <span className="sr-only">{__('Loading revenue trend…', 'cartlane')}</span>
          </div>
        ) : measuredRows.length ? (
          <>
            <p id="cartlaneRevenueTrendSummary" className="sr-only">{summary}</p>
            <div
              className="cartlane-analytics-revenue-trend__chart"
              role="img"
              aria-label={__('Revenue trend', 'cartlane')}
              aria-describedby="cartlaneRevenueTrendSummary"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rows} margin={{ top: 6, right: 0, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={GRID_STROKE} />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: AXIS_TEXT }} />
                  <Tooltip content={<RevenueTrendTooltip />} cursor={{ fill: 'var(--cartlane-color-surface-subtle)' }} />
                  <Bar dataKey="revenue" fill={REVENUE_BAR_FILL} barSize={14} radius={[5, 5, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <p className="cartlane-analytics-revenue-trend__empty cartlane-type-meta-sm" role="status">{summary}</p>
        )}
      </div>
    </SectionCard>
  );
}

function RevenueComparison({ comparison }) {
  if (!comparison || comparison.status !== 'ready' || !Number.isFinite(Number(comparison.percent_change))) {
    return null;
  }

  const percent = Number(comparison.percent_change);
  const direction = percent > 0 ? 'up' : percent < 0 ? 'down' : 'flat';
  const signed = `${percent > 0 ? '+' : ''}${formatPercent(percent)}`;

  return (
    <span className={`cartlane-analytics-revenue-comparison is-${comparison.sentiment || 'neutral'}`}>
      <Icon name={`trend-${direction}`} size={12} />
      <strong>{signed}</strong>
      <span>{__('vs previous period', 'cartlane')}</span>
    </span>
  );
}

function RevenueTrendTooltip({ active, label, payload }) {
  if (!active || !Array.isArray(payload) || !payload.length) return null;
  const value = payload.find((item) => item.dataKey === 'revenue')?.value;

  return (
    <div className="cartlane-analytics-chart__tooltip">
      <strong className="cartlane-analytics-chart__tooltip-heading">{label}</strong>
      <div className="cartlane-analytics-chart__tooltip-row">
        <i className="is-revenue" aria-hidden="true" />
        <span>{__('Revenue', 'cartlane')}</span>
        <em>{formatMoney(value)}</em>
      </div>
    </div>
  );
}
