import { Layers3, LockKeyhole, PlugZap } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';

function SummaryMetric({ icon: Icon, label, value, note, tone = 'neutral' }) {
  return (
    <article className={`cartlane-integrations-summary-card is-${tone}`}>
      <span className="cartlane-integrations-summary-card__icon" aria-hidden="true">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <p>{note}</p>
      </div>
    </article>
  );
}

export function IntegrationsOverview({ summary }) {
  return (
    <>
      <header className="cartlane-integrations-hero">
        <div>
          <h1 className="cartlane-integrations-title cartlane-type-heading-xl">{__('Integrations', 'cartlane')}</h1>
        </div>
        <span className="cartlane-integrations-readonly-chip">
          <PlugZap className="h-3.5 w-3.5" aria-hidden="true" />
          {__('Read-only in Free', 'cartlane')}
        </span>
      </header>

      <section className="cartlane-integrations-summary" aria-label={__('Integration status summary', 'cartlane')}>
        <SummaryMetric
          icon={Layers3}
          label={__('WooCommerce gateways', 'cartlane')}
          value={sprintf(
            /* translators: %1$s is the enabled gateway count and %2$s is the detected gateway count. */
            __('%1$s of %2$s enabled', 'cartlane'),
            String(summary.enabledGateways),
            String(summary.gatewayCount)
          )}
          note={__('Detected from WooCommerce checkout settings.', 'cartlane')}
          tone={summary.enabledGateways > 0 ? 'success' : 'neutral'}
        />
        <SummaryMetric
          icon={LockKeyhole}
          label={__('Provider setup', 'cartlane')}
          value={__('Locked in Free', 'cartlane')}
          note={__('Stripe and PayPal credentials are configured in Pro.', 'cartlane')}
          tone="locked"
        />
        <SummaryMetric
          icon={PlugZap}
          label={__('Order validation', 'cartlane')}
          value={__('Pro workflow', 'cartlane')}
          note={__('Run adapter checks without capturing payment after upgrade.', 'cartlane')}
          tone="brand"
        />
      </section>
    </>
  );
}
