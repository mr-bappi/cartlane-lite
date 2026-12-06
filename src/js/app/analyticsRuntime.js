import {
  checkoutCohortPresentation,
  clamp,
  eventLabel,
  eventShortLabel,
  formatDate,
  formatInt,
  formatMoney,
  formatNumber,
  formatPercent,
  healthCopy,
  insightCopy,
  insightTitle,
  periodLabel,
  progressClass,
  ratio,
  sprintfSafe,
} from '../components/analytics/shared/utils.js';

/**
 * Stable Analytics formatting contract exposed to CartLane Pro.
 *
 * Data engines and premium presentation remain outside this adapter. Only
 * shared, deterministic formatters used by both editions are exposed.
 */
export const analyticsRuntime = Object.freeze({
  checkoutCohortPresentation,
  clamp,
  eventLabel,
  eventShortLabel,
  formatDate,
  formatInt,
  formatMoney,
  formatNumber,
  formatPercent,
  healthCopy,
  insightCopy,
  insightTitle,
  periodLabel,
  progressClass,
  ratio,
  sprintfSafe,
});
