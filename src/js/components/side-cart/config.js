import {
  Globe2,
  LayoutTemplate,
  Moon,
  MousePointerClick,
  PanelRightOpen,
  Rows3,
  Sparkles,
  Square,
  SquareRoundCorner,
  Squircle,
  Store,
  Sun
} from 'lucide-react';
import { __ } from '../../lib/i18n.js';

export const PREVIEW_THEMES = [
  {
    value: 'light',
    label: __("Light", "cartlane"),
    description: __("Clean storefront surface for most themes.", "cartlane"),
    icon: Sun
  },
  {
    value: 'graphite',
    label: __("Graphite", "cartlane"),
    description: __("Dark high-contrast drawer surface.", "cartlane"),
    icon: Moon
  }
];

export const PREVIEW_LAYOUTS = [
  {
    value: 'premium',
    label: __("Premium drawer", "cartlane"),
    description: __("Product cards, reward progress, coupon disclosure, and checkout dock.", "cartlane"),
    icon: Sparkles
  },
  {
    value: 'minimal',
    label: __("Minimal rows", "cartlane"),
    description: __("A flatter drawer with quieter item rows and reduced elevation.", "cartlane"),
    icon: LayoutTemplate
  },
  {
    value: 'compact',
    label: __("Compact list", "cartlane"),
    description: __("Denser spacing for stores where carts often contain more items.", "cartlane"),
    icon: Rows3
  }
];

export const PREVIEW_RADIUS = [
  { value: 'soft', label: __("Soft", "cartlane"), icon: Square },
  { value: 'balanced', label: __("Balanced", "cartlane"), icon: SquareRoundCorner },
  { value: 'expressive', label: __("Expressive", "cartlane"), icon: Squircle }
];

export const PREVIEW_ACCENTS = [
  { value: 'emerald', label: __("Emerald", "cartlane"), className: 'is-emerald' },
  { value: 'black', label: __("Black", "cartlane"), className: 'is-black' },
  { value: 'sky', label: __("Sky", "cartlane"), className: 'is-sky' }
];

export const VISIBILITY_OPTIONS = [
  {
    value: 'store_pages',
    label: __("Store pages only", "cartlane"),
    description: __("Show on shop, product, and archive pages.", "cartlane"),
    icon: Store
  },
  {
    value: 'all_public',
    label: __("All public pages", "cartlane"),
    description: __("Show on landing pages, posts, and public pages.", "cartlane"),
    icon: Globe2
  }
];

export const AUTO_OPEN_OPTIONS = [
  {
    value: 'smart',
    label: __("Smart", "cartlane"),
    description: __("First add opens cart. Later adds respect manual close.", "cartlane"),
    icon: MousePointerClick
  },
  {
    value: 'always',
    label: __("Always open", "cartlane"),
    description: __("Every successful add-to-cart opens the drawer.", "cartlane"),
    icon: PanelRightOpen
  }
];

export const DEFAULT_PRESETS = {
  cartlane_side_cart_layout: 'premium',
  cartlane_side_cart_theme: 'light',
  cartlane_side_cart_radius: 'balanced',
  cartlane_side_cart_accent: 'emerald',
  cartlane_side_cart_open_mode: 'always',
  cartlane_side_cart_visibility: 'store_pages'
};
