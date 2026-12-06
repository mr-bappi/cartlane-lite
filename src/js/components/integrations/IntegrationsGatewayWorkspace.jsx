import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  KeyRound,
  Layers3,
  ShieldCheck,
  WalletCards,
} from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { CardHeader, Icon } from '../UI/index.jsx';
import { buildUpgradePath } from '../upgrade/context.js';
import {
  getAdapterRows,
  getGatewayCategoryLabel,
  getGatewayReadiness,
} from './integrationsUtils.js';

function GatewayIcon({ category }) {
  if (category === 'paypal') {
    return <WalletCards className="h-4 w-4" />;
  }

  if (category === 'offline') {
    return <Banknote className="h-4 w-4" />;
  }

  return <CreditCard className="h-4 w-4" />;
}

function GatewayList({ gateways, realAdapters }) {
  if (gateways.length === 0) {
    return (
      <div className="cartlane-integrations-empty-state">
        <span className="cartlane-integrations-empty-state__icon" aria-hidden="true">
          <Layers3 className="h-5 w-5" />
        </span>
        <div>
          <h3 className="cartlane-type-heading-sm">{__('No WooCommerce gateways detected', 'cartlane')}</h3>
          <p className="cartlane-type-meta-sm">
            {__('Enable at least one WooCommerce payment method, then refresh this page.', 'cartlane')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="cartlane-integrations-gateway-list" role="list">
      {gateways.map((gateway) => {
        const readiness = getGatewayReadiness(gateway, realAdapters);
        return (
          <article className="cartlane-integrations-gateway-row" key={gateway.id} role="listitem">
            <span className="cartlane-integrations-gateway-row__icon" aria-hidden="true">
              <GatewayIcon category={gateway.category} />
            </span>
            <div className="cartlane-integrations-gateway-row__copy">
              <strong>{gateway.title || gateway.id}</strong>
              <span>{gateway.id}</span>
            </div>
            <span className="cartlane-integrations-category">{getGatewayCategoryLabel(gateway.category)}</span>
            <span className={`cartlane-integrations-readiness-chip is-${readiness.state}`}>{readiness.label}</span>
            <span className={`cartlane-integrations-gateway-status ${gateway.enabled ? 'is-enabled' : 'is-disabled'}`}>
              {gateway.enabled ? __('Enabled', 'cartlane') : __('Disabled', 'cartlane')}
            </span>
          </article>
        );
      })}
    </div>
  );
}

function ProFeature({ icon: Icon, title, description }) {
  return (
    <li>
      <span aria-hidden="true"><Icon className="h-4 w-4" /></span>
      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
    </li>
  );
}

export function IntegrationsGatewayWorkspace({ gateways, realAdapters, gatewaySettingsUrl }) {
  const adapters = getAdapterRows(realAdapters);

  return (
    <section className="cartlane-integrations-workspace" aria-label={__('Gateway and Pro integration overview', 'cartlane')}>
      <article className="cartlane-integrations-panel cartlane-integrations-gateway-panel">
        <CardHeader
          className="cartlane-integrations-panel__header"
          headingLevel="h2"
          icon={<Icon name="checkout" size={16} />}
          title={__('WooCommerce payment methods', 'cartlane')}
          action={(
            <a className="cartlane-integrations-manage-link" href={gatewaySettingsUrl}>
              {__('Manage gateways', 'cartlane')}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        />
        <GatewayList gateways={gateways} realAdapters={realAdapters} />
      </article>

      <aside className="cartlane-integrations-panel cartlane-integrations-pro-panel">
        <CardHeader
          className="cartlane-integrations-pro-panel__hero"
          headingLevel="h2"
          icon={<Icon name="lock" size={16} />}
          title={__('Unlock payment integrations', 'cartlane')}
        />

        <ul className="cartlane-integrations-pro-list">
          <ProFeature
            icon={KeyRound}
            title={__('Provider credentials', 'cartlane')}
            description={__('Store Stripe and PayPal keys with the Pro encryption flow.', 'cartlane')}
          />
          <ProFeature
            icon={ShieldCheck}
            title={__('Secure readiness checks', 'cartlane')}
            description={__('Check supported payment adapters before enabling revenue workflows.', 'cartlane')}
          />
          <ProFeature
            icon={CheckCircle2}
            title={__('Order dry runs', 'cartlane')}
            description={__('Verify saved-payment orders without charging the customer.', 'cartlane')}
          />
        </ul>

        <div className="cartlane-integrations-adapter-summary">
          <div>
            <strong>{adapters.length}</strong>
            <span>{__('adapter checks detected', 'cartlane')}</span>
          </div>
          <p>{__('Detailed adapter diagnostics become actionable after Pro activation.', 'cartlane')}</p>
        </div>

        <Link className="cartlane-integrations-pro-cta cartlane-type-button cartlane-focus-ring" to={buildUpgradePath('integrations', '/integrations')}>
          {__('Upgrade to Pro', 'cartlane')}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <p className="cartlane-integrations-pro-note">
          <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
          {__('Free keeps this page read-only. Existing checkout payment methods continue working.', 'cartlane')}
        </p>
      </aside>
    </section>
  );
}
