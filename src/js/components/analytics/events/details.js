import { __ } from '../../../lib/i18n.js';
import { formatDate, formatMoney, sprintfSafe } from '../shared/utils.js';

export const TOP_LEVEL_KEYS = new Set(['id', 'event_type', 'funnel_id', 'order_id', 'session_id', 'user_id', 'revenue', 'meta', 'created_at']);

const META_LABELS = {
  bump_id: __("Bump ID", "cartlane"),
  campaign_id: __("Campaign ID", "cartlane"),
  cart_id: __("Cart ID", "cartlane"),
  change_type: __("Change type", "cartlane"),
  coupon_code: __("Coupon code", "cartlane"),
  currency: __("Currency", "cartlane"),
  dimension: __("Configuration area", "cartlane"),
  email_number: __("Email number", "cartlane"),
  entity_id: __("Entity ID", "cartlane"),
  entity_status: __("Entity status", "cartlane"),
  funnel_id: __("Funnel ID", "cartlane"),
  offer_id: __("Offer ID", "cartlane"),
  order_id: __("Order ID", "cartlane"),
  placement: __("Placement", "cartlane"),
  product_id: __("Product ID", "cartlane"),
  product_name: __("Product", "cartlane"),
  quantity: __("Quantity", "cartlane"),
  recommendation_id: __("Recommendation ID", "cartlane"),
  revenue: __("Metadata revenue", "cartlane"),
  source: __("Source", "cartlane"),
  step_id: __("Step ID", "cartlane"),
  step_type: __("Step type", "cartlane"),
  upsell_id: __("Upsell ID", "cartlane"),
  variation_id: __("Variation ID", "cartlane")
};

export function eventMetadata(event) {
  if (!event?.meta) return {};
  if (typeof event.meta === 'object' && !Array.isArray(event.meta)) return event.meta;

  try {
    const parsed = JSON.parse(String(event.meta));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : { value: parsed };
  } catch {
    return { raw_meta: String(event.meta) };
  }
}

export function eventReference(event, metadata) {
  if (event?.event_type === 'configuration_changed') {
    if (hasIdentifier(metadata.entity_id)) {
      return { label: __("Configuration reference", "cartlane"), value: `#${metadata.entity_id}` };
    }
    return { label: __("Change reference", "cartlane"), value: event?.id ? `#${event.id}` : '-' };
  }

  const references = [
    [event?.order_id || metadata.order_id, __("Order reference", "cartlane"), '#'],
    [metadata.bump_id, __("Bump reference", "cartlane"), '#'],
    [metadata.upsell_id || metadata.offer_id, __("Upsell reference", "cartlane"), '#'],
    [metadata.recommendation_id || metadata.campaign_id, __("Campaign reference", "cartlane"), '#'],
    [event?.funnel_id || metadata.funnel_id, __("Funnel reference", "cartlane"), '#'],
    [metadata.product_id, __("Product reference", "cartlane"), '#'],
    [event?.session_id, __("Session reference", "cartlane"), '']
  ];

  const match = references.find(([value]) => hasIdentifier(value));
  if (match) return { label: match[1], value: `${match[2]}${match[0]}` };
  return { label: __("Event reference", "cartlane"), value: event?.id ? `#${event.id}` : '-' };
}

export function eventContextRows(event, config, metadata = {}) {
  if (event?.event_type === 'configuration_changed') {
    return configurationContextRows(event, config, metadata);
  }

  const rows = [
    [event?.order_id, row('order_id', __("Order reference", "cartlane"), event?.order_id ? `#${event.order_id}` : null, false, 'primary')],
    [true, row('revenue', __("Revenue", "cartlane"), formatMoney(event?.revenue), false, 'primary')],
    [config.source, row('source_module', __("Source module", "cartlane"), config.source, false, 'primary')],
    [event?.created_at, row('recorded_at', __("Recorded at", "cartlane"), formatDate(event?.created_at), false, 'primary')],
    [event?.id, row('event_id', __("Event ID", "cartlane"), event?.id, false, 'supporting')],
    [event?.user_id, row('user_id', __("User ID", "cartlane"), event?.user_id ? `#${event.user_id}` : null, false, 'supporting')],
    [event?.session_id, row('session_id', __("Session ID", "cartlane"), event?.session_id, true, 'technical')]
  ];

  return rows.reduce((items, [value, item]) => {
    if (hasValue(value)) items.push(item);
    return items;
  }, []);
}

export function eventMetadataRows(event, metadata) {
  const duplicateValues = new Map([
    ['order_id', event?.order_id],
    ['funnel_id', event?.funnel_id],
    ['revenue', Number(event?.revenue || 0)]
  ]);

  return Object.entries(metadata).reduce((rows, [key, value]) => {
    if (hasValue(value) && !sameValue(value, duplicateValues.get(key))) {
      rows.push(row(key, metadataLabel(key), displayValue(value), isLongValue(value)));
    }
    return rows;
  }, []);
}

export function eventValueLabel(event) {
  if (event?.event_type === 'configuration_changed') return __("Configuration change", "cartlane");
  return Number(event?.revenue || 0) > 0 ? __("Attributed revenue", "cartlane") : __("Event value", "cartlane");
}

export function eventValue(event, metadata) {
  if (event?.event_type === 'configuration_changed') {
    return humanizeValue(metadata.change_type || __("Recorded", "cartlane"));
  }
  if (Number(event?.revenue || 0) > 0) return formatMoney(event.revenue);
  if (hasValue(metadata.quantity)) return metadata.quantity;
  return formatMoney(0);
}

export function eventTableValue(event) {
  return Number(event?.revenue || 0) > 0 ? formatMoney(event.revenue) : '—';
}

export function isOperationalEventType(eventType) {
  const type = String(eventType || '');
  return type === 'configuration_changed'
    || type.startsWith('plugin_')
    || type.startsWith('revenue_opportunity_');
}

export function eventJourneyLabel(event, context) {
  const journey = context?.journey?.summary || {};
  if (journey.available) {
    if (journey.completed) return __("Completed", "cartlane");
    const count = Number(journey.total_events || journey.visible_events || 0);
    return count > 0 ? sprintfSafe(
      /* translators: %s is the number of events in the resolved customer journey. */
      __("%s events", "cartlane"),
      count.toLocaleString()
    ) : __("In progress", "cartlane");
  }

  if (hasIdentifier(event?.session_id)) return __("Session linked", "cartlane");
  if (hasIdentifier(event?.order_id)) return __("Order linked", "cartlane");
  if (hasIdentifier(event?.user_id)) return __("Customer linked", "cartlane");
  return __("Standalone event", "cartlane");
}

export function getRelatedRecord(event, metadata, config) {
  const orderId = Number(event?.order_id || metadata.order_id || 0);
  if (orderId > 0) {
    return { label: __("Open order", "cartlane"), url: wpAdminEditUrl(orderId) };
  }

  const productId = Number(metadata.product_id || metadata.variation_id || 0);
  if (productId > 0) {
    return { label: __("Open product", "cartlane"), url: wpAdminEditUrl(productId) };
  }

  const routes = {
    order_bump: metadata.bump_id ? `/order-bumps/${metadata.bump_id}` : '/order-bumps',
    recommendations: '/recommendations',
    funnels: event?.funnel_id || metadata.funnel_id ? `/funnels/${event?.funnel_id || metadata.funnel_id}` : '/funnels',
    upsells: '/upsells',
    recovery: '/abandoned-cart',
    checkout: '/checkout'
  };
  const route = routes[config.moduleKey];
  return route ? { label: __("Open module", "cartlane"), url: cartlaneRouteUrl(route) } : null;
}

export function openRelatedRecord(record) {
  if (!record?.url || typeof window === 'undefined') return;
  window.location.assign(record.url);
}

export function classNameKey(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(?:^-|-$)/g, '');
}

function metadataLabel(key) {
  if (META_LABELS[key]) return META_LABELS[key];
  return humanizeValue(key);
}

function configurationContextRows(event, config, metadata) {
  const rows = [
    [metadata.dimension, row('dimension', __("Configuration area", "cartlane"), humanizeValue(metadata.dimension), false, 'primary')],
    [metadata.change_type, row('change_type', __("Change type", "cartlane"), humanizeValue(metadata.change_type), false, 'primary')],
    [metadata.source, row('change_source', __("Change source", "cartlane"), humanizeValue(metadata.source), false, 'primary')],
    [config.source, row('source_module', __("Source module", "cartlane"), config.source, false, 'supporting')],
    [metadata.entity_id, row('entity_id', __("Entity ID", "cartlane"), metadata.entity_id ? `#${metadata.entity_id}` : null, false, 'supporting')],
    [metadata.entity_status, row('entity_status', __("Entity status", "cartlane"), humanizeValue(metadata.entity_status), false, 'supporting')],
    [event?.created_at, row('recorded_at', __("Recorded at", "cartlane"), formatDate(event?.created_at), false, 'supporting')],
    [event?.id, row('event_id', __("Event ID", "cartlane"), event?.id, false, 'supporting')],
    [event?.user_id, row('user_id', __("User ID", "cartlane"), event?.user_id ? `#${event.user_id}` : null, false, 'supporting')],
    [event?.session_id, row('session_id', __("Session ID", "cartlane"), event?.session_id, true, 'technical')]
  ];

  return rows.reduce((items, [value, item]) => {
    if (hasValue(value)) items.push(item);
    return items;
  }, []);
}

function humanizeValue(value) {
  return String(value || '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function row(key, label, value, isLong = false, priority = '') {
  return { key, label, value: displayValue(value), isLong, priority, title: isLong ? displayValue(value) : '' };
}

function displayValue(value) {
  if (value === null || value === undefined || value === '') return '-';
  if (typeof value === 'boolean') return value ? __("Yes", "cartlane") : __("No", "cartlane");
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

function isLongValue(value) {
  return typeof value === 'object' || String(value ?? '').length > 32;
}

function hasValue(value) {
  return value !== null && value !== undefined && value !== '';
}

function hasIdentifier(value) {
  return hasValue(value) && Number(value) !== 0;
}

function sameValue(left, right) {
  if (!hasValue(right)) return false;
  return String(left) === String(right);
}

function wpAdminEditUrl(id) {
  const adminUrl = window.cartlaneAdmin?.adminUrl || `${window.location.origin}/wp-admin/admin.php`;
  return adminUrl.replace(/admin\.php(?:\?.*)?$/, `post.php?post=${encodeURIComponent(String(id))}&action=edit`);
}

function cartlaneRouteUrl(route) {
  const url = new window.URL(window.location.href);
  url.hash = `#${route}`;
  return url.toString();
}
