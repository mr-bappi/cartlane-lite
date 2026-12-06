import { Link } from 'react-router-dom';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { buttonVariants, Icon } from '../UI/index.jsx';
import { FirstValueMilestoneList } from '../activation/FirstValueMilestoneList.jsx';

const MILESTONE_ACTIONS = {
  live_side_cart: {
    label: __('Open Side Cart', 'cartlane'),
    route: '/side-cart',
  },
  live_checkout: {
    label: __('Open Checkout', 'cartlane'),
    route: '/checkout',
  },
  completed_order: {
    label: __('Open analytics', 'cartlane'),
    route: '/analytics',
  },
};

export function DashboardFirstValueMilestones({ firstValue, onDismiss, dismissing = false, error = '' }) {
  const items = Array.isArray(firstValue?.items) ? firstValue.items : [];
  const requiredItems = items.filter((item) => item.required);
  const completedRequired = requiredItems.filter((item) => item.status === 'complete').length;
  const allRequiredComplete = requiredItems.length > 0 && completedRequired === requiredItems.length;
  const nextMilestone = resolveNextMilestone(firstValue?.next_milestone, requiredItems);
  const action = MILESTONE_ACTIONS[nextMilestone?.key] || null;

  if (!firstValue?.visible || firstValue?.status === 'complete' || allRequiredComplete || requiredItems.length === 0) {
    return null;
  }

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-first-value" aria-labelledby="cartlane-first-value-title">
      <div className="cartlane-dashboard-first-value__intro">
        <div className="cartlane-dashboard-first-value__heading">
          <h2 id="cartlane-first-value-title" className="cartlane-type-button">
            {__('First value journey', 'cartlane')}
          </h2>
          <span className="cartlane-dashboard-first-value__count cartlane-type-data-sm">
            {formatCount(completedRequired, requiredItems.length)}
          </span>
        </div>
        <p className="cartlane-dashboard-first-value__message cartlane-type-meta-sm">
          {nextMilestoneMessage(nextMilestone?.key)}
        </p>
        {error ? (
          <p className="cartlane-dashboard-first-value__error cartlane-type-meta-sm" role="alert">{error}</p>
        ) : null}
      </div>

      <FirstValueMilestoneList
        firstValue={{ ...firstValue, items: requiredItems }}
        compact
        currentKey={nextMilestone?.key || ''}
      />

      <div className="cartlane-dashboard-first-value__actions">
        {action ? (
          <Link
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}
            to={action.route}
          >
            {action.label}
          </Link>
        ) : null}
        <button
          type="button"
          className="cartlane-dashboard-first-value__dismiss cartlane-focus-ring"
          aria-label={__('Dismiss first value journey', 'cartlane')}
          onClick={onDismiss}
          disabled={dismissing}
        >
          <Icon name="x" size={14} />
        </button>
      </div>
    </article>
  );
}

function resolveNextMilestone(nextMilestone, items) {
  if (nextMilestone?.key && items.some((item) => item.key === nextMilestone.key)) {
    return nextMilestone;
  }

  return items.find((item) => item.status !== 'complete') || null;
}

function formatCount(completed, total) {
  const safeCompleted = Number.isFinite(Number(completed)) ? Number(completed) : 0;
  const safeTotal = Number.isFinite(Number(total)) ? Number(total) : 3;
  return `${safeCompleted} / ${safeTotal}`;
}

function nextMilestoneMessage(key) {
  const messages = {
    live_side_cart: __('Waiting for the first real shopper to open the Side Cart.', 'cartlane'),
    live_checkout: __('Side Cart activity is verified. Next, watch for a real shopper to reach checkout.', 'cartlane'),
    completed_order: __('Storefront activity is verified. Next, watch for the first completed order.', 'cartlane'),
  };

  return messages[key] || __('CartLane is monitoring the store for the next verified result.', 'cartlane');
}
