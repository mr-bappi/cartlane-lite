import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Eye,
  Gift,
  MailCheck,
  MailX,
  MousePointerClick,
  RotateCcw,
  Settings2,
  ShoppingCart,
  Sparkles,
  Split,
  Tag,
  Trash2
} from 'lucide-react';
import { __ } from "../../../lib/i18n.js";
import { eventLabel } from "../shared/utils.js";

export function eventToneClass(value) {
  return `is-${getEventConfig(value).tone}`;
}

export function eventFamilyClass(value) {
  return `is-${getEventConfig(value).moduleKey}`;
}

export function getEventConfig(value) {
  const type = String(value || '').toLowerCase();
  const configs = {
    order_placed: config({
      eyebrow: __("Placed order", "cartlane"),
      title: __("Order placed", "cartlane"),
      source: __("Checkout", "cartlane"),
      moduleKey: 'checkout',
      status: __("Awaiting payment", "cartlane"),
      contextTitle: __("Order context", "cartlane"),
      note: __("Checkout order created without completed revenue attribution", "cartlane"),
      tone: 'info',
      icon: CreditCard
    }),
    order_completed: config({
      eyebrow: __("Completed order", "cartlane"),
      title: __("Order completed", "cartlane"),
      source: __("Checkout", "cartlane"),
      moduleKey: 'checkout',
      status: __("Completed", "cartlane"),
      contextTitle: __("Order context", "cartlane"),
      note: __("Completed store order revenue", "cartlane"),
      tone: 'success',
      icon: CheckCircle2
    }),
    checkout_view: config({
      eyebrow: __("Checkout session", "cartlane"),
      title: __("Checkout viewed", "cartlane"),
      source: __("Checkout", "cartlane"),
      moduleKey: 'checkout',
      status: __("Session viewed", "cartlane"),
      contextTitle: __("Session context", "cartlane"),
      note: __("Checkout session activity", "cartlane"),
      tone: 'info',
      icon: CreditCard
    }),
    bump_impression: bumpConfig(__("Order bump shown", "cartlane"), __("Impression", "cartlane"), __("No revenue attributed yet", "cartlane"), Eye),
    bump_accepted: bumpConfig(__("Order bump accepted", "cartlane"), __("Accepted", "cartlane"), __("Incremental bump signal", "cartlane"), Gift),
    bump_converted: bumpConfig(__("Order bump paid conversion", "cartlane"), __("Converted", "cartlane"), __("Paid order-bump revenue", "cartlane"), Gift),
    abandon_email_sent: recoveryConfig(__("Recovery email sent", "cartlane"), __("Email sent", "cartlane"), MailCheck, 'success'),
    abandon_email_failed: recoveryConfig(__("Recovery email failed", "cartlane"), __("Delivery failed", "cartlane"), MailX, 'warning'),
    cart_abandoned: recoveryConfig(__("Cart marked abandoned", "cartlane"), __("Abandoned", "cartlane"), ShoppingCart, 'warning'),
    cart_recovered: recoveryConfig(__("Cart recovered", "cartlane"), __("Recovered", "cartlane"), RotateCcw, 'success'),
    abandoned_cart_recovery_clicked: recoveryConfig(__("Recovery link clicked", "cartlane"), __("Cart restored", "cartlane"), MousePointerClick, 'info'),
    abandon_recovery_clicked: recoveryConfig(__("Recovery link clicked", "cartlane"), __("Cart restored", "cartlane"), MousePointerClick, 'info'),
    add_to_cart: storefrontConfig(__("Product added to cart", "cartlane"), __("Added", "cartlane"), ShoppingCart),
    remove_from_cart: storefrontConfig(__("Product removed from cart", "cartlane"), __("Removed", "cartlane"), Trash2),
    coupon_applied: storefrontConfig(__("Coupon applied", "cartlane"), __("Applied", "cartlane"), Tag),
    configuration_changed: config({
      eyebrow: __("Configuration change", "cartlane"),
      title: __("CartLane configuration changed", "cartlane"),
      source: __("Configuration", "cartlane"),
      moduleKey: 'configuration',
      status: __("Recorded", "cartlane"),
      contextTitle: __("Change context", "cartlane"),
      note: __("Privacy-safe configuration activity used to explain health score movement", "cartlane"),
      tone: 'neutral',
      icon: Settings2
    }),
    plugin_migration_completed: config({
      eyebrow: __("Operations event", "cartlane"),
      title: __("CartLane data migration completed", "cartlane"),
      source: __("Operations", "cartlane"),
      moduleKey: 'analytics',
      status: __("System record", "cartlane"),
      contextTitle: __("Migration context", "cartlane"),
      note: __("Internal migration record used for operational history and support", "cartlane"),
      tone: 'neutral',
      icon: Settings2
    }),
    plugin_release_completed: config({
      eyebrow: __("Operations event", "cartlane"),
      title: __("CartLane plugin update completed", "cartlane"),
      source: __("Operations", "cartlane"),
      moduleKey: 'analytics',
      status: __("System record", "cartlane"),
      contextTitle: __("Release context", "cartlane"),
      note: __("Internal update record used for operational history and support", "cartlane"),
      tone: 'neutral',
      icon: Settings2
    }),
    revenue_opportunity_viewed: config({
      eyebrow: __("Revenue opportunity", "cartlane"),
      title: __("Revenue opportunity viewed", "cartlane"),
      source: __("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: __("Viewed", "cartlane"),
      contextTitle: __("Opportunity context", "cartlane"),
      note: __("Privacy-safe lifecycle telemetry used to reduce repeated recommendations", "cartlane"),
      tone: 'info',
      icon: Eye
    }),
    revenue_opportunity_actioned: config({
      eyebrow: __("Revenue opportunity", "cartlane"),
      title: __("Revenue opportunity action started", "cartlane"),
      source: __("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: __("Actioned", "cartlane"),
      contextTitle: __("Opportunity context", "cartlane"),
      note: __("Privacy-safe lifecycle telemetry used by the deterministic cooldown policy", "cartlane"),
      tone: 'success',
      icon: MousePointerClick
    }),
    revenue_opportunity_dismissed: config({
      eyebrow: __("Revenue opportunity", "cartlane"),
      title: __("Revenue opportunity dismissed", "cartlane"),
      source: __("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: __("Dismissed", "cartlane"),
      contextTitle: __("Opportunity context", "cartlane"),
      note: __("Privacy-safe temporary dismissal recorded for lifecycle history", "cartlane"),
      tone: 'neutral',
      icon: Trash2
    }),
    revenue_opportunity_restored: config({
      eyebrow: __("Revenue opportunity", "cartlane"),
      title: __("Revenue opportunity restored", "cartlane"),
      source: __("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: __("Restored", "cartlane"),
      contextTitle: __("Opportunity context", "cartlane"),
      note: __("Privacy-safe lifecycle restoration recorded by Revenue Intelligence", "cartlane"),
      tone: 'info',
      icon: RotateCcw
    }),
    recommendation_impression: recommendationConfig(__("Recommendation shown", "cartlane"), __("Impression", "cartlane"), Eye),
    recommendation_click: recommendationConfig(__("Recommendation clicked", "cartlane"), __("Clicked", "cartlane"), MousePointerClick),
    recommendation_accepted: recommendationConfig(__("Recommendation accepted", "cartlane"), __("Accepted", "cartlane"), Sparkles),
    recommendation_revenue: recommendationConfig(__("Recommendation converted", "cartlane"), __("Converted", "cartlane"), CheckCircle2, 'success'),
    funnel_view: funnelConfig(__("Funnel viewed", "cartlane"), __("Viewed", "cartlane"), Eye),
    funnel_step_view: funnelConfig(__("Funnel step viewed", "cartlane"), __("Step viewed", "cartlane"), Split),
    funnel_completed: funnelConfig(__("Funnel completed", "cartlane"), __("Completed", "cartlane"), CheckCircle2, 'success'),
    upsell_viewed: upsellConfig(__("Upsell viewed", "cartlane"), __("Viewed", "cartlane"), Eye),
    upsell_impression: upsellConfig(__("Upsell shown", "cartlane"), __("Impression", "cartlane"), Eye),
    upsell_accepted: upsellConfig(__("Upsell accepted", "cartlane"), __("Accepted", "cartlane"), Gift, 'success'),
    upsell_declined: upsellConfig(__("Upsell declined", "cartlane"), __("Declined", "cartlane"), MousePointerClick, 'neutral'),
    upsell_rejected: upsellConfig(__("Upsell declined", "cartlane"), __("Declined", "cartlane"), MousePointerClick, 'neutral'),
    upsell_payment_failed: upsellConfig(__("Upsell payment failed", "cartlane"), __("Payment failed", "cartlane"), AlertTriangle, 'warning'),
    upsell_revenue: upsellConfig(__("Upsell converted", "cartlane"), __("Converted", "cartlane"), CheckCircle2, 'success'),
    downsell_viewed: downsellConfig(__("Downsell viewed", "cartlane"), __("Viewed", "cartlane"), Eye),
    downsell_impression: downsellConfig(__("Downsell shown", "cartlane"), __("Impression", "cartlane"), Eye),
    downsell_accepted: downsellConfig(__("Downsell accepted", "cartlane"), __("Accepted", "cartlane"), Gift, 'success'),
    downsell_declined: downsellConfig(__("Downsell declined", "cartlane"), __("Declined", "cartlane"), MousePointerClick, 'neutral'),
    downsell_rejected: downsellConfig(__("Downsell declined", "cartlane"), __("Declined", "cartlane"), MousePointerClick, 'neutral'),
    downsell_payment_failed: downsellConfig(__("Downsell payment failed", "cartlane"), __("Payment failed", "cartlane"), AlertTriangle, 'warning'),
    downsell_revenue: downsellConfig(__("Downsell converted", "cartlane"), __("Converted", "cartlane"), CheckCircle2, 'success')
  };

  return configs[type] || config({
    eyebrow: __("Analytics event", "cartlane"),
    title: eventLabel(type),
    source: __("Analytics", "cartlane"),
    moduleKey: 'analytics',
    status: __("Recorded", "cartlane"),
    contextTitle: __("Event context", "cartlane"),
    note: __("Captured analytics signal", "cartlane"),
    tone: 'neutral',
    icon: MousePointerClick
  });
}

function config({ eyebrow, title, source, moduleKey, status, contextTitle, note, tone, icon }) {
  return { eyebrow, title, source, moduleKey, status, contextTitle, note, tone, icon };
}

function bumpConfig(title, status, note, icon) {
  return config({ eyebrow: __("Order bump", "cartlane"), title, source: __("Order Bump", "cartlane"), moduleKey: 'order_bump', status, contextTitle: __("Offer context", "cartlane"), note, tone: 'warning', icon });
}

function recoveryConfig(title, status, icon, tone) {
  return config({ eyebrow: __("Recovery sequence", "cartlane"), title, source: __("Recovery", "cartlane"), moduleKey: 'recovery', status, contextTitle: __("Recovery context", "cartlane"), note: __("Abandoned-cart recovery activity", "cartlane"), tone, icon });
}

function storefrontConfig(title, status, icon) {
  return config({ eyebrow: __("Cart activity", "cartlane"), title, source: __("Storefront", "cartlane"), moduleKey: 'storefront', status, contextTitle: __("Cart context", "cartlane"), note: __("Storefront conversion activity", "cartlane"), tone: 'info', icon });
}

function recommendationConfig(title, status, icon, tone = 'info') {
  return config({ eyebrow: __("Smart offer", "cartlane"), title, source: __("Smart Offers", "cartlane"), moduleKey: 'recommendations', status, contextTitle: __("Recommendation context", "cartlane"), note: __("Product recommendation activity", "cartlane"), tone, icon });
}

function funnelConfig(title, status, icon, tone = 'info') {
  return config({ eyebrow: __("Funnel journey", "cartlane"), title, source: __("Funnels", "cartlane"), moduleKey: 'funnels', status, contextTitle: __("Funnel context", "cartlane"), note: __("Customer funnel activity", "cartlane"), tone, icon });
}

function upsellConfig(title, status, icon, tone = 'warning') {
  return config({ eyebrow: __("Post-purchase upsell", "cartlane"), title, source: __("Upsells", "cartlane"), moduleKey: 'upsells', status, contextTitle: __("Upsell context", "cartlane"), note: __("Post-purchase offer activity", "cartlane"), tone, icon });
}

function downsellConfig(title, status, icon, tone = 'warning') {
  return config({ eyebrow: __("Post-purchase downsell", "cartlane"), title, source: __("Upsells", "cartlane"), moduleKey: 'upsells', status, contextTitle: __("Downsell context", "cartlane"), note: __("Post-purchase fallback offer activity", "cartlane"), tone, icon });
}
