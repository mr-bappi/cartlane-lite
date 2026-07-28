import { Area, Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { __ } from '../../lib/i18n.js';
import {
  CHART_AXIS_TEXT,
  CHART_GRID_STROKE,
  THEME_PRIMARY_200,
  THEME_PRIMARY_500,
  THEME_PRIMARY_600
} from './config.jsx';
import { formatInt, formatRevenueAxis, formatRevenueTooltip } from './utils.js';

export function DashboardRevenueChartPlot({ chartSeries, mode = 'revenue' }) {
  const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const ordersMode = mode === 'orders';

  return (
    <>
      <div className="cartlane-dashboard-chart__toolbar" aria-label={__('Chart legend', 'cartlane')}>
        <span className="cartlane-dashboard-chart__legend-item is-revenue cartlane-type-meta-sm">
          <i aria-hidden="true" />{ordersMode ? __('Current orders', 'cartlane') : __('Current revenue', 'cartlane')}
        </span>
        <span className="cartlane-dashboard-chart__legend-item is-previous cartlane-type-meta-sm">
          <i aria-hidden="true" />{ordersMode ? __('Previous-period orders', 'cartlane') : __('Previous-period revenue', 'cartlane')}
        </span>
      </div>
      <div
        className="cartlane-dashboard-chart__plot"
        role="img"
        aria-label={ordersMode
          ? __('Order volume chart comparing the current period with the previous equal period. Missing measurements are shown as gaps.', 'cartlane')
          : __('Store revenue chart comparing the current period with the previous equal period. Missing measurements are shown as gaps.', 'cartlane')}
      >
        <ResponsiveContainer width="100%" height={260}>
          <ComposedChart data={chartSeries} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="cartlaneDashboardRevenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={THEME_PRIMARY_500} stopOpacity={0.2} />
                <stop offset="60%" stopColor={THEME_PRIMARY_500} stopOpacity={0.08} />
                <stop offset="95%" stopColor={THEME_PRIMARY_500} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 6" stroke={CHART_GRID_STROKE} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: CHART_AXIS_TEXT }}
              axisLine={false}
              tickLine={false}
              minTickGap={18}
              tickMargin={8}
            />
            <YAxis
              yAxisId="metric"
              orientation="left"
              tick={{ fontSize: 11, fill: CHART_AXIS_TEXT }}
              axisLine={false}
              tickLine={false}
              width={54}
              allowDecimals={!ordersMode}
              tickFormatter={ordersMode ? formatInt : formatRevenueAxis}
            />
            <Tooltip
              content={<DashboardChartTooltip mode={mode} />}
              cursor={{ stroke: THEME_PRIMARY_200, strokeWidth: 1 }}
            />
            {ordersMode ? (
              <>
                <Bar
                  yAxisId="metric"
                  dataKey="orders"
                  barSize={12}
                  fill={THEME_PRIMARY_500}
                  radius={[6, 6, 0, 0]}
                  isAnimationActive={!reducedMotion}
                  animationDuration={180}
                  animationEasing="ease-out"
                />
                <Line
                  yAxisId="metric"
                  type="linear"
                  dataKey="previous_orders"
                  stroke={THEME_PRIMARY_200}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  activeDot={{ r: 3, strokeWidth: 2 }}
                  connectNulls={false}
                  isAnimationActive={!reducedMotion}
                  animationDuration={180}
                  animationEasing="ease-out"
                />
              </>
            ) : (
              <>
                <Line
                  yAxisId="metric"
                  type="linear"
                  dataKey="previous_store_revenue"
                  stroke={THEME_PRIMARY_200}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  activeDot={{ r: 3, strokeWidth: 2 }}
                  connectNulls={false}
                  isAnimationActive={!reducedMotion}
                  animationDuration={180}
                  animationEasing="ease-out"
                />
                <Area
                  yAxisId="metric"
                  type="linear"
                  dataKey="store_revenue"
                  stroke={THEME_PRIMARY_600}
                  strokeWidth={2.5}
                  fill="url(#cartlaneDashboardRevenueFill)"
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 2 }}
                  connectNulls={false}
                  isAnimationActive={!reducedMotion}
                  animationDuration={180}
                  animationEasing="ease-out"
                />
              </>
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

function DashboardChartTooltip({ active, payload, mode }) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }

  const row = payload[0]?.payload || {};
  const ordersMode = mode === 'orders';

  return (
    <div className="cartlane-dashboard-chart__tooltip">
      <strong className="cartlane-dashboard-chart__tooltip-heading cartlane-type-button">{row.label}</strong>
      <TooltipRow
        className="is-revenue"
        label={ordersMode ? __('Current orders', 'cartlane') : __('Current revenue', 'cartlane')}
        value={ordersMode ? formatMeasuredOrders(row.orders) : formatMeasuredRevenue(row.store_revenue)}
      />
      <TooltipRow
        className="is-previous"
        label={previousLabel(row.previous_label, ordersMode)}
        value={ordersMode
          ? formatMeasuredOrders(row.previous_orders)
          : formatMeasuredRevenue(row.previous_store_revenue)}
      />
    </div>
  );
}

function previousLabel(label, ordersMode) {
  const prefix = ordersMode ? __('Previous orders', 'cartlane') : __('Previous revenue', 'cartlane');
  return label ? `${prefix} · ${label}` : prefix;
}

function TooltipRow({ className, label, value }) {
  return (
    <span className="cartlane-dashboard-chart__tooltip-row cartlane-type-meta-sm">
      <i className={className} aria-hidden="true" />
      <span>{label}</span>
      <em className="cartlane-type-number">{value}</em>
    </span>
  );
}

function formatMeasuredRevenue(value) {
  return value === null || value === undefined
    ? __('No verified measurement', 'cartlane')
    : formatRevenueTooltip(value);
}

function formatMeasuredOrders(value) {
  return value === null || value === undefined
    ? __('No verified measurement', 'cartlane')
    : formatInt(value);
}
