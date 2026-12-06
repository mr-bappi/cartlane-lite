import { Suspense, useDeferredValue, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../../api/index.js';
import { useProAdminComponent } from '../../../app/proExtensions.jsx';
import { useProAccess } from '../../../lib/proAccess.js';
import { __ } from '../../../lib/i18n.js';
import { CardHeader, FilterBar, Icon, PageShell, Spinner } from '../../UI/index.jsx';
import { AnalyticsAccessGate } from '../core/AccessGate.jsx';
import { AnalyticsHeader } from '../core/Header.jsx';
import { AnalyticsNav } from '../core/Nav.jsx';
import { normalizeAnalyticsDays } from '../core/config.js';
import { EventDrawer, RecentEventsTable } from './Events.jsx';
import '../../../../css/routes/analytics.css';
import '../../../../css/routes/analytics/events.css?analytics-events-route';

function ProEventsFallback() {
  return <div className="cartlane-analytics-loading is-panel" aria-live="polite"><Spinner /></div>;
}

export default function AnalyticsEventsPage() {
  const { isPro } = useProAccess('analytics_event_export');
  const ProAnalyticsEvents = useProAdminComponent('extensions', 'analyticsEvents');
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState(() => searchParams.get('search') || '');
  const deferredSearch = useDeferredValue(search.trim());
  const days = normalizeAnalyticsDays(searchParams.get('days'), 7, false);

  useEffect(() => {
    const next = new window.URLSearchParams();
    if (days !== 7) next.set('days', String(days));
    if (deferredSearch) next.set('search', deferredSearch);
    setSearchParams(next, { replace: true });
  }, [days, deferredSearch, setSearchParams]);

  const eventsQuery = useQuery({
    queryKey: ['analytics', 'events', 'free-list', days, deferredSearch],
    queryFn: () => api.getAnalyticsEvents({ mode: 'list', days, search: deferredSearch }),
    enabled: !(isPro && ProAnalyticsEvents),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
    gcTime: 10 * 60_000,
  });

  if (isPro && ProAnalyticsEvents) {
    return (
      <Suspense fallback={<ProEventsFallback />}>
        <ProAnalyticsEvents NavComponent={AnalyticsNav} />
      </Suspense>
    );
  }

  const result = eventsQuery.data || {};
  const items = Array.isArray(result.items) ? result.items : [];
  const setDays = (nextDays) => {
    const next = new window.URLSearchParams(searchParams);
    if (nextDays === 7) next.delete('days');
    else next.set('days', String(nextDays));
    setSearchParams(next, { replace: true });
  };

  return (
    <PageShell className="cartlane-analytics-page cartlane-analytics-events-page" spacing="connected">
      <AnalyticsHeader days={days} isPro={isPro} onDaysChange={setDays} />
      <AnalyticsNav />

      <FilterBar className="cartlane-analytics-event-filter-shell is-preview" aria-label={__('Event filters', 'cartlane')}>
        <label className="cartlane-analytics-event-search">
          <span className="screen-reader-text">{__('Search analytics events', 'cartlane')}</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={__('Search event or order ID', 'cartlane')} />
        </label>
      </FilterBar>

      <AnalyticsAccessGate
        compact
        title={__('Unlock complete event history', 'cartlane')}
        description={__('Search retained events, export CSV reports, and inspect connected journey context.', 'cartlane')}
        items={[__('Advanced filters', 'cartlane'), __('CSV export', 'cartlane'), __('Related records', 'cartlane')]}
        actionLabel={__('Unlock history', 'cartlane')}
        feature="analytics_event_investigation"
        returnTo="/analytics/events"
      />

      <section className="cartlane-ui-card cartlane-analytics-events-card is-preview" aria-busy={eventsQuery.isFetching} aria-labelledby="cartlaneAnalyticsEventsTitle">
        <CardHeader
          icon={<Icon name="analytics" size={16} />}
          title={__('Analytics events', 'cartlane')}
          titleId="cartlaneAnalyticsEventsTitle"
        />
        {eventsQuery.isLoading ? <div className="cartlane-analytics-loading is-panel"><Spinner /></div> : null}
        {eventsQuery.isError ? (
          <div className="cartlane-analytics-events-state" role="alert">
            <strong>{__('Events could not be loaded', 'cartlane')}</strong>
            <p>{eventsQuery.error?.message || __('Refresh the page and try again.', 'cartlane')}</p>
          </div>
        ) : null}
        {!eventsQuery.isLoading && !eventsQuery.isError ? (
          <RecentEventsTable events={items} loading={false} onSelectEvent={setSelectedEvent} selectedEventId={selectedEvent?.id} />
        ) : null}
      </section>

      <EventDrawer event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </PageShell>
  );
}
