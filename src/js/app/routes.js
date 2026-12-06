export const ADMIN_PAGE_ROUTE_MAP = {
  cartlane: '/',
  'cartlane-orders': '/orders',
  'cartlane-side-cart': '/side-cart',
  'cartlane-checkout': '/checkout',
  'cartlane-order-bumps': '/order-bumps',
  'cartlane-abandoned-cart': '/abandoned-cart',
  'cartlane-analytics': '/analytics',
  'cartlane-settings': '/settings',
  'cartlane-integrations': '/integrations',
  'cartlane-onboarding': '/onboarding',
  'cartlane-funnels': '/funnels',
  'cartlane-upsells': '/upsells',
  'cartlane-recommendations': '/recommendations',
  'cartlane-ab-tests': '/ab-tests',
  'cartlane-pricing': '/pricing',
  'cartlane-upgrade': '/upgrade',
};

export const ROUTE_ADMIN_PAGE_MAP = Object.entries(ADMIN_PAGE_ROUTE_MAP).reduce((map, [page, route]) => {
  map[normalizeAppRoute(route)] = page;
  return map;
}, {});

const ROUTE_PREFIXES = Object.keys(ROUTE_ADMIN_PAGE_MAP).
filter((route) => route !== '/').
sort((left, right) => right.length - left.length);

export const SAVE_BUTTON_ROUTES = new Set([
  '/settings',
  '/integrations',
  '/checkout',
  '/abandoned-cart',
  '/side-cart',
  '/order-bumps',
]);

export function normalizeAppRoute(route) {
  if (!route || route === '#') {
    return '/';
  }

  const nextRoute = route.startsWith('#') ? route.slice(1) : route;
  const cleanRoute = nextRoute.startsWith('/') ? nextRoute : `/${nextRoute}`;
  let routeEnd = cleanRoute.length;

  while (routeEnd > 1 && cleanRoute[routeEnd - 1] === '/') {
    routeEnd -= 1;
  }

  const normalizedRoute = cleanRoute.slice(0, routeEnd);
  return normalizedRoute === '/dashboard' ? '/' : normalizedRoute;
}

export function getAdminPageForRoute(route) {
  const normalizedRoute = normalizeAppRoute(route);
  const exactMatch = ROUTE_ADMIN_PAGE_MAP[normalizedRoute];

  if (exactMatch) {
    return exactMatch;
  }

  const prefixMatch = ROUTE_PREFIXES.find((prefix) => normalizedRoute.startsWith(`${prefix}/`));

  if (prefixMatch) {
    return ROUTE_ADMIN_PAGE_MAP[prefixMatch];
  }

  return 'cartlane';
}

export function setWindowAppRoute(route) {
  if (typeof window === 'undefined') {
    return;
  }

  window.location.hash = `#${normalizeAppRoute(route)}`;
}
