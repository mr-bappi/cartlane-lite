import {
  Globe2,
  LayoutTemplate,
  Maximize2,
  Moon,
  MoveHorizontal,
  MousePointerClick,
  MousePointer2,
  PanelLeftOpen,
  PanelRightOpen,
  Rows3,
  ShoppingCart,
  Sparkles,
  Square,
  SquareRoundCorner,
  Squircle,
  Store,
  Sun,
  TicketPercent,
  Truck
} from 'lucide-react';
import { __ } from '../../lib/i18n.js';

export const PREVIEW_THEMES = [
  {
    value: 'light',
    label: __("Light", "cartlane"),
    description: __("Clean surface.", "cartlane"),
    icon: Sun
  },
  {
    value: 'graphite',
    label: __("Graphite", "cartlane"),
    description: __("Dark surface.", "cartlane"),
    icon: Moon
  }
];

export const PREVIEW_LAYOUTS = [
  {
    value: 'premium',
    label: __("Premium", "cartlane"),
    description: __("Cards, reward bar, and checkout dock.", "cartlane"),
    icon: Sparkles
  },
  {
    value: 'minimal',
    label: __("Minimal", "cartlane"),
    description: __("Flatter rows with less elevation.", "cartlane"),
    icon: LayoutTemplate
  },
  {
    value: 'compact',
    label: __("Compact", "cartlane"),
    description: __("Denser rows for larger carts.", "cartlane"),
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
    label: __("Store pages", "cartlane"),
    description: __("Shop, product, and archive pages.", "cartlane"),
    icon: Store
  },
  {
    value: 'all_public',
    label: __("All pages", "cartlane"),
    description: __("Landing pages, posts, and public pages.", "cartlane"),
    icon: Globe2
  }
];

export const AUTO_OPEN_OPTIONS = [
  {
    value: 'smart',
    label: __("Smart open", "cartlane"),
    description: __("First add opens; later adds respect close.", "cartlane"),
    icon: MousePointerClick
  },
  {
    value: 'always',
    label: __("Always open", "cartlane"),
    description: __("Open after every add-to-cart.", "cartlane"),
    icon: PanelRightOpen
  },
  {
    value: 'manual',
    label: __("Manual only", "cartlane"),
    description: __("Never interrupt shoppers after add-to-cart.", "cartlane"),
    icon: MousePointer2
  }
];

export const POSITION_OPTIONS = [
  {
    value: 'right',
    label: __("Right side", "cartlane"),
    description: __("Standard drawer entry.", "cartlane"),
    icon: PanelRightOpen
  },
  {
    value: 'left',
    label: __("Left side", "cartlane"),
    description: __("Mirror the drawer.", "cartlane"),
    icon: PanelLeftOpen
  }
];

export const WIDTH_OPTIONS = [
  {
    value: 'narrow',
    label: __("Narrow", "cartlane"),
    description: __("380px drawer.", "cartlane"),
    icon: MoveHorizontal
  },
  {
    value: 'standard',
    label: __("Standard", "cartlane"),
    description: __("430px drawer.", "cartlane"),
    icon: LayoutTemplate
  },
  {
    value: 'wide',
    label: __("Wide", "cartlane"),
    description: __("500px drawer.", "cartlane"),
    icon: Maximize2
  }
];

export const STOREFRONT_TOGGLES = [
  {
    key: 'cartlane_side_cart_show_reward',
    label: __("Shipping reward", "cartlane"),
    description: __("Show free-shipping progress when a goal is set.", "cartlane"),
    icon: Truck
  },
  {
    key: 'cartlane_side_cart_show_coupon',
    label: __("Coupon row", "cartlane"),
    description: __("Let shoppers open the coupon field inside the drawer.", "cartlane"),
    icon: TicketPercent
  },
  {
    key: 'cartlane_side_cart_show_view_cart',
    label: __("View cart link", "cartlane"),
    description: __("Keep the secondary cart-page link under checkout.", "cartlane"),
    icon: ShoppingCart
  }
];

export const DEFAULT_PRESETS = {
  cartlane_side_cart_layout: 'premium',
  cartlane_side_cart_theme: 'light',
  cartlane_side_cart_radius: 'balanced',
  cartlane_side_cart_accent: 'emerald',
  cartlane_side_cart_open_mode: 'always',
  cartlane_side_cart_visibility: 'store_pages',
  cartlane_side_cart_position: 'right',
  cartlane_side_cart_width: 'standard',
  cartlane_side_cart_show_reward: 'yes',
  cartlane_side_cart_show_coupon: 'yes',
  cartlane_side_cart_show_view_cart: 'yes'
};
