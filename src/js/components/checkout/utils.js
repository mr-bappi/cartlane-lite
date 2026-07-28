import { cn } from '../../lib/utils.js';
import { CHECKOUT_COLOR_PRESETS, FREE_CHECKOUT_COLOR_PRESETS } from './config.js';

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
