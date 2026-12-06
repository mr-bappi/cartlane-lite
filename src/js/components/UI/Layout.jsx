import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { SAVE_BUTTON_ROUTES, getAdminPageForRoute, normalizeAppRoute } from '../../app/routes.js';
import { useAdminPageActions } from '../../app/adminActions.jsx';
import { cn } from '../../lib/utils.js';
import {
  Activity,
  ArchiveRestore,
  RefreshCw,
  BarChart3,
  BadgePercent,
  Check,
  ClipboardList,
  CreditCard,
  FlaskConical,
  LayoutDashboard,
  Menu,
  PackagePlus,
  Settings,
  ShoppingCart,
  Sparkles,
  X,
  Package,
  PlugZap,
  Workflow,
  Rocket
} from 'lucide-react';
import { api } from '../../api/index.js';
import { normalizeAdminColorPreset, normalizeAdminFontPreset } from '../../lib/adminTheme.js';
import { __ } from '../../lib/i18n.js';
import { useProAccess } from '../../lib/proAccess.js';
import { Tooltip } from './tooltip.jsx';
import { StoreAccountMenu } from './StoreAccountMenu.jsx';

const cfg = window.cartlaneAdmin || {};

const navItems = [
  { path: '/', label: __('Dashboard', 'cartlane'), icon: LayoutDashboard, free: true, group: 'home' },
  { path: '/orders', label: __('Orders', 'cartlane'), icon: ClipboardList, free: true, group: 'home' },
  { path: '/abandoned-cart', label: __('Recovery', 'cartlane'), icon: ArchiveRestore, free: true, group: 'growth' },
  { path: '/order-bumps', label: __('Order Bumps', 'cartlane'), icon: Package, free: true, group: 'growth' },
  { path: '/recommendations', label: __('Smart Offers', 'cartlane'), icon: PackagePlus, free: true, group: 'growth' },
  { path: '/pricing', label: __('Pricing', 'cartlane'), icon: BadgePercent, free: true, group: 'growth' },
  { path: '/funnels', label: __('Funnels', 'cartlane'), icon: Workflow, free: true, group: 'growth' },
  { path: '/side-cart', label: __('Side Cart', 'cartlane'), icon: ShoppingCart, free: true, group: 'experience' },
  { path: '/checkout', label: __('Checkout', 'cartlane'), icon: CreditCard, free: true, group: 'experience' },
  { path: '/analytics', label: __('Analytics', 'cartlane'), icon: BarChart3, free: true, group: 'insights' }
];

const proNavItems = [
  { path: '/upsells', label: __('Upsells', 'cartlane'), icon: Sparkles, pro: true, group: 'growth' },
  { path: '/ab-tests', label: __('A/B Tests', 'cartlane'), icon: FlaskConical, pro: true, group: 'insights' }
];

const NAV_GROUPS = [
  { key: 'home', label: null },
  { key: 'growth', label: __('Revenue', 'cartlane') },
  { key: 'experience', label: __('Store', 'cartlane') },
  { key: 'insights', label: __('Insights', 'cartlane') },
];

const utilityNavItems = [
  { path: '/integrations', label: __('Integrations', 'cartlane'), icon: PlugZap, free: true },
  { path: '/settings', label: __('Settings', 'cartlane'), icon: Settings, free: true }
];

const upgradeNavItem = {
  path: '/upgrade',
  label: __('Upgrade to Pro', 'cartlane'),
  icon: Rocket,
  upgrade: true
};

const hiddenRouteItems = [
  { path: '/onboarding', label: __('Quick Setup', 'cartlane') }
];


const SIDEBAR_MOTION = Object.freeze({
  contentDuration: 300,
  toggleDuration: 300,
  easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
});

function CartLaneLogo() {
  return <ShoppingCart className="h-4 w-4" aria-hidden="true" strokeWidth={1.8} />;
}

const SIDEBAR_COLLAPSED_STORAGE_KEY = 'cartlane-sidebar-collapsed';

export function getStoredSidebarCollapsed() {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) === '1';
}

export function syncDocumentSidebarCollapsed(isCollapsed) {
  if (typeof document === 'undefined') return;
  if (isCollapsed) {
    document.documentElement.dataset.cartlaneSidebarCollapsed = 'true';
    return;
  }
  delete document.documentElement.dataset.cartlaneSidebarCollapsed;
}

export function bootstrapSidebarCollapseState() {
  const isCollapsed = getStoredSidebarCollapsed();
  syncDocumentSidebarCollapsed(isCollapsed);
  return isCollapsed;
}

export default function Layout({ children }) {
  const location = useLocation();
  const queryClient = useQueryClient();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(bootstrapSidebarCollapseState);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);
  const contentRef = useRef(null);
  const pendingSidebarGeometryRef = useRef(null);
  const sidebarAnimationsRef = useRef([]);
  const { data: settings } = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });
  const { isPro } = useProAccess('pro');
  const visibleFeatureNavItems = isPro ? [...navItems, ...proNavItems] : navItems;
  const visibleUtilityNavItems = utilityNavItems;
  const allNavItems = [...navItems, ...proNavItems, ...utilityNavItems, upgradeNavItem, ...hiddenRouteItems];
  const currentPath = normalizeAppRoute(location.pathname);
  const { data: sidebarOrders } = useQuery({
    queryKey: ['orders', 'list', 'sidebar'],
    queryFn: () => api.getOrders({ view: 'needs_action', page: 1, per_page: 1 }),
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    enabled: currentPath !== '/onboarding'
  });
  const ordersNeedsActionCount = Math.max(0, Number(sidebarOrders?.counts?.needs_action) || 0);
  const ordersNeedsActionLabel = ordersNeedsActionCount > 99 ? '99+' : String(ordersNeedsActionCount);
  const current = allNavItems.find((item) => {
    if (!item?.path) return false;
    if (item.path === '/') return currentPath === '/';
    return currentPath === item.path || currentPath.startsWith(`${item.path}/`);
  });
  const currentLabel = current?.label || __('Overview', 'cartlane');
  const breadcrumbChild = current?.path === '/' ? null : currentLabel;
  const [syncing, setSyncing] = useState(false);
  const { dirty, saving, saved, saveCurrentPage } = useAdminPageActions();
  const adminPreset = normalizeAdminColorPreset(
    settings?.cartlane_admin_color_preset || cfg.adminColorPreset
  );
  const adminFontPreset = normalizeAdminFontPreset(
    settings?.cartlane_admin_font_preset || cfg.adminFontPreset
  );

  const isOnboardingRoute = currentPath === '/onboarding';
  const isFunnelBuilderFocusRoute = Boolean(isPro && currentPath.startsWith('/funnels/'));
  const isReadOnlyIntegrations = currentPath === '/integrations' && !isPro;
  const shouldShowHeaderSaveButton = SAVE_BUTTON_ROUTES.has(currentPath) && !isReadOnlyIntegrations;
  const HeaderSyncIcon = isReadOnlyIntegrations ? RefreshCw : Activity;
  const headerSyncLabel = isReadOnlyIntegrations
    ? (syncing ? __('Refreshing…', 'cartlane') : __('Refresh status', 'cartlane'))
    : (syncing ? __('Syncing...', 'cartlane') : __('Sync', 'cartlane'));
  const isHeaderSaveDisabled = !dirty || saving;
  const isHeaderSavedState = !dirty && !saving;
  const headerSaveButtonClassName = cn(
    'cartlane-header-save-button cartlane-type-button inline-flex h-9 items-center gap-1.5 rounded-lg px-3 transition disabled:opacity-100',
    dirty || saving
      ? 'cartlane-theme-primary-button disabled:cursor-not-allowed'
      : 'cartlane-theme-chip border disabled:cursor-default'
  );
  let headerSaveLabel = __('Saved', 'cartlane');
  if (saving) {
    headerSaveLabel = __('Saving...', 'cartlane');
  } else if (!saved && dirty) {
    headerSaveLabel = __('Save', 'cartlane');
  }

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.cartlaneFontPreset = adminFontPreset;
  }, [adminFontPreset]);

  useEffect(() => {
    setIsMobileSidebarOpen(false);

    const mainEl = document.querySelector('.cartlane-admin-shell main');
    if (mainEl) {
      mainEl.scrollTop = 0;
      mainEl.scrollLeft = 0;
    }
  }, [currentPath]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const targetPage = getAdminPageForRoute(currentPath);
    const url = new window.URL(window.location.href);

    if (url.searchParams.get('page') === targetPage) {
      return;
    }

    url.searchParams.set('page', targetPage);
    window.history.replaceState(window.history.state, '', url.toString());
  }, [currentPath]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    syncDocumentSidebarCollapsed(isSidebarCollapsed);
    window.localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, isSidebarCollapsed ? '1' : '0');
  }, [isSidebarCollapsed]);

  const cancelSidebarAnimations = useCallback(() => {
    sidebarAnimationsRef.current.forEach((animation) => animation?.cancel?.());
    sidebarAnimationsRef.current = [];
  }, []);

  const canAnimateSidebar = useCallback(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    if (!window.matchMedia('(min-width: 1024px)').matches) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return typeof contentRef.current?.animate === 'function';
  }, []);

  const captureSidebarGeometry = useCallback(() => {
    const sidebar = sidebarRef.current;
    const content = contentRef.current;
    if (!sidebar || !content) return null;

    const toggle = sidebar.querySelector('.cartlane-sidebar-edge-toggle');

    return {
      contentLeft: content.getBoundingClientRect().left,
      toggleLeft: toggle?.getBoundingClientRect().left ?? null
    };
  }, []);

  const handleSidebarToggle = useCallback(() => {
    cancelSidebarAnimations();
    pendingSidebarGeometryRef.current = canAnimateSidebar() ? captureSidebarGeometry() : null;
    setIsSidebarCollapsed((collapsed) => {
      const nextCollapsed = !collapsed;
      syncDocumentSidebarCollapsed(nextCollapsed);
      return nextCollapsed;
    });
  }, [canAnimateSidebar, cancelSidebarAnimations, captureSidebarGeometry]);

  useLayoutEffect(() => {
    const geometry = pendingSidebarGeometryRef.current;
    pendingSidebarGeometryRef.current = null;
    if (!geometry || !canAnimateSidebar()) return;

    const content = contentRef.current;
    const sidebar = sidebarRef.current;
    const animations = [];

    if (content && typeof content.animate === 'function') {
      const nextLeft = content.getBoundingClientRect().left;
      const deltaX = geometry.contentLeft - nextLeft;

      if (Math.abs(deltaX) > 0.5) {
        animations.push(content.animate(
          [
            { transform: `translateX(${deltaX}px)` },
            { transform: 'translateX(0)' }
          ],
          {
            duration: SIDEBAR_MOTION.contentDuration,
            easing: SIDEBAR_MOTION.easing
          }
        ));
      }
    }

    const toggle = sidebar?.querySelector('.cartlane-sidebar-edge-toggle');
    if (toggle && geometry.toggleLeft !== null && typeof toggle.animate === 'function') {
      const nextLeft = toggle.getBoundingClientRect().left;
      const deltaX = geometry.toggleLeft - nextLeft;

      if (Math.abs(deltaX) > 0.5) {
        animations.push(toggle.animate(
          [
            { transform: `translateX(${deltaX}px) translateY(-50%)` },
            { transform: 'translateX(0) translateY(-50%)' }
          ],
          {
            duration: SIDEBAR_MOTION.toggleDuration,
            easing: SIDEBAR_MOTION.easing
          }
        ));
      }
    }

    sidebarAnimationsRef.current = animations;
  }, [canAnimateSidebar, cancelSidebarAnimations, isSidebarCollapsed]);

  useEffect(() => () => {
    cancelSidebarAnimations();
  }, [cancelSidebarAnimations]);

  useEffect(() => {
    if (!isMobileSidebarOpen || typeof window === 'undefined') return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileSidebarOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileSidebarOpen]);

  async function handleHeaderSync() {
    setSyncing(true);

    try {
      if (isReadOnlyIntegrations) {
        await queryClient.refetchQueries({ queryKey: ['integrations'], type: 'active' });
        return;
      }

      await queryClient.invalidateQueries();
      await queryClient.refetchQueries({ type: 'active' });
    } finally {
      setSyncing(false);
    }
  }

  const renderSidebarLink = (item, extraClassName = '') => {
    const IconComp = item.icon;
    const linkPath = item.path;

    const link = (
      <NavLink
        to={linkPath}
        end={linkPath === '/'}
        aria-label={isSidebarCollapsed ? item.label : undefined}
        onMouseDown={(event) => {
          if (event.button === 0) {
            event.preventDefault();
          }
        }}
        className={({ isActive }) =>
          cn(
            'cartlane-sidebar-link cartlane-theme-sidebar-link group relative flex h-10 min-w-0 items-center gap-2.5 overflow-hidden rounded-lg border text-sm font-medium no-underline transition-colors duration-200 ease-out',
            item.upgrade ? 'px-2.5' : 'px-2',
            isActive && 'is-active',
            item.upgrade && 'is-upgrade',
            extraClassName
          )
        }
      >
        {({ isActive }) => (
          <>
            {item.upgrade ? (
              <>
                <span className="cartlane-sidebar-label cartlane-type-navigation min-w-0 truncate whitespace-nowrap">{item.label}</span>
                <IconComp className="cartlane-sidebar-upgrade-icon ml-auto h-[17px] w-[17px] shrink-0 text-inherit" aria-hidden="true" />
              </>
            ) : (
              <>
                <span className={cn('cartlane-sidebar-link-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200', isActive && 'is-active')}>
                  <IconComp className="h-4 w-4 text-inherit" aria-hidden="true" />
                </span>
                <span className="cartlane-sidebar-label cartlane-type-navigation min-w-0 truncate whitespace-nowrap">{item.label}</span>
              </>
            )}
            {item.path === '/orders' && ordersNeedsActionCount > 0 ? (
              <span
                className="cartlane-sidebar-count-badge cartlane-type-meta-xs"
                aria-label={`${ordersNeedsActionCount} ${__('orders need action', 'cartlane')}`}
              >
                {ordersNeedsActionLabel}
              </span>
            ) : null}
            {item.pro && !isPro && (
              <span className="cartlane-sidebar-pro-badge cartlane-type-code ml-auto rounded-md border px-1.5 py-0.5 uppercase">
                {__('Pro', 'cartlane')}
              </span>
            )}
          </>
        )}
      </NavLink>
    );

    if (!isSidebarCollapsed) {
      return (
        <span key={item.path} className="cartlane-sidebar-tooltip-wrap">
          {link}
        </span>
      );
    }

    return (
      <Tooltip
        key={item.path}
        className="cartlane-sidebar-tooltip-wrap"
        contentClassName="cartlane-sidebar-tooltip-content"
        label={item.label}
        placement="right"
        portal
      >
        {link}
      </Tooltip>
    );
  };

  if (isOnboardingRoute) {
    return (
      <div
        className="cartlane-admin-theme cartlane-admin-shell cartlane-admin-shell--onboarding sticky top-0 flex h-screen overflow-hidden"
        data-cartlane-preset={adminPreset}
        data-cartlane-font-preset={adminFontPreset}
      >
        <main className="cartlane-admin-main cartlane-onboarding-admin-main min-h-0 min-w-0 flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    );
  }

  const SidebarNav = (
    <>
      <div className="cartlane-sidebar-header flex h-16 shrink-0 items-center justify-between gap-2 px-3">
        <div className="cartlane-sidebar-brand-wrap flex min-w-0 items-center gap-2.5">
          <div className="cartlane-logo-mark flex h-9 w-9 shrink-0 items-center justify-center">
            <CartLaneLogo />
          </div>
          <div className="cartlane-sidebar-brand-text flex min-w-0 items-center gap-2">
            <p className="cartlane-sidebar-brand cartlane-type-label truncate">{__('CartLane', 'cartlane')}</p>
            {isPro ? (
              <span
                className="cartlane-sidebar-brand-pro-badge cartlane-type-label"
                aria-label={__('CartLane Pro active', 'cartlane')}
              >
                {__('Pro', 'cartlane')}
              </span>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(false)}
          className="cartlane-sidebar-mobile-close cartlane-admin-icon-button inline-flex h-9 w-9 items-center justify-center rounded-xl transition lg:hidden"
          aria-label={__('Close navigation', 'cartlane')}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="cartlane-sidebar-nav cartlane-scrollbar cartlane-scrollbar--slim flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-3">
        {NAV_GROUPS.map((group) => {
          const groupItems = visibleFeatureNavItems.filter((item) => item.group === group.key);
          if (!groupItems.length) return null;
          return (
            <div className="cartlane-sidebar-nav-group" key={group.key}>
              {group.label && (
                <span className="cartlane-sidebar-nav-group__label cartlane-type-meta-xs">{isSidebarCollapsed ? null : group.label}</span>
              )}
              <div className="cartlane-sidebar-nav-group__items">
                {groupItems.map((item) => renderSidebarLink(item))}
              </div>
            </div>
          );
        })}
        <div className="cartlane-sidebar-nav-group cartlane-sidebar-nav-group--utility">
          <span className="cartlane-sidebar-nav-group__label cartlane-type-meta-xs">{isSidebarCollapsed ? null : __('Workspace', 'cartlane')}</span>
          <div className="cartlane-sidebar-nav-group__items">
            {visibleUtilityNavItems.map((item) => renderSidebarLink(item))}
          </div>
        </div>
      </nav>

      {!isPro ? (
        <div className="cartlane-sidebar-footer shrink-0 px-4 py-3">
          {renderSidebarLink(upgradeNavItem)}
        </div>
      ) : null}
    </>
  );

  return (
    <div
      className="cartlane-admin-theme cartlane-admin-shell sticky top-[46px] flex h-[calc(100vh-46px)] overflow-hidden md:top-8 md:h-[calc(100vh-32px)]"
      data-cartlane-preset={adminPreset}
      data-cartlane-font-preset={adminFontPreset}
    >
      {!isFunnelBuilderFocusRoute && isMobileSidebarOpen && (
        <button
          type="button"
          className="cartlane-sidebar-overlay fixed inset-x-0 bottom-0 z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
          aria-label={__('Close navigation overlay', 'cartlane')}
        />
      )}

      {!isFunnelBuilderFocusRoute ? (
      <aside
        ref={sidebarRef}
        id="cartlane-navigation-sidebar"
        className={cn(
          'cartlane-app-sidebar fixed bottom-0 top-[46px] z-50 flex w-[min(20rem,calc(100vw-3rem))] shrink-0 flex-col backdrop-blur transition-transform duration-200 ease-out md:top-8 lg:static lg:z-auto lg:h-full lg:translate-x-0',
          isMobileSidebarOpen && 'is-mobile-open',
          isSidebarCollapsed && 'is-collapsed lg:w-20',
          !isSidebarCollapsed && 'lg:w-64'
        )}
      >
        {SidebarNav}
        <button
          type="button"
          onClick={handleSidebarToggle}
          className="cartlane-sidebar-edge-toggle"
          aria-label={isSidebarCollapsed ? __('Expand navigation', 'cartlane') : __('Collapse navigation', 'cartlane')}
          aria-controls="cartlane-navigation-sidebar"
          aria-expanded={!isSidebarCollapsed}
        >
          <span className="sr-only">
            {isSidebarCollapsed ? __('Expand navigation', 'cartlane') : __('Collapse navigation', 'cartlane')}
          </span>
        </button>
      </aside>
      ) : null}

      <div ref={contentRef} className="cartlane-admin-content flex h-full min-w-0 flex-1 flex-col">
        {!isFunnelBuilderFocusRoute ? (
        <header className="cartlane-admin-header z-30 shrink-0">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-5 lg:px-7">
            <div className="cartlane-admin-header-leading flex min-w-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(true)}
                className="cartlane-mobile-menu-button cartlane-admin-icon-button inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition lg:hidden"
                aria-label={__('Open navigation', 'cartlane')}
                aria-expanded={isMobileSidebarOpen}
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <div className="cartlane-admin-breadcrumb cartlane-type-button flex items-center gap-2">
                  <span>{__('Dashboard', 'cartlane')}</span>
                  {breadcrumbChild && (
                    <>
                      <span className="cartlane-admin-breadcrumb-separator">/</span>
                      <span className="cartlane-admin-breadcrumb-current truncate">{breadcrumbChild}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {!isOnboardingRoute && (
                <button
                  type="button"
                  onClick={handleHeaderSync}
                  disabled={syncing}
                  aria-busy={syncing}
                  className="cartlane-theme-outline-button cartlane-type-button inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 disabled:cursor-wait disabled:opacity-70"
                >
                  <HeaderSyncIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {headerSyncLabel}
                </button>
              )}
              {shouldShowHeaderSaveButton && (
                <button
                  type="button"
                  onClick={saveCurrentPage}
                  disabled={isHeaderSaveDisabled}
                  className={headerSaveButtonClassName}
                >
                  {isHeaderSavedState ? <Check className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                  {headerSaveLabel}
                </button>
              )}
              <StoreAccountMenu config={cfg} />
            </div>
          </div>
        </header>
        ) : null}

        <main
          className={cn(
            'cartlane-admin-main cartlane-scrollbar min-w-0 flex-1 overflow-y-auto',
            isFunnelBuilderFocusRoute && 'is-funnel-builder-route'
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
