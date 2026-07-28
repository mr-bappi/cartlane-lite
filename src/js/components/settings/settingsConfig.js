import { __ } from '../../lib/i18n.js';

export const SETTINGS_SECTIONS = [
  {
    id: 'appearance',
    icon: 'star',
    label: __('Appearance', 'cartlane'),
    description: __('Admin color and interface preview', 'cartlane'),
  },
  {
    id: 'modules',
    icon: 'bolt',
    label: __('Modules', 'cartlane'),
    description: __('Core store experiences', 'cartlane'),
  },
  {
    id: 'services',
    icon: 'checkout',
    label: __('Connected services', 'cartlane'),
    description: __('Payments and automation readiness', 'cartlane'),
  },
  {
    id: 'data',
    icon: 'document',
    label: __('Data and cleanup', 'cartlane'),
    description: __('Uninstall and retention policy', 'cartlane'),
  },
  {
    id: 'support',
    icon: 'support',
    label: __('Support and system', 'cartlane'),
    description: __('Guides and environment details', 'cartlane'),
  },
];

export const DEFAULT_SETTINGS_SECTION = SETTINGS_SECTIONS[0].id;

export function isSettingsSection(value) {
  return SETTINGS_SECTIONS.some((section) => section.id === value);
}
