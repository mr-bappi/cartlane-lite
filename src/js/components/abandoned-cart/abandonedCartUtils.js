import { decodeHtmlEntities } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export const cartlaneAdminConfig = window.cartlaneAdmin || {};
export const currencySymbol = decodeHtmlEntities(cartlaneAdminConfig.currency?.symbol || '$');

const NUMBER_FORMATTER = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 0
});

const PERCENT_FORMATTER = new Intl.NumberFormat(undefined, {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

const MONEY_FORMATTERS = new Map();

export const EMAIL_MESSAGE_DEFAULTS = {
  1: {
    subject: __('You left something behind at [Store Name]', 'cartlane'),
    preheader: __('We saved your items. Complete your order before they sell out.', 'cartlane'),
    headline: __('You left something behind!', 'cartlane'),
    body: [
      __('Hi [Customer Name],', 'cartlane'),
      '',
      __("You left some great items in your cart at [Store Name]. They're still waiting for you.", 'cartlane'),
      '',
      '[Cart Items Summary]',
      '',
      __('Ready to finish your order?', 'cartlane'),
      '',
      '[Button: Return to checkout]',
      '',
      __("Need a hand? Just reply to this email - we're here.", 'cartlane'),
      '',
      __('Thanks,', 'cartlane'),
      __('The [Store Name] Team', 'cartlane')
    ].join('\n'),
    cta: __('Complete My Order', 'cartlane')
  },
  2: {
    subject: __("Still thinking? Here's a little discount for you", 'cartlane'),
    preheader: __('A saved cart and a small offer are waiting for you.', 'cartlane'),
    headline: __('Still thinking?', 'cartlane'),
    body: [
      __('Hi [Customer Name],', 'cartlane'),
      '',
      __("We noticed you didn't complete your purchase. We want to make it easier with a discount for your cart.", 'cartlane'),
      '',
      '[Cart Items Summary]',
      '',
      '[Coupon Code]',
      '',
      '[Button: Return to checkout]',
      '',
      __('The [Store Name] Team', 'cartlane')
    ].join('\n'),
    cta: __('Claim My Discount Now', 'cartlane')
  },
  3: {
    subject: __('Last chance - your cart expires soon!', 'cartlane'),
    preheader: __('Your saved cart may not be available much longer.', 'cartlane'),
    headline: __('This is your final reminder.', 'cartlane'),
    body: [
      __('Hi [Customer Name],', 'cartlane'),
      '',
      __("Your cart is about to expire. After tonight, we can't guarantee these items will still be available.", 'cartlane'),
      '',
      '[Cart Items Summary]',
      '',
      '[Coupon Code]',
      '',
      '[Button: Return to checkout]',
      '',
      __('The [Store Name] Team', 'cartlane')
    ].join('\n'),
    cta: __('Complete My Order Now', 'cartlane')
  }
};

export const VIEW_RANGES = [
  { value: 'all', label: __('All time', 'cartlane'), days: 0 },
  { value: '7', label: __('7 days', 'cartlane'), days: 7 },
  { value: '30', label: __('30 days', 'cartlane'), days: 30 },
  { value: '90', label: __('90 days', 'cartlane'), days: 90 }
];

export function emailMessageKey(number, field) {
  return `cartlane_abandon_email_${number}_${field}`;
}

export function rangeToDates(range) {
  const option = VIEW_RANGES.find((item) => item.value === range);
  if (!option?.days) return {};
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - option.days + 1);
  return {
    date_from: start.toISOString().slice(0, 10),
    date_to: end.toISOString().slice(0, 10)
  };
}

export function toDelay(mins) {
  const value = Number.parseInt(mins, 10) || 0;
  if (value < 60) return `${value}m`;
  if (value < 1440) return `${Math.round(value / 60)}h`;
  return `${Math.round(value / 1440)}d`;
}

export function formatSendLabel(value) {
  return `${__('Send email', 'cartlane')} ${String(value).padStart(2, '0')}`;
}

export function formatNumber(value) {
  return NUMBER_FORMATTER.format(Number(value || 0));
}

export function formatPercent(value) {
  return PERCENT_FORMATTER.format(Number(value || 0));
}

export function getBarWidthClass(value) {
  const width = Math.max(0, Math.min(100, Number(value || 0)));
  const bucket = Math.round(width / 10) * 10;
  return `cartlane-ac-bar-width-${bucket}`;
}

export function formatMoney(value, currencyCode, fallbackSymbol) {
  const amount = Number(value || 0);
  const code = currencyCode || cartlaneAdminConfig.currency?.code || 'USD';

  try {
    if (!MONEY_FORMATTERS.has(code)) {
      MONEY_FORMATTERS.set(code, new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: code,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }));
    }

    return MONEY_FORMATTERS.get(code).format(amount);
  } catch (error) {
    return `${fallbackSymbol || '$'}${amount.toFixed(2)}`;
  }
}

export function formatDate(value) {
  if (!value) return '—';
  const ts = new Date(value);
  if (Number.isNaN(ts.getTime())) return '—';
  return ts.toLocaleString();
}

export function normalizeHexColor(value) {
  const color = String(value || '').trim();
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (typeof window !== 'undefined' && window.getComputedStyle) {
    try {
      const rootVal = window.getComputedStyle(window.document.documentElement).getPropertyValue('--cartlane-color-chart-2')?.trim();
      if (/^#[0-9a-f]{6}$/i.test(rootVal)) return rootVal;
    } catch (e) {
      // fallthrough
    }
  }
  return '#B85C28';
}

export function sortRecentCarts(carts) {
  return Array.from(carts).sort((a, b) => {
    const aTs = a?.last_activity ? new Date(a.last_activity).getTime() : 0;
    const bTs = b?.last_activity ? new Date(b.last_activity).getTime() : 0;
    return bTs - aTs;
  });
}
