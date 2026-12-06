import { __ } from '../../lib/i18n.js';
import { DashboardRevenueChart } from './DashboardRevenueChart.jsx';
import { DashboardActionCenter } from './DashboardActionCenter.jsx';

export function DashboardCommandGrid({
  revenueSeries,
  days,
  loadingChart,
  chartError,
  ordersSummary,
  attention,
  revenueRescue,
  onExecuteRecovery,
  executingAction,
  onRunTest,
  testPending,
  onAutopilot,
  autopilotPending,
  actionError,
}) {
  return (
    <section className="cartlane-dashboard-command-grid" aria-label={__('Revenue command center', 'cartlane')}>
      <div className="cartlane-dashboard-command-grid__primary">
        <DashboardRevenueChart
          revenueSeries={revenueSeries}
          days={days}
          loadingChart={loadingChart}
          chartError={chartError}
        />
      </div>
      <div className="cartlane-dashboard-command-grid__secondary">
        <DashboardActionCenter
          ordersSummary={ordersSummary}
          attention={attention}
          revenueRescue={revenueRescue}
          onExecuteRecovery={onExecuteRecovery}
          executingAction={executingAction}
          onRunTest={onRunTest}
          testPending={testPending}
          onAutopilot={onAutopilot}
          autopilotPending={autopilotPending}
          actionError={actionError}
        />
      </div>
    </section>
  );
}

export default DashboardCommandGrid;
