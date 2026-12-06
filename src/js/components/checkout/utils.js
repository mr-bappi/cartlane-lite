import { cn } from '../../lib/utils.js';
import {
  CHECKOUT_COLOR_PRESETS,
  CHECKOUT_TRUST_ITEMS,
  DEFAULT_CHECKOUT_TRUST_ITEMS,
  FREE_CHECKOUT_COLOR_PRESETS,
} from './config.js';

export function normalizeCheckoutSettings(settings = {}) {
  const allowedTrustItems = new Set(CHECKOUT_TRUST_ITEMS.map((item) => item.value));
  const savedTrustItems = Array.isArray(settings.cartlane_checkout_trust_items)
    ? settings.cartlane_checkout_trust_items.filter((item) => allowedTrustItems.has(item))
    : DEFAULT_CHECKOUT_TRUST_ITEMS;

  return {
    ...settings,
    cartlane_checkout_stock_scarcity: settings.cartlane_checkout_stock_scarcity === 'no' ? 'no' : 'yes',
    cartlane_checkout_stock_threshold: Math.min(50, Math.max(1, Number.parseInt(settings.cartlane_checkout_stock_threshold, 10) || 5)),
    cartlane_checkout_trust_items: savedTrustItems.length > 0 ? savedTrustItems : DEFAULT_CHECKOUT_TRUST_ITEMS,
    cartlane_field_settings: settings.cartlane_field_settings && typeof settings.cartlane_field_settings === 'object'
      ? settings.cartlane_field_settings
      : {},
  };
}

export function getCheckoutColorPreset(settings, isPro) {
  const savedCheckoutColorPreset = settings?.cartlane_checkout_color_preset || 'sky';
  const safeCheckoutColorPreset = isPro || FREE_CHECKOUT_COLOR_PRESETS.includes(savedCheckoutColorPreset)
    ? savedCheckoutColorPreset
    : 'sky';

  return CHECKOUT_COLOR_PRESETS.find((preset) => preset.value === safeCheckoutColorPreset) || CHECKOUT_COLOR_PRESETS[0];
}

export function getCheckoutPreviewClassName(checkoutColorPreset) {
  return cn('cartlane-checkout-preview', checkoutColorPreset.className);
}
