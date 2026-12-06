import { Suspense, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/index.js';
import { useProAdminComponent } from '../app/proExtensions.jsx';
import { useProAccess } from '../lib/proAccess.js';
import { __, _x } from '../lib/i18n.js';
import { AnalyticsAccessGate } from './analytics/core/AccessGate.jsx';
import { AnalyticsHeader } from './analytics/core/Header.jsx';
import { AnalyticsNav } from './analytics/core/Nav.jsx';
import { AnalyticsFreeSectionPreview, AnalyticsOverview, AnalyticsRevenueWorkspace } from './analytics/core/Overview.jsx';
import { EventDrawer } from './analytics/events/Events.jsx';
import { ActivationPrompt } from './activation/ActivationPrompt.jsx';
import { PageIntro, PageShell } from './UI/index.jsx';
import { normalizeAnalyticsDays, normalizeAnalyticsSection } from './analytics/core/config.js';
import {
  checkoutCohortPresentation,
  formatInt,
  formatMoney,
  formatNumber,
  formatPercent,
  ratio,
  sprintfSafe,
} from './analytics/shared/utils.js';
import '../../css/routes/analytics.css';
import '../../css/routes/analytics/overview.css';
import '../../css/routes/analytics/events.css';

function ExtensionFallback() {
  return <div className="cartlane-analytics-loading is-panel" aria-live="polite">{__('Loading CartLane Pro analytics…', 'cartlane')}</div>;
}

function sectionGate(section, { compact = false, className = '' } = {}) {
  const content = {
    revenue: {
      title: __('Unlock revenue intelligence', 'cartlane'),
      description: __('Prioritize verified opportunities and model evidence-backed revenue scenarios.', 'cartlane'),
      items: [__('Ranked opportunities', 'cartlane'), __('Health dimension evidence', 'cartlane'), __('Revenue forecasting', 'cartlane')],
      feature: 'analytics_intelligence',
      returnTo: '/analytics?section=revenue',
    },
    offers: {
      title: __('Unlock offer intelligence', 'cartlane'),
      description: __('Compare offer performance and revenue attribution across CartLane growth modules.', 'cartlane'),
      items: [__('Offer-level attribution', 'cartlane'), __('Performance comparison', 'cartlane'), __('Needs-attention ranking', 'cartlane')],
      feature: 'analytics_offer_intelligence',
      returnTo: '/analytics?section=offers',
    },
    customers: {
      title: __('Unlock customer segments', 'cartlane'),
      description: __('Compare privacy-safe cohorts and use segment evidence across Analytics.', 'cartlane'),
      items: [__('Complete segment definitions', 'cartlane'), __('Cross-period movement', 'cartlane'), __('Segment event filtering', 'cartlane')],
      feature: 'analytics_segments',
      returnTo: '/analytics?section=customers',
    },
    activity: {
      title: __('Unlock complete store activity', 'cartlane'),
      description: __('Review retained operational history, categories, and correlated configuration evidence.', 'cartlane'),
      items: [__('Complete timeline', 'cartlane'), __('Category filtering', 'cartlane'), __('Correlation evidence', 'cartlane')],
      feature: 'analytics_timeline',
      returnTo: '/analytics?section=activity',
    },
  }[section];

  return content ? <AnalyticsAccessGate {...content} compact={compact} className={className} /> : null;
}

export default function Analytics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { isPro } = useProAccess('analytics_intelligence');
  const ProAnalyticsWorkspace = useProAdminComponent('extensions', 'analyticsWorkspace');
  const ProAnalyticsEventDrawer = useProAdminComponent('extensions', 'analyticsEventDrawer');
  const days = normalizeAnalyticsDays(searchParams.get('days'), 7, isPro);
  const section = normalizeAnalyticsSection(searchParams.get('section'));
  const selectedSegment = isPro ? String(searchParams.get('segment') || '').replace(/[^a-z0-9_]/g, '') : '';
  const isOverview = section === 'overview';
  const needsOverviewPreview = !isPro && ['offers', 'customers'].includes(section);
  const needsRevenueData = section === 'revenue';
  const needsTimelinePreview = !isPro && section === 'activity';

  const updateAnalyticsState = (updates) => {
    const next = new window.URLSearchParams(searchParams);
    const nextDays = updates.days ?? days;
    const nextSegment = updates.segment ?? selectedSegment;

    if (nextDays === 7) next.delete('days');
    else next.set('days', String(nextDays));
    if (nextSegment) next.set('segment', nextSegment);
    else next.delete('segment');

    setSearchParams(next, { replace: true });
  };

  const { data: overview, isLoading: loadingOverview } = useQuery({
    queryKey: ['analytics', 'overview', days],
    queryFn: () => api.getOverview(days),
    enabled: isOverview || needsOverviewPreview,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
  });
  const { data: revenueComparison, isLoading: loadingRevenueComparison } = useQuery({
    queryKey: ['analytics', 'overview-comparison', days],
    queryFn: () => api.getOverviewComparison(days),
    enabled: needsRevenueData,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
  });
  const { data: chartData, isLoading: loadingChart } = useQuery({
    queryKey: ['analytics', 'revenue', days],
    queryFn: () => api.getRevenue(days),
    enabled: isOverview || needsRevenueData,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
  });
  const { data: events = [], isLoading: loadingEvents } = useQuery({
    queryKey: ['analytics', 'events', days],
    queryFn: () => api.getEvents(days),
    enabled: isOverview,
    staleTime: 60_000,
    gcTime: 10 * 60_000,
  });
  const { data: timeline, isLoading: loadingTimeline } = useQuery({
    queryKey: ['analytics', 'timeline', 'free-preview', days],
    queryFn: () => api.getTimelinePreview(days),
    enabled: needsTimelinePreview,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
  });

  const summary = useMemo(() => {
    const orders = Number(overview?.orders || 0);
    const checkout = checkoutCohortPresentation(overview);
    return [
      { key: 'revenue', label: __('Revenue', 'cartlane'), value: formatMoney(overview?.revenue), sub: sprintfSafe(__('From %s completed orders', 'cartlane'), formatInt(orders)), primary: true },
      { key: 'orders', label: __('Orders', 'cartlane'), value: formatInt(orders), sub: sprintfSafe(__('%s orders per day', 'cartlane'), formatNumber(orders / Math.max(1, days), 1)) },
      { key: 'aov', label: __('Average order value', 'cartlane'), value: formatMoney(overview?.aov), sub: __('Revenue divided by completed orders', 'cartlane') },
      { key: 'conversion', label: __('Checkout conversion', 'cartlane'), value: checkout.value, sub: checkout.sub, details: checkout.details, notice: checkout.notice, incomplete: checkout.incomplete },
    ];
  }, [days, overview]);

  const modules = useMemo(() => {
    const checkout = checkoutCohortPresentation(overview);
    const bumpImpressions = Number(overview?.bump_impressions || 0);
    const bumpAccepted = Number(overview?.bump_accepted || 0);
    const abandoned = Number(overview?.abandoned_carts || 0);
    const recovered = Number(overview?.recovered_carts || 0);
    return [
      { key: 'checkout', name: __('Checkout', 'cartlane'), caption: __('Sessions to completed orders', 'cartlane'), value: checkout.value, metric: __('Checkout conversion', 'cartlane'), progress: checkout.progress, left: sprintfSafe(_x('%s sessions', 'analytics checkout sessions count', 'cartlane'), formatInt(checkout.sessions)), right: sprintfSafe(__('%s orders', 'cartlane'), formatInt(checkout.orders)), notice: checkout.notice, incomplete: checkout.incomplete },
      { key: 'bump', name: __('Order bump', 'cartlane'), caption: __('Accepted from impressions', 'cartlane'), value: formatPercent(overview?.bump_rate), metric: __('Bump acceptance', 'cartlane'), progress: ratio(bumpAccepted, bumpImpressions), left: sprintfSafe(__('%s impressions', 'cartlane'), formatInt(bumpImpressions)), right: sprintfSafe(__('%s accepted', 'cartlane'), formatInt(bumpAccepted)) },
      { key: 'recovery', name: __('Recovery', 'cartlane'), caption: __('Recovered abandoned carts', 'cartlane'), value: formatMoney(overview?.recovered_revenue), metric: __('Recovered revenue', 'cartlane'), progress: ratio(recovered, abandoned), left: sprintfSafe(__('%s abandoned', 'cartlane'), formatInt(abandoned)), right: sprintfSafe(__('%s recovered', 'cartlane'), formatInt(recovered)) },
    ];
  }, [overview]);

  const proWorkspace = isPro && ProAnalyticsWorkspace ? (
    <Suspense fallback={<ExtensionFallback />}>
      <ProAnalyticsWorkspace
        section={section}
        days={days}
        selectedSegment={selectedSegment}
        onSegmentChange={(segment) => updateAnalyticsState({ segment })}
      />
    </Suspense>
  ) : null;

  return (
    <PageShell className="cartlane-analytics-page" spacing="connected">
      <PageIntro>
        <AnalyticsHeader days={days} isPro={isPro} onDaysChange={(nextDays) => updateAnalyticsState({ days: nextDays })} />
      </PageIntro>
      <AnalyticsNav />

      {isOverview ? (
        <ActivationPrompt
          actionLabel={__("Test storefront flow", "cartlane")}
          actionTo="/onboarding?step=test_flow"
          description={__("CartLane is ready to collect data. Complete a storefront test to verify the first tracked journey.", "cartlane")}
          icon="analytics"
          promptKey="analytics"
          stepKey="test_flow"
          title={__("Verify analytics collection", "cartlane")}
        />
      ) : null}

      {isOverview ? (
        <AnalyticsOverview
          actionCenter={proWorkspace || sectionGate('revenue', { compact: true, className: 'is-overview-rail' })}
          chartRows={Array.isArray(chartData) ? chartData : []}
          days={days}
          loadingChart={loadingChart}
          loadingEvents={loadingEvents}
          loadingOverview={loadingOverview}
          modules={modules}
          onSelectEvent={setSelectedEvent}
          recentEvents={Array.isArray(events) ? events.slice(0, 4) : []}
          summary={summary}
          eventsRoute={`/analytics/events?days=${days}`}
        />
      ) : section === 'revenue' ? (
        <AnalyticsRevenueWorkspace
          chartRows={Array.isArray(chartData) ? chartData : []}
          comparison={revenueComparison}
          days={days}
          intelligence={proWorkspace || sectionGate('revenue', { compact: true })}
          loadingChart={loadingChart}
          loadingOverview={loadingRevenueComparison}
          overview={revenueComparison?.current}
        />
      ) : (
        <section className={`cartlane-analytics-view is-${section}`} aria-label={__('Analytics workspace', 'cartlane')}>
          {proWorkspace || (
            <>
              <AnalyticsFreeSectionPreview
                section={section}
                overview={overview}
                chartRows={Array.isArray(chartData) ? chartData : []}
                timeline={timeline}
                days={days}
                loadingOverview={loadingOverview}
                loadingChart={loadingChart}
                loadingTimeline={loadingTimeline}
              />
              {sectionGate(section, { compact: true })}
            </>
          )}
        </section>
      )}

      {isPro && ProAnalyticsEventDrawer ? (
        <Suspense fallback={null}>
          <ProAnalyticsEventDrawer
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
            onSelectEvent={setSelectedEvent}
          />
        </Suspense>
      ) : (
        <EventDrawer event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </PageShell>
  );
}
