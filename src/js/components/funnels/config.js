import { __ } from '../../lib/i18n.js';

export const STATUS_VARIANTS = {
  active: 'success',
  archived: 'neutral',
  draft: 'warning',
};

export const STATUS_LABELS = {
  active: __('Active', 'cartlane'),
  archived: __('Archived', 'cartlane'),
  draft: __('Draft', 'cartlane'),
};

export const FUNNEL_FILTERS = [
  { value: 'all', label: __('All', 'cartlane') },
  { value: 'active', label: __('Active', 'cartlane') },
  { value: 'draft', label: __('Draft', 'cartlane') },
  { value: 'archived', label: __('Archived', 'cartlane') },
];

export const STEP_TYPE_LABELS = {
  landing: __('Landing', 'cartlane'),
  checkout: __('Checkout', 'cartlane'),
  upsell: __('Upsell', 'cartlane'),
  downsell: __('Downsell', 'cartlane'),
  thankyou: __('Thank you', 'cartlane'),
};

export const STEP_TYPE_TONES = {
  landing: 'entry',
  checkout: 'checkout',
  upsell: 'offer',
  downsell: 'offer',
  thankyou: 'complete',
};

export const FUNNEL_CREATE_TYPES = [
  {
    value: 'store_revenue',
    label: __('Store revenue', 'cartlane'),
    description: __('Start with checkout and order confirmation, then add post-purchase offers.', 'cartlane'),
    recommended: true,
    steps: [__('Checkout', 'cartlane'), __('Thank you', 'cartlane')],
  },
  {
    value: 'product_sales',
    label: __('Product sales', 'cartlane'),
    description: __('Launch a focused landing-to-checkout purchase journey.', 'cartlane'),
    steps: [__('Landing', 'cartlane'), __('Checkout', 'cartlane'), __('Thank you', 'cartlane')],
  },
  {
    value: 'custom',
    label: __('Start from scratch', 'cartlane'),
    description: __('Begin with a blank canvas and build the journey step by step.', 'cartlane'),
    steps: [__('Blank canvas', 'cartlane')],
  },
];

function createStarterNode(id, stepType, x, label) {
  return {
    id,
    type: 'step',
    position: { x, y: 160 },
    data: { label, stepType, pageId: null },
  };
}

function createStarterEdge(source, target) {
  return {
    id: `e-${source}-${target}`,
    source,
    target,
    type: 'smoothstep',
    data: {},
  };
}

export function createStarterFunnelGraph(funnelType = 'custom') {
  if (funnelType === 'store_revenue') {
    const checkoutId = 'checkout-starter';
    const thankYouId = 'thankyou-starter';
    return {
      nodes: [
        createStarterNode(checkoutId, 'checkout', 160, __('Checkout', 'cartlane')),
        createStarterNode(thankYouId, 'thankyou', 480, __('Thank You', 'cartlane')),
      ],
      edges: [createStarterEdge(checkoutId, thankYouId)],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
  }

  if (funnelType === 'product_sales') {
    const landingId = 'landing-starter';
    const checkoutId = 'checkout-starter';
    const thankYouId = 'thankyou-starter';
    return {
      nodes: [
        createStarterNode(landingId, 'landing', 80, __('Landing', 'cartlane')),
        createStarterNode(checkoutId, 'checkout', 360, __('Checkout', 'cartlane')),
        createStarterNode(thankYouId, 'thankyou', 640, __('Thank You', 'cartlane')),
      ],
      edges: [
        createStarterEdge(landingId, checkoutId),
        createStarterEdge(checkoutId, thankYouId),
      ],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
  }

  return { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } };
}

export function getInitialFunnelSettings(funnelType = 'custom') {
  return {
    version: 2,
    funnelType,
    entry: { mode: 'everyone', rules: [] },
    draftMeta: { temporary: true },
    graph: createStarterFunnelGraph(funnelType),
  };
}
