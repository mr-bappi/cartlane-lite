import { __ } from '../../lib/i18n.js';
import { formatInt, replaceCount } from './utils.js';

const VIEWBOX_WIDTH = 340;
const VIEWBOX_HEIGHT = 92;
const CHART_PADDING = 8;

export function DashboardMetricSparkline({ series, compact = false }) {
  const presentation = buildRevenueSparkline(series);

  if (presentation.measuredCount === 0) {
    return (
      <div
        className={`cartlane-dashboard-revenue-sparkline is-empty${compact ? ' is-compact' : ''}`}
        {...(compact ? { 'aria-hidden': true } : { role: 'status' })}
      >
        <span className="cartlane-type-meta-xs">
          {compact ? __('No trend yet', 'cartlane') : __('Measured revenue trend will appear here.', 'cartlane')}
        </span>
      </div>
    );
  }

  return (
    <div className={`cartlane-dashboard-revenue-sparkline${compact ? ' is-compact' : ''}`}>
      <svg
        {...(compact
          ? { 'aria-hidden': true, focusable: 'false' }
          : { 'aria-label': __('Measured store revenue trend', 'cartlane'), role: 'img' })}
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      >
        <line className="cartlane-dashboard-revenue-sparkline__baseline" x1="8" x2="332" y1="82" y2="82" />
        {presentation.segments.map((segment) => (
          <g key={segment.key}>
            {segment.area ? <path className="cartlane-dashboard-revenue-sparkline__area" d={segment.area} /> : null}
            {segment.path ? <path className="cartlane-dashboard-revenue-sparkline__line" d={segment.path} /> : null}
          </g>
        ))}
        {presentation.points.map((point) => (
          <circle
            className="cartlane-dashboard-revenue-sparkline__point"
            cx={point.x}
            cy={point.y}
            key={point.key}
            r={point.isLast ? 3.5 : 2.25}
          />
        ))}
      </svg>
      {!compact ? (
        <span className="cartlane-dashboard-revenue-sparkline__meta cartlane-type-meta-xs">
          {replaceCount(
            /* translators: %s is the number of source-backed revenue buckets. */
            __('%s measured buckets', 'cartlane'),
            formatInt(presentation.measuredCount)
          )}
        </span>
      ) : null}
    </div>
  );
}

export function buildRevenueSparkline(series) {
  const rows = Array.isArray(series?.current?.points) ? series.current.points : [];
  const measuredRows = rows
    .map((row, index) => ({
      index,
      measured: row?.state === 'measured' && Number.isFinite(Number(row?.store_revenue)),
      value: Number(row?.store_revenue),
    }))
    .filter((row) => row.measured);

  if (measuredRows.length === 0) {
    return { measuredCount: 0, points: [], segments: [] };
  }

  const values = measuredRows.map((row) => row.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const valueRange = maxValue - minValue || Math.max(Math.abs(maxValue), 1);
  const indexRange = Math.max(rows.length - 1, 1);
  const drawableWidth = VIEWBOX_WIDTH - CHART_PADDING * 2;
  const drawableHeight = VIEWBOX_HEIGHT - CHART_PADDING * 2;
  const lastMeasuredIndex = measuredRows[measuredRows.length - 1].index;

  const positioned = rows.map((row, index) => {
    if (row?.state !== 'measured' || !Number.isFinite(Number(row?.store_revenue))) {
      return null;
    }

    const value = Number(row.store_revenue);
    const x = CHART_PADDING + index / indexRange * drawableWidth;
    const normalized = maxValue === minValue ? 0.5 : (value - minValue) / valueRange;
    const y = VIEWBOX_HEIGHT - CHART_PADDING - normalized * drawableHeight;

    return {
      index,
      key: `${index}-${value}`,
      value,
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      isLast: index === lastMeasuredIndex,
    };
  });

  const groups = [];
  let current = [];

  positioned.forEach((point) => {
    if (point) {
      current.push(point);
      return;
    }

    if (current.length > 0) {
      groups.push(current);
      current = [];
    }
  });

  if (current.length > 0) {
    groups.push(current);
  }

  const baseline = VIEWBOX_HEIGHT - CHART_PADDING;
  const segments = groups.map((group, index) => {
    if (group.length === 1) {
      return { key: `segment-${index}`, path: '', area: '' };
    }

    const path = group.map((point, pointIndex) => `${pointIndex === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
    const area = `${path} L ${group[group.length - 1].x} ${baseline} L ${group[0].x} ${baseline} Z`;

    return { key: `segment-${index}`, path, area };
  });

  return {
    measuredCount: measuredRows.length,
    points: positioned.filter(Boolean),
    segments,
  };
}
