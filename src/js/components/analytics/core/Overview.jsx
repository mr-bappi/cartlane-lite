import { __ } from '../../../lib/i18n.js';
import { CardHeader, Icon } from '../../UI/index.jsx';
import { RecentEventsPanel } from '../events/Events.jsx';
import { AnalyticsModules } from './Modules.jsx';
import { AnalyticsSummary } from './Summary.jsx';
import { AnalyticsTrendChart } from '../shared/TrendChart.jsx';
import {
  checkoutCohortPresentation,
  formatDate,
  formatInt,
  formatPercent,
} from '../shared/utils.js';

export function AnalyticsOverview({
  actionCenter,
  chartRows,
  days,
  eventsRoute,
  loadingChart,
  loadingEvents,
  loadingOverview,
  modules,
  onSelectEvent,
  recentEvents,
  summary,
}) {
  return (
    <section className="cartlane-analytics-view is-overview" aria-label={__('Analytics overview', 'cartlane')}>
      <AnalyticsSummary loading={loadingOverview} summary={summary} />
      <AnalyticsTrendChart days={days} chartRows={chartRows} loading={loadingChart} />
      <AnalyticsModules modules={modules} />
      {actionCenter ? <div className="cartlane-analytics-action-slot">{actionCenter}</div> : null}
      {loadingEvents || recentEvents.length > 0 ? (
        <RecentEventsPanel events={recentEvents} loading={loadingEvents} onSelectEvent={onSelectEvent} eventsRoute={eventsRoute} />
      ) : null}
    </section>
  );
}


export { AnalyticsRevenueWorkspace } from './RevenueOverview.jsx';

export function AnalyticsFreeSectionPreview({
  section,
  overview,
  chartRows,
  timeline,
  days,
  loadingOverview,
  loadingChart,
  loadingTimeline,
}) {
  if (section === 'offers') {
    return (
      <section className="cartlane-analytics-free-preview" aria-labelledby="cartlaneAnalyticsFreeOffersTitle">
        <PreviewHeader
          icon="gift"
          id="cartlaneAnalyticsFreeOffersTitle"
          title={__('Offer snapshot', 'cartlane')}
        />
        <PreviewMetricGrid
          loading={loadingOverview}
          metrics={[
            { key: 'impressions', label: __('Bump impressions', 'cartlane'), value: formatInt(overview?.bump_impressions) },
            { key: 'accepted', label: __('Bump accepts', 'cartlane'), value: formatInt(overview?.bump_accepted) },
            { key: 'acceptance', label: __('Acceptance rate', 'cartlane'), value: formatPercent(overview?.bump_rate) },
          ]}
        />
      </section>
    );
  }

  if (section === 'customers') {
    const checkout = checkoutCohortPresentation(overview);
    return (
      <section className="cartlane-analytics-free-preview" aria-labelledby="cartlaneAnalyticsFreeCustomersTitle">
        <PreviewHeader
          icon="users"
          id="cartlaneAnalyticsFreeCustomersTitle"
          title={__('Customer activity snapshot', 'cartlane')}
        />
        <PreviewMetricGrid
          loading={loadingOverview}
          metrics={[
            { key: 'sessions', label: __('Checkout sessions', 'cartlane'), value: formatInt(checkout.sessions) },
            { key: 'orders', label: __('Verified orders', 'cartlane'), value: formatInt(checkout.orders) },
            { key: 'conversion', label: __('Checkout conversion', 'cartlane'), value: checkout.value },
          ]}
        />
        {checkout.notice ? <p className="cartlane-analytics-free-preview__notice cartlane-type-meta-sm">{checkout.notice}</p> : null}
      </section>
    );
  }

  if (section === 'activity') {
    const items = Array.isArray(timeline?.items) ? timeline.items : [];
    return (
      <section className="cartlane-analytics-free-preview" aria-labelledby="cartlaneAnalyticsFreeActivityTitle">
        <PreviewHeader
          icon="clock"
          id="cartlaneAnalyticsFreeActivityTitle"
          title={__('Recent store activity', 'cartlane')}
        />
        <ActivityPreview items={items} loading={loadingTimeline} />
      </section>
    );
  }

  return null;
}

function PreviewHeader({ icon, id, title }) {
  return (
    <CardHeader
      className="cartlane-analytics-free-preview__header"
      icon={<Icon name={icon} size={16} />}
      title={title}
      titleId={id}
      meta={__('Included in Free', 'cartlane')}
    />
  );
}

function PreviewMetricGrid({ metrics, loading }) {
  return (
    <div className="cartlane-analytics-free-preview__metrics">
      {metrics.map((metric) => (
        <article key={metric.key} className="cartlane-analytics-free-preview__metric">
          <span className="cartlane-type-label">{metric.label}</span>
          {loading ? (
            <span className="cartlane-analytics-free-preview__skeleton" aria-hidden="true" />
          ) : (
            <strong className="cartlane-type-data-lg cartlane-type-number">{metric.value}</strong>
          )}
        </article>
      ))}
    </div>
  );
}

function ActivityPreview({ items, loading }) {
  if (loading) {
    return (
      <div className="cartlane-analytics-free-preview__activity" aria-busy="true" aria-label={__('Loading recent store activity', 'cartlane')}>
        {[0, 1, 2].map((item) => <span key={item} className="cartlane-analytics-free-preview__activity-skeleton" aria-hidden="true" />)}
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="cartlane-analytics-free-preview__empty" role="status">
        <strong>{__('No recent operational changes', 'cartlane')}</strong>
        <p>{__('New configuration and system activity will appear here when recorded.', 'cartlane')}</p>
      </div>
    );
  }

  return (
    <ol className="cartlane-analytics-free-preview__activity">
      {items.map((item) => (
        <li key={item.id || `${item.event_type}-${item.occurred_at}`}>
          <span className="cartlane-analytics-free-preview__activity-marker" aria-hidden="true" />
          <div>
            <strong>{activityLabel(item)}</strong>
            <span>{activitySource(item)}</span>
          </div>
          <time dateTime={item.occurred_at}>{formatDate(item.occurred_at)}</time>
        </li>
      ))}
    </ol>
  );
}

function activityLabel(item) {
  const labels = {
    created: __('Configuration created', 'cartlane'),
    updated: __('Configuration updated', 'cartlane'),
    deleted: __('Configuration deleted', 'cartlane'),
    archived: __('Configuration archived', 'cartlane'),
    duplicated: __('Configuration duplicated', 'cartlane'),
    completed: __('Configuration completed', 'cartlane'),
    released: __('CartLane release completed', 'cartlane'),
    migrated: __('CartLane migration completed', 'cartlane'),
  };

  return labels[item?.action] || __('Store activity recorded', 'cartlane');
}

function activitySource(item) {
  const sources = {
    checkout: __('Checkout', 'cartlane'),
    recovery: __('Recovery', 'cartlane'),
    order_bump: __('Order bumps', 'cartlane'),
    smart_offers: __('Smart offers', 'cartlane'),
    funnels: __('Funnels', 'cartlane'),
    upsells: __('Upsells', 'cartlane'),
    pricing: __('Pricing', 'cartlane'),
    operations: __('System', 'cartlane'),
  };

  return sources[item?.dimension] || __('CartLane', 'cartlane');
}
