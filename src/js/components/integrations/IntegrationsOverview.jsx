import { BadgeCheck, Layers3, PlugZap, ShieldCheck } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';

function OverviewItem({ icon: Icon, label, value, note, tone = 'neutral' }) {
  return (
    <div className={`cartlane-integrations-overview__item is-${tone}`}>
      <span className="cartlane-integrations-overview__icon" aria-hidden="true">
        <Icon className="h-4 w-4" />
      </span>
      <span className="cartlane-integrations-overview__copy">
        <small>{label}</small>
        <strong>{value}</strong>
        <span>{note}</span>
      </span>
    </div>
  );
}

export function IntegrationsOverview({ summary }) {
  return (
    <>
      <header className="cartlane-integrations-hero">
        <div>
          <span className="cartlane-integrations-eyebrow">{__('Payment operations', 'cartlane')}</span>
          <h1 className="cartlane-integrations-title cartlane-type-heading-xl">{__('Integrations', 'cartlane')}</h1>
          <p className="cartlane-integrations-subtitle">
            {__('Review provider configuration, WooCommerce gateways, and post-purchase payment readiness from one workspace.', 'cartlane')}
          </p>
        </div>
        <span className="cartlane-integrations-readonly-chip">
          <PlugZap className="h-3.5 w-3.5" aria-hidden="true" />
          {__('Read-only overview', 'cartlane')}
        </span>
      </header>

      <section className="cartlane-integrations-overview" aria-label={__('Integration status summary', 'cartlane')}>
        <OverviewItem
          icon={BadgeCheck}
          label={__('Provider setup', 'cartlane')}
          value={sprintf(
            /* translators: %1$s is the configured provider count and %2$s is the supported provider count. */
            __('%1$s of %2$s ready', 'cartlane'),
            String(summary.configuredProviders),
            '2'
          )}
          note={__('Stripe and PayPal configuration', 'cartlane')}
          tone={summary.configuredProviders === 2 ? 'success' : 'warning'}
        />
        <OverviewItem
          icon={Layers3}
          label={__('WooCommerce gateways', 'cartlane')}
          value={sprintf(
            /* translators: %1$s is the enabled gateway count and %2$s is the detected gateway count. */
            __('%1$s of %2$s enabled', 'cartlane'),
            String(summary.enabledGateways),
            String(summary.gatewayCount)
          )}
          note={__('Detected payment methods', 'cartlane')}
        />
        <OverviewItem
          icon={ShieldCheck}
          label={__('Post-purchase adapters', 'cartlane')}
          value={sprintf(
            /* translators: %1$s is the available adapter count and %2$s is the detected adapter count. */
            __('%1$s of %2$s available', 'cartlane'),
            String(summary.availableAdapters),
            String(summary.adapterCount)
          )}
          note={__('Source-backed compatibility checks', 'cartlane')}
          tone={summary.availableAdapters > 0 ? 'brand' : 'neutral'}
        />
        <OverviewItem
          icon={PlugZap}
          label={__('Payment environment', 'cartlane')}
          value={summary.environment}
          note={__('Derived from enabled providers', 'cartlane')}
          tone={summary.environmentState}
        />
      </section>
    </>
  );
}
