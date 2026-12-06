import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SegmentedControl } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

export default function RecoveryOverview({
  avgCartValue,
  bestSendTimeLabel,
  currencyCode,
  currencySymbol,
  emailsSentTotal,
  formatMoney,
  formatNumber,
  formatPercent,
  hasRecoveryEmailStats,
  idleRevenue,
  onConfigure,
  onRangeChange,
  recoveryEnabled,
  recoveryRate,
  revenuePerSend,
  revenueRecovered,
  scheduler = {},
  totalAbandoned,
  totalRecovered,
  viewRange,
  viewRanges
}) {
  return (
    <>
      <header className="cartlane-page-header cartlane-ac-page-header">
        <h1 className="cartlane-page-title cartlane-type-heading-lg">
          {__('Abandoned Cart Recovery', 'cartlane')}
        </h1>
        <SegmentedControl
          ariaLabel={__('Recovery date range', 'cartlane')}
          className="cartlane-ac-view-tabs"
          onChange={onRangeChange}
          options={viewRanges}
          value={viewRange}
        />
      </header>

      <section className="cartlane-ac-card cartlane-ac-overview-card" aria-label={__('Recovery overview', 'cartlane')}>
        <div className="cartlane-ac-overview-layout">
          <div className="cartlane-ac-overview-main">
            <div className="cartlane-ac-overview-flow">
              <FlowMetric
                label={__('Abandoned', 'cartlane')}
                value={formatNumber(totalAbandoned)}
                meta={formatMoney(idleRevenue, currencyCode, currencySymbol)}
              />
              <ArrowRight className="cartlane-ac-overview-flow__arrow h-4 w-4" aria-hidden="true" />
              <FlowMetric
                label={__('Emails sent', 'cartlane')}
                value={formatNumber(emailsSentTotal)}
                meta={totalAbandoned > 0 ? `${(emailsSentTotal / totalAbandoned).toFixed(1)} ${__('per cart', 'cartlane')}` : __('No sends yet', 'cartlane')}
              />
              <ArrowRight className="cartlane-ac-overview-flow__arrow h-4 w-4" aria-hidden="true" />
              <FlowMetric
                label={__('Recovered', 'cartlane')}
                value={formatNumber(totalRecovered)}
                meta={`${formatPercent(recoveryRate)} · ${formatMoney(revenueRecovered, currencyCode, currencySymbol)}`}
                success
              />
            </div>

            <div className="cartlane-ac-overview-meta" role="list" aria-label={__('Recovery highlights', 'cartlane')}>
              <MetaMetric label={__('Avg. cart', 'cartlane')} value={formatMoney(avgCartValue, currencyCode, currencySymbol)} />
              {hasRecoveryEmailStats ? (
                <MetaMetric label={__('Best send', 'cartlane')} value={bestSendTimeLabel} />
              ) : null}
              {emailsSentTotal > 0 ? (
                <MetaMetric label={__('Revenue / send', 'cartlane')} value={formatMoney(revenuePerSend, currencyCode, currencySymbol)} success />
              ) : null}
              <RecoveryHealth
                onConfigure={onConfigure}
                recoveryEnabled={recoveryEnabled}
                scheduler={scheduler}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function RecoveryHealth({ onConfigure, recoveryEnabled, scheduler }) {
  const pendingActions = Math.max(0, Number(scheduler?.pending_actions || 0));
  const failedActions = Math.max(0, Number(scheduler?.failed_actions || 0));
  const needsAttention = !recoveryEnabled || failedActions > 0;
  const Icon = needsAttention ? AlertTriangle : CheckCircle2;
  const title = !recoveryEnabled
    ? __('Recovery paused', 'cartlane')
    : failedActions > 0
      ? __('Needs attention', 'cartlane')
      : __('Recovery active', 'cartlane');

  return (
    <div
      className={cn('cartlane-ac-overview-health', needsAttention ? 'is-attention' : 'is-ready')}
      role="listitem"
      aria-label={__('Recovery health', 'cartlane')}
    >
      <span className="cartlane-ac-overview-health__icon" aria-hidden="true">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <strong className="cartlane-ac-overview-health__title cartlane-type-button">{title}</strong>
      <span className="cartlane-ac-overview-health__metric cartlane-type-meta-sm">
        {sprintf(__('%d queued', 'cartlane'), pendingActions)}
      </span>
      <span className="cartlane-ac-overview-health__metric cartlane-type-meta-sm">
        {sprintf(__('%d failed', 'cartlane'), failedActions)}
      </span>
      <span className="cartlane-ac-overview-health__next cartlane-type-meta-sm">
        <span>{__('Next send:', 'cartlane')}</span>
        <strong>{formatScheduledSend(scheduler?.next_scheduled_at)}</strong>
      </span>
      {needsAttention ? (
        <button type="button" className="cartlane-ac-overview-health__action cartlane-type-button" onClick={onConfigure}>
          {__('Review setup', 'cartlane')}
        </button>
      ) : null}
    </div>
  );
}

function formatScheduledSend(value) {
  if (!value) return __('Not scheduled', 'cartlane');
  const parsed = new Date(String(value).replace(' ', 'T'));
  if (Number.isNaN(parsed.getTime())) return String(value);
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(parsed);
}

function FlowMetric({ label, value, meta, success = false }) {
  return (
    <div className={cn('cartlane-ac-overview-flow__metric', success && 'is-success')}>
      <div className="cartlane-ac-overview-flow__value cartlane-type-data-xl">{value}</div>
      <div className="cartlane-ac-overview-flow__label cartlane-type-label">{label}</div>
      <div className="cartlane-ac-overview-flow__meta cartlane-type-meta-sm">{meta}</div>
    </div>
  );
}

function MetaMetric({ label, value, success = false }) {
  return (
    <div className="cartlane-ac-overview-meta__item" role="listitem">
      <span className="cartlane-ac-overview-meta__label cartlane-type-label">{label}</span>
      <span className={cn('cartlane-ac-overview-meta__value cartlane-type-data-sm', success && 'is-success')}>{value}</span>
    </div>
  );
}
