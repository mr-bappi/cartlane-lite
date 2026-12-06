import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

const VIEWS = [
  { key: 'all', label: __('All', 'cartlane') },
  { key: 'needs_action', label: __('Needs action', 'cartlane') },
  { key: 'processing', label: __('Processing', 'cartlane') },
  { key: 'completed', label: __('Completed', 'cartlane') },
];

export function OrdersStatusNav({ counts = {}, value = 'all', onChange }) {
  return (
    <nav className="cartlane-orders-status-nav" aria-label={__('Order queue views', 'cartlane')}>
      {VIEWS.map((view) => {
        const count = Number(counts?.[view.key] || 0);
        const active = value === view.key;
        return (
          <button
            key={view.key}
            type="button"
            className={cn(
              'cartlane-orders-status-nav__item cartlane-focus-ring',
              active && 'is-active',
              view.key === 'needs_action' && count > 0 && 'has-attention'
            )}
            aria-pressed={active}
            aria-label={`${view.label}, ${count} ${__('orders', 'cartlane')}`}
            onClick={() => onChange?.(view.key)}
          >
            <span>{view.label}</span>
            <span className="cartlane-orders-status-nav__count">{count}</span>
          </button>
        );
      })}
    </nav>
  );
}
