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
  saveSettings: (data) => request('POST', '/settings', data),
  getIntegrations: () => request('GET', '/integrations'),
  searchProducts: (q) => request('GET', `/products/search?q=${encodeURIComponent(q)}`),

  getBumps: () => request('GET', '/bumps'),
  getBump: (id) => request('GET', `/bumps/${id}`),
  createBump: (data) => request('POST', '/bumps', data),
  updateBump: (id, data) => request('PUT', `/bumps/${id}`, data),
  deleteBump: (id) => request('DELETE', `/bumps/${id}`),

  getOverview: (days = 7) => request('GET', `/analytics/overview?days=${days}`),
  getDashboardOverview: (days = 7) => request('GET', `/dashboard/overview?days=${days}`),
  getRevenueIntelligence: (days = 7, segment = '') => request('GET', `/analytics/intelligence${toQuery({ days, segment })}`),
  getOfferPerformance: (days = 30) => request('GET', `/analytics/offer-performance${toQuery({ days })}`),
  getRevenueForecast: (params = {}) => request(
    'GET',
    `/analytics/forecast${toQuery({
      days: 30,
      checkout_conversion_points: 0,
      order_bump_acceptance_points: 0,
      recovery_rate_points: 0,
      aov_percent: 0,
      offer_coverage_percent: 0,
      combine: false,
      ...params
    })}`
  ),
  getStoreTimeline: (params = {}) => request('GET', `/analytics/timeline${toQuery({ days: 30, page: 1, per_page: 5, category: 'all', ...params })}`),
  getCustomerSegments: (days = 30, segment = '') => request('GET', `/analytics/segments${toQuery({ days, segment })}`),
  recordRevenueOpportunityTelemetry: (id, event, days = 7) => request(
    'POST',
    `/analytics/opportunities/${encodeURIComponent(String(id))}/telemetry`,
    { event, days }
  ),
  getRevenueOpportunityHistory: (params = {}) => request(
    'GET',
    `/analytics/opportunities/history${toQuery(params)}`
  ),
  updateRevenueOpportunityLifecycle: (id, data) => request(
    'POST',
    `/analytics/opportunities/${encodeURIComponent(String(id))}/lifecycle`,
    data
  ),
  getRevenue: (days = 7) => request('GET', `/analytics/revenue?days=${days}`),
  getEvents: (days = 7, segment = '') => request('GET', `/analytics/events${toQuery({ days, segment })}`),
  getAnalyticsEvents: (params = {}) => request('GET', `/analytics/events${toQuery({ mode: 'list', ...params })}`),
  getAnalyticsEventContext: (id) => request('GET', `/analytics/events/${encodeURIComponent(String(id))}/context`),

  getAbandoned: (params = {}) => request('GET', `/abandoned${toQuery(params)}`),
  getAbandonedCart: (id) => request('GET', `/abandoned/${encodeURIComponent(String(id))}`),
  deleteAbandonedCart: (id) => request('DELETE', `/abandoned/${encodeURIComponent(String(id))}`),
  resendAbandonedEmail: (id, num = 0) => request('POST', `/abandoned/${encodeURIComponent(String(id))}/resend`, { email_number: num }),
  previewAbandonedEmail: (num) => request('POST', '/abandoned/preview-email', { email_number: num }),
  testEmail: (email, num) => request('POST', '/abandoned/test-email', { email, email_number: num }),

  getCart: () => request('GET', '/cart'),
  getProLicense: () => request('GET', '/pro/license'),
};
