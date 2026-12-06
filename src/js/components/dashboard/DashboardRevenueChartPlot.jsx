import { Area, Bar, CartesianGrid, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { __ } from '../../lib/i18n.js';
import {
  CHART_AXIS_TEXT,
  CHART_GRID_STROKE,
  THEME_PRIMARY_200,
  THEME_PRIMARY_500,
  THEME_PRIMARY_600,
} from './config.jsx';
import { formatInt, formatRevenueAxis, formatRevenueTooltip, replaceCount } from './utils.js';

export function DashboardRevenueChartPlot({ chartSeries }) {
  const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const barSize = chartSeries.length > 12 ? 10 : 18;

  return (
    <>
      <div className="cartlane-dashboard-chart__toolbar" aria-label={__('Chart legend', 'cartlane')}>
        <span className="cartlane-dashboard-chart__legend-item is-revenue cartlane-type-meta-sm">
          <i aria-hidden="true" />{__('Revenue', 'cartlane')}
        </span>
        <span className="cartlane-dashboard-chart__legend-item is-orders cartlane-type-meta-sm">
          <i aria-hidden="true" />{__('Orders', 'cartlane')}
        </span>
      </div>
      <div
        className="cartlane-dashboard-chart__plot"
        role="img"
        aria-label={__('Revenue line and order bars for the selected period. Missing measurements are not treated as zero.', 'cartlane')}
      >
        <ResponsiveContainer width="100%" height={194}>
          <ComposedChart data={chartSeries} margin={{ top: 12, right: 2, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="cartlaneDashboardRevenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={THEME_PRIMARY_500} stopOpacity={0.18} />
                <stop offset="60%" stopColor={THEME_PRIMARY_500} stopOpacity={0.06} />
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
              yAxisId="revenue"
              orientation="left"
              tick={{ fontSize: 11, fill: CHART_AXIS_TEXT }}
              axisLine={false}
              tickLine={false}
              width={54}
              tickFormatter={formatRevenueAxis}
            />
            <YAxis
              yAxisId="orders"
              orientation="right"
              tick={{ fontSize: 11, fill: CHART_AXIS_TEXT }}
              axisLine={false}
              tickLine={false}
              width={30}
              allowDecimals={false}
              tickFormatter={formatInt}
            />
            <Tooltip
              content={<DashboardChartTooltip />}
              cursor={{ stroke: THEME_PRIMARY_200, strokeWidth: 1 }}
            />
            <Bar
              yAxisId="orders"
              dataKey="orders"
              barSize={barSize}
              fill={THEME_PRIMARY_200}
              radius={[6, 6, 0, 0]}
              isAnimationActive={!reducedMotion}
              animationDuration={180}
              animationEasing="ease-out"
            />
            <Area
              yAxisId="revenue"
              type="linear"
              dataKey="store_revenue"
              stroke={THEME_PRIMARY_600}
              strokeWidth={2.5}
              fill="url(#cartlaneDashboardRevenueFill)"
              dot={{ r: 2.5, strokeWidth: 2, fill: THEME_PRIMARY_500 }}
              activeDot={{ r: 4, strokeWidth: 2 }}
              connectNulls={false}
              isAnimationActive={!reducedMotion}
              animationDuration={180}
              animationEasing="ease-out"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

function DashboardChartTooltip({ active, payload }) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }

  const row = payload[0]?.payload || {};

  return (
    <div className="cartlane-dashboard-chart__tooltip">
      <strong className="cartlane-dashboard-chart__tooltip-heading cartlane-type-button">{row.label}</strong>
      <TooltipRow
        className="is-revenue"
        label={__('Revenue', 'cartlane')}
        value={formatMeasuredRevenue(row.store_revenue)}
      />
      <TooltipRow
        className="is-orders"
        label={__('Orders', 'cartlane')}
        value={formatMeasuredOrders(row.orders)}
      />
      <span className="cartlane-dashboard-chart__tooltip-coverage cartlane-type-meta-xs">
        {coverageLabel(row)}
      </span>
    </div>
  );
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

function coverageLabel(row) {
  const measured = Number(row?.measured_bucket_count ?? 0);
  const total = Number(row?.source_bucket_count ?? 0);

  if (row?.current_state === 'missing' || measured === 0) {
    return __('No verified measurement', 'cartlane');
  }

  if (row?.current_state === 'partial' && total > 0) {
    return replaceCount(
      /* translators: 1: verified days, 2: days represented by the chart bucket. */
      __('%1$s of %2$s days verified', 'cartlane'),
      [formatInt(measured), formatInt(total)]
    );
  }

  return __('Verified measurement', 'cartlane');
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
