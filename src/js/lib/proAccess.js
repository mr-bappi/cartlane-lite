import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/index.js';

const cfg = window.cartlaneAdmin || {};
const ACTIVE_PRO_STATUSES = new Set(['valid', 'grace_period']);

export function hasActiveProAccess(license) {
  if (!license) {
    return Boolean(cfg.isPro);
  }

  const status = String(license?.status || 'inactive');
  return Boolean(license?.runtime_access || license?.is_active) && ACTIVE_PRO_STATUSES.has(status);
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

export function getFeatureAccess(feature = 'pro', license = null) {
  const key = normalizeFeatureKey(feature);
  const featureMap = localizedFeatureMap();
  const localized = featureMap[key] || featureMap.pro || {};
  const requiresPro = localized.requiresPro !== undefined
    ? Boolean(localized.requiresPro)
    : String(localized.plan || 'pro') === 'pro';
  const proActive = hasActiveProAccess(license);
  const available = requiresPro ? proActive : true;

  return {
    key,
    plan: requiresPro ? 'pro' : 'free',
    requiresPro,
    available,
    isPro: proActive,
    isProInstalled: Boolean(cfg.isProInstalled),
    upgradeUrl: localized.upgradeUrl || cfg.upgradeUrl || 'https://cartlane.tophivetheme.com/',
    message: localized.message || '',
  };
}

export function useProAccess(feature = 'pro') {
  const shouldCheckLicense = Boolean(cfg.isProInstalled || cfg.isPro);
  const { data: license } = useQuery({
    queryKey: ['pro-license'],
    queryFn: api.getProLicense,
    enabled: shouldCheckLicense,
    staleTime: 20_000,
    gcTime: 5 * 60_000,
    retry: false,
  });

  return useMemo(() => {
    const access = getFeatureAccess(feature, license);

    return {
      ...access,
      canUseFeature: access.available,
      isPro: access.isPro,
    };
  }, [feature, license]);
}
