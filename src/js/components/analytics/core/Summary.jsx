import { cn } from '../../../lib/utils.js';
import { __ } from '../../../lib/i18n.js';
import { formatPercent } from '../shared/utils.js';
import { MetricCard, MetricGrid } from '../../UI/card.jsx';
import { Icon } from '../../UI/index.jsx';

const SUMMARY_ICONS = {
  revenue: 'revenue',
  orders: 'orders',
  aov: 'aov',
  conversion: 'checkout',
  tracked: 'target',
};

export function AnalyticsSummary({ loading, summary }) {
  if (loading) {
    return (
      <MetricGrid className="cartlane-analytics-summary" aria-label={__('Analytics summary loading', 'cartlane')} aria-busy="true">
        {summary.map((item) => (
          <AnalyticsSummarySkeleton key={item.label} item={item} />
        ))}
      </MetricGrid>
    );
  }

  return (
    <MetricGrid className="cartlane-analytics-summary" aria-label={__('Analytics summary', 'cartlane')}>
      {summary.map((item) => (
        <AnalyticsSummaryCard key={item.label} item={item} />
      ))}
    </MetricGrid>
  );
}

function AnalyticsSummaryCard({ item }) {
  const labelId = `cartlane-analytics-metric-${item.key}`;
  const valueId = `${labelId}-value`;
  const descriptionId = `${labelId}-description`;
  const footer = (
    <div id={descriptionId} className="cartlane-analytics-metric__footer-copy">
      <small className="cartlane-analytics-metric__support cartlane-type-meta-xs">{item.sub}</small>
      {Array.isArray(item.details) && item.details.length > 0 ? (
        <span className="cartlane-analytics-metric__details cartlane-type-meta-xs">
          {item.details.map((detail) => <span key={detail}>{detail}</span>)}
        </span>
      ) : null}
      {item.notice ? <span className="cartlane-analytics-cohort-notice cartlane-type-meta-xs">{item.notice}</span> : null}
      <AnalyticsMetricComparison comparison={item.comparison} />
    </div>
  );

  return (
    <MetricCard
      aria-describedby={`${valueId} ${descriptionId}`}
      aria-labelledby={labelId}
      density="compact"
      className={cn('cartlane-analytics-metric', `is-${item.key}`, item.incomplete && 'is-incomplete')}
      footer={footer}
      header={(
        <>
          <h2 id={labelId} className="cartlane-type-label">{item.label}</h2>
          <span className="cartlane-ui-metric-card__icon cartlane-analytics-metric__icon" aria-hidden="true">
            <Icon name={SUMMARY_ICONS[item.key] || 'analytics'} size={15} />
          </span>
        </>
      )}
    >
      <strong
        id={valueId}
        className={cn('cartlane-ui-metric-card__value cartlane-analytics-metric__value cartlane-type-data-lg', !item.incomplete && 'cartlane-type-number')}
      >
        {item.value}
      </strong>
    </MetricCard>
  );
}

function AnalyticsSummarySkeleton({ item }) {
  return (
    <MetricCard
      className={cn('cartlane-analytics-metric is-loading', `is-${item.key}`)}
      density="compact"
      aria-hidden="true"
      header={(
        <>
          <span className="cartlane-type-label">{item.label}</span>
          <span className="cartlane-ui-metric-card__icon cartlane-analytics-metric__icon" />
        </>
      )}
      footer={<span className="cartlane-analytics-metric__skeleton is-sub" />}
    >
      <span className="cartlane-analytics-metric__skeleton is-value" />
    </MetricCard>
  );
}

function AnalyticsMetricComparison({ comparison }) {
  if (!comparison || comparison.status !== 'ready' || !Number.isFinite(Number(comparison.percent_change))) {
    return null;
  }

  const percent = Number(comparison.percent_change);
  const direction = percent > 0 ? 'up' : percent < 0 ? 'down' : 'flat';
  const signedPercent = `${percent > 0 ? '+' : ''}${formatPercent(percent)}`;

  return (
    <span className={`cartlane-analytics-metric__comparison is-${comparison.sentiment || 'neutral'} cartlane-type-meta-xs`}>
      <Icon name={`trend-${direction}`} size={12} />
      <strong>{signedPercent}</strong>
      <span>{__('vs previous period', 'cartlane')}</span>
    </span>
  );
}
