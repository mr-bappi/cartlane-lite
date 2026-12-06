const DASHBOARD_OVERVIEW_CACHE_PREFIX = 'cartlane-dashboard-overview-v1';
const DASHBOARD_OVERVIEW_CACHE_TTL_MS = 15 * 60 * 1000;

export function readDashboardOverviewCache(days) {
  const storage = dashboardStorage();
  if (!storage) return undefined;

  try {
    const raw = storage.getItem(dashboardOverviewCacheKey(days));
    if (!raw) return undefined;

    const cached = JSON.parse(raw);
    if (!isFreshDashboardCache(cached)) {
      storage.removeItem(dashboardOverviewCacheKey(days));
      return undefined;
    }

    return cached.data;
  } catch {
    return undefined;
  }
}

export function writeDashboardOverviewCache(days, data) {
  const storage = dashboardStorage();
  if (!storage || !isCacheableDashboardOverview(data)) return;

  try {
    storage.setItem(
      dashboardOverviewCacheKey(days),
      JSON.stringify({
        saved_at: Date.now(),
        data,
      }),
    );
  } catch {
    // Storage can be unavailable or full; dashboard data should still render.
  }
}

function dashboardOverviewCacheKey(days) {
  const siteKey = encodeURIComponent(String(window.cartlaneAdmin?.apiUrl || 'default'));
  return `${DASHBOARD_OVERVIEW_CACHE_PREFIX}:${siteKey}:${Number(days) || 7}`;
}

function dashboardStorage() {
  if (typeof window === 'undefined') return null;
  return window.localStorage || null;
}

function isFreshDashboardCache(cached) {
  if (!cached || typeof cached !== 'object') return false;
  if (!Number.isFinite(cached.saved_at)) return false;
  if (!isCacheableDashboardOverview(cached.data)) return false;
  return Date.now() - cached.saved_at <= DASHBOARD_OVERVIEW_CACHE_TTL_MS;
}

function isCacheableDashboardOverview(data) {
  return Boolean(
    data &&
    typeof data === 'object' &&
    data.period &&
    typeof data.period === 'object' &&
    Number.isFinite(Number(data.period.days))
  );
}
