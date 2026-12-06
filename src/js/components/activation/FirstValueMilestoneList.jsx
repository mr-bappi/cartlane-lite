import { __ } from '../../lib/i18n.js';
import { Icon } from '../UI/index.jsx';

const MILESTONE_ICONS = {
  live_side_cart: 'cart',
  live_checkout: 'checkout',
  completed_order: 'orders',
  cartlane_assist: 'revenue',
};

export function FirstValueMilestoneList({ firstValue, compact = false, currentKey = '' }) {
  const items = Array.isArray(firstValue?.items) ? firstValue.items : [];

  if (items.length === 0) {
    return null;
  }

  return (
    <ol
      className={`cartlane-first-value-list${compact ? ' is-compact' : ''}`}
      aria-label={__('First value milestones', 'cartlane')}
    >
      {items.map((item) => {
        const complete = item.status === 'complete';
        const current = !complete && item.key === currentKey;
        const optional = !item.required;
        const className = [
          'cartlane-first-value-list__item',
          complete ? 'is-complete' : '',
          current ? 'is-current' : '',
          optional ? 'is-optional' : '',
        ].filter(Boolean).join(' ');

        return (
          <li
            className={className}
            key={item.key}
            aria-current={current ? 'step' : undefined}
          >
            <span className="cartlane-first-value-list__icon" aria-hidden="true">
              <Icon name={complete ? 'check' : (MILESTONE_ICONS[item.key] || 'target')} size={15} />
            </span>
            <span className="cartlane-first-value-list__copy">
              <strong className="cartlane-type-button">{item.label}</strong>
              {!compact ? <span className="cartlane-type-meta-sm">{item.description}</span> : null}
            </span>
            <span className="cartlane-first-value-list__status cartlane-type-meta-xs">
              {milestoneStatus(item, current)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function milestoneStatus(item, current) {
  if (item.status === 'complete') {
    return __('Detected', 'cartlane');
  }

  if (current) {
    return __('Next', 'cartlane');
  }

  if (!item.required) {
    return __('Optional', 'cartlane');
  }

  return __('Waiting', 'cartlane');
}
