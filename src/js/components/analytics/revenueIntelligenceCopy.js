import { __ } from '../../lib/i18n.js';
import { formatInt, formatPercent, sprintfSafe } from './utils.js';

export const ACTION_ROUTES = {
  configure_recovery: '/abandoned-cart',
  create_order_bump: '/order-bumps',
  review_checkout: '/checkout',
  review_order_bumps: '/order-bumps',
  review_recovery: '/abandoned-cart',
  review_settings: '/settings',
  create_smart_offer: '/recommendations',
  review_smart_offers: '/recommendations',
  create_funnel: '/funnels',
  review_funnels: '/funnels',
  create_upsell: '/upsells',
  review_upsells: '/upsells',
  create_pricing_rule: '/pricing',
  review_pricing: '/pricing',
  create_experiment: '/ab-tests',
  review_experiments: '/ab-tests',
};

export function opportunityTitle(key) {
  const titles = {
    recovery_disabled: __('Activate abandoned cart recovery', 'cartlane'),
    recovery_email_failures: __('Resolve recovery email failures', 'cartlane'),
    order_bump_missing: __('Add an order bump to active checkout traffic', 'cartlane'),
    checkout_conversion_low: __('Investigate checkout drop-off', 'cartlane'),
    order_bump_acceptance_low: __('Improve order bump relevance', 'cartlane'),
    recovery_rate_low: __('Review recovery timing and message sequence', 'cartlane'),
    background_jobs_missing: __('Restore CartLane background processing', 'cartlane'),
    smart_offers_missing: __('Create your first Smart Offer', 'cartlane'),
    smart_offers_inactive: __('Activate an existing Smart Offer', 'cartlane'),
    funnels_missing: __('Build a conversion funnel', 'cartlane'),
    funnels_inactive: __('Publish an existing funnel', 'cartlane'),
    upsells_missing: __('Create a post-purchase upsell', 'cartlane'),
    upsells_inactive: __('Activate an existing upsell', 'cartlane'),
    upsell_payment_failures: __('Resolve upsell payment failures', 'cartlane'),
    upsell_acceptance_low: __('Improve post-purchase offer relevance', 'cartlane'),
    pricing_rules_missing: __('Create a pricing campaign', 'cartlane'),
    pricing_rules_inactive: __('Activate an existing pricing rule', 'cartlane'),
    experiments_missing: __('Start an A/B experiment', 'cartlane'),
    experiments_inactive: __('Resume an existing experiment', 'cartlane'),
  };

  return titles[key] || __('Review this revenue signal', 'cartlane');
}

export function opportunityPriorityLabel(tier) {
  const labels = {
    urgent: __('Urgent priority', 'cartlane'),
    high: __('High priority', 'cartlane'),
    medium: __('Medium priority', 'cartlane'),
    low: __('Low priority', 'cartlane'),
  };

  return labels[tier] || labels.medium;
}

export function opportunityLifecycleLabel(opportunity) {
  const state = String(opportunity?.lifecycle?.state || '');
  const labels = {
    viewed: __('Recently viewed', 'cartlane'),
    actioned: __('Action started', 'cartlane'),
    reopened: __('Reopened', 'cartlane'),
  };

  return labels[state] || '';
}

export function opportunityCooldownLabel(opportunity) {
  const cooldown = opportunity?.cooldown || {};
  if (cooldown.critical_exempt && cooldown.observed) {
    return __('Critical signal stays prioritized', 'cartlane');
  }

  if (!cooldown.active) {
    return '';
  }

  const hours = Math.max(0, Number(cooldown.remaining_hours) || 0);
  if (hours <= 24) {
    return sprintfSafe(
      /* translators: %s is the number of hours before the recommendation returns to normal priority. */
      __('Review again in %s hours', 'cartlane'),
      formatInt(hours)
    );
  }

  return sprintfSafe(
    /* translators: %s is the number of days before the recommendation returns to normal priority. */
    __('Review again in %s days', 'cartlane'),
    formatInt(Math.ceil(hours / 24))
  );
}

export function recentlyResolvedLabel(count) {
  return sprintfSafe(
    /* translators: %s is the number of opportunities resolved since the previous snapshot. */
    __('%s resolved since the previous snapshot', 'cartlane'),
    formatInt(count)
  );
}

export function opportunityDescription(opportunity) {
  const affected = formatInt(opportunity?.affected_count);
  const sample = formatInt(opportunity?.sample_size);
  const value = Number(opportunity?.value || 0);

  switch (opportunity?.key) {
    case 'recovery_disabled':
      return sprintfSafe(
        /* translators: %s is the number of abandoned carts observed. */
        __('Recovery is disabled while %s abandoned carts were observed in this period.', 'cartlane'),
        affected
      );
    case 'recovery_email_failures':
      return sprintfSafe(
        /* translators: %s is the number of failed recovery emails. */
        __('%s recovery emails failed and may be blocking otherwise eligible recoveries.', 'cartlane'),
        affected
      );
    case 'order_bump_missing':
      return sprintfSafe(
        /* translators: %s is the number of checkout sessions without an active order bump. */
        __('%s checkout sessions were observed without an active order bump campaign.', 'cartlane'),
        sample
      );
    case 'checkout_conversion_low':
      return sprintfSafe(
        /* translators: 1: checkout conversion rate, 2: checkout sessions without a completed order. */
        __('Checkout converted at %1$s; %2$s observed sessions did not complete an order.', 'cartlane'),
        formatPercent(value),
        affected
      );
    case 'order_bump_acceptance_low':
      return sprintfSafe(
        /* translators: 1: order bump acceptance rate, 2: unaccepted impressions. */
        __('Order bump acceptance was %1$s across the measured sample, leaving %2$s impressions unaccepted.', 'cartlane'),
        formatPercent(value),
        affected
      );
    case 'recovery_rate_low':
      return sprintfSafe(
        /* translators: 1: abandoned cart recovery rate, 2: carts not recovered. */
        __('Recovery converted at %1$s; %2$s abandoned carts remained unrecovered.', 'cartlane'),
        formatPercent(value),
        affected
      );
    case 'background_jobs_missing':
      return sprintfSafe(
        /* translators: %s is the number of required scheduled jobs that are missing. */
        __('%s required scheduled jobs are not currently available.', 'cartlane'),
        affected
      );
    case 'smart_offers_missing':
      return __('No Smart Offer campaign is configured for product, cart, checkout, or post-purchase placement.', 'cartlane');
    case 'smart_offers_inactive':
      return sprintfSafe(
        /* translators: %s is the number of configured Smart Offer campaigns. */
        __('%s Smart Offer campaigns exist, but none are active.', 'cartlane'),
        sample
      );
    case 'funnels_missing':
      return __('No active CartLane funnel is available to orchestrate the customer journey.', 'cartlane');
    case 'funnels_inactive':
      return sprintfSafe(
        /* translators: %s is the number of configured funnels. */
        __('%s funnels exist, but none are currently active.', 'cartlane'),
        sample
      );
    case 'upsells_missing':
      return __('No post-purchase upsell is configured after checkout.', 'cartlane');
    case 'upsells_inactive':
      return sprintfSafe(
        /* translators: %s is the number of configured upsell offers. */
        __('%s upsell offers exist, but none are active.', 'cartlane'),
        sample
      );
    case 'upsell_payment_failures':
      return sprintfSafe(
        /* translators: %s is the number of failed post-purchase payments. */
        __('%s post-purchase payments failed in the measured sample.', 'cartlane'),
        affected
      );
    case 'upsell_acceptance_low':
      return sprintfSafe(
        /* translators: 1: post-purchase acceptance rate, 2: unaccepted offer views. */
        __('Post-purchase acceptance was %1$s, leaving %2$s measured offer views unaccepted.', 'cartlane'),
        formatPercent(value),
        affected
      );
    case 'pricing_rules_missing':
      return __('No dynamic pricing or BOGO rule is configured.', 'cartlane');
    case 'pricing_rules_inactive':
      return sprintfSafe(
        /* translators: %s is the number of configured pricing rules. */
        __('%s pricing rules exist, but none are active.', 'cartlane'),
        sample
      );
    case 'experiments_missing':
      return __('No A/B experiment is measuring an offer variation.', 'cartlane');
    case 'experiments_inactive':
      return sprintfSafe(
        /* translators: %s is the number of configured experiments. */
        __('%s experiments exist, but none are running or completed.', 'cartlane'),
        sample
      );
    default:
      return __('Open the related CartLane module to inspect the supporting evidence.', 'cartlane');
  }
}

export function actionLabel(action) {
  const labels = {
    configure_recovery: __('Configure recovery', 'cartlane'),
    create_order_bump: __('Create order bump', 'cartlane'),
    review_checkout: __('Review checkout', 'cartlane'),
    review_order_bumps: __('Review order bumps', 'cartlane'),
    review_recovery: __('Review recovery', 'cartlane'),
    review_settings: __('Review settings', 'cartlane'),
    create_smart_offer: __('Create Smart Offer', 'cartlane'),
    review_smart_offers: __('Review Smart Offers', 'cartlane'),
    create_funnel: __('Create funnel', 'cartlane'),
    review_funnels: __('Review funnels', 'cartlane'),
    create_upsell: __('Create upsell', 'cartlane'),
    review_upsells: __('Review upsells', 'cartlane'),
    create_pricing_rule: __('Create pricing rule', 'cartlane'),
    review_pricing: __('Review pricing', 'cartlane'),
    create_experiment: __('Create experiment', 'cartlane'),
    review_experiments: __('Review experiments', 'cartlane'),
  };

  return labels[action] || __('Review signal', 'cartlane');
}

export const DIMENSION_ROUTES = {
  checkout: '/checkout',
  recovery: '/abandoned-cart',
  order_bump: '/order-bumps',
  smart_offers: '/recommendations',
  funnels: '/funnels',
  upsells: '/upsells',
  pricing: '/pricing',
  experiments: '/ab-tests',
  operations: '/settings',
};

export function dimensionTitle(key) {
  const titles = {
    checkout: __('Checkout', 'cartlane'),
    recovery: __('Recovery', 'cartlane'),
    order_bump: __('Order bumps', 'cartlane'),
    smart_offers: __('Smart Offers', 'cartlane'),
    funnels: __('Funnels', 'cartlane'),
    upsells: __('Post-purchase upsells', 'cartlane'),
    pricing: __('Dynamic pricing', 'cartlane'),
    experiments: __('Experiments', 'cartlane'),
    operations: __('System operations', 'cartlane'),
  };

  return titles[key] || __('Revenue signal', 'cartlane');
}

export function dimensionReason(dimension) {
  const reasons = {
    checkout_tracking_incomplete: __('Checkout conversion is excluded because completed orders could not all be matched to tracked checkout sessions.', 'cartlane'),
    checkout_collecting: __('Waiting for enough checkout sessions to evaluate conversion reliably.', 'cartlane'),
    checkout_on_target: __('Checkout conversion meets the current deterministic target.', 'cartlane'),
    checkout_below_target: __('Checkout conversion is below the current deterministic target.', 'cartlane'),
    order_bump_not_configured: __('No active order bump is serving the observed checkout traffic.', 'cartlane'),
    order_bump_collecting: __('The active order bump needs more impressions before it can be scored reliably.', 'cartlane'),
    order_bump_on_target: __('Order bump acceptance meets the current deterministic target.', 'cartlane'),
    order_bump_below_target: __('Order bump acceptance is below the current deterministic target.', 'cartlane'),
    recovery_disabled: __('Abandoned cart recovery is not enabled for the observed store activity.', 'cartlane'),
    recovery_collecting: __('Recovery is enabled but needs more abandoned-cart outcomes before reliable scoring.', 'cartlane'),
    recovery_on_target: __('Recovery performance meets the current deterministic target.', 'cartlane'),
    recovery_below_target: __('Recovery performance is below the current deterministic target.', 'cartlane'),
    operations_ready: __('Required CartLane scheduled jobs are available.', 'cartlane'),
    operations_jobs_missing: __('One or more required CartLane scheduled jobs are unavailable.', 'cartlane'),
    smart_offers_not_configured: __('No Smart Offer campaign is configured.', 'cartlane'),
    smart_offers_inactive: __('Smart Offer campaigns exist, but none are active.', 'cartlane'),
    smart_offers_active: __('At least one Smart Offer campaign is active.', 'cartlane'),
    smart_offers_unavailable: __('Smart Offers cannot be measured in the current environment.', 'cartlane'),
    funnels_not_configured: __('No conversion funnel is configured.', 'cartlane'),
    funnels_inactive: __('Funnels exist, but none are active.', 'cartlane'),
    funnels_active: __('At least one conversion funnel is active.', 'cartlane'),
    funnels_unavailable: __('Funnels cannot be measured in the current environment.', 'cartlane'),
    upsells_not_configured: __('No post-purchase upsell is configured.', 'cartlane'),
    upsells_inactive: __('Post-purchase upsells exist, but none are active.', 'cartlane'),
    upsells_collecting: __('Active upsells need more views before reliable acceptance scoring.', 'cartlane'),
    upsells_on_target: __('Post-purchase acceptance meets the current deterministic target.', 'cartlane'),
    upsells_below_target: __('Post-purchase acceptance is below the current deterministic target.', 'cartlane'),
    upsells_unavailable: __('Post-purchase upsells cannot be measured in the current environment.', 'cartlane'),
    pricing_not_configured: __('No dynamic pricing or BOGO rule is configured.', 'cartlane'),
    pricing_inactive: __('Pricing rules exist, but none are active.', 'cartlane'),
    pricing_active: __('At least one pricing rule is active.', 'cartlane'),
    pricing_unavailable: __('Dynamic pricing cannot be measured in the current environment.', 'cartlane'),
    experiments_not_configured: __('No A/B experiment is configured.', 'cartlane'),
    experiments_inactive: __('Experiments exist, but none are running or completed.', 'cartlane'),
    experiments_active: __('At least one experiment is running or has completed.', 'cartlane'),
    experiments_unavailable: __('Experiments cannot be measured in the current environment.', 'cartlane'),
  };

  return reasons[dimension?.reason_code] || __('CartLane derived this score from the supporting metric and available sample.', 'cartlane');
}

export function dimensionEvidence(dimension) {
  const metric = dimension?.evidence?.metric || dimension?.metric;
  const value = Number(dimension?.evidence?.value ?? dimension?.value ?? 0);
  const sample = Number(dimension?.evidence?.sample_size ?? dimension?.sample_size ?? 0);

  if (dimension?.reason_code === 'checkout_tracking_incomplete') {
    return sprintfSafe(
      /* translators: %s is the number of verified checkout sessions retained as non-scoring evidence. */
      __('%s verified checkout sessions retained; conversion not scored', 'cartlane'),
      formatInt(sample)
    );
  }

  const percentageMetrics = new Set([
    'checkout_conversion_rate',
    'order_bump_acceptance_rate',
    'recovery_rate',
    'upsell_acceptance_rate',
  ]);

  if (percentageMetrics.has(metric)) {
    return sprintfSafe(
      /* translators: 1: measured rate, 2: sample size. */
      __('%1$s across %2$s measured events', 'cartlane'),
      formatPercent(value),
      formatInt(sample)
    );
  }

  if (metric === 'scheduled_jobs_ready') {
    return sprintfSafe(
      /* translators: 1: ready scheduled jobs, 2: required scheduled jobs. */
      __('%1$s of %2$s required jobs ready', 'cartlane'),
      formatInt(value),
      formatInt(sample)
    );
  }

  if (metric?.startsWith('active_')) {
    return sprintfSafe(
      /* translators: 1: active configurations, 2: total configurations. */
      __('%1$s active of %2$s configured', 'cartlane'),
      formatInt(value),
      formatInt(sample)
    );
  }

  return sprintfSafe(
    /* translators: %s is the number of measured records. */
    __('%s supporting records', 'cartlane'),
    formatInt(sample)
  );
}

export function dimensionActionLabel(key) {
  const labels = {
    checkout: __('Review checkout', 'cartlane'),
    recovery: __('Review recovery', 'cartlane'),
    order_bump: __('Review order bumps', 'cartlane'),
    smart_offers: __('Review Smart Offers', 'cartlane'),
    funnels: __('Review funnels', 'cartlane'),
    upsells: __('Review upsells', 'cartlane'),
    pricing: __('Review pricing', 'cartlane'),
    experiments: __('Review experiments', 'cartlane'),
    operations: __('Review settings', 'cartlane'),
  };

  return labels[key] || __('Review signal', 'cartlane');
}

export function healthTrendLabel(history) {
  const comparison = history?.comparison;
  const period = formatInt(comparison?.period_days || history?.period_days || 0);

  if (!comparison?.available) {
    return sprintfSafe(
      /* translators: %s is the selected analytics period in days. */
      __('Building %s-day history', 'cartlane'),
      period
    );
  }

  const delta = Number(comparison.score_delta || 0);
  const signedDelta = delta > 0 ? `+${formatInt(delta)}` : formatInt(delta);

  if (comparison.direction === 'improved') {
    return sprintfSafe(
      /* translators: 1: score-point change, 2: comparison period in days. */
      __('%1$s points vs %2$s days ago', 'cartlane'),
      signedDelta,
      period
    );
  }

  if (comparison.direction === 'declined') {
    return sprintfSafe(
      /* translators: 1: score-point change, 2: comparison period in days. */
      __('%1$s points vs %2$s days ago', 'cartlane'),
      signedDelta,
      period
    );
  }

  if (comparison.direction === 'collecting') {
    return sprintfSafe(
      /* translators: %s is the selected analytics period in days. */
      __('Comparing %s-day evidence', 'cartlane'),
      period
    );
  }

  return sprintfSafe(
    /* translators: %s is the selected analytics period in days. */
    __('Stable vs %s days ago', 'cartlane'),
    period
  );
}

export function healthTrendStatus(direction) {
  const labels = {
    improved: __('Improving', 'cartlane'),
    declined: __('Declining', 'cartlane'),
    stable: __('Stable', 'cartlane'),
    collecting: __('Collecting', 'cartlane'),
  };

  return labels[direction] || labels.collecting;
}

export function healthTrendAriaLabel(history) {
  return sprintfSafe(
    /* translators: %s is the human-readable revenue health trend summary. */
    __('Revenue health trend: %s', 'cartlane'),
    healthTrendLabel(history)
  );
}

export function healthAttributionTitle(item) {
  if (item?.kind === 'configuration') {
    const actions = {
      created: __('Configuration created', 'cartlane'),
      updated: __('Configuration updated', 'cartlane'),
      deleted: __('Configuration deleted', 'cartlane'),
      archived: __('Configuration archived', 'cartlane'),
      duplicated: __('Configuration duplicated', 'cartlane'),
      completed: __('Experiment completed', 'cartlane'),
    };

    return actions[item?.change_type] || __('Configuration changed', 'cartlane');
  }

  const titles = {
    checkout_view: __('Checkout activity changed', 'cartlane'),
    order_placed: __('New orders were placed', 'cartlane'),
    order_completed: __('Orders were completed', 'cartlane'),
    bump_impression: __('Order bump impressions changed', 'cartlane'),
    bump_accepted: __('Order bumps were accepted', 'cartlane'),
    bump_converted: __('Order bumps generated revenue', 'cartlane'),
    cart_abandoned: __('Carts were abandoned', 'cartlane'),
    cart_recovered: __('Abandoned carts were recovered', 'cartlane'),
    abandon_email_sent: __('Recovery emails were sent', 'cartlane'),
    abandon_email_failed: __('Recovery emails failed', 'cartlane'),
    recommendation_impression: __('Smart Offers received impressions', 'cartlane'),
    recommendation_accepted: __('Smart Offers were accepted', 'cartlane'),
    recommendation_revenue: __('Smart Offers generated revenue', 'cartlane'),
    funnel_view: __('Funnels received traffic', 'cartlane'),
    funnel_completed: __('Funnels were completed', 'cartlane'),
    upsell_viewed: __('Upsells received views', 'cartlane'),
    upsell_accepted: __('Upsells were accepted', 'cartlane'),
    upsell_payment_failed: __('Upsell payments failed', 'cartlane'),
  };

  return titles[item?.event_type] || __('Supporting analytics activity', 'cartlane');
}

export function healthAttributionDescription(item) {
  const date = String(item?.occurred_at || '').slice(0, 10);
  return sprintfSafe(
    /* translators: 1: health dimension name, 2: event date. */
    __('%1$s evidence recorded on %2$s.', 'cartlane'),
    dimensionTitle(item?.dimension),
    date || __('an unknown date', 'cartlane')
  );
}

export function healthAttributionActionLabel(item) {
  return item?.kind === 'configuration'
    ? __('Open module', 'cartlane')
    : __('View supporting events', 'cartlane');
}

export function opportunityHistoryStateLabel(state) {
  const labels = {
    open: __('Open', 'cartlane'),
    viewed: __('Viewed', 'cartlane'),
    actioned: __('Action started', 'cartlane'),
    dismissed: __('Dismissed', 'cartlane'),
    resolved: __('Resolved', 'cartlane'),
    reopened: __('Reopened', 'cartlane'),
  };

  return labels[state] || labels.open;
}

export function opportunityHistoryDescription(item) {
  const state = String(item?.state || 'open');
  const timestamp = String(
    item?.dismissed_until ||
    item?.resolved_at ||
    item?.reopened_at ||
    item?.updated_at ||
    item?.last_seen_at ||
    ''
  ).slice(0, 16);

  if (state === 'dismissed') {
    return sprintfSafe(
      /* translators: %s is the date until which an opportunity is hidden. */
      __('Hidden until %s.', 'cartlane'),
      timestamp || __('a later date', 'cartlane')
    );
  }

  if (state === 'resolved') {
    return sprintfSafe(
      /* translators: %s is the date an opportunity was resolved. */
      __('Resolved on %s.', 'cartlane'),
      timestamp || __('an unknown date', 'cartlane')
    );
  }

  if (state === 'reopened') {
    return sprintfSafe(
      /* translators: %s is the date an opportunity reopened. */
      __('Reopened on %s.', 'cartlane'),
      timestamp || __('an unknown date', 'cartlane')
    );
  }

  return sprintfSafe(
    /* translators: %s is the most recent opportunity lifecycle timestamp. */
    __('Last updated %s.', 'cartlane'),
    timestamp || __('recently', 'cartlane')
  );
}
