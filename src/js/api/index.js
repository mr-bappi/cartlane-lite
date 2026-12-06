const BASE = window.cartlaneAdmin?.apiUrl || '/wp-json/cartlane/v1';
const NONCE = window.cartlaneAdmin?.nonce || '';

export async function request(method, endpoint, data = null) {
  const opts = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-WP-Nonce': NONCE,
    },
  };

  if (data && method !== 'GET') {
    opts.body = JSON.stringify(data);
  }

  const res = await fetch(`${BASE}${endpoint}`, opts);

  if (res.status === 204) {
    return null;
  }

  if (!res.ok) {
    const bodyText = await res.text();
    const json = parseJsonBody(bodyText, res);
    const envelopeError = json?.error || null;
    const wpErrorData = json?.data || {};
    const details = envelopeError?.details || wpErrorData || {};
    const paramMessages = details?.params && typeof details.params === 'object'
      ? Object.values(details.params).filter(Boolean)
      : [];
    const message =
      paramMessages[0] ||
      envelopeError?.message ||
      json?.message ||
      `HTTP ${res.status}`;
    const code = envelopeError?.code || json?.code || 'cartlane_http_error';
    const status = envelopeError?.status || wpErrorData?.status || res.status;

    const error = new Error(message);
    error.code = code;
    error.status = status;
    error.details = details;
    throw error;
  }

  const bodyText = await res.text();
  const json = parseJsonBody(bodyText, res);

  if (json?.success === true) {
    return json.data;
  }

  return json?.data ?? json;
}

function parseJsonBody(bodyText, res) {
  if (!bodyText) {
    return null;
  }

  try {
    return JSON.parse(bodyText);
  } catch (parseError) {
    if (!res.ok) {
      const error = new Error(`HTTP ${res.status}`);
      error.code = 'cartlane_invalid_json_response';
      error.status = res.status;
      error.details = { response: bodyText, parseError: parseError?.message || '' };
      throw error;
    }

    return bodyText;
  }
}

export function toStructuredQuery(params = {}) {
  const parts = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') {
      continue;
    }

    const queryValue = Array.isArray(value) || (typeof value === 'object' && value !== null)
      ? JSON.stringify(value)
      : String(value);

    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(queryValue)}`);
  }

  return parts.length ? `?${parts.join('&')}` : '';
}

export function toQuery(params = {}) {
  const parts = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') {
      continue;
    }

    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  }

  return parts.length ? `?${parts.join('&')}` : '';
}

export const api = {
  getSettings: () => request('GET', '/settings'),
  getFeatures: () => request('GET', '/features'),
  getOnboarding: () => request('GET', '/onboarding'),
  updateOnboarding: (data) => request('POST', '/onboarding', data),
  saveSettings: (data) => request('POST', '/settings', data),
  getIntegrations: () => request('GET', '/integrations'),
  searchProducts: (q) => request('GET', `/products/search${toQuery(typeof q === 'object' ? q : { q })}`),
  searchProductPage: (params = {}) => request('GET', `/products/search${toQuery({ ...params, mode: 'page' })}`),

  getOrders: (params = {}) => request('GET', `/orders${toQuery(params)}`),
  getOrder: (id) => request('GET', `/orders/${encodeURIComponent(String(id))}`),
  runOrderAction: (id, action) => request('POST', `/orders/${encodeURIComponent(String(id))}/actions`, { action }),

  getBumps: () => request('GET', '/bumps'),
  getBump: (id) => request('GET', `/bumps/${id}`),
  createBump: (data) => request('POST', '/bumps', data),
  updateBump: (id, data) => request('PUT', `/bumps/${id}`, data),
  deleteBump: (id) => request('DELETE', `/bumps/${id}`),


  getRecommendations: (params = {}) => request('GET', `/recommendations${toQuery(params)}`),
  getRecommendation: (id) => request('GET', `/recommendations/${id}`),
  createRecommendation: (data) => request('POST', '/recommendations', data),
  updateRecommendation: (id, data) => request('PUT', `/recommendations/${id}`, data),
  deleteRecommendation: (id) => request('DELETE', `/recommendations/${id}`),
  duplicateRecommendation: (id) => request('POST', `/recommendations/${id}/duplicate`),
  archiveRecommendation: (id) => request('POST', `/recommendations/${id}/archive`),
  previewRecommendation: (data) => request('POST', '/recommendations/preview', data),
  getRecommendationAnalytics: (days = 30) => request('GET', `/recommendations/analytics?days=${encodeURIComponent(days)}`),

  getPricingRules: (params = {}) => request('GET', `/pricing/rules${toQuery(params)}`),
  getPricingRule: (id) => request('GET', `/pricing/rules/${id}`),
  createPricingRule: (data) => request('POST', '/pricing/rules', data),
  updatePricingRule: (id, data) => request('PUT', `/pricing/rules/${id}`, data),
  deletePricingRule: (id) => request('DELETE', `/pricing/rules/${id}`),
  duplicatePricingRule: (id) => request('POST', `/pricing/rules/${id}/duplicate`),
  archivePricingRule: (id) => request('POST', `/pricing/rules/${id}/archive`),

  getFunnels: (params = {}) => request('GET', `/funnels${toQuery(params)}`),
  getFunnel: (id) => request('GET', `/funnels/${id}`),
  createFunnel: (data) => request('POST', '/funnels', data),
  updateFunnel: (id, data) => request('PUT', `/funnels/${id}`, data),
  deleteFunnel: (id) => request('DELETE', `/funnels/${id}`),
  duplicateFunnel: (id) => request('POST', `/funnels/${id}/duplicate`),
  archiveFunnel: (id) => request('POST', `/funnels/${id}/archive`),

  getOverview: (days = 7) => request('GET', `/analytics/overview?days=${days}`),
  getOverviewComparison: (days = 7) => request('GET', `/analytics/overview/comparison?days=${days}`),
  getDashboardOverview: (days = 7) => request('GET', `/dashboard/overview?days=${days}`),
  getRevenueRescueHealth: () => request('GET', '/revenue-rescue/health'),
  runRevenueRescueAction: (action) => request('POST', '/revenue-rescue/action', { action }),
  applyRevenueRescueAutopilot: () => request('POST', '/revenue-rescue/autopilot'),
  runRevenueRescueTest: (email = '') => request('POST', '/revenue-rescue/test', email ? { email } : {}),
  getRevenue: (days = 7) => request('GET', `/analytics/revenue?days=${days}`),
  getTimelinePreview: (days = 30) => request('GET', `/analytics/timeline?days=${days}`),
  getEvents: (days = 7) => request('GET', `/analytics/events${toQuery({ days })}`),
  getAnalyticsEvents: (params = {}) => request('GET', `/analytics/events${toQuery({ mode: 'list', ...params })}`),

  getAbandoned: (params = {}) => request('GET', `/abandoned${toQuery(params)}`),
  getAbandonedCart: (id) => request('GET', `/abandoned/${encodeURIComponent(String(id))}`),
  deleteAbandonedCart: (id) => request('DELETE', `/abandoned/${encodeURIComponent(String(id))}`),
  resendAbandonedEmail: (id, num = 0) => request('POST', `/abandoned/${encodeURIComponent(String(id))}/resend`, { email_number: num }),
  previewAbandonedEmail: (num) => request('POST', '/abandoned/preview-email', { email_number: num }),
  testEmail: (email, num) => request('POST', '/abandoned/test-email', { email, email_number: num }),

  getCart: () => request('GET', '/cart'),
};
