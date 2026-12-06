import { cn, decodeHtmlEntities } from '../../lib/utils.js';
import {
  DEFAULT_PRESETS,
  PREVIEW_ACCENTS,
  PREVIEW_LAYOUTS,
  PREVIEW_RADIUS,
  PREVIEW_THEMES,
  POSITION_OPTIONS,
  WIDTH_OPTIONS,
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
  const openMode = ['smart', 'always', 'manual'].includes(settings.cartlane_side_cart_open_mode)
    ? settings.cartlane_side_cart_open_mode
    : DEFAULT_PRESETS.cartlane_side_cart_open_mode;
  const visibility = VISIBILITY_OPTIONS.some((item) => item.value === settings.cartlane_side_cart_visibility)
    ? settings.cartlane_side_cart_visibility
    : DEFAULT_PRESETS.cartlane_side_cart_visibility;
  const position = POSITION_OPTIONS.some((item) => item.value === settings.cartlane_side_cart_position)
    ? settings.cartlane_side_cart_position
    : DEFAULT_PRESETS.cartlane_side_cart_position;
  const width = WIDTH_OPTIONS.some((item) => item.value === settings.cartlane_side_cart_width)
    ? settings.cartlane_side_cart_width
    : DEFAULT_PRESETS.cartlane_side_cart_width;

  return {
    ...settings,
    cartlane_side_cart_layout: layout,
    cartlane_side_cart_theme: theme,
    cartlane_side_cart_radius: radius,
    cartlane_side_cart_accent: accent,
    cartlane_side_cart_open_mode: openMode,
    cartlane_side_cart_visibility: visibility,
    cartlane_side_cart_position: position,
    cartlane_side_cart_width: width,
    cartlane_side_cart_show_reward: settings.cartlane_side_cart_show_reward === 'no' ? 'no' : 'yes',
    cartlane_side_cart_show_coupon: settings.cartlane_side_cart_show_coupon === 'no' ? 'no' : 'yes',
    cartlane_side_cart_show_view_cart: settings.cartlane_side_cart_show_view_cart === 'no' ? 'no' : 'yes'
  };
}

export function getSideCartPreviewClassName({ accent, layout, position, radius, theme, width }) {
  return cn(
    'cartlane-sidecart-preview__drawer',
    `is-${theme}`,
    `is-layout-${layout}`,
    `is-width-${width}`,
    `is-position-${position}`,
    `is-${radius}`,
    PREVIEW_ACCENTS.find((item) => item.value === accent)?.className || 'is-emerald'
  );
}
