
const cfg = window.cartlaneAdmin || {};
const FEATURE_MODES = new Set(['free', 'limited', 'pro']);

export function hasActiveProAccess() {
  return Boolean(cfg.isPro);
}

export function normalizeFeatureKey(feature) {
  const key = String(feature || 'pro')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/-+/g, '_');

  const aliases = {
    recommendations: 'smart_offers',
    smart_offers: 'smart_offers',
    smartoffers: 'smart_offers',
    ab_tests: 'ab_tests',
    abtests: 'ab_tests',
    order_bumps: 'order_bumps',
    side_cart: 'side_cart',
    funnel_builder: 'funnel_builder',
  };

  return aliases[key] || key || 'pro';
}

function localizedFeatureMap() {
  return cfg.features && typeof cfg.features === 'object' ? cfg.features : {};
}

function normalizeMode(localized = {}) {
  const rawMode = String(localized.mode || localized.plan || '').toLowerCase();
  if (FEATURE_MODES.has(rawMode)) {
    return rawMode;
  }

  return localized.requiresPro ? 'pro' : 'free';
}

function normalizeNumericMap(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  return Object.entries(value).reduce((result, [key, item]) => {
    const number = Number(item);
    if (Number.isFinite(number) && number >= 0) {
      result[key] = number;
    }
    return result;
  }, {});
}

function normalizeCapabilities(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  return Object.entries(value).reduce((result, [key, allowed]) => {
    result[key] = Boolean(allowed);
    return result;
  }, {});
}

export function getFeatureAccess(feature = 'pro') {
  const key = normalizeFeatureKey(feature);
  const featureMap = localizedFeatureMap();
  const localized = featureMap[key] || featureMap.pro || {};
  const mode = normalizeMode(localized);
  const requiresPro = mode === 'pro';
  const proActive = hasActiveProAccess();
  const available = requiresPro
    ? proActive
    : localized.available !== false;

  return {
    key,
    mode,
    plan: mode,
    limited: mode === 'limited',
    requiresPro,
    available,
    proUnlocked: proActive,
    isPro: proActive,
    isProInstalled: Boolean(cfg.isProInstalled),
    limits: normalizeNumericMap(localized.limits),
    usage: normalizeNumericMap(localized.usage),
    capabilities: normalizeCapabilities(localized.capabilities),
    upgradeUrl: localized.upgradeUrl || cfg.upgradeUrl || 'https://cartlane.tophive.dev/',
    message: localized.message || '',
  };
}

export function useProAccess(feature = 'pro') {
  const access = getFeatureAccess(feature);

  return {
    ...access,
    canUseFeature: access.available,
    isPro: access.isPro,
  };
}
