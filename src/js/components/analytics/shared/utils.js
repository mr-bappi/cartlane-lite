import { __ } from "../../../lib/i18n.js";
import { groupIntegerDigits } from "../../../lib/numberFormat.js";

const cfg = typeof window !== 'undefined' ? window.cartlaneAdmin || {} : {};
const currency = resolveCurrency(cfg.currency);
const numberFormatter = new Intl.NumberFormat();

export function formatMoney(value, overrideCurrency = null) {
  const activeCurrency = overrideCurrency ? resolveCurrency(overrideCurrency) : currency;
  if (value === null || value === undefined || value === '') return applyCurrencyPosition('0', activeCurrency);
  const n = Number(value);
  if (!Number.isFinite(n)) return applyCurrencyPosition('0', activeCurrency);
  return applyCurrencyPosition(formatAmount(n, activeCurrency), activeCurrency);
}

export function formatPercent(value) {
  const n = Number(value || 0);
  return `${Number.isFinite(n) ? n.toFixed(1).replace(/\.0$/, '') : '0'}%`;
}

export function checkoutCohortPresentation(overview = {}) {
  const status = String(overview?.conversion_status || 'collecting');
  const sessions = Number(overview?.matched_sessions ?? overview?.checkout_sessions ?? overview?.checkout_views ?? 0);
  const orders = Number(overview?.matched_orders ?? 0);
  const unmatchedOrders = Number(overview?.unmatched_orders ?? 0);
  const incomplete = status === 'incomplete';

  return {
    status,
    incomplete,
    sessions,
    orders,
    unmatchedOrders,
    value: incomplete ? __('Tracking incomplete', 'cartlane') : formatPercent(overview?.conversion_rate),
    sub: incomplete
      ? __('Verified checkout cohort only', 'cartlane')
      : sprintfSafe(
        /* translators: 1: verified order count, 2: verified checkout session count. */
        __('%1$s verified orders from %2$s checkout sessions', 'cartlane'),
        formatInt(orders),
        formatInt(sessions)
      ),
    details: incomplete
      ? [
        sprintfSafe(
          /* translators: %s is the number of verified checkout sessions. */
          __('Verified checkout sessions: %s', 'cartlane'),
          formatInt(sessions)
        ),
        sprintfSafe(
          /* translators: %s is the number of verified completed orders. */
          __('Verified completed orders: %s', 'cartlane'),
          formatInt(orders)
        )
      ]
      : [],
    notice: incomplete && unmatchedOrders > 0
      ? sprintfSafe(
        /* translators: %s is the number of completed orders without a tracked checkout session. */
        __('%s completed orders could not be matched to a tracked checkout session.', 'cartlane'),
        formatInt(unmatchedOrders)
      )
      : '',
    progress: incomplete ? 0 : ratio(orders, sessions)
  };
}

export function formatInt(value) {
  const n = Number(value || 0);
  return Number.isFinite(n) ? numberFormatter.format(n) : '0';
}

export function formatNumber(value, digits = 0) {
  const n = Number(value || 0);
  return Number.isFinite(n) ? n.toFixed(digits) : '0';
}

export function formatDate(value) {
  if (!value) return '-';
  const normalized = /(?:Z|[+-]\d{2}:?\d{2})$/.test(value)
    ? value
    : `${value.replace(' ', 'T')}Z`;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function eventLabel(value) {
  return String(value || 'event').split('_').join(' ');
}

export function eventShortLabel(value) {
  const type = String(value || '').toLowerCase();
  const labels = {
    recommendation_impression: __('Offer shown', 'cartlane'),
    recommendation_click: __('Offer click', 'cartlane'),
    recommendation_accepted: __('Offer accepted', 'cartlane'),
    recommendation_revenue: __('Offer sale', 'cartlane'),
    bump_impression: __('Bump shown', 'cartlane'),
    bump_accepted: __('Bump accepted', 'cartlane'),
    bump_converted: __('Bump sale', 'cartlane'),
    checkout_view: __('Checkout view', 'cartlane'),
    order_placed: __('Order placed', 'cartlane'),
    order_completed: __('Order done', 'cartlane'),
    upsell_viewed: __('Upsell viewed', 'cartlane'),
    upsell_impression: __('Upsell shown', 'cartlane'),
    upsell_accepted: __('Upsell accepted', 'cartlane'),
    upsell_declined: __('Upsell declined', 'cartlane'),
    upsell_rejected: __('Upsell declined', 'cartlane'),
    upsell_payment_failed: __('Upsell payment failed', 'cartlane'),
    upsell_revenue: __('Upsell sale', 'cartlane'),
    downsell_viewed: __('Downsell viewed', 'cartlane'),
    downsell_impression: __('Downsell shown', 'cartlane'),
    downsell_accepted: __('Downsell accepted', 'cartlane'),
    downsell_declined: __('Downsell declined', 'cartlane'),
    downsell_rejected: __('Downsell declined', 'cartlane'),
    downsell_payment_failed: __('Downsell payment failed', 'cartlane'),
    downsell_revenue: __('Downsell sale', 'cartlane'),
    add_to_cart: __('Add to cart', 'cartlane'),
    remove_from_cart: __('Removed cart', 'cartlane'),
    abandoned_cart_recovery_clicked: __('Recovery click', 'cartlane'),
    abandon_recovery_clicked: __('Recovery click', 'cartlane'),
    revenue_opportunity_viewed: __('Opportunity viewed', 'cartlane'),
    revenue_opportunity_action_opened: __('Action opened', 'cartlane'),
    revenue_opportunity_actioned: __('Action started', 'cartlane'),
    revenue_opportunity_dismissed: __('Dismissed', 'cartlane'),
    revenue_opportunity_restored: __('Restored', 'cartlane')
  };

  return labels[type] || eventLabel(value);
}

export function periodLabel(days) {
  return days === 365 ? __("Last 1 year", "cartlane") : sprintfSafe(
    /* translators: %s is the selected analytics date range in days. */
    __("Last %s days", "cartlane"),
    days
  );
}

export function healthCopy(score) {
  if (score >= 80) {
    return __("Checkout conversion and recovered revenue are moving in a healthy range. Keep watching order bump acceptance for the next lift.", "cartlane");
  }
  if (score >= 60) {
    return __("Performance is stable, but one or more conversion points need attention before adding more traffic.", "cartlane");
  }
  return __("The funnel is leaking meaningful revenue. Start with checkout conversion, bump relevance, and recovery timing.", "cartlane");
}

export function insightTitle(overview) {
  const bumpRate = Number(overview?.bump_rate || 0);
  const conversion = Number(overview?.conversion_rate || 0);
  if (bumpRate < conversion) return __("Order bump acceptance trails checkout conversion.", "cartlane");
  if (Number(overview?.recovered_carts || 0) === 0) return __("Recovery has room to capture paused revenue.", "cartlane");
  return __("Revenue quality is led by completed checkout flow.", "cartlane");
}

export function insightCopy(overview) {
  const misses = Math.max(0, Number(overview?.bump_impressions || 0) - Number(overview?.bump_accepted || 0));
  if (misses > 0) {
    return sprintfSafe(
      /* translators: %s is the number of order bump impressions that did not convert. */
      __("%s bump impressions did not convert. Review product relevance, price framing and placement before increasing traffic.", "cartlane"),
      formatInt(misses)
    );
  }
  return __("Keep collecting conversion events. Stronger insights appear as checkout, bump, and recovery activity grows.", "cartlane");
}

export function ratio(value, total) {
  const numerator = Number(value || 0);
  const denominator = Number(total || 0);
  if (!denominator) return 0;
  return clamp((numerator / denominator) * 100, 0, 100);
}

export function progressClass(value) {
  const bucket = Math.round(clamp(value, 0, 100) / 10) * 10;
  return `is-p-${bucket}`;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number(value || 0)));
}

export function sprintfSafe(template, ...values) {
  return values.reduce((result, value, index) => {
    const positional = new RegExp(`%${index + 1}\\$s`, 'g');
    return result.replace(positional, String(value)).replace('%s', String(value));
  }, String(template || ''));
}


function resolveCurrency(value = {}) {
  return {
    symbol: decodeHtmlEntities(value?.symbol || '$'),
    position: String(value?.position || 'left'),
    decimals: Number.isFinite(Number(value?.decimals)) ? Math.max(0, Number(value.decimals)) : 2,
    decimalSeparator: String(value?.decimalSeparator || '.'),
    thousandSeparator: String(value?.thousandSeparator || ','),
  };
}

function formatAmount(value, activeCurrency) {
  const fixed = Math.max(0, value).toFixed(activeCurrency.decimals);
  const parts = fixed.split('.');
  parts[0] = groupIntegerDigits(parts[0], activeCurrency.thousandSeparator);
  return parts.length > 1 ? `${parts[0]}${activeCurrency.decimalSeparator}${parts[1]}` : parts[0];
}

function applyCurrencyPosition(amount, activeCurrency) {
  switch (activeCurrency.position) {
    case 'left_space':
      return `${activeCurrency.symbol} ${amount}`;
    case 'right':
      return `${amount}${activeCurrency.symbol}`;
    case 'right_space':
      return `${amount} ${activeCurrency.symbol}`;
    case 'left':
    default:
      return `${activeCurrency.symbol}${amount}`;
  }
}

function decodeHtmlEntities(value) {
  if (typeof document === 'undefined') return String(value ?? '');
  const el = document.createElement('textarea');
  el.innerHTML = String(value ?? '');
  return el.value.replace(/\u00a0/g, ' ').trim();
}
