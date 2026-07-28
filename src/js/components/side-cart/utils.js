import { cn, decodeHtmlEntities } from '../../lib/utils.js';
import {
  DEFAULT_PRESETS,
  PREVIEW_ACCENTS,
  PREVIEW_LAYOUTS,
  PREVIEW_RADIUS,
  PREVIEW_THEMES,
  VISIBILITY_OPTIONS
} from './config.js';

export function getSideCartCurrencySymbol() {
  return decodeHtmlEntities(window.cartlaneAdmin?.currency?.symbol || '$');
}

export function normalizeSideCartSettings(settings = {}) {
  const layout = PREVIEW_LAYOUTS.some((item) => item.value === settings.cartlane_side_cart_layout)
    ? settings.cartlane_side_cart_layout
    : DEFAULT_PRESETS.cartlane_side_cart_layout;
  const theme = PREVIEW_THEMES.some((item) => item.value === settings.cartlane_side_cart_theme)
    ? settings.cartlane_side_cart_theme
    : DEFAULT_PRESETS.cartlane_side_cart_theme;
  const radius = PREVIEW_RADIUS.some((item) => item.value === settings.cartlane_side_cart_radius)
    ? settings.cartlane_side_cart_radius
    : DEFAULT_PRESETS.cartlane_side_cart_radius;
  const accent = PREVIEW_ACCENTS.some((item) => item.value === settings.cartlane_side_cart_accent)
    ? settings.cartlane_side_cart_accent
    : DEFAULT_PRESETS.cartlane_side_cart_accent;
  const openMode = settings.cartlane_side_cart_open_mode === 'smart' ? 'smart' : DEFAULT_PRESETS.cartlane_side_cart_open_mode;
  const visibility = VISIBILITY_OPTIONS.some((item) => item.value === settings.cartlane_side_cart_visibility)
    ? settings.cartlane_side_cart_visibility
    : DEFAULT_PRESETS.cartlane_side_cart_visibility;

  return {
    ...settings,
    cartlane_side_cart_layout: layout,
    cartlane_side_cart_theme: theme,
    cartlane_side_cart_radius: radius,
    cartlane_side_cart_accent: accent,
    cartlane_side_cart_open_mode: openMode,
    cartlane_side_cart_visibility: visibility
  };
}

export function getSideCartPreviewClassName({ accent, layout, radius, theme }) {
  return cn(
    'cartlane-sidecart-preview__drawer',
    `is-${theme}`,
    `is-layout-${layout}`,
    `is-${radius}`,
    PREVIEW_ACCENTS.find((item) => item.value === accent)?.className || 'is-emerald'
  );
}
