import { Icon, Button, buttonVariants } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';
import { __, sprintf } from '../../lib/i18n.js';

const SESSION_LABELS = {
  idle: __('Not started', 'cartlane'),
  active: __('Live test active', 'cartlane'),
  complete: __('Verified', 'cartlane'),
  stopped: __('Test ended', 'cartlane'),
  expired: __('Session expired', 'cartlane'),
};

export function TestFlowPanel({
  testFlow,
  onRefresh,
  refreshing,
  onStartSession,
  onEndSession,
  mutating,
}) {
  const checks = Array.isArray(testFlow?.checks) ? testFlow.checks : [];
  const session = testFlow?.session || {};
  const sessionStatus = normalizeSessionStatus(session.status);
  const complete = testFlow?.status === 'complete';
  const legacyEvidence = Boolean(session.legacy_evidence);
  const active = sessionStatus === 'active';
  const canLaunch = active && Boolean(session.launch_url);
  const canRestart = !complete && ['idle', 'stopped', 'expired'].includes(sessionStatus) && !legacyEvidence;

  return (
    <section className="cartlane-onboarding-panel" aria-labelledby="cartlane-test-flow-title">
      <div className="cartlane-onboarding-panel__heading">
        <div>
          <span className="cartlane-onboarding-panel__ordinal cartlane-type-ordinal">03</span>
          <div>
            <h2 id="cartlane-test-flow-title" className="cartlane-type-heading-md">
              {complete ? __('Your Side Cart test is complete', 'cartlane') : __('Test your Side Cart on the storefront', 'cartlane')}
            </h2>
            <p className="cartlane-type-meta-sm">
              {__('Run a bounded storefront session and verify the first visible CartLane experience without creating an order or counting test revenue.', 'cartlane')}
            </p>
          </div>
        </div>
        <span className={`cartlane-onboarding-status is-${complete ? 'ready' : 'attention'} cartlane-type-label`}>
          <Icon name={complete ? 'check' : 'target'} size={14} />
          {complete ? __('Verified', 'cartlane') : __('Verification required', 'cartlane')}
        </span>
      </div>

      <SessionStatus
        session={session}
        status={sessionStatus}
        complete={complete}
        legacyEvidence={legacyEvidence}
      />

      <div className="cartlane-onboarding-checks" aria-live="polite">
        {checks.map((check) => (
          <div key={check.key} className={`cartlane-onboarding-check is-${check.status}`}>
            <span className="cartlane-onboarding-check__icon" aria-hidden="true">
              <Icon name={checkIcon(check)} size={16} />
            </span>
            <span className="cartlane-onboarding-check__copy">
              <strong className="cartlane-type-button">{check.label}</strong>
              <small className="cartlane-type-meta-xs">{check.description}</small>
            </span>
            <span className="cartlane-onboarding-check__status cartlane-type-label">
              {checkStatusLabel(check)}
            </span>
          </div>
        ))}
      </div>

      <div className="cartlane-onboarding-panel__footer cartlane-onboarding-test-actions">
        <div className="cartlane-onboarding-test-actions__secondary">
          <Button variant="outline" onClick={onRefresh} loading={refreshing} disabled={mutating}>
            {__('Refresh activity', 'cartlane')}
          </Button>
          {active ? (
            <Button variant="ghost" onClick={onEndSession} loading={mutating} disabled={refreshing}>
              {__('End test session', 'cartlane')}
            </Button>
          ) : null}
        </div>

        {canLaunch ? (
          <a
            className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'no-underline')}
            href={session.launch_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {__('Open test storefront', 'cartlane')}
          </a>
        ) : null}

        {canRestart ? (
          <Button onClick={onStartSession} loading={mutating} disabled={refreshing}>
            {sessionStatus === 'idle' ? __('Start guided test', 'cartlane') : __('Restart test session', 'cartlane')}
          </Button>
        ) : null}
      </div>
    </section>
  );
}

function SessionStatus({ session, status, complete, legacyEvidence }) {
  const message = sessionMessage(status, complete, legacyEvidence);
  const meta = sessionMeta(session, status, legacyEvidence);
  const visualStatus = complete ? 'complete' : status;
  const label = legacyEvidence ? __('Previously verified', 'cartlane') : SESSION_LABELS[visualStatus];

  return (
    <div className={`cartlane-onboarding-test-session is-${visualStatus}`} role="status" aria-live="polite">
      <span className="cartlane-onboarding-test-session__icon" aria-hidden="true">
        <Icon name={sessionIcon(status, complete)} size={18} />
      </span>
      <div className="cartlane-onboarding-test-session__copy">
        <div className="cartlane-onboarding-test-session__title">
          <strong className="cartlane-type-button">{label}</strong>
          {status === 'active' && !complete ? <span className="cartlane-onboarding-test-session__pulse" aria-hidden="true" /> : null}
        </div>
        <p className="cartlane-type-meta-sm">{message}</p>
      </div>
      {meta ? <span className="cartlane-onboarding-test-session__meta cartlane-type-label">{meta}</span> : null}
    </div>
  );
}

function normalizeSessionStatus(status) {
  return ['idle', 'active', 'complete', 'stopped', 'expired'].includes(status) ? status : 'idle';
}

function sessionMessage(status, complete, legacyEvidence) {
  if (legacyEvidence) {
    return __('This store completed onboarding before guided test sessions were introduced.', 'cartlane');
  }
  if (complete || status === 'complete') {
    return __('The required add-to-cart and Side Cart signals were detected for this session.', 'cartlane');
  }
  if (status === 'active') {
    return __('Use the new storefront tab while this page refreshes the checklist every five seconds.', 'cartlane');
  }
  if (status === 'expired') {
    return __('The 30-minute verification window ended. Start a fresh session to continue.', 'cartlane');
  }
  if (status === 'stopped') {
    return __('The previous session was ended safely. Existing storefront behavior was not changed.', 'cartlane');
  }
  return __('Start a 30-minute session, add a product, and confirm the CartLane Side Cart opens. Checkout is optional for this first-value test.', 'cartlane');
}

function sessionMeta(session, status, legacyEvidence) {
  if (legacyEvidence) return __('Completed', 'cartlane');
  if (status === 'active') return formatRemaining(session.seconds_remaining);
  if (status === 'complete') return __('Session complete', 'cartlane');
  return '';
}

function formatRemaining(seconds) {
  const safeSeconds = Number.isFinite(Number(seconds)) ? Math.max(0, Number(seconds)) : 0;
  const minutes = Math.max(1, Math.ceil(safeSeconds / 60));
  return minutes === 1
    ? __('1 minute left', 'cartlane')
    : sprintf(__('%d minutes left', 'cartlane'), minutes);
}

function sessionIcon(status, complete) {
  if (complete || status === 'complete') return 'check';
  if (status === 'expired' || status === 'stopped') return 'recovery';
  if (status === 'active') return 'bolt';
  return 'target';
}

function checkIcon(check) {
  if (check.status === 'complete') return 'check';
  if (check.status === 'optional') return 'info';
  if (check.key === 'side_cart_open' || check.key === 'add_to_cart') return 'cart';
  if (check.key === 'checkout_view') return 'checkout';
  return 'target';
}

function checkStatusLabel(check) {
  if (check.status === 'complete') return __('Detected', 'cartlane');
  if (check.status === 'optional') return __('Optional', 'cartlane');
  return __('Not detected', 'cartlane');
}
