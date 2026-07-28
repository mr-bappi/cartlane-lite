import { AlertTriangle, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { formatMoney, formatPercent } from './utils.js';

export function InvestigationInsights({ insights }) {
  const items = Array.isArray(insights) ? insights : [];
  const actionableItems = items.filter((insight) => ['warning', 'danger', 'critical', 'info'].includes(insight?.tone));
  const visibleItems = actionableItems.slice(0, 1);
  if (!visibleItems.length) return null;

  return (
    <section className="cartlane-analytics-investigation-block" aria-labelledby="cartlaneInvestigationInsightsTitle">
      <div className="cartlane-analytics-investigation-block__title is-quiet">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        <h3 id="cartlaneInvestigationInsightsTitle">{__('Key finding', 'cartlane')}</h3>
      </div>
      <ul className="cartlane-analytics-investigation-insights">
        {visibleItems.map((insight) => {
          const copy = insightCopy(insight);
          const Icon = insightIcon(insight.tone);
          return (
            <li key={insight.key} className={`is-${insight.tone || 'info'}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span><strong>{copy.title}</strong><small>{copy.description}</small></span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function insightIcon(tone) {
  if (tone === 'success') return CheckCircle2;
  if (tone === 'info') return Info;
  return AlertTriangle;
}

function insightCopy(insight) {
  const value = Number(insight?.value || 0);
  const copy = {
    event_health_issue: [__('Event health needs review', 'cartlane'), sprintf(
      /* translators: %s is an analytics event health score out of 100. */
      __('The context health score is %s out of 100. Resolve the flagged integrity signals before relying on this investigation.', 'cartlane'),
      value.toLocaleString()
    )],
    cart_value_at_risk: [__('Cart value remains at risk', 'cartlane'), sprintf(
      /* translators: %s is the current value of an unconverted cart. */
      __('The latest cart snapshot contains %s without a completed conversion signal.', 'cartlane'),
      formatMoney(value)
    )],
    checkout_without_completion: [__('Checkout did not reach completion', 'cartlane'), __('This session reached checkout but has no connected completion event.', 'cartlane')],
    offer_viewed_without_conversion: [__('Offer stopped at the view stage', 'cartlane'), __('The connected offer was viewed, but the journey contains no conversion signal.', 'cartlane')],
    duplicate_signals_suppressed: [__('Duplicate activity was removed', 'cartlane'), sprintf(
      /* translators: %s is the number of duplicate signals removed from a journey. */
      __('%s duplicate signals were suppressed to keep the investigation readable.', 'cartlane'),
      value.toLocaleString()
    )],
    similar_sessions_low_conversion: [__('Comparable sessions convert infrequently', 'cartlane'), sprintf(
      /* translators: %s is the conversion rate for comparable sessions. */
      __('Only %s of the comparable sessions reached a completion signal.', 'cartlane'),
      formatPercent(value)
    )],
    investigation_window_truncated: [__('The visible investigation is bounded', 'cartlane'), __('The full journey or session contains more activity than the current investigation window.', 'cartlane')],
    revenue_realized: [__('Recorded value was realized', 'cartlane'), sprintf(
      /* translators: %s is a recorded revenue amount. */
      __('This event or its linked order contains %s in observed realized value.', 'cartlane'),
      formatMoney(value)
    )],
    similar_sessions_convert_well: [__('Comparable sessions show a strong outcome', 'cartlane'), sprintf(
      /* translators: %s is the conversion rate for comparable sessions. */
      __('Comparable sessions reached completion at a %s rate.', 'cartlane'),
      formatPercent(value)
    )],
    journey_completed: [__('Journey reached completion', 'cartlane'), __('A terminal conversion signal is present in the connected journey.', 'cartlane')],
    session_context_missing: [__('Session evidence is limited', 'cartlane'), __('No complete session context is available for this historical event.', 'cartlane')]
  };

  const [title, description] = copy[insight?.key] || [__('Investigation signal', 'cartlane'), __('Review the connected context before making a decision.', 'cartlane')];
  return { title, description };
}

export const investigationInsightInternals = { insightCopy };
