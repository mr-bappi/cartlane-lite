import { __, sprintf } from '../../lib/i18n.js';
import { attentionReasonTitle, formatInt, formatPercent } from './utils.js';

const SEVERITY_ORDER = {
  critical: 0,
  warning: 1,
  info: 2,
};

export function buildDashboardActions({
  ordersSummary = null,
  attention = null,
  revenueRescue = null,
} = {}) {
  const candidates = [];
  const needsActionCount = positiveCount(ordersSummary?.needs_action_count);

  if (needsActionCount > 0) {
    candidates.push(buildOrdersAction(needsActionCount, ordersSummary?.routes));
  }

  const attentionItems = Array.isArray(attention?.items) ? [...attention.items] : [];
  attentionItems
    .sort(compareAttentionItems)
    .forEach((item) => candidates.push(buildAttentionAction(item)));

  const rescueActions = Array.isArray(revenueRescue?.actions) ? revenueRescue.actions : [];
  rescueActions.forEach((action) => {
    const candidate = buildRescueAction(action);
    if (candidate) candidates.push(candidate);
  });

  const recoverableCount = positiveCount(revenueRescue?.outcomes?.recoverable_opportunities);
  if (recoverableCount > 0) {
    candidates.push({
      id: 'recovery-opportunities',
      kind: 'recovery',
      severity: 'info',
      title: __('Recover abandoned carts', 'cartlane'),
      summary: sprintf(__('%s recoverable opportunities are waiting.', 'cartlane'), formatInt(recoverableCount)),
      route: '/abandoned-cart',
      mode: 'route',
      actionKey: '',
      dedupeKey: 'recovery',
    });
  }

  return dedupeDashboardActions(candidates);
}

export function buildRecoveryStatus(revenueRescue) {
  if (!revenueRescue || typeof revenueRescue !== 'object') return null;

  const steps = Array.isArray(revenueRescue?.last_test?.steps) ? revenueRescue.last_test.steps : [];
  return {
    status: String(revenueRescue?.status || 'not_verified'),
    autopilotActive: Boolean(revenueRescue?.autopilot?.active),
    recoverableCount: positiveCount(revenueRescue?.outcomes?.recoverable_opportunities),
    testPassed: steps.filter((step) => step?.passed).length,
    testTotal: steps.length,
    hasTest: steps.length > 0,
  };
}

function buildOrdersAction(count, routes = {}) {
  const title = count === 1
    ? __('1 order needs action', 'cartlane')
    : sprintf(__('%s orders need action', 'cartlane'), formatInt(count));

  return {
    id: 'orders-needs-action',
    kind: 'orders',
    severity: 'warning',
    title,
    summary: __('Review payment and fulfillment states that need merchant attention.', 'cartlane'),
    route: routes?.needs_action || '/orders?view=needs-action',
    mode: 'route',
    actionKey: '',
    dedupeKey: 'orders',
  };
}
function buildAttentionAction(item = {}) {
  const reasonCode = String(item?.reason_code || '');
  return {
    id: String(item?.id || `attention-${reasonCode || 'item'}`),
    kind: 'attention',
    severity: normalizeSeverity(item?.severity),
    title: attentionReasonTitle(reasonCode),
    summary: attentionSummary(item),
    route: item?.route || '/analytics',
    mode: 'route',
    actionKey: '',
    dedupeKey: attentionDedupeKey(reasonCode),
  };
}

function buildRescueAction(action = {}) {
  const copy = rescueActionCopy(action?.key);
  if (!copy) return null;

  return {
    id: `recovery-${String(action.key)}`,
    kind: 'recovery',
    severity: action?.severity === 'critical' ? 'critical' : 'info',
    title: copy.title,
    summary: copy.summary,
    route: action?.route || copy.route,
    mode: action?.type === 'execute' ? 'execute' : 'route',
    actionKey: action?.type === 'execute' ? String(action.key) : '',
    dedupeKey: 'recovery',
  };
}

function rescueActionCopy(key) {
  const copies = {
    enable_recovery: {
      title: __('Turn on cart recovery', 'cartlane'),
      summary: __('Enable recovery so abandoned checkouts can enter the recovery flow.', 'cartlane'),
      route: '/abandoned-cart',
    },
    repair_scheduler: {
      title: __('Repair recovery scheduling', 'cartlane'),
      summary: __('Restore the background scanner used to move abandoned carts into recovery.', 'cartlane'),
      route: '/abandoned-cart',
    },
    send_test_email: {
      title: __('Verify recovery email delivery', 'cartlane'),
      summary: __('Confirm recovery messages can leave this store.', 'cartlane'),
      route: '/abandoned-cart',
    },
    open_recovery_settings: {
      title: __('Review recovery setup', 'cartlane'),
      summary: __('A recovery dependency needs manual review.', 'cartlane'),
      route: '/abandoned-cart',
    },
    enable_payment_rescue: {
      title: __('Turn on Payment Rescue', 'cartlane'),
      summary: __('Protect eligible failed and pending payments with safe default reminders.', 'cartlane'),
      route: '/abandoned-cart',
    },
  };

  return copies[String(key || '')] || null;
}

function attentionSummary(item = {}) {
  const sampleSize = positiveCount(item?.sample_size);
  const affectedCount = positiveCount(item?.affected_count);
  const reasonCode = String(item?.reason_code || '');

  if (String(item?.metric || '').includes('rate') && sampleSize > 0) {
    return sprintf(
      __('%1$s across %2$s measured samples.', 'cartlane'),
      formatPercent(item.value),
      formatInt(sampleSize)
    );
  }

  if (reasonCode.includes('failures') && affectedCount > 0) {
    return sprintf(__('%s recorded failures need review.', 'cartlane'), formatInt(affectedCount));
  }
  if (reasonCode.endsWith('_inactive') && (affectedCount > 0 || sampleSize > 0)) {
    return sprintf(
      __('%s configured items need review.', 'cartlane'),
      formatInt(affectedCount || sampleSize)
    );
  }

  if (affectedCount > 0) {
    return sprintf(
      __('%s source-backed records are affected.', 'cartlane'),
      formatInt(affectedCount)
    );
  }

  if (sampleSize > 0) {
    return sprintf(
      __('Based on %s measured samples.', 'cartlane'),
      formatInt(sampleSize)
    );
  }

  return __('Review the verified recommendation details.', 'cartlane');
}

function attentionDedupeKey(reasonCode) {
  const code = String(reasonCode || '');
  if (
    code.startsWith('recovery_')
    || code === 'background_jobs_missing'
  ) return 'recovery';
  if (code.startsWith('order_bump_')) return 'order-bumps';
  if (code.startsWith('checkout_')) return 'checkout';
  if (code.startsWith('smart_offers_')) return 'smart-offers';
  if (code.startsWith('funnels_')) return 'funnels';
  if (code.startsWith('upsell_') || code.startsWith('upsells_')) return 'upsells';
  if (code.startsWith('pricing_')) return 'pricing';
  if (code.startsWith('experiments_')) return 'experiments';
  return code ? `attention-${code}` : 'attention';
}

function dedupeDashboardActions(candidates) {
  const seen = new Set();
  return candidates.filter((item) => {
    if (!item) return false;
    const key = String(item.dedupeKey || item.id || '');
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function compareAttentionItems(left, right) {
  const leftSeverity = SEVERITY_ORDER[normalizeSeverity(left?.severity)] ?? 3;
  const rightSeverity = SEVERITY_ORDER[normalizeSeverity(right?.severity)] ?? 3;
  if (leftSeverity !== rightSeverity) return leftSeverity - rightSeverity;

  const leftPriority = Number.isFinite(Number(left?.priority)) ? Number(left.priority) : 0;
  const rightPriority = Number.isFinite(Number(right?.priority)) ? Number(right.priority) : 0;
  return rightPriority - leftPriority;
}

function normalizeSeverity(value) {
  return ['critical', 'warning', 'info'].includes(value) ? value : 'info';
}

function positiveCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}
