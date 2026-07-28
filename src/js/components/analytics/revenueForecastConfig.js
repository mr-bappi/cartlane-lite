import { __, sprintf } from '../../lib/i18n.js';
import { formatInt, formatMoney, formatNumber, formatPercent } from './utils.js';

export const DEFAULT_FORECAST_PERIOD = 30;
export const SUPPORTED_FORECAST_PERIODS = [7, 30, 90];

export const REVENUE_FORECAST_LEVERS = [
  {
    key: 'checkout_conversion',
    controlKey: 'checkout_conversion_points',
    label: __('Checkout conversion', 'cartlane'),
    description: __('Model a change in completed orders from the same observed checkout traffic.', 'cartlane'),
    suffix: __('points', 'cartlane'),
    adjustmentLabel: __('Conversion-rate change', 'cartlane'),
    adjustmentExample: __('Example: +2 points changes a 25% conversion rate to 27%.', 'cartlane'),
    presets: [1, 2, 5],
    moduleLabel: __('Open Checkout', 'cartlane'),
    moduleRoute: '/checkout',
    eventsModule: 'checkout',
    baselineLabel: __('Current conversion', 'cartlane'),
    targetLabel: __('Target conversion', 'cartlane'),
  },
  {
    key: 'order_bump_acceptance',
    controlKey: 'order_bump_acceptance_points',
    label: __('Order bump acceptance', 'cartlane'),
    description: __('Model additional accepted bumps from the same observed impression volume.', 'cartlane'),
    suffix: __('points', 'cartlane'),
    adjustmentLabel: __('Acceptance-rate change', 'cartlane'),
    adjustmentExample: __('Example: +5 points changes a 10% acceptance rate to 15%.', 'cartlane'),
    presets: [1, 3, 5],
    moduleLabel: __('Open Order Bumps', 'cartlane'),
    moduleRoute: '/order-bumps',
    eventsModule: 'order_bump',
    baselineLabel: __('Current acceptance', 'cartlane'),
    targetLabel: __('Target acceptance', 'cartlane'),
  },
  {
    key: 'recovery_rate',
    controlKey: 'recovery_rate_points',
    label: __('Recovery rate', 'cartlane'),
    description: __('Model additional recovered carts from the same observed abandoned-cart volume.', 'cartlane'),
    suffix: __('points', 'cartlane'),
    adjustmentLabel: __('Recovery-rate change', 'cartlane'),
    adjustmentExample: __('Example: +3 points changes a 7% recovery rate to 10%.', 'cartlane'),
    presets: [1, 3, 5],
    moduleLabel: __('Open Recovery', 'cartlane'),
    moduleRoute: '/abandoned-cart',
    eventsModule: 'recovery',
    baselineLabel: __('Current recovery', 'cartlane'),
    targetLabel: __('Target recovery', 'cartlane'),
  },
  {
    key: 'average_order_value',
    controlKey: 'aov_percent',
    label: __('Average order value', 'cartlane'),
    description: __('Model a percentage change in order value against observed store revenue.', 'cartlane'),
    suffix: '%',
    adjustmentLabel: __('AOV change', 'cartlane'),
    adjustmentExample: __('Example: +5% changes an average order value of 50 to 52.50.', 'cartlane'),
    presets: [5, 10, 20],
    moduleLabel: __('View revenue events', 'cartlane'),
    moduleRoute: '/analytics/events?revenue=with',
    eventsModule: '',
    baselineLabel: __('Current AOV', 'cartlane'),
    targetLabel: __('Target AOV', 'cartlane'),
  },
  {
    key: 'offer_coverage',
    controlKey: 'offer_coverage_percent',
    label: __('Offer coverage', 'cartlane'),
    description: __('Model broader eligible traffic coverage from validated Pro offer evidence.', 'cartlane'),
    suffix: '%',
    adjustmentLabel: __('Coverage change', 'cartlane'),
    adjustmentExample: __('Example: +10% expands eligible offer coverage from 60% to 66%.', 'cartlane'),
    presets: [5, 10, 20],
    moduleLabel: __('Open offer module', 'cartlane'),
    moduleRoute: '/recommendations',
    eventsModule: 'recommendation',
    baselineLabel: __('Current coverage', 'cartlane'),
    targetLabel: __('Target coverage', 'cartlane'),
  },
];

export const FORECAST_PERIOD_OPTIONS = SUPPORTED_FORECAST_PERIODS.map((days) => ({
  value: String(days),
  /* translators: %s is a forecast evidence period in days. */
  label: sprintf(__('%s days', 'cartlane'), days),
}));

export function normalizeForecastPeriod(days) {
  const numeric = Number(days);
  return SUPPORTED_FORECAST_PERIODS.includes(numeric) ? numeric : DEFAULT_FORECAST_PERIOD;
}


export function nextForecastPeriod(days) {
  const normalized = normalizeForecastPeriod(days);
  const index = SUPPORTED_FORECAST_PERIODS.indexOf(normalized);
  return index >= 0 && index < SUPPORTED_FORECAST_PERIODS.length - 1
    ? SUPPORTED_FORECAST_PERIODS[index + 1]
    : null;
}

export function forecastEvidenceRequirements(lever, evidence = {}) {
  const sampleSize = Number(evidence.sample_size || 0);
  const valueBasis = Number(evidence.value_basis || 0);
  const requirements = {
    checkout_conversion: [
      { key: 'sessions', label: __('Checkout sessions', 'cartlane'), current: sampleSize, required: 100 },
      { key: 'orders', label: __('Completed orders', 'cartlane'), current: Number(evidence.orders || 0), required: 10 },
      { key: 'value', label: __('Observed AOV', 'cartlane'), met: valueBasis > 0 },
    ],
    order_bump_acceptance: [
      { key: 'impressions', label: __('Bump impressions', 'cartlane'), current: sampleSize, required: 100 },
      { key: 'accepts', label: __('Accepted bumps', 'cartlane'), current: Number(evidence.accepts || 0), required: 5 },
      { key: 'value', label: __('Attributed revenue', 'cartlane'), met: valueBasis > 0 },
    ],
    recovery_rate: [
      { key: 'carts', label: __('Abandoned carts', 'cartlane'), current: sampleSize, required: 20 },
      { key: 'recoveries', label: __('Recovered carts', 'cartlane'), current: Number(evidence.recoveries || 0), required: 3 },
      { key: 'value', label: __('Recovered revenue', 'cartlane'), met: valueBasis > 0 },
    ],
    average_order_value: [
      { key: 'orders', label: __('Completed orders', 'cartlane'), current: sampleSize, required: 10 },
      { key: 'value', label: __('Observed revenue', 'cartlane'), met: valueBasis > 0 },
    ],
    offer_coverage: [
      { key: 'impressions', label: __('Validated impressions', 'cartlane'), current: sampleSize, required: 100 },
      { key: 'eligible', label: __('Eligible observations', 'cartlane'), current: Number(evidence.eligible_population || 0), required: 100 },
      { key: 'accepts', label: __('Accepted offers', 'cartlane'), current: Number(evidence.accepts || 0), required: 5 },
      { key: 'value', label: __('Attributed value', 'cartlane'), met: valueBasis > 0 },
    ],
  };

  return (requirements[lever.key] || []).map((item) => {
    if (typeof item.required === 'number') {
      return {
        ...item,
        current: Math.max(0, item.current),
        met: item.current >= item.required,
        value: `${formatInt(Math.max(0, item.current))} / ${formatInt(item.required)}`,
      };
    }

    return {
      ...item,
      value: item.met ? __('Available', 'cartlane') : __('Required', 'cartlane'),
    };
  });
}


export function forecastAdjustmentValidation(value, control, lever) {
  const raw = String(value ?? '').trim();
  const numeric = Number(raw);
  const minimum = Number(control?.min ?? -100);
  const maximum = Number(control?.max ?? 100);
  const validNumber = raw !== '' && Number.isFinite(numeric);
  const inRange = validNumber && numeric >= minimum && numeric <= maximum;

  if (!validNumber) {
    return {
      valid: false,
      numeric: 0,
      message: __('Enter a numeric scenario change.', 'cartlane'),
    };
  }

  if (!inRange) {
    return {
      valid: false,
      numeric,
      message: sprintf(
        /* translators: 1: minimum allowed adjustment, 2: maximum allowed adjustment, 3: adjustment unit. */
        __('Enter a value from %1$s to %2$s %3$s.', 'cartlane'),
        formatNumber(minimum, 1),
        formatNumber(maximum, 1),
        lever?.suffix || ''
      ),
    };
  }

  return {
    valid: true,
    numeric,
    message: lever?.adjustmentExample || '',
  };
}

export function clampForecastAdjustment(value, control) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : 0;
  const minimum = Number(control?.min ?? -100);
  const maximum = Number(control?.max ?? 100);
  return Math.round(Math.min(maximum, Math.max(minimum, safe)) * 10) / 10;
}

export function buildForecastAdjustments(lever, value) {
  return {
    checkout_conversion_points: lever.controlKey === 'checkout_conversion_points' ? value : 0,
    order_bump_acceptance_points: lever.controlKey === 'order_bump_acceptance_points' ? value : 0,
    recovery_rate_points: lever.controlKey === 'recovery_rate_points' ? value : 0,
    aov_percent: lever.controlKey === 'aov_percent' ? value : 0,
    offer_coverage_percent: lever.controlKey === 'offer_coverage_percent' ? value : 0,
    combine: false,
  };
}

export function forecastConfidenceLabel(confidence) {
  const labels = {
    high: __('High confidence', 'cartlane'),
    medium: __('Medium confidence', 'cartlane'),
    low: __('Low confidence', 'cartlane'),
    none: __('More evidence needed', 'cartlane'),
  };
  return labels[confidence] || labels.none;
}

export function forecastConfidenceVariant(confidence) {
  if (confidence === 'high') return 'success';
  if (confidence === 'medium') return 'info';
  if (confidence === 'low') return 'warning';
  return 'neutral';
}

export function formatForecastMetric(lever, value) {
  return lever.key === 'average_order_value' ? formatMoney(value) : formatPercent(value);
}

export function formatSignedForecastMoney(value) {
  const numeric = Number(value || 0);
  if (numeric > 0) return `+${formatMoney(numeric)}`;
  if (numeric < 0) return `−${formatMoney(Math.abs(numeric))}`;
  return formatMoney(0);
}

export function formatForecastAdjustment(lever, value) {
  const numeric = Number(value || 0);
  const prefix = numeric > 0 ? '+' : '';
  return ['average_order_value', 'offer_coverage'].includes(lever.key)
    ? `${prefix}${formatNumber(numeric, 1)}%`
    : `${prefix}${formatNumber(numeric, 1)} ${__('points', 'cartlane')}`;
}

export function forecastEvidenceLabel(lever, evidence) {
  const sampleSize = formatInt(evidence?.sample_size || 0);
  const labels = {
    checkout_conversion: sprintf(
      /* translators: %s is a checkout session count. */
      __('%s checkout sessions', 'cartlane'),
      sampleSize
    ),
    order_bump_acceptance: sprintf(
      /* translators: %s is an order bump impression count. */
      __('%s bump impressions', 'cartlane'),
      sampleSize
    ),
    recovery_rate: sprintf(
      /* translators: %s is an abandoned-cart count. */
      __('%s abandoned carts', 'cartlane'),
      sampleSize
    ),
    average_order_value: sprintf(
      /* translators: %s is a completed-order count. */
      __('%s completed orders', 'cartlane'),
      sampleSize
    ),
    offer_coverage: sprintf(
      /* translators: %s is a validated offer-impression count. */
      __('%s validated offer impressions', 'cartlane'),
      sampleSize
    ),
  };
  return labels[lever.key] || sampleSize;
}

export function forecastMethodLabel(methodCode) {
  const labels = {
    checkout_sessions_x_conversion_delta_x_aov: __('Checkout sessions × conversion movement × observed AOV', 'cartlane'),
    bump_impressions_x_acceptance_delta_x_revenue_per_accept: __('Bump impressions × acceptance movement × observed revenue per accept', 'cartlane'),
    abandoned_carts_x_recovery_delta_x_recovered_value: __('Abandoned carts × recovery movement × observed recovered value', 'cartlane'),
    observed_revenue_x_aov_percent_delta: __('Observed store revenue × AOV percentage movement', 'cartlane'),
    eligible_population_x_coverage_delta_x_conversion_rate_x_value: __('Eligible traffic × coverage movement × observed conversion × value', 'cartlane'),
  };
  return labels[methodCode] || __('Observed store evidence with a confidence-aware range', 'cartlane');
}

export function forecastEventsRoute(lever, days, evidence = {}) {
  const params = new window.URLSearchParams({ days: String(days) });
  let eventsModule = lever.eventsModule;
  if (lever.key === 'offer_coverage') {
    eventsModule = ['upsell', 'downsell'].includes(evidence?.source_key) ? 'upsell' : 'recommendation';
  }
  if (eventsModule) params.set('module', eventsModule);
  if (lever.key === 'average_order_value') params.set('revenue', 'with');
  return `/analytics/events?${params.toString()}`;
}
