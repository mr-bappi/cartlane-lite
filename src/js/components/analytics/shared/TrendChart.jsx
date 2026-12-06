import { Area, Bar, CartesianGrid, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CardHeader, Icon, Spinner } from '../../UI/index.jsx';
import { __ } from "../../../lib/i18n.js";
import {
  AXIS_TEXT,
  GRID_STROKE
} from "../core/config.js";
import { formatInt, formatMoney, periodLabel, sprintfSafe } from "./utils.js";

const REVENUE_STROKE = 'var(--cartlane-ac-brand)';
const REVENUE_FILL = 'var(--cartlane-ac-brand)';
const ORDERS_FILL = 'color-mix(in srgb, var(--cartlane-ac-brand) 34%, var(--cartlane-ac-surface))';

export function AnalyticsTrendChart({ days, chartRows, loading }) {
  const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const normalizedRows = normalizeTrendRows(chartRows);
  const summary = chartSummary(normalizedRows);

  return (
    <section className="cartlane-ui-card cartlane-analytics-trend-card" aria-labelledby="cartlaneAnalyticsTrendTitle">
      <CardHeader
        icon={<Icon name="revenue" size={16} />}
        title={__("Revenue and orders trend", "cartlane")}
        titleId="cartlaneAnalyticsTrendTitle"
        meta={periodLabel(days)}
      />
      <div className="cartlane-analytics-trend-card__body">
        <div className="cartlane-analytics-chart-toolbar" aria-label={__("Chart legend", "cartlane")}>
          <span><i className="is-revenue" aria-hidden="true" />{__("Revenue", "cartlane")}</span>
          <span><i className="is-orders" aria-hidden="true" />{__("Orders", "cartlane")}</span>
        </div>
        {loading ? (
          <div className="cartlane-analytics-loading is-panel" role="status" aria-live="polite">
            <Spinner />
            <span className="sr-only">{__("Loading revenue and orders trend…", "cartlane")}</span>
          </div>
        ) : (
          <>
            <p id="cartlaneAnalyticsTrendSummary" className="sr-only">{summary}</p>
            <div
              className="cartlane-analytics-chart"
              role="img"
              aria-labelledby="cartlaneAnalyticsTrendTitle"
              aria-describedby="cartlaneAnalyticsTrendSummary"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={normalizedRows} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cartlaneAnalyticsRevenueFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={REVENUE_FILL} stopOpacity={0.18} />
                      <stop offset="95%" stopColor={REVENUE_FILL} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: AXIS_TEXT }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="rev" orientation="left" tick={{ fontSize: 11, fill: AXIS_TEXT }} axisLine={false} tickLine={false} width={54} />
                  <YAxis yAxisId="ord" orientation="right" tick={{ fontSize: 11, fill: AXIS_TEXT }} axisLine={false} tickLine={false} width={24} allowDecimals={false} />
                  <Tooltip content={<AnalyticsChartTooltip />} cursor={{ stroke: 'color-mix(in srgb, var(--cartlane-ac-brand) 28%, transparent)', strokeWidth: 1 }} />
                  <Area
                    yAxisId="rev"
                    type="monotone"
                    dataKey="revenue"
                    stroke={REVENUE_STROKE}
                    strokeWidth={2}
                    fill="url(#cartlaneAnalyticsRevenueFill)"
                    connectNulls={false}
                    isAnimationActive={!reducedMotion}
                    animationDuration={180}
                    animationEasing="ease-out"
                  />
                  <Bar
                    yAxisId="ord"
                    dataKey="orders"
                    fill={ORDERS_FILL}
                    fillOpacity={1}
                    barSize={12}
                    radius={[5, 5, 0, 0]}
                    isAnimationActive={!reducedMotion}
                    animationDuration={180}
                    animationEasing="ease-out"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function chartSummary(rows) {
  const measurements = Array.isArray(rows) ? rows : [];
  const measuredRows = measurements.filter((row) => row?.state !== 'missing');
  if (!measuredRows.length) {
    return __('No verified revenue or order measurements are available for this period.', 'cartlane');
  }

  const totals = measuredRows.reduce((result, row) => ({
    revenue: result.revenue + finiteNumber(row?.revenue),
    orders: result.orders + finiteNumber(row?.orders),
  }), { revenue: 0, orders: 0 });
  const peak = measuredRows.reduce((current, row) => (
    finiteNumber(row?.revenue) > finiteNumber(current?.revenue) ? row : current
  ), measuredRows[0]);

  return sprintfSafe(
    /* translators: 1: measurement count, 2: total revenue, 3: total orders, 4: peak revenue, 5: peak date label. */
    __('Trend contains %1$s daily measurements. Total revenue is %2$s from %3$s orders. Highest revenue was %4$s on %5$s.', 'cartlane'),
    formatInt(measuredRows.length),
    formatMoney(totals.revenue),
    formatInt(totals.orders),
    formatMoney(peak?.revenue),
    String(peak?.label || __('the selected period', 'cartlane'))
  );
}

export function normalizeTrendRows(rows) {
  return (Array.isArray(rows) ? rows : []).map((row) => {
    const isMissing = row?.state === 'missing' || row?.revenue === null || row?.store_revenue === null;
    if (isMissing) {
      return {
        ...row,
        revenue: null,
        store_revenue: null,
        orders: null,
        state: 'missing',
      };
    }

    return {
      ...row,
      revenue: finiteNumber(row?.revenue ?? row?.store_revenue),
      store_revenue: finiteNumber(row?.store_revenue ?? row?.revenue),
      orders: finiteNumber(row?.orders),
      state: row?.state || 'measured',
    };
  });
}

function finiteNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function AnalyticsChartTooltip({ active, label, payload }) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }

  const revenueItem = payload.find((item) => item.dataKey === 'revenue');
  const ordersItem = payload.find((item) => item.dataKey === 'orders');
  const isMissing = revenueItem?.payload?.state === 'missing';
  const revenue = isMissing ? null : revenueItem?.value ?? 0;
  const orders = isMissing ? null : ordersItem?.value ?? 0;
  const missingLabel = __('No verified measurement', 'cartlane');

  return (
    <div className="cartlane-analytics-chart__tooltip">
      <strong className="cartlane-analytics-chart__tooltip-heading cartlane-type-button">{label}</strong>
      <span className="cartlane-analytics-chart__tooltip-row cartlane-type-meta-sm">
        <i className="is-revenue" aria-hidden="true" />
        <span>{__("Store revenue", "cartlane")}</span>
        <em className="cartlane-type-number">{isMissing ? missingLabel : formatMoney(revenue)}</em>
      </span>
      <span className="cartlane-analytics-chart__tooltip-row cartlane-type-meta-sm">
        <i className="is-orders" aria-hidden="true" />
        <span>{__("Orders", "cartlane")}</span>
        <em className="cartlane-type-number">{isMissing ? missingLabel : formatInt(orders)}</em>
      </span>
    </div>
  );
}
