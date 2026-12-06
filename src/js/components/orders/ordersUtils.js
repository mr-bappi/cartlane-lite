import { __ } from '../../lib/i18n.js';

export function formatOrderMoney(value, currency = 'USD') {
  const amount = Number(value || 0);
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency || 'USD'} ${amount.toFixed(2)}`;
  }
}

export function formatOrderDate(value) {
  if (!value) return __('Unknown date', 'cartlane');
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return __('Unknown date', 'cartlane');
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function formatRelativeOrderDate(value, now = Date.now()) {
  if (!value) return __('Unknown', 'cartlane');
  const timestamp = new Date(value).getTime();
  if (Number.isNaN(timestamp)) return __('Unknown', 'cartlane');
  const minutes = Math.max(0, Math.round((now - timestamp) / 60_000));
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(hours / 24);
  return `${days}d`;
}
export function orderStatusVariant(status) {
  const variants = {
    completed: 'success',
    processing: 'info',
    'on-hold': 'warning',
    pending: 'warning',
    failed: 'danger',
    cancelled: 'neutral',
    refunded: 'neutral',
  };
  return variants[String(status || '').toLowerCase()] || 'neutral';
}

export function attentionReasonLabel(reason) {
  const labels = {
    manual_payment_confirmation: __('Confirm received payment', 'cartlane'),
    on_hold_review: __('Review order', 'cartlane'),
  };
  return labels[reason] || __('Review order', 'cartlane');
}

export function buildPaymentOptions(items = []) {
  const options = new Map([
    ['bacs', __('Bank transfer', 'cartlane')],
    ['cheque', __('Cheque', 'cartlane')],
    ['cod', __('Cash on delivery', 'cartlane')],
  ]);

  items.forEach((order) => {
    const value = String(order?.payment_method || '').trim();
    if (!value) return;
    options.set(value, order?.payment_title || value);
  });

  return [...options].map(([value, label]) => ({ value, label }));
}

export function orderActionLabel(actionKey) {
  const labels = {
    confirm_payment: __('Confirm payment & process', 'cartlane'),
    mark_completed: __('Mark order completed', 'cartlane'),
  };
  return labels[actionKey] || '';
}

export function formatOrderAddress(address = {}) {
  const name = [address.first_name, address.last_name].filter(Boolean).join(' ');
  const locality = [address.city, address.state, address.postcode].filter(Boolean).join(', ');
  return [
    name,
    address.company,
    address.address_1,
    address.address_2,
    locality,
    address.country,
  ].filter(Boolean);
}

export function paymentStateLabel(state) {
  const labels = {
    paid: __('Paid', 'cartlane'),
    awaiting_manual_confirmation: __('Awaiting payment confirmation', 'cartlane'),
    pending: __('Payment pending', 'cartlane'),
    failed: __('Payment failed', 'cartlane'),
    unpaid: __('Unpaid', 'cartlane'),
  };
  return labels[state] || __('Payment status unavailable', 'cartlane');
}


function csvValue(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

export function buildOrdersCsv(rows = []) {
  const header = ['Order', 'Customer', 'Email', 'Payment', 'Total', 'Currency', 'Status', 'Date'];
  const body = rows.map((order) => [
    `#${order.number || order.id || ''}`,
    order.customer_name || '',
    order.customer_email || '',
    order.payment_title || order.payment_method || '',
    order.total ?? '',
    order.currency || '',
    order.status_label || order.status || '',
    order.date_created || '',
  ]);
  return [header, ...body].map((row) => row.map(csvValue).join(',')).join('\n');
}
