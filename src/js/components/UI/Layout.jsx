import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { SAVE_BUTTON_ROUTES, getAdminPageForRoute, normalizeAppRoute } from '../../app/routes.js';
import { useAdminPageActions } from '../../app/adminActions.jsx';
import { cn } from '../../lib/utils.js';
import {
  Activity,
  RefreshCw,
  BarChart3,
  BellRing,
  BadgePercent,
  Check,
  CreditCard,
  FlaskConical,
  KeyRound,
  ChevronsLeftRight,
  ChevronsRightLeft,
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
import { normalizeAdminColorPreset } from '../../lib/adminTheme.js';
import { __ } from '../../lib/i18n.js';
import { useProAccess } from '../../lib/proAccess.js';

const cfg = window.cartlaneAdmin || {};

const navItems = [
  { path: '/', label: __('Dashboard', 'cartlane'), icon: LayoutDashboard, free: true },
  { path: '/analytics', label: __('Analytics', 'cartlane'), icon: BarChart3, free: true },
  { path: '/side-cart', label: __('Side Cart', 'cartlane'), icon: ShoppingCart, free: true },
  { path: '/checkout', label: __('Checkout', 'cartlane'), icon: CreditCard, free: true },
  { path: '/order-bumps', label: __('Order Bumps', 'cartlane'), icon: Package, free: true },
  { path: '/abandoned-cart', label: __('Abandoned Cart', 'cartlane'), icon: BellRing, free: true },
  { path: '/settings', label: __('Settings', 'cartlane'), icon: Settings, free: true },
  { path: '/integrations', label: __('Integrations', 'cartlane'), icon: PlugZap, free: true }
];

const proNavItems = [
  { path: '/funnels', label: __('Funnels', 'cartlane'), icon: Workflow, pro: true },
  { path: '/upsells', label: __('Upsells', 'cartlane'), icon: Sparkles, pro: true },
  { path: '/recommendations', label: __('Smart Offers', 'cartlane'), icon: PackagePlus, pro: true },
  { path: '/ab-tests', label: __('A/B Tests', 'cartlane'), icon: FlaskConical, pro: true },
  { path: '/pricing', label: __('Pricing', 'cartlane'), icon: BadgePercent, pro: true },
  { path: '/pro-license', label: __('License', 'cartlane'), icon: KeyRound }
];

const upgradeNavItem = {
  path: '/upgrade',
  label: __('Upgrade to Pro', 'cartlane'),
  icon: Rocket,
  upgrade: true
};

function CartLaneLogo() {
  return (
    <svg
      viewBox="0 0 400 269"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-8 w-12"
      fill="none"
    >
      <path d="M141.662 221.253C136.091 221.253 131.214 217.168 130.39 211.495C129.481 205.266 133.804 199.487 140.037 198.578L288.541 177.015C298.993 176.059 307.47 168.527 309.639 158.271L326.335 79.317C326.981 76.2465 325.654 74.0286 324.804 72.9841C323.954 71.9362 322.06 70.1794 318.916 70.1794L87.9711 71.8253C87.9415 71.8253 87.9158 71.8253 87.8863 71.8253C81.6238 71.8253 76.525 66.7768 76.4808 60.514C76.4363 54.2218 81.5056 49.0846 87.805 49.0368L318.831 47.3945C328.12 47.3945 336.724 51.4908 342.526 58.6357C348.322 65.7766 350.556 75.036 348.654 84.0298L331.962 162.984C327.739 182.975 311.276 197.686 290.947 199.683L143.325 221.135C142.764 221.212 142.209 221.253 141.662 221.253Z" fill="currentColor" />
      <path d="M141.71 221.258C137.036 221.258 132.654 218.368 130.977 213.722L75.6673 60.4306C73.1327 53.4115 66.4085 48.6913 58.9379 48.6913H11.4092C5.10969 48.6913 0 43.5911 0 37.2951C0 30.9992 5.10969 25.8989 11.4092 25.8989H58.9379C75.9962 25.8989 91.3438 36.6678 97.1335 52.6992L152.443 205.994C154.579 211.914 151.505 218.441 145.578 220.574C144.3 221.039 142.996 221.258 141.71 221.258Z" fill="currentColor" />
      <path d="M184.384 267.115C193.491 267.115 200.874 259.741 200.874 250.645C200.874 241.549 193.491 234.174 184.384 234.174C175.277 234.174 167.895 241.549 167.895 250.645C167.895 259.741 175.277 267.115 184.384 267.115Z" fill="currentColor" />
      <path d="M297.877 250.645C297.877 259.741 290.495 267.115 281.387 267.115C272.281 267.115 264.895 259.741 264.895 250.645C264.895 241.547 272.277 234.174 281.387 234.174C290.498 234.174 297.877 241.547 297.877 250.645Z" fill="currentColor" />
      <path d="M183.3 181.943C178.586 181.943 174.174 179.002 172.53 174.304C170.454 168.362 173.594 161.863 179.543 159.789C304.545 116.19 361.706 72.1662 373.518 45.5025C376.175 39.5053 376.633 34.4014 374.91 29.9249C373.341 27.5262 362.296 16.189 298.271 28.3011C259.071 35.7153 206.916 50.7835 151.411 70.7305C145.485 72.8525 138.945 69.7857 136.817 63.8662C134.685 57.943 137.759 51.4182 143.689 49.2852C200.296 28.9469 253.685 13.5393 294.031 5.91106C352.525 -5.15297 384.716 -0.761331 395.343 19.7283L395.712 20.5143C400.146 30.9361 399.687 42.7677 394.385 54.7286C376.312 95.523 300.746 141.658 187.069 181.308C185.816 181.736 184.549 181.943 183.3 181.943Z" fill="currentColor" />
      <path d="M78.5462 155.983C60.7525 155.983 50.1856 150.812 45.6856 140.39C31.7048 108.032 76.1483 82.6161 90.7535 74.2644C96.2215 71.1349 103.19 73.0281 106.323 78.4936C109.452 83.9557 107.557 90.9159 102.093 94.0453C86.7113 102.84 61.7131 119.332 66.5679 131.212C67.9571 132.279 91.2965 146.694 255.74 79.2318C261.567 76.8441 268.232 79.6192 270.626 85.4429C273.02 91.2627 270.238 97.9204 264.409 100.312C228.518 115.037 176.832 134.991 134.425 146.454C110.963 152.794 92.5233 155.983 78.5462 155.983Z" fill="currentColor" />
    </svg>
  );
}

export default function Layout({ children }) {
  const location = useLocation();
  const queryClient = useQueryClient();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('cartlane-sidebar-collapsed') === '1';
  });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { data: settings } = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });
  const { isPro } = useProAccess('pro');
  const visibleNavItems = isPro ? [...navItems, ...proNavItems] : navItems;
  const allNavItems = [...navItems, ...proNavItems, upgradeNavItem];
  const currentPath = normalizeAppRoute(location.pathname);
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
    window.localStorage.setItem('cartlane-sidebar-collapsed', isSidebarCollapsed ? '1' : '0');
  }, [isSidebarCollapsed]);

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

    return (
      <NavLink
        key={item.path}
        to={linkPath}
        end={linkPath === '/'}
        title={isSidebarCollapsed ? item.label : undefined}
        aria-label={isSidebarCollapsed ? item.label : undefined}
        onMouseDown={(event) => {
          if (event.button === 0) {
            event.preventDefault();
          }
        }}
        className={({ isActive }) =>
          cn(
            'cartlane-sidebar-link cartlane-theme-sidebar-link group relative flex h-11 min-w-0 items-center gap-2 overflow-hidden rounded-2xl border text-sm font-medium no-underline transition-all duration-150 ease-out',
            item.upgrade ? 'px-2.5' : 'pl-1.5 pr-2.5',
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
                <span className="cartlane-sidebar-label cartlane-type-body min-w-0 truncate whitespace-nowrap">{item.label}</span>
                <IconComp className="cartlane-sidebar-upgrade-icon ml-auto h-[17px] w-[17px] shrink-0 text-inherit" aria-hidden="true" />
              </>
            ) : (
              <>
                <span className={cn('cartlane-sidebar-link-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-150', isActive && 'is-active')}>
                  <IconComp className="h-[17px] w-[17px] text-inherit" />
                </span>
                <span className="cartlane-sidebar-label cartlane-type-body min-w-0 truncate whitespace-nowrap">{item.label}</span>
              </>
            )}
            {item.pro && !isPro && (
              <span className="cartlane-sidebar-pro-badge cartlane-type-code ml-auto rounded-md border px-1.5 py-0.5 uppercase">
                {__('Pro', 'cartlane')}
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };

  const SidebarNav = (
    <>
      <div className="cartlane-sidebar-header flex h-16 items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="cartlane-logo-mark flex h-10 w-10 shrink-0 items-center justify-center">
            <CartLaneLogo />
          </div>
          <div className="cartlane-sidebar-brand-text flex min-w-0 items-center gap-2">
            <p className="cartlane-sidebar-brand cartlane-type-label truncate">{__('CartLane', 'cartlane')}</p>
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

      <nav className="cartlane-sidebar-nav cartlane-scrollbar cartlane-scrollbar--slim flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-4">
        {visibleNavItems.filter(Boolean).map((item) => renderSidebarLink(item))}
      </nav>

      {!isPro && (
        <div className="cartlane-sidebar-footer px-3 py-4">
          {renderSidebarLink(upgradeNavItem)}
        </div>
      )}
    </>
  );

  return (
    <div
      className="cartlane-admin-theme cartlane-admin-shell sticky top-[46px] flex h-[calc(100vh-46px)] overflow-hidden md:top-8 md:h-[calc(100vh-32px)]"
      data-cartlane-preset={adminPreset}
    >
      {isMobileSidebarOpen && (
        <button
          type="button"
          className="cartlane-sidebar-overlay fixed inset-x-0 bottom-0 z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
          aria-label={__('Close navigation overlay', 'cartlane')}
        />
      )}

      <aside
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
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="cartlane-sidebar-desktop-toggle cartlane-admin-icon-button hidden h-9 w-9 items-center justify-center rounded-full transition lg:inline-flex"
          aria-label={isSidebarCollapsed ? __('Expand navigation', 'cartlane') : __('Collapse navigation', 'cartlane')}
          aria-expanded={!isSidebarCollapsed}
        >
          {isSidebarCollapsed ? <ChevronsLeftRight className="h-4 w-4" /> : <ChevronsRightLeft className="h-4 w-4" />}
        </button>
      </aside>

      <div className="flex h-full min-w-0 flex-1 flex-col">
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
            </div>
          </div>
        </header>

        <main className="cartlane-admin-main cartlane-scrollbar min-w-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
