import { AlertTriangle, CheckCircle2, CircleDollarSign, CircleHelp, Info } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { formatMoney } from './utils.js';

export function InvestigationOverview({ health, revenue }) {
  const healthData = health || {};
  const revenueData = revenue || {};
  const signals = Array.isArray(healthData.signals) ? healthData.signals : [];
  const primarySignal = signals[0] ? [signals[0]] : [];
  const score = Math.max(0, Math.min(100, Number(healthData.score || 0)));
  const hasRevenueImpact = Boolean(revenueData.available)
    || Number(revenueData.primary_value || 0) > 0
    || Number(revenueData.direct_revenue || 0) > 0
    || Number(revenueData.incremental_revenue ?? revenueData.journey_revenue ?? 0) > 0
    || Number(revenueData.order_total || 0) > 0
    || Number(revenueData.cart_value || 0) > 0;

  return (
    <div className="cartlane-analytics-investigation-overview">
      <article className="cartlane-analytics-investigation-card is-health">
        <div className="cartlane-analytics-investigation-card__head">
          <div>
            <span>{__('Event health', 'cartlane')}</span>
            <strong>{healthLabel(healthData.status)}</strong>
            <small>{healthConfidenceLabel(healthData.status, score)}</small>
          </div>
          <div className={cn('cartlane-analytics-health-score', scoreClass(score))}>
            <span>{score}</span>
            <small>{__('of 100', 'cartlane')}</small>
          </div>
        </div>
        <ul className="cartlane-analytics-health-signals" aria-label={__('Event health signals', 'cartlane')}>
          {primarySignal.map((signal) => (
            <HealthSignal key={signal.key} signal={signal} />
          ))}
        </ul>
      </article>

      {hasRevenueImpact ? (
        <article className={cn('cartlane-analytics-investigation-card', 'is-revenue', `is-${revenueData.status || 'none'}`)}>
          <div className="cartlane-analytics-investigation-card__head">
            <div>
              <span>{__('Observed revenue impact', 'cartlane')}</span>
              <strong>{revenueStatusLabel(revenueData.status)}</strong>
              <small>{__('Observed records only', 'cartlane')}</small>
            </div>
            <CircleDollarSign className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="cartlane-analytics-impact-value cartlane-type-number">
            {formatMoney(revenueData.primary_value || 0)}
            {revenueData.currency ? <small>{revenueData.currency}</small> : null}
          </div>
          <details className="cartlane-analytics-impact-details">
            <summary>
              <span>{__('Revenue breakdown', 'cartlane')}</span>
              <strong>{__('Observed records', 'cartlane')}</strong>
            </summary>
            <dl className="cartlane-analytics-impact-metrics">
              <ImpactMetric label={__('Current event', 'cartlane')} value={revenueData.direct_revenue} />
              <ImpactMetric label={__('Incremental offers', 'cartlane')} value={revenueData.incremental_revenue ?? revenueData.journey_revenue} />
              <ImpactMetric label={__('Linked order total', 'cartlane')} value={revenueData.order_total} />
              <ImpactMetric label={__('Cart snapshot', 'cartlane')} value={revenueData.cart_value} />
            </dl>
          </details>
          <p>{__('Order totals and incremental offer revenue are reported separately and do not claim causal attribution.', 'cartlane')}</p>
        </article>
      ) : null}
    </div>
  );
}

function HealthSignal({ signal }) {
  const Icon = ({
    success: CheckCircle2,
    info: Info,
    warning: AlertTriangle,
    critical: AlertTriangle
  })[signal.severity] || CircleHelp;
  const copy = healthSignalCopy(signal.key, signal.value);

  return (
    <li className={`is-${signal.severity || 'info'}`}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span><strong>{copy.title}</strong><small>{copy.description}</small></span>
    </li>
  );
}

function ImpactMetric({ label, value }) {
  return <div><dt>{label}</dt><dd>{formatMoney(value || 0)}</dd></div>;
}

function scoreClass(score) {
  return `is-score-${Math.round(score / 10) * 10}`;
}

function healthLabel(status) {
  return ({
    healthy: __('Context is complete', 'cartlane'),
    attention: __('Review the flagged signals', 'cartlane'),
    issue: __('Data integrity needs review', 'cartlane')
  })[status] || __('Data integrity needs review', 'cartlane');
}

function healthConfidenceLabel(status, score) {
  if (status === 'healthy' || Number(score || 0) >= 90) return __('High confidence', 'cartlane');
  if (status === 'attention' || Number(score || 0) >= 70) return __('Medium confidence', 'cartlane');
  return __('Low confidence', 'cartlane');
}

function revenueStatusLabel(status) {
  return ({
    realized: __('Realized value', 'cartlane'),
    at_risk: __('Value at risk', 'cartlane'),
    observed: __('Observed value', 'cartlane'),
    none: __('No recorded value', 'cartlane')
  })[status] || __('No recorded value', 'cartlane');
}

function healthSignalCopy(key, value) {
  const signals = {
    complete_context: [__('Complete context', 'cartlane'), __('The event is connected to the available investigation data.', 'cartlane')],
    invalid_event_identity: [__('Invalid event identity', 'cartlane'), __('The event ID or event type is missing.', 'cartlane')],
    invalid_timestamp: [__('Invalid timestamp', 'cartlane'), __('The recorded time cannot be interpreted reliably.', 'cartlane')],
    missing_grouping_identifier: [__('No journey identifier', 'cartlane'), __('No order, session or customer identifier is available.', 'cartlane')],
    missing_linked_order: [__('Linked order unavailable', 'cartlane'), __('The event references an order that WooCommerce could not load.', 'cartlane')],
    completion_without_order: [__('Completion has no order', 'cartlane'), __('The completion signal is missing its WooCommerce order reference.', 'cartlane')],
    negative_revenue: [__('Invalid revenue value', 'cartlane'), __('The recorded event contains a negative revenue value.', 'cartlane')],
    journey_unavailable: [__('Journey unavailable', 'cartlane'), __('No connected timeline could be resolved for this event.', 'cartlane')],
    current_event_missing_from_journey: [__('Current event missing', 'cartlane'), __('The current event was not present in the resolved timeline window.', 'cartlane')],
    duplicate_signals: [__('Duplicate signals suppressed', 'cartlane'), sprintf(
      /* translators: %s is the number of duplicate analytics signals suppressed. */
      __('%s duplicate signals were excluded from the visible journey.', 'cartlane'),
      Number(value || 0).toLocaleString()
    )],
    journey_truncated: [__('Journey window limited', 'cartlane'), __('The complete journey contains more events than the visible timeline limit.', 'cartlane')],
    session_context_unavailable: [__('Session context unavailable', 'cartlane'), __('A session ID exists, but no connected session context could be resolved.', 'cartlane')],
    session_truncated: [__('Session path limited', 'cartlane'), __('The complete session contains more events than the visible path limit.', 'cartlane')]
  };

  const [title, description] = signals[key] || [__('Additional signal', 'cartlane'), __('Review the event metadata for more context.', 'cartlane')];
  return { title, description };
}

export const investigationOverviewInternals = { healthSignalCopy, healthConfidenceLabel, revenueStatusLabel, scoreClass };
