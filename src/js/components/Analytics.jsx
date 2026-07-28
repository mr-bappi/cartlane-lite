import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/index.js';
import { __, _x } from "../lib/i18n.js";
import { AnalyticsHeader } from './analytics/AnalyticsHeader.jsx';
import { AnalyticsModules } from './analytics/AnalyticsModules.jsx';
import { AnalyticsNav } from './analytics/AnalyticsNav.jsx';
import { AnalyticsSidebar } from './analytics/AnalyticsSidebar.jsx';
import { AnalyticsSummary } from './analytics/AnalyticsSummary.jsx';
import { AnalyticsTrendChart } from './analytics/AnalyticsTrendChart.jsx';
import { RevenueIntelligencePanel } from './analytics/RevenueIntelligencePanel.jsx';
import { OfferPerformancePanel } from './analytics/OfferPerformancePanel.jsx';
import { StoreTimelinePanel } from './analytics/StoreTimelinePanel.jsx';
import { CustomerSegmentsPanel } from './analytics/CustomerSegmentsPanel.jsx';
import { EventDrawer, RecentEventsPanel } from './analytics/AnalyticsEvents.jsx';
import { normalizeAnalyticsDays, normalizeCustomerSegment } from './analytics/config.js';
import {
  clamp,
  checkoutCohortPresentation,
  formatInt,
  formatMoney,
  formatNumber,
  formatPercent,
  ratio,
  sprintfSafe
} from './analytics/utils.js';
import '../../css/routes/analytics.css';


const RevenueForecastSimulator = lazy(() => import(
  /* webpackChunkName: "analytics-forecast-simulator" */
  './analytics/RevenueForecastSimulator.jsx'
));

function RevenueForecastFallback() {
  return (
    <section className="cartlane-revenue-forecast cartlane-revenue-forecast--fallback" aria-live="polite">
      <strong>{__('Loading revenue forecast…', 'cartlane')}</strong>
      <p>{__('The simulator is loading independently so the rest of Analytics stays responsive.', 'cartlane')}</p>
    </section>
  );
}

export default function Analytics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const days = normalizeAnalyticsDays(searchParams.get('days'), 7);
  const selectedSegment = normalizeCustomerSegment(searchParams.get('segment'));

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
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });

  const { data: chartData, isLoading: loadingChart } = useQuery({
    queryKey: ['analytics', 'revenue', days],
    queryFn: () => api.getRevenue(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });

  const {
    data: intelligence,
    error: intelligenceError,
    isLoading: loadingIntelligence,
    refetch: refetchIntelligence
  } = useQuery({
    queryKey: ['analytics', 'intelligence', days, selectedSegment],
    queryFn: () => api.getRevenueIntelligence(days, selectedSegment),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });

  const {
    data: customerSegments,
    error: customerSegmentsError,
    isLoading: loadingCustomerSegments
  } = useQuery({
    queryKey: ['analytics', 'customer-segments', days, selectedSegment],
    queryFn: () => api.getCustomerSegments(days, selectedSegment),
    staleTime: 5 * 60_000,
    gcTime: 15 * 60_000
  });

  const { data: events = [], isLoading: loadingEvents } = useQuery({
    queryKey: ['analytics', 'events', days, selectedSegment],
    queryFn: () => api.getEvents(days, selectedSegment),
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });

  const summary = useMemo(() => {
    const orders = Number(overview?.orders || 0);
    const checkout = checkoutCohortPresentation(overview);
    return [
      {
        key: 'revenue',
        label: __("Revenue", "cartlane"),
        value: formatMoney(overview?.revenue),
        /* translators: %s is the number of completed orders. */
        sub: sprintfSafe(__("From %s completed orders", "cartlane"), formatInt(orders)),
        primary: true
      },
      {
        key: 'orders',
        label: __("Orders", "cartlane"),
        value: formatInt(orders),
        /* translators: %s is the average number of orders per day. */
        sub: sprintfSafe(__("%s orders per day", "cartlane"), formatNumber(orders / Math.max(1, days), 1))
      },
      {
        key: 'aov',
        label: __("Average order value", "cartlane"),
        value: formatMoney(overview?.aov),
        sub: __("Revenue divided by completed orders", "cartlane")
      },
      {
        key: 'conversion',
        label: __("Checkout conversion", "cartlane"),
        value: checkout.value,
        sub: checkout.sub,
        details: checkout.details,
        notice: checkout.notice,
        incomplete: checkout.incomplete
      }
    ];
  }, [days, overview]);

  const modules = useMemo(() => {
    const checkout = checkoutCohortPresentation(overview);
    const bumpImpressions = Number(overview?.bump_impressions || 0);
    const bumpAccepted = Number(overview?.bump_accepted || 0);
    const abandoned = Number(overview?.abandoned_carts || 0);
    const recovered = Number(overview?.recovered_carts || 0);

    return [
      {
        key: 'checkout',
        name: __("Checkout", "cartlane"),
        caption: __("Sessions to completed orders", "cartlane"),
        value: checkout.value,
        metric: __("Checkout conversion", "cartlane"),
        progress: checkout.progress,
        /* translators: %s is the number of checkout views. */
        left: sprintfSafe(_x("%s sessions", "analytics checkout sessions count", "cartlane"), formatInt(checkout.sessions)),
        /* translators: %s is the number of orders. */
        right: sprintfSafe(__("%s orders", "cartlane"), formatInt(checkout.orders)),
        notice: checkout.notice,
        incomplete: checkout.incomplete
      },
      {
        key: 'bump',
        name: __("Order bump", "cartlane"),
        caption: __("Accepted from impressions", "cartlane"),
        value: formatPercent(overview?.bump_rate),
        metric: __("Bump acceptance", "cartlane"),
        progress: ratio(bumpAccepted, bumpImpressions),
        /* translators: %s is the number of order bump impressions. */
        left: sprintfSafe(__("%s impressions", "cartlane"), formatInt(bumpImpressions)),
        /* translators: %s is the number of accepted order bumps. */
        right: sprintfSafe(__("%s accepted", "cartlane"), formatInt(bumpAccepted))
      },
      {
        key: 'recovery',
        name: __("Recovery", "cartlane"),
        caption: __("Recovered abandoned carts", "cartlane"),
        value: formatMoney(overview?.recovered_revenue),
        metric: __("Recovered revenue", "cartlane"),
        progress: ratio(recovered, abandoned),
        /* translators: %s is the number of abandoned carts. */
        left: sprintfSafe(__("%s abandoned", "cartlane"), formatInt(abandoned)),
        /* translators: %s is the number of recovered carts. */
        right: sprintfSafe(__("%s recovered", "cartlane"), formatInt(recovered))
      }
    ];
  }, [overview]);

  const fallbackHealthScore = useMemo(() => {
    const conversion = overview?.conversion_status === 'incomplete'
      ? 0
      : Number(overview?.conversion_rate || 0);
    const bumpRate = Number(overview?.bump_rate || 0);
    const recovered = Number(overview?.recovered_carts || 0);
    const abandoned = Number(overview?.abandoned_carts || 0);
    if (overview?.conversion_status === 'incomplete') {
      return clamp(Math.round((bumpRate * 1.2) + (ratio(recovered, abandoned) * 24)), 0, 100);
    }

    return clamp(Math.round((conversion * 0.9) + (bumpRate * 1.2) + (ratio(recovered, abandoned) * 24)), 0, 100);
  }, [overview]);

  const intelligenceScore = Number(intelligence?.overall?.score);
  const healthScore = Number.isFinite(intelligenceScore) ? clamp(intelligenceScore, 0, 100) : fallbackHealthScore;

  const recentEvents = Array.isArray(events) ? events.slice(0, 8) : [];
  const chartRows = Array.isArray(chartData) ? chartData : [];

  useEffect(() => {
    if (!selectedEvent || typeof window === 'undefined') {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedEvent(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedEvent]);

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-analytics-page">
      <AnalyticsHeader days={days} onDaysChange={(nextDays) => updateAnalyticsState({ days: nextDays })} />
      <AnalyticsNav />
      <AnalyticsSummary loading={loadingOverview} summary={summary} />
      <RevenueIntelligencePanel
        intelligence={intelligence}
        loading={loadingIntelligence}
        error={intelligenceError}
        onRefresh={refetchIntelligence}
      />
      <Suspense fallback={<RevenueForecastFallback />}>
        <RevenueForecastSimulator days={days} />
      </Suspense>
      <OfferPerformancePanel days={days} />
      <StoreTimelinePanel days={days} />
      <CustomerSegmentsPanel
        segments={customerSegments}
        loading={loadingCustomerSegments}
        error={customerSegmentsError}
        selectedSegment={selectedSegment}
        onSegmentChange={(segment) => updateAnalyticsState({ segment })}
        eventsRoute={`/analytics/events?days=${days}${selectedSegment ? `&segment=${selectedSegment}` : ''}`}
      />

      <div className="cartlane-analytics-grid">
        <div className="cartlane-analytics-main">
          <AnalyticsTrendChart days={days} chartRows={chartRows} loading={loadingChart} />
          <AnalyticsModules modules={modules} />
          <RecentEventsPanel events={recentEvents} loading={loadingEvents} onSelectEvent={setSelectedEvent} />
        </div>

        <AnalyticsSidebar
          overview={overview}
          healthScore={healthScore}
          healthStatus={intelligence?.overall?.status}
        />
      </div>

      <EventDrawer event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}
