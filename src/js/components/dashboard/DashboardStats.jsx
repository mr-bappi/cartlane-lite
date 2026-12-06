import { Link } from 'react-router-dom';
import { MetricCard, MetricGrid } from '../UI/card.jsx';
import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { DASHBOARD_STATS } from './config.jsx';
import { DashboardMetricSparkline } from './DashboardMetricSparkline.jsx';

export function DashboardStats({ loading, metrics = [], revenueSeries = null }) {
  const aov = metrics.find((item) => item.key === 'aov') || null;
  const primaryMetrics = metrics.filter((item) => item.key !== 'aov');

  if (loading) {
    return <DashboardStatsSkeleton />;
  }

  return (
    <MetricGrid className="cartlane-dashboard-overview" aria-label={__('Dashboard metrics', 'cartlane')}>
      {primaryMetrics.map((item) => (
        <DashboardMetricCard
          key={item.key}
          metric={item}
          revenueSeries={item.key === 'store_revenue' ? revenueSeries : null}
          supportingMetric={item.key === 'store_revenue' ? aov : null}
        />
      ))}
    </MetricGrid>
  );
}

function DashboardStatsSkeleton() {
  const primaryStats = DASHBOARD_STATS.filter((item) => item.key !== 'aov');

  return (
    <MetricGrid
      className="cartlane-dashboard-overview is-loading"
      aria-label={__('Dashboard metrics loading', 'cartlane')}
      aria-busy="true"
    >
      {primaryStats.map((item) => (
        <DashboardMetricSkeleton key={item.key} icon={item.icon} label={item.label} />
      ))}
    </MetricGrid>
  );
}

function DashboardMetricCard({ metric, supportingMetric = null, revenueSeries = null }) {
  const isRevenue = metric.key === 'store_revenue';
  const labelId = `cartlane-dashboard-metric-${metric.key}`;
  const valueId = `${labelId}-value`;
  const descriptionId = `${labelId}-description`;
  const cardClassName = `cartlane-dashboard-metric-card is-${metric.key}${metric.isDataState ? ' is-data-state' : ''}${metric.href ? ' is-linked' : ''}`;
  const context = isRevenue && supportingMetric
    ? (
      <span id={descriptionId} className="cartlane-dashboard-metric-card__supporting cartlane-type-meta-xs">
        <span>{supportingMetric.label}</span>
        <strong className="cartlane-type-data-sm cartlane-type-number">{supportingMetric.value}</strong>
      </span>
    )
    : (
      <span id={descriptionId} className="cartlane-dashboard-metric-card__description cartlane-type-meta-xs">
        {metric.scopeLabel || metric.description}
      </span>
    );
  const header = (
    <>
      <h2 id={labelId} className="cartlane-dashboard-stat__label cartlane-type-label">{metric.label}</h2>
      <span className="cartlane-ui-metric-card__icon cartlane-dashboard-stat__icon" aria-hidden="true">
        <Icon name={metric.icon} size={15} />
      </span>
    </>
  );
  const footer = (
    <>
      {context}
      {metric.trend ? <DashboardMetricTrend trend={metric.trend} compact /> : null}
    </>
  );
  const commonProps = {
    'aria-describedby': `${valueId} ${descriptionId}`,
    'aria-labelledby': labelId,
    className: cardClassName,
    footer,
    header,
  };

  return (
    <MetricCard as={metric.href ? Link : 'article'} {...commonProps} {...(metric.href ? { to: metric.href } : {})}>
      <div id={valueId} className="cartlane-ui-metric-card__value cartlane-dashboard-metric-card__value cartlane-type-data-lg">
        {metric.value}
      </div>
      {isRevenue ? <DashboardMetricSparkline series={revenueSeries} compact /> : null}
    </MetricCard>
  );
}

function DashboardMetricTrend({ trend, compact = false }) {
  return (
    <span
      className={`cartlane-dashboard-stat__trend is-${trend.tone}${compact ? ' is-compact' : ''} cartlane-type-meta-xs`}
      aria-label={trend.ariaLabel}
    >
      <Icon name={trend.icon} size={13} />
      {trend.label}
    </span>
  );
}

function DashboardMetricSkeleton({ icon, label }) {
  return (
    <MetricCard
      className="cartlane-dashboard-metric-card is-loading"
      aria-hidden="true"
      header={(
        <>
          <span className="cartlane-dashboard-stat__label cartlane-type-label">{label}</span>
          <span className="cartlane-ui-metric-card__icon cartlane-dashboard-stat__icon" aria-hidden="true">
            <Icon name={icon} size={15} />
          </span>
        </>
      )}
      footer={(
        <>
          <span className="cartlane-dashboard-stat__skeleton is-footer-label" />
          <span className="cartlane-dashboard-stat__skeleton is-footer-trend" />
        </>
      )}
    >
      <span className="cartlane-dashboard-stat__skeleton is-value" />
    </MetricCard>
  );
}
