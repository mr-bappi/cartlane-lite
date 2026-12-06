import { lazy, useMemo, useSyncExternalStore } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageHeader, PageShell, ProFeatureLock } from '../components/UI/index.jsx';
import { __ } from '../lib/i18n.js';
import { buildUpgradePath } from '../components/upgrade/context.js';

const REGISTRY_EVENT = 'cartlane-pro-admin-registered';
const lazyComponentCache = new WeakMap();

function getRegistry() {
  if (typeof window === 'undefined') {
    return null;
  }

  const registry = window.CartLaneProAdmin;
  return registry && registry.contractVersion === 1 ? registry : null;
}

function subscribe(listener) {
  if (typeof window === 'undefined') {
    return () => {};
  }

  window.addEventListener(REGISTRY_EVENT, listener);
  return () => window.removeEventListener(REGISTRY_EVENT, listener);
}

function getSnapshot() {
  return getRegistry();
}

function resolveLazyComponent(loader) {
  if (typeof loader !== 'function') {
    return null;
  }

  if (!lazyComponentCache.has(loader)) {
    lazyComponentCache.set(loader, lazy(loader));
  }

  return lazyComponentCache.get(loader);
}

export function useProAdminComponent(collection, key) {
  const registry = useSyncExternalStore(subscribe, getSnapshot, () => null);

  return useMemo(() => {
    const loader = registry?.[collection]?.[key];
    return resolveLazyComponent(loader);
  }, [collection, key, registry]);
}

export function ProAdminRoute({ routeKey, feature, title, description }) {
  const Component = useProAdminComponent('routes', routeKey);
  const navigate = useNavigate();
  const location = useLocation();
  const cfg = window.cartlaneAdmin || {};

  if (Component) {
    return <Component />;
  }

  const installed = Boolean(cfg.isProInstalled);
  const lockDescription = installed
    ? __('CartLane Pro access needs attention. Manage Pro access to continue.', 'cartlane')
    : description;

  return (
    <PageShell className="cartlane-pro-route-placeholder">
      <PageHeader
        title={title}
        description={description}
      />
      <ProFeatureLock
        feature={feature}
        title={installed
          ? __('CartLane Pro admin assets are unavailable.', 'cartlane')
          : __('This workspace requires CartLane Pro.', 'cartlane')}
        description={lockDescription}
        actionLabel={installed ? __('Open license activation', 'cartlane') : __('Explore CartLane Pro', 'cartlane')}
        onAction={() => {
          if (installed && cfg.proLicenseUrl) {
            window.location.assign(cfg.proLicenseUrl);
            return;
          }

          navigate(buildUpgradePath(feature, `${location.pathname}${location.search}`));
        }}
      />
    </PageShell>
  );
}
