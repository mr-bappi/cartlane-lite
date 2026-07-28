import { Area, Bar, CartesianGrid, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Spinner } from '../UI/index.jsx';
import { __ } from "../../lib/i18n.js";
import {
  AXIS_TEXT,
  GRID_STROKE
} from "./config.js";
import { formatInt, formatMoney, periodLabel } from "./utils.js";

const REVENUE_STROKE = 'var(--cartlane-ac-brand)';
const REVENUE_FILL = 'var(--cartlane-ac-brand)';
const ORDERS_FILL = 'color-mix(in srgb, var(--cartlane-ac-brand) 34%, var(--cartlane-ac-surface))';

export function AnalyticsTrendChart({ days, chartRows, loading }) {
  return (
    <section className="cartlane-analytics-card">
      <div className="cartlane-analytics-card__header">
        <h2 className="cartlane-type-heading-sm">{__("Revenue and orders trend", "cartlane")}</h2>
        <span className="cartlane-type-label">{periodLabel(days)}</span>
      </div>
      <div className="cartlane-analytics-card__body">
        <div className="cartlane-analytics-chart-toolbar">
          <span><i className="is-revenue" />{__("Revenue", "cartlane")}</span>
          <span><i className="is-orders" />{__("Orders", "cartlane")}</span>
        </div>
        {loading ? (
          <div className="cartlane-analytics-loading is-panel"><Spinner /></div>
        ) : (
          <div className="cartlane-analytics-chart">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartRows} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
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
                  animationDuration={700}
                  animationEasing="ease-out"
                />
                <Bar
                  yAxisId="ord"
                  dataKey="orders"
                  fill={ORDERS_FILL}
                  fillOpacity={1}
                  barSize={12}
                  radius={[5, 5, 0, 0]}
                  animationDuration={650}
                  animationEasing="ease-out"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}

function AnalyticsChartTooltip({ active, label, payload }) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }

  const revenue = payload.find((item) => item.dataKey === 'revenue')?.value ?? 0;
  const orders = payload.find((item) => item.dataKey === 'orders')?.value ?? 0;

  return (
    <div className="cartlane-analytics-chart__tooltip">
      <strong className="cartlane-analytics-chart__tooltip-heading cartlane-type-button">{label}</strong>
      <span className="cartlane-analytics-chart__tooltip-row cartlane-type-meta-sm">
        <i className="is-revenue" aria-hidden="true" />
        <span>{__("Store revenue", "cartlane")}</span>
        <em className="cartlane-type-number">{formatMoney(revenue)}</em>
      </span>
      <span className="cartlane-analytics-chart__tooltip-row cartlane-type-meta-sm">
        <i className="is-orders" aria-hidden="true" />
        <span>{__("Orders", "cartlane")}</span>
        <em className="cartlane-type-number">{formatInt(orders)}</em>
      </span>
    </div>
  );
}
