import { __, sprintf } from '../../lib/i18n.js';

export const PROVIDER_DEFINITIONS = [
  {
    key: 'stripe',
    category: 'stripe',
    name: __('Stripe', 'cartlane'),
    credentialTotal: 3,
    adapterKeys: ['wooPayments', 'woocommerceStripe'],
  },
  {
    key: 'paypal',
    category: 'paypal',
    name: __('PayPal', 'cartlane'),
    credentialTotal: 2,
    adapterKeys: ['paypalPayments'],
  },
];

export function getProviderCredentialCount(definition, provider = {}) {
  if (definition.key === 'stripe') {
    return [
      Boolean(provider.publishableKey),
      Boolean(provider.hasSecretKey),
      Boolean(provider.hasWebhookSecret),
    ].filter(Boolean).length;
  }

  return [Boolean(provider.clientId), Boolean(provider.hasSecret)].filter(Boolean).length;
}

export function getProviderAdapterState(realAdapters = {}, adapterKeys = []) {
  const adapters = adapterKeys
    .map((key) => realAdapters?.[key])
    .filter(Boolean);

  if (adapters.some((adapter) => adapter.status === 'chargeable')) {
    return {
      state: 'ready',
      label: __('Ready', 'cartlane'),
      detail: __('A verified order context can be charged through this provider.', 'cartlane'),
    };
  }

  if (adapters.some((adapter) => adapter.available || ['needs_order_token', 'needs_order_context'].includes(adapter.status))) {
    return {
      state: 'available',
      label: __('Order required', 'cartlane'),
      detail: __('The adapter is available and needs a compatible saved-payment order.', 'cartlane'),
    };
  }

  return {
    state: 'blocked',
    label: __('Unavailable', 'cartlane'),
    detail: __('No compatible post-purchase adapter is currently available.', 'cartlane'),
  };
}

export function getProviderView(definition, provider = {}, gateways = [], realAdapters = {}) {
  const compatibleGateways = gateways.filter((gateway) => gateway.category === definition.category);
  const enabledGateways = compatibleGateways.filter((gateway) => gateway.enabled);
  const credentialCount = getProviderCredentialCount(definition, provider);
  const adapter = getProviderAdapterState(realAdapters, definition.adapterKeys);

  let state = 'configured';
  let statusLabel = __('Configured', 'cartlane');
  let statusDetail = __('Credentials and a compatible WooCommerce gateway are ready.', 'cartlane');

  if (compatibleGateways.length === 0) {
    state = 'not-installed';
    statusLabel = __('Not installed', 'cartlane');
    statusDetail = __('No compatible WooCommerce gateway is currently registered.', 'cartlane');
  } else if (provider.enabled !== 'yes') {
    state = 'disabled';
    statusLabel = __('Disabled', 'cartlane');
    statusDetail = __('CartLane provider settings are currently disabled.', 'cartlane');
  } else if (provider.status !== 'configured') {
    state = 'attention';
    statusLabel = __('Needs credentials', 'cartlane');
    statusDetail = __('The provider is enabled, but one or more credentials are incomplete.', 'cartlane');
  } else if (enabledGateways.length === 0) {
    state = 'attention';
    statusLabel = __('Gateway disabled', 'cartlane');
    statusDetail = __('Credentials are present, but the compatible WooCommerce gateway is disabled.', 'cartlane');
  }

  return {
    ...definition,
    provider,
    state,
    statusLabel,
    statusDetail,
    adapter,
    credentialCount,
    compatibleGatewayCount: compatibleGateways.length,
    enabledGatewayCount: enabledGateways.length,
    modeLabel: getModeLabel(provider.mode),
  };
}

export function getIntegrationSummary(data = {}) {
  const gateways = Array.isArray(data.woocommerceGateways) ? data.woocommerceGateways : [];
  const realAdapters = data.realAdapters || {};
  const providers = PROVIDER_DEFINITIONS.map((definition) => getProviderView(
    definition,
    data?.[definition.key] || {},
    gateways,
    realAdapters
  ));
  const adapters = Object.values(realAdapters).filter(Boolean);
  const availableAdapters = adapters.filter((adapter) => adapter.available || adapter.status === 'chargeable').length;
  const enabledGateways = gateways.filter((gateway) => gateway.enabled).length;
  const enabledModes = providers
    .filter((provider) => provider.provider?.enabled === 'yes')
    .map((provider) => provider.provider?.mode);

  let environment = __('Not active', 'cartlane');
  let environmentState = 'neutral';

  if (enabledModes.includes('live')) {
    environment = __('Live mode', 'cartlane');
    environmentState = 'live';
  } else if (enabledModes.length > 0) {
    environment = __('Test mode', 'cartlane');
    environmentState = 'test';
  }

  return {
    providers,
    configuredProviders: providers.filter((provider) => provider.state === 'configured').length,
    enabledGateways,
    gatewayCount: gateways.length,
    availableAdapters,
    adapterCount: adapters.length,
    environment,
    environmentState,
  };
}

export function getGatewayCategoryLabel(category) {
  switch (category) {
    case 'stripe':
      return __('Stripe', 'cartlane');
    case 'paypal':
      return __('PayPal', 'cartlane');
    case 'offline':
      return __('Offline', 'cartlane');
    default:
      return __('Other', 'cartlane');
  }
}

export function getGatewayReadiness(gateway, realAdapters = {}) {
  if (gateway.category === 'offline') {
    return {
      state: 'neutral',
      label: __('Checkout only', 'cartlane'),
    };
  }

  const adapterKeys = gateway.category === 'paypal'
    ? ['paypalPayments']
    : ['wooPayments', 'woocommerceStripe'];
  const adapter = getProviderAdapterState(realAdapters, adapterKeys);

  return {
    state: adapter.state,
    label: adapter.label,
  };
}

export function getAdapterRows(realAdapters = {}) {
  return Object.values(realAdapters)
    .filter(Boolean)
    .map((adapter) => {
      const needsOrder = ['needs_order_token', 'needs_order_context'].includes(adapter.status);
      const ready = adapter.status === 'chargeable';
      const state = ready ? 'ready' : needsOrder || adapter.available ? 'available' : 'blocked';
      const label = ready
        ? __('Ready', 'cartlane')
        : needsOrder || adapter.available
          ? __('Order required', 'cartlane')
          : __('Unavailable', 'cartlane');
      const detail = adapter.diagnostics?.nextAction
        || adapter.reasons?.[0]
        || __('No readiness detail is currently available.', 'cartlane');

      return {
        id: adapter.id || adapter.gatewayId || adapter.label,
        label: adapter.label || adapter.id,
        state,
        statusLabel: label,
        detail,
      };
    });
}

export function formatCount(value, singular, plural) {
  return Number(value) === 1
    ? singular
    : sprintf(
      /* translators: %1$s is a number and %2$s is a plural item label. */
      __('%1$s %2$s', 'cartlane'),
      String(value),
      plural
    );
}

function getModeLabel(mode) {
  if (mode === 'live') {
    return __('Live', 'cartlane');
  }

  if (mode === 'sandbox') {
    return __('Sandbox', 'cartlane');
  }

  return __('Test', 'cartlane');
}
