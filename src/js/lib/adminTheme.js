import { __ } from './i18n.js';

export const DEFAULT_ADMIN_COLOR_PRESET = 'emerald';

export const ADMIN_COLOR_PRESETS = [
  {
    value: 'emerald',
    label: __('Balanced Emerald', 'cartlane'),
    description: __('Approved default with a calm conversion-focused green accent.', 'cartlane'),
    swatches: ['bg-emerald-600', 'bg-emerald-400', 'bg-emerald-100'],
  },
  {
    value: 'sky',
    label: __('Balanced Sky', 'cartlane'),
    description: __('Calm blue accent for analytics-heavy admin work.', 'cartlane'),
    swatches: ['bg-sky-600', 'bg-sky-400', 'bg-sky-100'],
  },
  {
    value: 'violet',
    label: __('Balanced Violet', 'cartlane'),
    description: __('Restrained violet accent with a premium admin tone.', 'cartlane'),
    swatches: ['bg-violet-600', 'bg-violet-400', 'bg-violet-100'],
  },
  {
    value: 'amber',
    label: __('Balanced Amber', 'cartlane'),
    description: __('Warm amber accent for conversion and momentum cues.', 'cartlane'),
    swatches: ['bg-amber-500', 'bg-amber-300', 'bg-amber-100'],
  },
  {
    value: 'rose',
    label: __('Balanced Rose', 'cartlane'),
    description: __('Controlled rose accent for a more energetic admin tone.', 'cartlane'),
    swatches: ['bg-rose-600', 'bg-rose-400', 'bg-rose-100'],
  },
];

export function normalizeAdminColorPreset(value) {
  return ADMIN_COLOR_PRESETS.some((preset) => preset.value === value)
    ? value
    : DEFAULT_ADMIN_COLOR_PRESET;
}

export function getAdminColorPreset(value) {
  const presetValue = normalizeAdminColorPreset(value);
  return ADMIN_COLOR_PRESETS.find((preset) => preset.value === presetValue) || ADMIN_COLOR_PRESETS[0];
}
