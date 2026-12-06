import { __ } from './i18n.js';

export const DEFAULT_ADMIN_COLOR_PRESET = 'emerald';
export const DEFAULT_ADMIN_FONT_PRESET = 'editorial';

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

export const ADMIN_FONT_PRESETS = [
  {
    value: 'editorial',
    label: __('Editorial', 'cartlane'),
    description: __('Fraunces headings with Inter interface text and mono data.', 'cartlane'),
    headingSample: __('Revenue overview', 'cartlane'),
    bodySample: __('Clear hierarchy with a premium editorial voice.', 'cartlane'),
    dataSample: __('$48,240', 'cartlane'),
  },
  {
    value: 'modern',
    label: __('Modern Sans', 'cartlane'),
    description: __('Inter across headings and interface text with mono data.', 'cartlane'),
    headingSample: __('Revenue overview', 'cartlane'),
    bodySample: __('A clean SaaS-style hierarchy for focused admin work.', 'cartlane'),
    dataSample: __('$48,240', 'cartlane'),
  },
  {
    value: 'system',
    label: __('System Classic', 'cartlane'),
    description: __('Native interface fonts with classic serif headings and system mono data.', 'cartlane'),
    headingSample: __('Revenue overview', 'cartlane'),
    bodySample: __('Familiar interface text paired with a classic serif heading.', 'cartlane'),
    dataSample: __('$48,240', 'cartlane'),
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

export function normalizeAdminFontPreset(value) {
  return ADMIN_FONT_PRESETS.some((preset) => preset.value === value)
    ? value
    : DEFAULT_ADMIN_FONT_PRESET;
}

export function getAdminFontPreset(value) {
  const presetValue = normalizeAdminFontPreset(value);
  return ADMIN_FONT_PRESETS.find((preset) => preset.value === presetValue) || ADMIN_FONT_PRESETS[0];
}
