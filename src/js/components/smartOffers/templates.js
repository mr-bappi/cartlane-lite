import { __ } from '../../lib/i18n.js';
import { ruleGroupFromConditions } from '../rules/RuleBuilder.jsx';

function emptyRuleGroup() {
  return ruleGroupFromConditions({});
}

export const SMART_OFFER_TEMPLATES = [
  {
    id: 'side_cart_manual_accessories',
    title: __('Side cart accessory offer', 'cartlane'),
    description: __('Recommend hand-picked add-ons while the cart drawer is open.', 'cartlane'),
    stage: __('Side Cart', 'cartlane'),
    strategy: __('Manual products', 'cartlane'),
    fit: __('Best for warranties, samples, bundles, and low-friction accessories.', 'cartlane'),
    requirements: __('Add real simple product IDs before saving this campaign.', 'cartlane'),
    campaign: {
      title: __('Side cart accessory offer', 'cartlane'),
      status: 'draft',
      placement: 'side_cart',
      recommendationType: 'cart_recommendation',
      sourceType: 'manual',
      sourceValue: {},
      productIds: [],
      conditions: emptyRuleGroup(),
      displaySettings: {},
      template: 'side_cart_manual_accessories',
      priority: 10,
    },
  },
  {
    id: 'product_page_fbt_same_category',
    title: __('Product page frequently bought together', 'cartlane'),
    description: __('Create a product-page bundle block using related products from the same category.', 'cartlane'),
    stage: __('Product Page', 'cartlane'),
    strategy: __('Same-category FBT', 'cartlane'),
    fit: __('Best for complementary catalog items that shoppers compare together.', 'cartlane'),
    requirements: __('Add a source product ID and candidate product IDs before testing the preview.', 'cartlane'),
    campaign: {
      title: __('Frequently bought together offer', 'cartlane'),
      status: 'draft',
      placement: 'product_page',
      recommendationType: 'frequently_bought_together',
      sourceType: 'product_based',
      sourceValue: {
        strategy: 'same_category',
        sourceProductId: 0,
      },
      productIds: [],
      conditions: emptyRuleGroup(),
      displaySettings: {},
      template: 'product_page_fbt_same_category',
      priority: 10,
    },
  },
  {
    id: 'checkout_manual_addon',
    title: __('Checkout add-on offer', 'cartlane'),
    description: __('Offer one-click add-ons near the final checkout decision.', 'cartlane'),
    stage: __('Checkout', 'cartlane'),
    strategy: __('Manual add-ons', 'cartlane'),
    fit: __('Best for gift wrap, priority handling, refills, or small premium extras.', 'cartlane'),
    requirements: __('Add real add-on product IDs before saving this campaign.', 'cartlane'),
    campaign: {
      title: __('Checkout add-on offer', 'cartlane'),
      status: 'draft',
      placement: 'checkout',
      recommendationType: 'checkout_addon',
      sourceType: 'manual',
      sourceValue: {},
      productIds: [],
      conditions: emptyRuleGroup(),
      displaySettings: {},
      template: 'checkout_manual_addon',
      priority: 10,
    },
  },
  {
    id: 'cart_based_cross_sells',
    title: __('Cart-based cross-sells', 'cartlane'),
    description: __('Resolve cross-sell products from items already in the cart.', 'cartlane'),
    stage: __('Side Cart', 'cartlane'),
    strategy: __('Cart-based cross-sells', 'cartlane'),
    fit: __('Best when WooCommerce cross-sell relationships are already curated.', 'cartlane'),
    requirements: __('No products are preselected. Preview with cart product IDs before activating.', 'cartlane'),
    campaign: {
      title: __('Cart-based cross-sell offer', 'cartlane'),
      status: 'draft',
      placement: 'side_cart',
      recommendationType: 'cart_recommendation',
      sourceType: 'cart_based',
      sourceValue: {
        strategy: 'cross_sells',
      },
      productIds: [],
      conditions: emptyRuleGroup(),
      displaySettings: {},
      template: 'cart_based_cross_sells',
      priority: 10,
    },
  },
  {
    id: 'category_product_recommendation',
    title: __('Category-based product recommendation', 'cartlane'),
    description: __('Recommend products from selected WooCommerce categories.', 'cartlane'),
    stage: __('Product Page', 'cartlane'),
    strategy: __('Category based', 'cartlane'),
    fit: __('Best for collection-level merchandising and seasonal product groups.', 'cartlane'),
    requirements: __('Add category IDs and candidate product IDs before using the preview.', 'cartlane'),
    campaign: {
      title: __('Category recommendation offer', 'cartlane'),
      status: 'draft',
      placement: 'product_page',
      recommendationType: 'cart_recommendation',
      sourceType: 'category',
      sourceValue: {
        categoryIds: [],
      },
      productIds: [],
      conditions: emptyRuleGroup(),
      displaySettings: {},
      template: 'category_product_recommendation',
      priority: 10,
    },
  },
];

export function campaignFromTemplate(template) {
  return {
    ...template.campaign,
    conditions: template.campaign.conditions || emptyRuleGroup(),
    sourceValue: { ...(template.campaign.sourceValue || {}) },
    productIds: Array.isArray(template.campaign.productIds) ? [...template.campaign.productIds] : [],
    displaySettings: { ...(template.campaign.displaySettings || {}) },
  };
}
