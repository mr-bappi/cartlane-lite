import { __ } from "../../lib/i18n.js";

export const FREE_ORDER_BUMP_TEMPLATES = ['classic', 'minimal'];

export const TEMPLATES = [
  { value: 'classic', label: __("Classic", "cartlane"), description: __("Balanced bordered card for everyday add-ons.", "cartlane"), badge: __("Free", "cartlane") },
  { value: 'minimal', label: __("Minimal", "cartlane"), description: __("Clean inline offer for compact checkout layouts.", "cartlane"), badge: __("Free", "cartlane") },
  { value: 'highlight', label: __("Highlight", "cartlane"), description: __("Colored high-conversion sale treatment.", "cartlane"), badge: __("Pro", "cartlane"), pro: true }
];

export const CONDITIONS = [
  { value: 'all', label: __("Show on all orders", "cartlane") },
  { value: 'product', label: __("Specific products in cart", "cartlane") },
  { value: 'category', label: __("Specific category in cart", "cartlane") },
  { value: 'cart_total', label: __("Specific cart total range", "cartlane") }
];

export const DISPLAY_ORDER_ITEMS = [
  { key: 'headline', label: __("Headline", "cartlane") },
  { key: 'product_summary', label: __("Product Summary", "cartlane") },
  { key: 'timer', label: __("Offer Timer", "cartlane") },
  { key: 'description', label: __("Description", "cartlane") },
  { key: 'cta_button', label: __("CTA Button", "cartlane") }
];

export const DEFAULT_DISPLAY_ORDER = DISPLAY_ORDER_ITEMS.map((item) => item.key);

export const DEFAULT_DISPLAY_SETTINGS = {
  headline: __("Wait! Special One-Time Offer", "cartlane"),
  description: __("Add this to your order now!", "cartlane"),
  cta_text: __("Yes! Add to my order", "cartlane"),
  badge_text: __("Special Offer", "cartlane"),
  display_order: DEFAULT_DISPLAY_ORDER,
  timer_mode: 'off',
  timer_enabled: false,
  timer_minutes: 10,
  timer_expiry_behavior: 'hide'
};

export const TIMER_MODE_OPTIONS = [
  { value: 'off', label: __("No card timer", "cartlane") },
  { value: 'global', label: __("Use checkout global timer", "cartlane"), pro: true },
  { value: 'custom', label: __("Custom bump timer", "cartlane"), pro: true }
];

export const TIMER_EXPIRY_BEHAVIORS = [
  { value: 'hide', label: __("Hide bump after expiry", "cartlane") },
  { value: 'disable', label: __("Disable add-to-order action", "cartlane") },
  { value: 'badge', label: __("Show expired badge only", "cartlane") }
];
