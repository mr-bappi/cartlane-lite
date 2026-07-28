import { __ } from '../../lib/i18n.js';

export const FREE_CHECKOUT_COLOR_PRESETS = ['sky', 'emerald'];

export const CHECKOUT_COLOR_PRESETS = [
  {
    value: 'sky',
    label: __('Sky', 'cartlane'),
    description: __('Clean blue accent for neutral checkout flows.', 'cartlane'),
    className: 'is-sky',
  },
  {
    value: 'emerald',
    label: __('Emerald', 'cartlane'),
    description: __('Trust-focused green accent for conversion flows.', 'cartlane'),
    className: 'is-emerald',
  },
  {
    value: 'violet',
    label: __('Violet', 'cartlane'),
    description: __('Premium accent for branded checkout experiences.', 'cartlane'),
    className: 'is-violet',
    pro: true,
  },
  {
    value: 'amber',
    label: __('Amber', 'cartlane'),
    description: __('Warm urgency accent for offer-heavy stores.', 'cartlane'),
    className: 'is-amber',
    pro: true,
  },
  {
    value: 'rose',
    label: __('Rose', 'cartlane'),
    description: __('Bold sale accent for high-energy promotions.', 'cartlane'),
    className: 'is-rose',
    pro: true,
  },
  {
    value: 'graphite',
    label: __('Graphite', 'cartlane'),
    description: __('Minimal dark accent for premium checkout flows.', 'cartlane'),
    className: 'is-graphite',
    pro: true,
  },
];
