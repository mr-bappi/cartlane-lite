import {
  BarChart3,
  FlaskConical,
  RefreshCcw,
  Workflow,
} from 'lucide-react';
import { __ } from '../../lib/i18n.js';

export const HERO_PROOF = [
  __('Settings stay safe', 'cartlane'),
  __('Choose only what you need', 'cartlane'),
  __('Light storefront loading', 'cartlane'),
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
    description: __('Build connected post-purchase paths without replacing WooCommerce checkout.', 'cartlane'),
    Icon: Workflow,
  },
  {
    id: 'test',
    label: __('Test', 'cartlane'),
    title: __('Controlled A/B experiments', 'cartlane'),
    description: __('Compare offers, copy, pricing, and layouts with cleaner winner visibility.', 'cartlane'),
    Icon: FlaskConical,
  },
  {
    id: 'recover',
    label: __('Recover', 'cartlane'),
    title: __('Automated cart recovery', 'cartlane'),
    description: __('Run sequenced follow-ups for shoppers who leave before checkout completes.', 'cartlane'),
    Icon: RefreshCcw,
  },
  {
    id: 'measure',
    label: __('Measure', 'cartlane'),
    title: __('Extended revenue analytics', 'cartlane'),
    description: __('Track which offers, workflows, and campaigns contribute revenue.', 'cartlane'),
    Icon: BarChart3,
  },
];

export const COMPARISON_ROWS = [
  {
    capability: __('Side cart and checkout', 'cartlane'),
    free: __('Included', 'cartlane'),
    pro: __('Included', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Order bumps', 'cartlane'),
    free: __('Starter campaign', 'cartlane'),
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
    capability: __('Smart offers and pricing', 'cartlane'),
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
    capability: __('Cart recovery automation', 'cartlane'),
    free: __('Essential', 'cartlane'),
    pro: __('Advanced campaigns', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Analytics history and export', 'cartlane'),
    free: __('Bounded preview', 'cartlane'),
    pro: __('Complete history', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Customer and event intelligence', 'cartlane'),
    free: __('Latest activity', 'cartlane'),
    pro: __('Complete workspace', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Payment integrations', 'cartlane'),
    free: __('Read-only overview', 'cartlane'),
    pro: __('Protected setup', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
  {
    capability: __('Updates and support', 'cartlane'),
    free: __('Free updates', 'cartlane'),
    pro: __('License terms', 'cartlane'),
    freeIncluded: true,
    proIncluded: true,
  },
];

export const FAQS = [
  {
    question: __('Will my existing settings remain?', 'cartlane'),
    answer: __('Yes. CartLane Pro extends your current setup, so side cart, checkout, offers, and recovery settings remain available after activation.', 'cartlane'),
  },
  {
    question: __('Is this a recurring subscription?', 'cartlane'),
    answer: __('No. This page presents a one-time, single-site license. Update and support terms follow the purchase page.', 'cartlane'),
  },
  {
    question: __('Where do I buy and download Pro?', 'cartlane'),
    answer: __('Use the CodeCanyon purchase link, then download CartLane Pro from your Envato account and activate it on this store.', 'cartlane'),
  },
  {
    question: __('What happens if Pro is deactivated?', 'cartlane'),
    answer: __('CartLane Free keeps running and shared data stays stored. Pro-only workflows pause until the license is active again.', 'cartlane'),
  },
];

export const PURCHASE_STEPS = [
  __('Buy the one-time license', 'cartlane'),
  __('Download CartLane Pro', 'cartlane'),
  __('Activate it on this store', 'cartlane'),
];
