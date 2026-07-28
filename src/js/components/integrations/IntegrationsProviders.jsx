import {
  CheckCircle2,
  CircleAlert,
  CircleOff,
  CreditCard,
  WalletCards,
  ArrowUpRight,
} from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';

const PROVIDER_ICONS = {
  stripe: CreditCard,
  paypal: WalletCards,
};

const STATUS_ICONS = {
  configured: CheckCircle2,
  attention: CircleAlert,
  disabled: CircleOff,
  'not-installed': CircleOff,
};

function ProviderSignal({ label, value, state = 'neutral' }) {
  return (
    <div className={`cartlane-integrations-provider-signal is-${state}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ProviderCard({ provider }) {
  const ProviderIcon = PROVIDER_ICONS[provider.key] || CreditCard;
  const StatusIcon = STATUS_ICONS[provider.state] || CircleAlert;

  return (
    <article className={`cartlane-integrations-provider-card is-${provider.key} state-${provider.state}`}>
      <header className="cartlane-integrations-provider-card__header">
        <div className="cartlane-integrations-provider-card__brand">
          <span className="cartlane-integrations-provider-card__icon" aria-hidden="true">
            <ProviderIcon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="cartlane-type-heading-md">{provider.name}</h2>
            <p className="cartlane-type-meta-sm">
              {provider.key === 'stripe'
                ? __('Card payments and compatible Stripe-based post-purchase paths.', 'cartlane')
                : __('PayPal REST credentials and compatible vaulted-payment paths.', 'cartlane')}
            </p>
          </div>
        </div>
        <span className={`cartlane-integrations-status state-${provider.state}`}>
          <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {provider.statusLabel}
        </span>
      </header>

      <div className="cartlane-integrations-provider-card__state">
        <strong>{provider.statusDetail}</strong>
        <span>{provider.adapter.detail}</span>
      </div>

      <div className="cartlane-integrations-provider-card__signals">
        <ProviderSignal
          label={__('Credentials', 'cartlane')}
          value={sprintf(
            /* translators: %1$s is the saved credential count and %2$s is the expected credential count. */
            __('%1$s / %2$s', 'cartlane'),
            String(provider.credentialCount),
            String(provider.credentialTotal)
          )}
          state={provider.credentialCount === provider.credentialTotal ? 'ready' : 'attention'}
        />
        <ProviderSignal
          label={__('Gateway', 'cartlane')}
          value={provider.enabledGatewayCount > 0 ? __('Enabled', 'cartlane') : __('Unavailable', 'cartlane')}
          state={provider.enabledGatewayCount > 0 ? 'ready' : 'blocked'}
        />
        <ProviderSignal
          label={__('Adapter', 'cartlane')}
          value={provider.adapter.label}
          state={provider.adapter.state}
        />
      </div>

      <footer className="cartlane-integrations-provider-card__footer">
        <span className="cartlane-integrations-provider-card__mode">{provider.modeLabel}</span>
        <span>
          {sprintf(
            /* translators: %s is the number of compatible WooCommerce gateways. */
            __('%s compatible gateways', 'cartlane'),
            String(provider.compatibleGatewayCount)
          )}
        </span>
      </footer>
    </article>
  );
}

export function IntegrationsProviders({ providers, gatewaySettingsUrl }) {
  return (
    <section className="cartlane-integrations-provider-section" aria-labelledby="cartlane-integrations-provider-heading">
      <header className="cartlane-integrations-section-heading">
        <div>
          <span className="cartlane-integrations-section-heading__eyebrow">{__('Provider readiness', 'cartlane')}</span>
          <h2 id="cartlane-integrations-provider-heading" className="cartlane-type-heading-md">
            {__('Payment providers', 'cartlane')}
          </h2>
        </div>
        <a className="cartlane-integrations-text-link" href={gatewaySettingsUrl}>
          {__('Open WooCommerce payments', 'cartlane')}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </header>

      <div className="cartlane-integrations-provider-grid">
        {providers.map((provider) => <ProviderCard key={provider.key} provider={provider} />)}
      </div>
    </section>
  );
}
