import {
  BarChart3,
  FlaskConical,
  RefreshCcw,
  Workflow,
} from 'lucide-react';
import { __ } from '../../lib/i18n.js';

export const HERO_PROOF = [
  __('Existing settings stay intact', 'cartlane'),
  __('Activate only the workflows you need', 'cartlane'),
  __('Modular storefront loading', 'cartlane'),
];

export const PRICE_ITEMS = [
  __('All CartLane Pro workflows', 'cartlane'),
  __('Existing configuration preserved', 'cartlane'),
  __('Updates and support per license terms', 'cartlane'),
];

export const OUTCOMES = [
  {
    id: 'build',
    label: __('Build', 'cartlane'),
    title: __('Funnels and post-purchase offers', 'cartlane'),
    description: __('Connect checkout, upsell, and downsell steps into focused revenue journeys.', 'cartlane'),
    Icon: Workflow,
  },
  {
    id: 'test',
    label: __('Test', 'cartlane'),
    title: __('Controlled A/B experiments', 'cartlane'),
    description: __('Compare offers, pricing, and layouts with clear performance signals.', 'cartlane'),
    Icon: FlaskConical,
  },
  {
    id: 'recover',
    label: __('Recover', 'cartlane'),
    title: __('Automated cart recovery', 'cartlane'),
    description: __('Run sequenced follow-ups and bring high-intent shoppers back to checkout.', 'cartlane'),
    Icon: RefreshCcw,
  },
  {
    id: 'measure',
    label: __('Measure', 'cartlane'),
    title: __('Extended revenue analytics', 'cartlane'),
    description: __('Understand which offers, workflows, and campaigns create measurable value.', 'cartlane'),
    Icon: BarChart3,
  },
];

export const FEATURES = {
  funnels: {
    label: __('Funnels', 'cartlane'),
    title: __('Build post-purchase journeys visually.', 'cartlane'),
    description: __('Connect accepted and declined offer paths, apply targeting rules, and keep the complete workflow inside CartLane.', 'cartlane'),
    badge: __('Visual builder', 'cartlane'),
    visualTitle: __('Post-purchase funnel', 'cartlane'),
    path: __('cartlane / funnels / premium-warranty', 'cartlane'),
    meta: [__('Branching paths', 'cartlane'), __('Targeting rules', 'cartlane'), __('One-click offers', 'cartlane')],
    points: [
      __('Sequence primary offers, accepted paths, and decline fallbacks.', 'cartlane'),
      __('Target journeys by product, order value, or customer context.', 'cartlane'),
      __('Keep the original WooCommerce order workflow connected.', 'cartlane'),
    ],
    visual: 'funnel',
  },
  testing: {
    label: __('A/B Tests', 'cartlane'),
    title: __('Test offers with clear winner visibility.', 'cartlane'),
    description: __('Compare offer layouts, messages, products, and pricing before making permanent campaign decisions.', 'cartlane'),
    badge: __('Experiment view', 'cartlane'),
    visualTitle: __('Offer experiment', 'cartlane'),
    path: __('cartlane / tests / upsell-layout', 'cartlane'),
    meta: [__('Variant testing', 'cartlane'), __('Conversion signals', 'cartlane'), __('Winner rollout', 'cartlane')],
    points: [
      __('Split traffic between controlled offer variations.', 'cartlane'),
      __('Review acceptance and attributed revenue by variant.', 'cartlane'),
      __('Promote the stronger experience when the signal is clear.', 'cartlane'),
    ],
    visual: 'testing',
  },
  recovery: {
    label: __('Recovery', 'cartlane'),
    title: __('Recover carts with structured follow-up flows.', 'cartlane'),
    description: __('Create sequenced recovery campaigns with timing, incentives, and customer-value rules from one workflow.', 'cartlane'),
    badge: __('Automation flow', 'cartlane'),
    visualTitle: __('Recovery sequence', 'cartlane'),
    path: __('cartlane / recovery / campaign-04', 'cartlane'),
    meta: [__('Multi-step sequence', 'cartlane'), __('Value rules', 'cartlane'), __('Recovery attribution', 'cartlane')],
    points: [
      __('Send reminder, incentive, and final follow-up messages in sequence.', 'cartlane'),
      __('Prioritize recovery paths by cart value and customer context.', 'cartlane'),
      __('See which step returns the shopper to checkout.', 'cartlane'),
    ],
    visual: 'recovery',
  },
  analytics: {
    label: __('Analytics', 'cartlane'),
    title: __('See where Pro contributes revenue.', 'cartlane'),
    description: __('Review module-level performance, campaign trends, and the workflows that create measurable outcomes.', 'cartlane'),
    badge: __('Revenue view', 'cartlane'),
    visualTitle: __('Revenue analytics', 'cartlane'),
    path: __('cartlane / analytics / revenue', 'cartlane'),
    meta: [__('Attribution', 'cartlane'), __('Trend analysis', 'cartlane'), __('Module breakdown', 'cartlane')],
    points: [
      __('Separate bump, funnel, upsell, and recovery contribution.', 'cartlane'),
      __('Identify the campaigns creating the strongest results.', 'cartlane'),
      __('Use extended reporting ranges for better decisions.', 'cartlane'),
    ],
    visual: 'analytics',
  },
};

export const FEATURE_KEYS = Object.keys(FEATURES);

export const COMPARISON_ROWS = [
  {
    capability: __('Side cart and checkout tools', 'cartlane'),
    free: __('Included', 'cartlane'),
    pro: __('Included', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Active order bumps', 'cartlane'),
    free: __('1 campaign', 'cartlane'),
    pro: __('Unlimited', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Post-purchase funnels', 'cartlane'),
    free: __('Not included', 'cartlane'),
    pro: __('Included', 'cartlane'),
    freeIncluded: false,
    proIncluded: true,
  },
  {
    capability: __('A/B testing', 'cartlane'),
    free: __('Not included', 'cartlane'),
    pro: __('Included', 'cartlane'),
    freeIncluded: false,
    proIncluded: true,
  },
  {
    capability: __('Recovery workflows', 'cartlane'),
    free: __('Essential', 'cartlane'),
    pro: __('Advanced', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Analytics range', 'cartlane'),
    free: __('Core', 'cartlane'),
    pro: __('Extended', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Priority support', 'cartlane'),
    free: __('Not included', 'cartlane'),
    pro: __('Per license terms', 'cartlane'),
    freeIncluded: false,
    proIncluded: true,
  },
];

export const ASSURANCES = [
  __('Current CartLane settings remain in place', 'cartlane'),
  __('Free modules continue working', 'cartlane'),
  __('Pro workflows unlock after activation', 'cartlane'),
  __('Shared data is not removed by deactivation', 'cartlane'),
];

export const FAQS = [
  {
    question: __('Will my existing settings remain?', 'cartlane'),
    answer: __('Yes. CartLane Pro extends the Free plugin, so your current side cart, checkout, offer, and campaign configuration remains available after activation.', 'cartlane'),
  },
  {
    question: __('Is this a recurring subscription?', 'cartlane'),
    answer: __('This page presents a one-time, single-site license. Final update and support terms follow the terms shown on the purchase page.', 'cartlane'),
  },
  {
    question: __('What happens if Pro is deactivated?', 'cartlane'),
    answer: __('CartLane Free continues working and shared data remains stored. Pro-only execution and editing pause until Pro is activated again.', 'cartlane'),
  },
  {
    question: __('Will upgrading slow down the storefront?', 'cartlane'),
    answer: __('CartLane uses modular loading patterns so feature assets can be limited to the storefront surfaces where they are required.', 'cartlane'),
  },
];
