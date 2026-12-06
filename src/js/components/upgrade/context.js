import { __ } from '../../lib/i18n.js';

const DEFAULT_RETURN_PATH = '/';

const CONTEXTS = {
  funnels: {
    feature: 'funnels',
    sourceLabel: __('Funnels', 'cartlane'),
    title: __('Build complete post-purchase journeys.', 'cartlane'),
    description: __('Connect upsells, downsells, targeting rules, and accepted or declined paths without rebuilding your current CartLane setup.', 'cartlane'),
    actionLabel: __('Unlock funnel workflows', 'cartlane'),
    returnLabel: __('Back to Funnels', 'cartlane'),
    returnPath: '/funnels',
    comparisonCapability: __('Post-purchase funnels', 'cartlane'),
  },
  funnel_builder: {
    feature: 'funnel_builder',
    sourceLabel: __('Funnel Builder', 'cartlane'),
    title: __('Turn post-purchase ideas into connected flows.', 'cartlane'),
    description: __('Design accepted and declined offer paths with authoritative targeting and checkout-safe execution.', 'cartlane'),
    actionLabel: __('Unlock the funnel builder', 'cartlane'),
    returnLabel: __('Back to Funnel Builder', 'cartlane'),
    returnPath: '/funnels',
    comparisonCapability: __('Post-purchase funnels', 'cartlane'),
  },
  upsells: {
    feature: 'upsells',
    sourceLabel: __('Upsells', 'cartlane'),
    title: __('Add one-click offers after checkout.', 'cartlane'),
    description: __('Create post-purchase upsells and downsells while preserving the original WooCommerce order workflow.', 'cartlane'),
    actionLabel: __('Unlock post-purchase offers', 'cartlane'),
    returnLabel: __('Back to Upsells', 'cartlane'),
    returnPath: '/upsells',
    comparisonCapability: __('Post-purchase funnels', 'cartlane'),
  },
  smart_offers: {
    feature: 'smart_offers',
    sourceLabel: __('Smart Offers', 'cartlane'),
    title: __('Show more relevant offers across the journey.', 'cartlane'),
    description: __('Use product and cart context to run targeted recommendation campaigns at the moments that matter.', 'cartlane'),
    actionLabel: __('Unlock Smart Offers', 'cartlane'),
    returnLabel: __('Back to Smart Offers', 'cartlane'),
    returnPath: '/recommendations',
    comparisonCapability: __('Smart offers and pricing', 'cartlane'),
  },
  ab_tests: {
    feature: 'ab_tests',
    sourceLabel: __('A/B Tests', 'cartlane'),
    title: __('Test conversion decisions before rolling them out.', 'cartlane'),
    description: __('Compare controlled offer variations and use measured acceptance and revenue evidence to choose the stronger experience.', 'cartlane'),
    actionLabel: __('Unlock controlled experiments', 'cartlane'),
    returnLabel: __('Back to A/B Tests', 'cartlane'),
    returnPath: '/ab-tests',
    comparisonCapability: __('A/B testing', 'cartlane'),
  },
  pricing: {
    feature: 'pricing',
    sourceLabel: __('Dynamic Pricing', 'cartlane'),
    title: __('Create pricing rules that respond to cart context.', 'cartlane'),
    description: __('Build targeted discount campaigns with authoritative conditions and repeat-safe WooCommerce totals handling.', 'cartlane'),
    actionLabel: __('Unlock dynamic pricing', 'cartlane'),
    returnLabel: __('Back to Pricing', 'cartlane'),
    returnPath: '/pricing',
    comparisonCapability: __('Smart offers and pricing', 'cartlane'),
  },
  integrations: {
    feature: 'integrations',
    sourceLabel: __('Payment Integrations', 'cartlane'),
    title: __('Validate post-purchase readiness with real store context.', 'cartlane'),
    description: __('Manage protected provider settings, inspect compatible gateways, and run readiness checks without capturing payment.', 'cartlane'),
    actionLabel: __('Unlock gateway readiness', 'cartlane'),
    returnLabel: __('Back to Integrations', 'cartlane'),
    returnPath: '/integrations',
    comparisonCapability: __('Payment integrations', 'cartlane'),
  },
  abandoned_cart_recovery: {
    feature: 'abandoned_cart_recovery',
    sourceLabel: __('Recovery Campaigns', 'cartlane'),
    title: __('Recover more carts with structured follow-up workflows.', 'cartlane'),
    description: __('Add sequenced campaigns, advanced targeting, coupon lifecycle controls, and campaign-level attribution to CartLane recovery.', 'cartlane'),
    actionLabel: __('Unlock advanced recovery', 'cartlane'),
    returnLabel: __('Back to Abandoned Cart', 'cartlane'),
    returnPath: '/abandoned-cart',
    comparisonCapability: __('Cart recovery automation', 'cartlane'),
  },
  analytics_extended_history: {
    feature: 'analytics_extended_history',
    sourceLabel: __('Extended Analytics History', 'cartlane'),
    title: __('Review performance across longer decision windows.', 'cartlane'),
    description: __('Use 30-day, 90-day, and yearly ranges to compare store performance beyond the bounded Free dashboard window.', 'cartlane'),
    actionLabel: __('Unlock extended Analytics history', 'cartlane'),
    returnLabel: __('Back to Store Performance', 'cartlane'),
    returnPath: '/',
    comparisonCapability: __('Analytics history and export', 'cartlane'),
  },
  analytics_intelligence: {
    feature: 'analytics_intelligence',
    sourceLabel: __('Revenue Intelligence', 'cartlane'),
    title: __('Turn revenue signals into clear next actions.', 'cartlane'),
    description: __('Prioritize evidence-backed opportunities, review dimension health, and model measured revenue scenarios.', 'cartlane'),
    actionLabel: __('Unlock revenue intelligence', 'cartlane'),
    returnLabel: __('Back to Revenue Analytics', 'cartlane'),
    returnPath: '/analytics?section=revenue',
    comparisonCapability: __('Customer and event intelligence', 'cartlane'),
  },
  analytics_forecast: {
    feature: 'analytics_forecast',
    sourceLabel: __('Revenue Forecast', 'cartlane'),
    title: __('Model measured revenue scenarios with confidence.', 'cartlane'),
    description: __('Use bounded evidence and explicit assumptions to understand the potential impact of checkout, offer, recovery, and AOV improvements.', 'cartlane'),
    actionLabel: __('Unlock revenue forecasting', 'cartlane'),
    returnLabel: __('Back to Revenue Analytics', 'cartlane'),
    returnPath: '/analytics?section=revenue',
    comparisonCapability: __('Customer and event intelligence', 'cartlane'),
  },
  analytics_offer_intelligence: {
    feature: 'analytics_offer_intelligence',
    sourceLabel: __('Offer Intelligence', 'cartlane'),
    title: __('See which offers create measurable revenue.', 'cartlane'),
    description: __('Compare offer-level acceptance, attribution, and needs-attention evidence across CartLane growth modules.', 'cartlane'),
    actionLabel: __('Unlock offer intelligence', 'cartlane'),
    returnLabel: __('Back to Offer Analytics', 'cartlane'),
    returnPath: '/analytics?section=offers',
    comparisonCapability: __('Customer and event intelligence', 'cartlane'),
  },
  analytics_segments: {
    feature: 'analytics_segments',
    sourceLabel: __('Customer Segments', 'cartlane'),
    title: __('Understand the customer groups behind your revenue.', 'cartlane'),
    description: __('Compare privacy-safe cohorts, movement across periods, and segment-specific event evidence without exposing customer membership.', 'cartlane'),
    actionLabel: __('Unlock customer segments', 'cartlane'),
    returnLabel: __('Back to Customer Analytics', 'cartlane'),
    returnPath: '/analytics?section=customers',
    comparisonCapability: __('Customer and event intelligence', 'cartlane'),
  },
  analytics_timeline: {
    feature: 'analytics_timeline',
    sourceLabel: __('Store Activity', 'cartlane'),
    title: __('Connect store changes to revenue movement.', 'cartlane'),
    description: __('Review retained operational history, category filters, and correlated configuration evidence in one timeline.', 'cartlane'),
    actionLabel: __('Unlock complete store activity', 'cartlane'),
    returnLabel: __('Back to Store Activity', 'cartlane'),
    returnPath: '/analytics?section=activity',
    comparisonCapability: __('Customer and event intelligence', 'cartlane'),
  },
  analytics_event_investigation: {
    feature: 'analytics_event_investigation',
    sourceLabel: __('Event Intelligence', 'cartlane'),
    title: __('Investigate the journey behind every conversion event.', 'cartlane'),
    description: __('Use complete history, advanced filters, similar sessions, and related records to understand what happened before and after an event.', 'cartlane'),
    actionLabel: __('Unlock event intelligence', 'cartlane'),
    returnLabel: __('Back to Analytics Events', 'cartlane'),
    returnPath: '/analytics/events',
    comparisonCapability: __('Customer and event intelligence', 'cartlane'),
  },
  analytics_event_export: {
    feature: 'analytics_event_export',
    sourceLabel: __('Analytics Export', 'cartlane'),
    title: __('Work with complete Analytics history.', 'cartlane'),
    description: __('Filter retained event data, paginate complete results, and export bounded CSV reports for deeper operational review.', 'cartlane'),
    actionLabel: __('Unlock complete event history', 'cartlane'),
    returnLabel: __('Back to Analytics Events', 'cartlane'),
    returnPath: '/analytics/events',
    comparisonCapability: __('Analytics history and export', 'cartlane'),
  },
  checkout: {
    feature: 'checkout',
    sourceLabel: __('Checkout Styles', 'cartlane'),
    title: __('Unlock the complete CartLane design system.', 'cartlane'),
    description: __('Use premium checkout presets alongside advanced funnels, offers, recovery workflows, and Analytics.', 'cartlane'),
    actionLabel: __('Unlock premium checkout styles', 'cartlane'),
    returnLabel: __('Back to Checkout', 'cartlane'),
    returnPath: '/checkout',
    comparisonCapability: __('Side cart and checkout', 'cartlane'),
  },
  order_bumps: {
    feature: 'order_bumps',
    sourceLabel: __('Order Bumps', 'cartlane'),
    title: __('Scale beyond two active order bumps.', 'cartlane'),
    description: __('Run unlimited order-bump campaigns and connect them with post-purchase offers, testing, and advanced reporting.', 'cartlane'),
    actionLabel: __('Unlock unlimited order bumps', 'cartlane'),
    returnLabel: __('Back to Order Bumps', 'cartlane'),
    returnPath: '/order-bumps',
    comparisonCapability: __('Order bumps', 'cartlane'),
  },
};

export const DEFAULT_UPGRADE_CONTEXT = {
  feature: 'pro',
  sourceLabel: __('CartLane Free', 'cartlane'),
  title: __('Unlock the complete revenue workflow.', 'cartlane'),
  description: __('Build post-purchase funnels, test offers, recover abandoned carts, and understand what converts without replacing your current CartLane setup.', 'cartlane'),
  actionLabel: __('Upgrade to CartLane Pro', 'cartlane'),
  returnLabel: __('Back to CartLane', 'cartlane'),
  returnPath: DEFAULT_RETURN_PATH,
  comparisonCapability: '',
};

export function normalizeUpgradeFeature(feature) {
  const key = String(feature || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/-+/g, '_');

  const aliases = {
    recommendations: 'smart_offers',
    smartoffers: 'smart_offers',
    abtests: 'ab_tests',
    funnelbuilder: 'funnel_builder',
    analytics_events: 'analytics_event_investigation',
    analytics_customers: 'analytics_segments',
    analytics_offers: 'analytics_offer_intelligence',
  };

  return aliases[key] || key || 'pro';
}

function hasUnsafeReturnPathCharacter(path) {
  for (let index = 0; index < path.length; index += 1) {
    const characterCode = path.charCodeAt(index);

    if ('\\' === path[index] || characterCode <= 31 || 127 === characterCode) {
      return true;
    }
  }

  return false;
}

export function sanitizeUpgradeReturnPath(value, fallback = DEFAULT_RETURN_PATH) {
  const path = String(value || '').trim();
  const safeFallback = String(fallback || DEFAULT_RETURN_PATH).startsWith('/') ? fallback : DEFAULT_RETURN_PATH;

  if (!path || path.length > 240 || !path.startsWith('/') || path.startsWith('//') || hasUnsafeReturnPathCharacter(path)) {
    return safeFallback;
  }

  return path;
}

export function resolveUpgradeContext(feature, returnPath = '') {
  const key = normalizeUpgradeFeature(feature);
  const context = CONTEXTS[key] || DEFAULT_UPGRADE_CONTEXT;

  return {
    ...context,
    feature: context.feature || key,
    returnPath: sanitizeUpgradeReturnPath(returnPath, context.returnPath),
  };
}

export function buildUpgradePath(feature, returnPath = '') {
  const context = resolveUpgradeContext(feature, returnPath);
  const query = [
    `feature=${encodeURIComponent(context.feature)}`,
    `from=${encodeURIComponent(context.returnPath)}`,
  ];

  return `/upgrade?${query.join('&')}`;
}
