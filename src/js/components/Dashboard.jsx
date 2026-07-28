import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/index.js';
import { __ } from '../lib/i18n.js';
import { DashboardHeader } from './dashboard/DashboardHeader.jsx';
import { DashboardRevenueChart } from './dashboard/DashboardRevenueChart.jsx';
import { DashboardAttention, DashboardRecentOutcomes, DashboardSideStack } from './dashboard/DashboardSideStack.jsx';
import { DashboardCheckoutJourney, DashboardPerformancePanels } from './dashboard/DashboardOutcomePanels.jsx';
import { DashboardStats } from './dashboard/DashboardStats.jsx';
import { errorMessage, getDashboardMetricCards } from './dashboard/utils.js';
import '../../css/routes/dashboard.css';

export default function Dashboard() {
  const [days, setDays] = useState(7);

  const overviewQuery = useQuery({
    queryKey: ['dashboard', 'overview', days],
    queryFn: () => api.getDashboardOverview(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
    placeholderData: (previous) => previous
  });

  const overview = overviewQuery.data || null;
  const effectiveDays = Number.isFinite(Number(overview?.period?.days)) ? Number(overview.period.days) : days;
  const metricCards = getDashboardMetricCards(overview);
  const hasCriticalError = overviewQuery.isError && !overview;
  const updating = overviewQuery.isFetching && !overviewQuery.isLoading;
  const showRevenueSeries = overview?.revenue_series?.status && overview.revenue_series.status !== 'unavailable';
  const showRecentOutcomes = overview?.recent_outcomes?.status && overview.recent_outcomes.status !== 'unavailable';
  const showSetupChecklist = overview?.setup_state?.status === 'incomplete';

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-dashboard-page">
      <DashboardHeader
        days={effectiveDays}
        onDaysChange={setDays}
        overview={overview}
        updating={updating}
        loading={overviewQuery.isLoading && !overview}
      />

      {hasCriticalError ? (
        <DashboardErrorState error={overviewQuery.error} />
      ) : (
        <>
          {updating ? <DashboardUpdatingNotice /> : null}
          <DashboardStats loading={overviewQuery.isLoading} metrics={metricCards} revenueSeries={overview?.revenue_series} />

          {overview ? (
            <section className="cartlane-dashboard-main-grid">
              <div className={showSetupChecklist ? 'cartlane-dashboard-priority-grid has-side-stack' : 'cartlane-dashboard-priority-grid'}>
                <DashboardAttention attention={overview.attention_items} />
                {showSetupChecklist ? <DashboardSideStack overview={overview} /> : null}
              </div>

              <div className="cartlane-dashboard-primary-stack">
                {showRevenueSeries ? (
                  <DashboardRevenueChart
                    revenueSeries={overview.revenue_series}
                    days={effectiveDays}
                    loadingChart={overviewQuery.isLoading}
                    chartError={overviewQuery.error}
                  />
                ) : null}
                <DashboardPerformancePanels overview={overview} />
                <DashboardCheckoutJourney journey={overview.checkout_journey} />
                {showRecentOutcomes ? <DashboardRecentOutcomes outcomes={overview.recent_outcomes} /> : null}
              </div>
            </section>
          ) : <DashboardMainSkeleton />}
        </>
      )}
    </div>
  );
}

function DashboardErrorState({ error }) {
  return (
    <section className="cartlane-dashboard-state cartlane-dashboard-state--error" role="alert">
      <span className="cartlane-dashboard-state__eyebrow cartlane-type-label">{__("Dashboard unavailable", "cartlane")}</span>
      <h2 className="cartlane-type-heading-md">{__("CartLane could not load analytics overview data.", "cartlane")}</h2>
      <p className="cartlane-type-body">{errorMessage(error)}</p>
    </section>
  );
}

function DashboardUpdatingNotice() {
  return (
    <div className="cartlane-dashboard-notice" role="status">
      <strong className="cartlane-type-button">{__("Refreshing dashboard data.", "cartlane")}</strong>
      <span className="cartlane-type-body">{__("The displayed period labels remain server-provided while the latest overview refreshes.", "cartlane")}</span>
    </div>
  );
}

function DashboardMainSkeleton() {
  return (
    <section className="cartlane-dashboard-main-grid is-loading" aria-hidden="true">
      <div className="cartlane-dashboard-priority-grid">
        <article className="cartlane-dashboard-card cartlane-dashboard-skeleton-card is-attention">
          <span className="cartlane-dashboard-skeleton-card__header" />
          <span className="cartlane-dashboard-skeleton-card__center" />
          <span className="cartlane-dashboard-skeleton-card__line is-wide" />
          <span className="cartlane-dashboard-skeleton-card__line" />
        </article>
      </div>
      <div className="cartlane-dashboard-primary-stack">
        <DashboardPanelSkeleton />
        <div className="cartlane-dashboard-performance-grid">
          <DashboardPanelSkeleton />
          <DashboardPanelSkeleton />
        </div>
        <DashboardPanelSkeleton />
      </div>
    </section>
  );
}

function DashboardPanelSkeleton() {
  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-skeleton-card">
      <span className="cartlane-dashboard-skeleton-card__header" />
      <span className="cartlane-dashboard-skeleton-card__row" />
      <span className="cartlane-dashboard-skeleton-card__row" />
      <span className="cartlane-dashboard-skeleton-card__row" />
    </article>
  );
}
