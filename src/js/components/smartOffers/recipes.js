import { __ } from '../../lib/i18n.js';
import { SMART_OFFER_TEMPLATES, campaignFromTemplate } from './templates.js';

function templateById(templateId) {
  return SMART_OFFER_TEMPLATES.find((template) => template.id === templateId) || SMART_OFFER_TEMPLATES[0];
}

function recipeStep(templateId, title, note) {
  const template = templateById(templateId);

  return {
    id: templateId,
    title,
    note,
    stage: template.stage,
    strategy: template.strategy,
    template,
  };
}

export const SMART_OFFER_RECIPES = [
  {
    id: 'cart_drawer_aov_lift',
    title: __('Cart drawer AOV lift', 'cartlane'),
    goal: __('Start with a low-friction side-cart add-on, then test checkout add-ons after product selection is confirmed.', 'cartlane'),
    badge: __('AOV', 'cartlane'),
    steps: [
      recipeStep(
        'side_cart_manual_accessories',
        __('Side cart accessory draft', 'cartlane'),
        __('Add one to three simple add-ons that fit the cart drawer.', 'cartlane')
      ),
      recipeStep(
        'checkout_manual_addon',
        __('Checkout add-on draft', 'cartlane'),
        __('Reuse proven add-ons near the final checkout decision.', 'cartlane')
      ),
    ],
  },
  {
    id: 'product_page_bundle_starter',
    title: __('Product page bundle starter', 'cartlane'),
    goal: __('Build a product-page comparison moment with same-category recommendations before moving the offer into cart.', 'cartlane'),
    badge: __('Bundle', 'cartlane'),
    steps: [
      recipeStep(
        'product_page_fbt_same_category',
        __('Frequently bought together draft', 'cartlane'),
        __('Choose a source product and candidates that shoppers compare together.', 'cartlane')
      ),
      recipeStep(
        'cart_based_cross_sells',
        __('Cart follow-up draft', 'cartlane'),
        __('Use WooCommerce cross-sells once the product reaches the cart.', 'cartlane')
      ),
    ],
  },
  {
    id: 'checkout_value_booster',
    title: __('Checkout value booster', 'cartlane'),
    goal: __('Create a focused checkout add-on campaign for small services, handling, refills, or warranty-style extras.', 'cartlane'),
    badge: __('Checkout', 'cartlane'),
    steps: [
      recipeStep(
        'checkout_manual_addon',
        __('Checkout add-on draft', 'cartlane'),
        __('Pick one-click add-on products and keep the campaign focused.', 'cartlane')
      ),
    ],
  },
  {
    id: 'category_merchandising_starter',
    title: __('Category merchandising starter', 'cartlane'),
    goal: __('Use category-led recommendations for seasonal collections or curated product groups.', 'cartlane'),
    badge: __('Category', 'cartlane'),
    steps: [
      recipeStep(
        'category_product_recommendation',
        __('Category recommendation draft', 'cartlane'),
        __('Add category IDs and candidate products before previewing.', 'cartlane')
      ),
      recipeStep(
        'product_page_fbt_same_category',
        __('Product-page bundle draft', 'cartlane'),
        __('Layer a product-page bundle once the category group is ready.', 'cartlane')
      ),
    ],
  },
];

export function campaignFromRecipe(recipe) {
  const firstStep = recipe?.steps?.[0];
  const template = firstStep?.template || SMART_OFFER_TEMPLATES[0];
  const campaign = campaignFromTemplate(template);

  return {
    ...campaign,
    title: firstStep?.title || campaign.title,
    template: `recipe_${recipe?.id || template.id}`,
    displaySettings: {
      ...(campaign.displaySettings || {}),
      recipeId: recipe?.id || '',
      recipeTitle: recipe?.title || '',
      recipeStep: firstStep?.id || template.id,
    },
  };
}
