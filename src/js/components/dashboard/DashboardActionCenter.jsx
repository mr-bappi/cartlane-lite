import { Link } from 'react-router-dom';
import { __, sprintf } from '../../lib/i18n.js';
import { Icon, UIButton } from '../UI/index.jsx';
import { buildDashboardActions, buildRecoveryStatus } from './actionCenter.js';
import { formatInt } from './utils.js';

const VISIBLE_ACTION_LIMIT = 4;

export function DashboardActionCenter({
  ordersSummary = null,
  attention = null,
  revenueRescue = null,
  onExecuteRecovery,
  executingAction = '',
  onRunTest,
  testPending = false,
  onAutopilot,
  autopilotPending = false,
  actionError = '',
}) {
  const actions = buildDashboardActions({ ordersSummary, attention, revenueRescue });
  const visibleActions = actions.slice(0, VISIBLE_ACTION_LIMIT);
  const recoveryStatus = buildRecoveryStatus(revenueRescue);

  return (
    <section className="cartlane-dashboard-action-center" aria-labelledby="cartlane-dashboard-action-center-title">
      <header className="cartlane-dashboard-action-center__header">
        <h2 id="cartlane-dashboard-action-center-title" className="cartlane-type-heading-sm">{__('Action center', 'cartlane')}</h2>
        {visibleActions.length > 0 ? (
          <span className="cartlane-dashboard-action-center__count cartlane-type-label">
            {visibleActions.length === 1
              ? __('1 action', 'cartlane')
              : sprintf(__('%s actions', 'cartlane'), formatInt(visibleActions.length))}
          </span>
        ) : null}
      </header>

      <div className="cartlane-dashboard-action-center__body">
        {visibleActions.length > 0
          ? visibleActions.map((action) => (
            <DashboardActionRow
              key={action.id}
              action={action}
              executing={executingAction === action.actionKey}
              onExecute={onExecuteRecovery}
            />
          ))
          : <DashboardActionEmpty />}
      </div>
      {recoveryStatus ? (
        <DashboardRecoveryFooter
          status={recoveryStatus}
          onRunTest={onRunTest}
          testPending={testPending}
          onAutopilot={onAutopilot}
          autopilotPending={autopilotPending}
        />
      ) : null}

      {actionError ? (
        <p className="cartlane-dashboard-action-center__error cartlane-type-meta-sm" role="alert">
          {actionError}
        </p>
      ) : null}
    </section>
  );
}

function DashboardActionRow({ action, executing, onExecute }) {
  const content = (
    <>
      <span className={`cartlane-dashboard-action-row__icon is-${action.severity}`} aria-hidden="true">
        <Icon name={actionIcon(action)} size={15} />
      </span>
      <span className="cartlane-dashboard-action-row__copy">
        <strong className="cartlane-type-button">{action.title}</strong>
        <small className="cartlane-type-meta-xs">{action.summary}</small>
      </span>
    </>
  );
  if (action.mode === 'execute') {
    return (
      <div className="cartlane-dashboard-action-row" data-testid="dashboard-action-row">
        {content}
        <UIButton
          size="sm"
          variant="secondary"
          disabled={executing}
          aria-busy={executing || undefined}
          aria-label={sprintf(__('Run %s', 'cartlane'), action.title)}
          onClick={() => onExecute?.(action.actionKey)}
        >
          {executing ? __('Working…', 'cartlane') : __('Run', 'cartlane')}
        </UIButton>
      </div>
    );
  }

  return (
    <Link
      className="cartlane-dashboard-action-row cartlane-focus-ring"
      data-testid="dashboard-action-row"
      to={action.route || '/analytics'}
    >
      {content}
      <span className="cartlane-dashboard-action-row__arrow" aria-hidden="true"><Icon name="chevron-right" size={14} /></span>
    </Link>
  );
}

function DashboardActionEmpty() {
  return (
    <div className="cartlane-dashboard-action-center__empty" role="status">
      <span className="cartlane-dashboard-action-center__empty-icon" aria-hidden="true"><Icon name="check" size={16} /></span>
      <div>
        <strong className="cartlane-type-button">{__('No actions need review', 'cartlane')}</strong>
        <p className="cartlane-type-meta-sm">{__('CartLane has no verified merchant action for this period.', 'cartlane')}</p>
      </div>
    </div>
  );
}

function DashboardRecoveryFooter({ status, onRunTest, testPending, onAutopilot, autopilotPending }) {
  const showRunTest = !status.hasTest || status.status !== 'ready';
  const recoveryLabel = status.autopilotActive
    ? __('Recovery active', 'cartlane')
    : __('Recovery system', 'cartlane');
  const recoveryMeta = getRecoveryMetaLabel(status);
  return (
    <footer className="cartlane-dashboard-action-center__footer">
      <div className="cartlane-dashboard-action-center__recovery-status">
        <span className="cartlane-dashboard-action-center__status-check" aria-hidden="true"><Icon name="check" size={13} /></span>
        <strong className="cartlane-type-button">{recoveryLabel}</strong>
      </div>
      <div className="cartlane-dashboard-action-center__recovery-meta">
        {recoveryMeta ? (
          <span className="cartlane-dashboard-action-center__status-chip cartlane-type-label">
            {recoveryMeta}
          </span>
        ) : null}
        {status.autopilotActive ? null : (
          <UIButton size="sm" variant="ghost" disabled={autopilotPending} aria-busy={autopilotPending || undefined} onClick={() => onAutopilot?.()}>
            {autopilotPending ? __('Activating…', 'cartlane') : __('Activate Autopilot', 'cartlane')}
          </UIButton>
        )}
        {showRunTest ? (
          <UIButton size="sm" variant="ghost" disabled={testPending} aria-busy={testPending || undefined} onClick={() => onRunTest?.()}>
            {testPending ? __('Testing…', 'cartlane') : __('Run recovery test', 'cartlane')}
          </UIButton>
        ) : null}
      </div>
    </footer>
  );
}

function getRecoveryMetaLabel(status) {
  const checksLabel = status.hasTest
    ? sprintf(__('%1$s/%2$s checks', 'cartlane'), formatInt(status.testPassed), formatInt(status.testTotal))
    : '';

  if (status.autopilotActive && checksLabel) {
    return sprintf(__('Autopilot on · %s', 'cartlane'), checksLabel);
  }

  if (status.autopilotActive) {
    return __('Autopilot on', 'cartlane');
  }

  return checksLabel;
}

function actionIcon(action) {
  if (action.kind === 'orders') return 'orders';
  if (action.kind === 'recovery') return 'recovery';
  if (action.severity === 'critical') return 'bolt';
  return 'target';
}

export default DashboardActionCenter;
