import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { DASHBOARD_STATS } from './config.jsx';
import { DashboardMetricSparkline } from './DashboardMetricSparkline.jsx';

export function DashboardStats({ loading, metrics = [], revenueSeries = null }) {
  const storeRevenue = metrics.find((item) => item.key === 'store_revenue') || null;
  const aov = metrics.find((item) => item.key === 'aov') || null;
  const supportingMetrics = metrics.filter((item) => !['store_revenue', 'aov'].includes(item.key));

  if (loading) {
    return <DashboardStatsSkeleton />;
  }

  return (
    <section className="cartlane-dashboard-overview" aria-label={__('Dashboard metrics', 'cartlane')}>
      <DashboardRevenueHero metric={storeRevenue} supportingMetric={aov} revenueSeries={revenueSeries} />
      <div className="cartlane-dashboard-metric-rail">
        {supportingMetrics.map((item) => (
          <DashboardMetricCard key={item.key} metric={item} />
        ))}
      </div>
    </section>
  );
}

function DashboardStatsSkeleton() {
  const supportingStats = DASHBOARD_STATS.filter((item) => !['store_revenue', 'aov'].includes(item.key));

  return (
    <section
      className="cartlane-dashboard-overview is-loading"
      aria-label={__('Dashboard metrics loading', 'cartlane')}
      aria-busy="true"
    >
      <article className="cartlane-dashboard-revenue-hero is-loading" aria-hidden="true">
        <div className="cartlane-dashboard-stat__header">
          <span className="cartlane-dashboard-stat__label cartlane-type-label">{__('Store revenue', 'cartlane')}</span>
          <span className="cartlane-dashboard-stat__icon" aria-hidden="true"><Icon name="revenue" size={16} /></span>
        </div>
        <span className="cartlane-dashboard-stat__skeleton is-value" />
        <span className="cartlane-dashboard-stat__skeleton is-sparkline" />
        <span className="cartlane-dashboard-stat__skeleton is-supporting" />
      </article>
      <div className="cartlane-dashboard-metric-rail">
        {supportingStats.map((item) => (
          <DashboardMetricSkeleton key={item.key} icon={item.icon} label={item.label} />
        ))}
      </div>
    </section>
  );
}

function DashboardRevenueHero({ metric, supportingMetric, revenueSeries }) {
  return (
    <article className="cartlane-dashboard-revenue-hero">
      <div className="cartlane-dashboard-stat__header">
        <div>
          <span className="cartlane-dashboard-stat__label cartlane-type-label">{metric?.label || __('Store revenue', 'cartlane')}</span>
          <p className="cartlane-dashboard-revenue-hero__context cartlane-type-meta-xs">
            {__('Measured completed order revenue', 'cartlane')}
          </p>
        </div>
        <span className="cartlane-dashboard-stat__icon" aria-hidden="true"><Icon name={metric?.icon || 'revenue'} size={16} /></span>
      </div>

      <div className="cartlane-dashboard-revenue-hero__body">
        <div className="cartlane-dashboard-revenue-hero__value-stack">
          <div className="cartlane-dashboard-stat__value is-accent cartlane-type-data-xl">
            {metric?.value || '—'}
          </div>
          {metric?.trend ? <DashboardMetricTrend trend={metric.trend} /> : null}
          {metric?.scopeLabel ? (
            <p className="cartlane-dashboard-stat__scope cartlane-type-meta-xs">{metric.scopeLabel}</p>
          ) : null}
        </div>
        <DashboardMetricSparkline series={revenueSeries} />
      </div>

      <div className="cartlane-dashboard-revenue-hero__footer">
        <div>
          <span className="cartlane-type-label">{supportingMetric?.label || __('Avg. order value', 'cartlane')}</span>
          <strong className="cartlane-type-data-sm cartlane-type-number">{supportingMetric?.value || '—'}</strong>
        </div>
        <div>
          <span className="cartlane-type-label">{__('Data state', 'cartlane')}</span>
          <strong className="cartlane-type-button">{metric?.stateLabel || '—'}</strong>
        </div>
      </div>
    </article>
  );
}

function DashboardMetricCard({ metric }) {
  return (
    <article className={`cartlane-dashboard-metric-card is-${metric.key}`}>
      <div className="cartlane-dashboard-metric-card__topline" aria-hidden="true" />
      <div className="cartlane-dashboard-stat__header">
        <span className="cartlane-dashboard-stat__label cartlane-type-label">{metric.label}</span>
        <span className="cartlane-dashboard-stat__icon" aria-hidden="true"><Icon name={metric.icon} size={16} /></span>
      </div>
      <div className="cartlane-dashboard-metric-card__value cartlane-type-data-lg">{metric.value}</div>
      <div className="cartlane-dashboard-metric-card__footer">
        <span className="cartlane-dashboard-stat__state cartlane-type-meta-xs">{metric.stateLabel}</span>
        {metric.trend ? <DashboardMetricTrend trend={metric.trend} compact /> : null}
      </div>
      {metric.scopeLabel ? <p className="cartlane-dashboard-stat__scope cartlane-type-meta-xs">{metric.scopeLabel}</p> : null}
    </article>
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
    <article className="cartlane-dashboard-metric-card is-loading" aria-hidden="true">
      <div className="cartlane-dashboard-stat__header">
        <span className="cartlane-dashboard-stat__label cartlane-type-label">{label}</span>
        <span className="cartlane-dashboard-stat__icon" aria-hidden="true"><Icon name={icon} size={16} /></span>
      </div>
      <span className="cartlane-dashboard-stat__skeleton is-value" />
      <span className="cartlane-dashboard-stat__skeleton is-meta" />
    </article>
  );
}
