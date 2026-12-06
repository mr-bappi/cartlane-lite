import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/index.js';
import { __ } from '../lib/i18n.js';
import { DashboardHeader } from './dashboard/DashboardHeader.jsx';
import { DashboardCardHeader } from './dashboard/DashboardCardHeader.jsx';
import { DashboardCommandGrid } from './dashboard/DashboardCommandGrid.jsx';
import { DashboardActivationJourney } from './dashboard/DashboardActivationJourney.jsx';
import { DashboardFirstValueMilestones } from './dashboard/DashboardFirstValueMilestones.jsx';
import { DashboardOrdersCard } from './dashboard/DashboardOrdersCard.jsx';
import { DashboardRevenuePerformance } from './dashboard/DashboardOutcomePanels.jsx';
import { DashboardStats } from './dashboard/DashboardStats.jsx';
import { readDashboardOverviewCache, writeDashboardOverviewCache } from './dashboard/cache.js';
import { errorMessage, getDashboardMetricCards } from './dashboard/utils.js';
import '../../css/routes/dashboard.css';

export default function Dashboard() {
  const [days, setDays] = useState(7);
  const queryClient = useQueryClient();
  const isPro = Boolean(window.cartlaneAdmin?.isPro);

  const overviewQuery = useQuery({
    queryKey: ['dashboard', 'overview', days],
    queryFn: () => api.getDashboardOverview(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
    initialData: () => readDashboardOverviewCache(days),
    initialDataUpdatedAt: 0,
    placeholderData: (previous) => previous
  });

  const overview = overviewQuery.data || null;
  const effectiveDays = Number.isFinite(Number(overview?.period?.days)) ? Number(overview.period.days) : days;
  const metricCards = getDashboardMetricCards(overview);
  const hasCriticalError = overviewQuery.isError && !overview;
  const activationJourney = overview?.activation_journey || null;
  const showActivationJourney = Boolean(activationJourney && activationJourney?.state?.status !== 'complete');
  const firstValue = activationJourney?.first_value || null;
  const showFirstValue = Boolean(
    activationJourney?.state?.status === 'complete'
    && firstValue?.visible
    && firstValue?.status !== 'complete'
  );
  const revenueRescue = overview?.revenue_rescue || null;

  const rescueAction = useMutation({
    mutationFn: (action) => api.runRevenueRescueAction(action),
    onSuccess: (payload) => {
      const health = payload?.health || null;
      if (!health) return;
      queryClient.setQueriesData({ queryKey: ['dashboard', 'overview'] }, (current) => current ? { ...current, revenue_rescue: health } : current);
    },
  });

  const rescueAutopilot = useMutation({
    mutationFn: () => api.applyRevenueRescueAutopilot(),
    onSuccess: (payload) => {
      const health = payload?.health || null;
      if (!health) return;
      queryClient.setQueriesData({ queryKey: ['dashboard', 'overview'] }, (current) => current ? { ...current, revenue_rescue: health } : current);
    },
  });

  const rescueTest = useMutation({
    mutationFn: () => api.runRevenueRescueTest(),
    onSuccess: (payload) => {
      const health = payload?.health || null;
      if (!health) return;
      queryClient.setQueriesData({ queryKey: ['dashboard', 'overview'] }, (current) => current ? { ...current, revenue_rescue: health } : current);
    },
  });

  const dismissFirstValue = useMutation({
    mutationFn: () => api.updateOnboarding({ action: 'dismiss_prompt', prompt: 'first_value' }),
    onSuccess: (activation) => {
      queryClient.setQueriesData(
        { queryKey: ['dashboard', 'overview'] },
        (current) => current ? { ...current, activation_journey: activation } : current
      );
    },
  });

  useEffect(() => {
    if (overviewQuery.data) {
      writeDashboardOverviewCache(days, overviewQuery.data);
    }
  }, [days, overviewQuery.data]);

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-dashboard-page">
      <DashboardHeader
        days={effectiveDays}
        onDaysChange={setDays}
        overview={overview}
        loading={overviewQuery.isLoading && !overview}
        isPro={isPro}
      />

      {hasCriticalError ? (
        <DashboardErrorState error={overviewQuery.error} />
      ) : (
        <>
          {showActivationJourney ? <DashboardActivationJourney activation={activationJourney} /> : null}
          {showFirstValue ? (
            <DashboardFirstValueMilestones
              firstValue={firstValue}
              onDismiss={() => dismissFirstValue.mutate()}
              dismissing={dismissFirstValue.isPending}
              error={dismissFirstValue.error?.message || ''}
            />
          ) : null}

          <DashboardStats loading={overviewQuery.isLoading} metrics={metricCards} revenueSeries={overview?.revenue_series} />

          {overview ? (
            <section className="cartlane-dashboard-main-grid">
              <DashboardCommandGrid
                revenueSeries={overview.revenue_series}
                days={effectiveDays}
                loadingChart={overviewQuery.isLoading}
                chartError={overviewQuery.error}
                ordersSummary={overview.orders_summary}
                attention={overview.attention_items}
                revenueRescue={revenueRescue}
                onExecuteRecovery={(action) => rescueAction.mutate(action)}
                executingAction={rescueAction.isPending ? rescueAction.variables : ''}
                onRunTest={() => rescueTest.mutate()}
                testPending={rescueTest.isPending}
                onAutopilot={() => rescueAutopilot.mutate()}
                autopilotPending={rescueAutopilot.isPending}
                actionError={rescueAction.error?.message || rescueAutopilot.error?.message || rescueTest.error?.message || ''}
              />

              <DashboardRevenuePerformance overview={overview} />
              <DashboardOrdersCard summary={overview.orders_summary} />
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

function DashboardMainSkeleton() {
  return (
    <section className="cartlane-dashboard-main-grid is-loading" aria-hidden="true">
      <DashboardChartSkeleton />
      <div className="cartlane-dashboard-performance-grid">
        <DashboardPanelSkeleton />
        <DashboardPanelSkeleton />
      </div>
    </section>
  );
}

function DashboardChartSkeleton() {
  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-card--chart cartlane-dashboard-chart-skeleton">
      <DashboardCardHeader
        action={<span className="cartlane-dashboard-chart-skeleton__actions" />}
        className="cartlane-dashboard-card__header--chart"
        title={<span className="cartlane-dashboard-chart-skeleton__title" />}
      />
      <div className="cartlane-dashboard-chart">
        <span className="cartlane-dashboard-chart-skeleton__legend" />
        <span className="cartlane-dashboard-chart__plot cartlane-dashboard-chart-skeleton__plot" />
      </div>
    </article>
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
