import React from 'react';
import { CartLaneCheckoutExtensions } from './checkout-blocks/CartLaneCheckoutExtensions.jsx';

const isValidEmail = (value) => {
  const email = String(value || '').trim();
  if (!email || email.length > 254 || email.includes(' ')) return false;

  const atIndex = email.indexOf('@');
  if (atIndex <= 0 || atIndex !== email.lastIndexOf('@')) return false;

  const domain = email.slice(atIndex + 1);
  return domain.length >= 3 && !domain.startsWith('.') && !domain.endsWith('.') && domain.includes('.');
};

const postCheckoutCapture = async ({ email, phone, marketingConsent }) => {
  const config = window.cartlaneCheckout;
  if (!config?.ajaxUrl || !config?.nonce || !isValidEmail(email)) {
    return;
  }

  const body = new window.URLSearchParams({
    action: 'cartlane_capture_cart',
    nonce: config.nonce,
    email: String(email || '').trim(),
    phone: String(phone || '').trim(),
    source: 'checkout',
    marketing_consent: marketingConsent || 'unknown',
  });
  try {
    await window.fetch(config.ajaxUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      },
      body: body.toString(),
      credentials: 'same-origin',
    });
  } catch {
    // Recovery capture must never interrupt Checkout Blocks.
  }
};

export function bindCartLaneBlockRecoveryCapture({ cartStore }) {
  const wpData = window.wp?.data;
  if (!cartStore || typeof wpData?.select !== 'function' || typeof wpData?.subscribe !== 'function') {
    return null;
  }

  const state = { lastCapturedKey: '', inFlight: false };
  const readCustomer = () => {
    const store = wpData.select(cartStore);
    const billing = store?.getCustomerData?.()?.billingAddress || {};
    const email = billing.email || window.cartlaneCheckout?.customerEmail || '';
    const phone = billing.phone || '';
    const consent = billing.cartlane_marketing_consent === true ? 'accepted' : 'unknown';

    return { email, phone, marketingConsent: consent };
  };
  const capture = () => {
    if (state.inFlight) return;

    const customer = readCustomer();
    if (!isValidEmail(customer.email)) return;

    const captureKey = `${String(customer.email).trim().toLowerCase()}|${customer.marketingConsent}`;
    if (captureKey === state.lastCapturedKey) return;

    state.inFlight = true;
    postCheckoutCapture(customer).finally(() => {
      state.lastCapturedKey = captureKey;
      state.inFlight = false;
    });
  };

  capture();
  return wpData.subscribe(capture, cartStore);
}

export function registerCartLaneCheckoutExtensions({ blocksCheckout, blocksData, registerPlugin }) {
  const ExperimentalOrderMeta = blocksCheckout?.ExperimentalOrderMeta;
  const extensionCartUpdate = blocksCheckout?.extensionCartUpdate;
  const cartStore = blocksData?.cartStore;

  if (
    typeof registerPlugin !== 'function'
    || typeof ExperimentalOrderMeta !== 'function'
    || typeof extensionCartUpdate !== 'function'
    || !cartStore
  ) {
    return false;
  }
  bindCartLaneBlockRecoveryCapture({ cartStore });

  registerPlugin('cartlane-checkout-blocks', {
    render: () => (
      <ExperimentalOrderMeta>
        <CartLaneCheckoutExtensions extensionCartUpdate={extensionCartUpdate} />
      </ExperimentalOrderMeta>
    ),
    scope: 'woocommerce-checkout',
  });

  return true;
}

const blocksCheckout = window.wc?.blocksCheckout;
const blocksData = window.wc?.wcBlocksData;
const registerPlugin = window.wp?.plugins?.registerPlugin;

registerCartLaneCheckoutExtensions({
  blocksCheckout,
  blocksData,
  registerPlugin,
});
