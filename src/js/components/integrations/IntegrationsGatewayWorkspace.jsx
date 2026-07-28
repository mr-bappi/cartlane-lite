import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Layers3,
  LockKeyhole,
  WalletCards,
} from 'lucide-react';
import { __ } from '../../lib/i18n.js';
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

function GatewayTable({ gateways, realAdapters }) {
  if (gateways.length === 0) {
    return (
      <div className="cartlane-integrations-empty-state">
        <span className="cartlane-integrations-empty-state__icon" aria-hidden="true">
          <Layers3 className="h-5 w-5" />
        </span>
        <div>
          <h3 className="cartlane-type-heading-sm">{__('No supported gateways detected', 'cartlane')}</h3>
          <p className="cartlane-type-meta-sm">
            {__('Install or enable a supported WooCommerce payment gateway, then use Sync to refresh this view.', 'cartlane')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="cartlane-integrations-table-wrap">
      <table className="cartlane-integrations-table">
        <caption className="sr-only">{__('WooCommerce gateway status and post-purchase readiness', 'cartlane')}</caption>
        <thead>
          <tr>
            <th scope="col">{__('Gateway', 'cartlane')}</th>
            <th scope="col">{__('Type', 'cartlane')}</th>
            <th scope="col">{__('Post-purchase', 'cartlane')}</th>
            <th scope="col">{__('Status', 'cartlane')}</th>
          </tr>
        </thead>
        <tbody>
          {gateways.map((gateway) => {
            const readiness = getGatewayReadiness(gateway, realAdapters);
            return (
              <tr key={gateway.id}>
                <td>
                  <div className="cartlane-integrations-gateway-name">
                    <span className="cartlane-integrations-gateway-name__icon" aria-hidden="true">
                      <GatewayIcon category={gateway.category} />
                    </span>
                    <div>
                      <strong className="cartlane-type-button">{gateway.title || gateway.id}</strong>
                      <span className="cartlane-type-code">{gateway.id}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="cartlane-integrations-category">{getGatewayCategoryLabel(gateway.category)}</span>
                </td>
                <td>
                  <span className={`cartlane-integrations-readiness-chip is-${readiness.state}`}>{readiness.label}</span>
                </td>
                <td>
                  <span className={`cartlane-integrations-gateway-status ${gateway.enabled ? 'is-enabled' : 'is-disabled'}`}>
                    {gateway.enabled ? __('Enabled', 'cartlane') : __('Disabled', 'cartlane')}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function AdapterRow({ adapter }) {
  const available = adapter.state !== 'blocked';
  return (
    <article className={`cartlane-integrations-adapter-row is-${adapter.state}`}>
      <span className="cartlane-integrations-adapter-row__icon" aria-hidden="true">
        {available ? <CheckCircle2 className="h-4 w-4" /> : <CircleAlert className="h-4 w-4" />}
      </span>
      <span className="cartlane-integrations-adapter-row__copy">
        <strong>{adapter.label}</strong>
        <small>{adapter.detail}</small>
      </span>
      <span className="cartlane-integrations-adapter-row__status">{adapter.statusLabel}</span>
    </article>
  );
}

export function IntegrationsGatewayWorkspace({ gateways, realAdapters, gatewaySettingsUrl }) {
  const adapters = getAdapterRows(realAdapters);

  return (
    <section className="cartlane-integrations-workspace" aria-label={__('Gateway and readiness overview', 'cartlane')}>
      <article className="cartlane-integrations-panel cartlane-integrations-gateway-panel">
        <header className="cartlane-integrations-panel__header">
          <div>
            <span className="cartlane-integrations-panel__eyebrow">{__('WooCommerce registry', 'cartlane')}</span>
            <h2 className="cartlane-type-heading-md">{__('Payment gateways', 'cartlane')}</h2>
            <p className="cartlane-type-meta-sm">{__('Payment methods currently registered by WooCommerce.', 'cartlane')}</p>
          </div>
          <a className="cartlane-integrations-manage-link" href={gatewaySettingsUrl}>
            {__('Manage gateways', 'cartlane')}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </header>
        <GatewayTable gateways={gateways} realAdapters={realAdapters} />
      </article>

      <aside className="cartlane-integrations-panel cartlane-integrations-readiness-panel">
        <header className="cartlane-integrations-panel__header">
          <div>
            <span className="cartlane-integrations-panel__eyebrow">{__('Compatibility', 'cartlane')}</span>
            <h2 className="cartlane-type-heading-md">{__('Post-purchase readiness', 'cartlane')}</h2>
            <p className="cartlane-type-meta-sm">{__('Source-backed adapter availability without exposing credentials.', 'cartlane')}</p>
          </div>
          <span className="cartlane-integrations-secure-chip">
            <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
            {__('Protected', 'cartlane')}
          </span>
        </header>

        <div className="cartlane-integrations-adapter-list">
          {adapters.length > 0
            ? adapters.map((adapter) => <AdapterRow key={adapter.id} adapter={adapter} />)
            : <p className="cartlane-integrations-empty-copy">{__('No compatible adapters are currently detected.', 'cartlane')}</p>}
        </div>

        <div className="cartlane-integrations-upgrade-card">
          <span className="cartlane-integrations-upgrade-card__icon" aria-hidden="true">
            <LockKeyhole className="h-4 w-4" />
          </span>
          <div>
            <strong>{__('Validate real order readiness with CartLane Pro', 'cartlane')}</strong>
            <p>{__('Manage encrypted credentials, run provider checks, and test compatible orders without capturing payment.', 'cartlane')}</p>
          </div>
          <Link className="cartlane-integrations-upgrade-card__link" to="/upgrade">
            {__('Explore Pro', 'cartlane')}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </section>
  );
}
