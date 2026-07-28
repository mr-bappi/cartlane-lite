import { useQuery } from '@tanstack/react-query';
import { Alert, Button, PageShell, Spinner } from './UI/index.jsx';
import { useProAdminComponent } from '../app/proExtensions.jsx';
import { api } from '../api/index.js';
import { __ } from '../lib/i18n.js';
import { IntegrationsGatewayWorkspace } from './integrations/IntegrationsGatewayWorkspace.jsx';
import { IntegrationsOverview } from './integrations/IntegrationsOverview.jsx';
import { IntegrationsProviders } from './integrations/IntegrationsProviders.jsx';
import { getIntegrationSummary } from './integrations/integrationsUtils.js';
import '../../css/routes/integrations.css';

const cfg = window.cartlaneAdmin || {};

function getGatewaySettingsUrl() {
  const baseUrl = cfg.adminUrl || 'admin.php';
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}page=wc-settings&tab=checkout`;
}

function IntegrationsLoading() {
  return (
    <PageShell className="cartlane-integrations-page">
      <div className="cartlane-integrations-loading" role="status">
        <Spinner />
        <span>{__('Loading integration status…', 'cartlane')}</span>
      </div>
    </PageShell>
  );
}

function FreeIntegrations() {
  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ['integrations'],
    queryFn: api.getIntegrations,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  if (isLoading && !data) {
    return <IntegrationsLoading />;
  }

  const summary = getIntegrationSummary(data || {});
  const gateways = Array.isArray(data?.woocommerceGateways) ? data.woocommerceGateways : [];
  const gatewaySettingsUrl = getGatewaySettingsUrl();

  return (
    <PageShell className="cartlane-integrations-page">
      <div className="cartlane-integrations-inner">
        <IntegrationsOverview summary={summary} />

        {error ? (
          <Alert type="error" className="cartlane-integrations-error">
            <div>
              <strong>{__('Integration status could not be loaded.', 'cartlane')}</strong>
              <p>{error.message || __('Refresh the page or try again.', 'cartlane')}</p>
            </div>
            <Button variant="secondary" size="sm" loading={isFetching} onClick={() => refetch()}>
              {__('Try again', 'cartlane')}
            </Button>
          </Alert>
        ) : null}

        {data ? (
          <>
            <IntegrationsProviders providers={summary.providers} gatewaySettingsUrl={gatewaySettingsUrl} />
            <IntegrationsGatewayWorkspace
              gateways={gateways}
              realAdapters={data.realAdapters || {}}
              gatewaySettingsUrl={gatewaySettingsUrl}
            />
          </>
        ) : null}
      </div>
    </PageShell>
  );
}

export default function Integrations() {
  const ProIntegrations = useProAdminComponent('extensions', 'integrations');
  return ProIntegrations ? <ProIntegrations /> : <FreeIntegrations />;
}
