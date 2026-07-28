import { lazy, useMemo, useSyncExternalStore } from 'react';
import { PageHeader, PageShell, ProFeatureLock } from '../components/UI/index.jsx';
import { __ } from '../lib/i18n.js';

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
  const cfg = window.cartlaneAdmin || {};

  if (Component) {
    return <Component />;
  }

  const installed = Boolean(cfg.isProInstalled);
  const lockDescription = installed
    ? __('CartLane Pro is active, but its admin route bundle is unavailable. Rebuild or reactivate CartLane Pro.', 'cartlane')
    : description;

  return (
    <PageShell className="cartlane-pro-route-placeholder">
      <PageHeader
        eyebrow={__('CartLane Pro', 'cartlane')}
        title={title}
        description={description}
      />
      <ProFeatureLock
        feature={feature}
        title={installed
          ? __('CartLane Pro admin assets are unavailable.', 'cartlane')
          : __('This workspace requires CartLane Pro.', 'cartlane')}
        description={lockDescription}
      />
    </PageShell>
  );
}
