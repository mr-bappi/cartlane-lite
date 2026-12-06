import { Link } from 'react-router-dom';
import { Icon, Button } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';

const MODULE_ICONS = {
  side_cart: 'cart',
  checkout: 'checkout',
  cart_recovery: 'recovery',
  order_bump: 'gift',
};

export function EssentialsPanel({ essentials, onApplyRecommended, onCreateOrderBump, applying }) {
  const items = Array.isArray(essentials?.items) ? essentials.items : [];
  const ready = essentials?.status === 'ready';

  return (
    <section className="cartlane-onboarding-panel" aria-labelledby="cartlane-essentials-title">
      <div className="cartlane-onboarding-panel__heading">
        <div>
          <span className="cartlane-onboarding-panel__ordinal cartlane-type-ordinal">02</span>
          <div>
            <h2 id="cartlane-essentials-title" className="cartlane-type-heading-md">
              {__('Prepare your Side Cart', 'cartlane')}
            </h2>
            <p className="cartlane-type-meta-sm">
              {__('Start with the fastest visible CartLane result. Other conversion modules can be added when you need them.', 'cartlane')}
            </p>
          </div>
        </div>
        <span className={`cartlane-onboarding-status is-${ready ? 'ready' : 'attention'} cartlane-type-label`}>
          <Icon name={ready ? 'check' : 'settings'} size={14} />
          {ready ? __('Configured', 'cartlane') : __('Setup needed', 'cartlane')}
        </span>
      </div>

      <div className="cartlane-onboarding-modules">
        {items.map((item) => (
          <article key={item.key} className="cartlane-onboarding-module">
            <span className="cartlane-onboarding-module__icon" aria-hidden="true">
              <Icon name={MODULE_ICONS[item.key] || 'settings'} size={18} />
            </span>
            <span className="cartlane-onboarding-module__copy">
              <strong className="cartlane-type-button">{item.label}</strong>
              <small className="cartlane-type-meta-xs">{item.description}</small>
            </span>
            <span className={`cartlane-onboarding-module__status is-${item.status} cartlane-type-label`}>
              {moduleStatusLabel(item)}
            </span>
            {item.key === 'order_bump' && item.status !== 'active' ? (
              <button
                type="button"
                className="cartlane-onboarding-module__link cartlane-type-button cartlane-focus-ring"
                onClick={onCreateOrderBump}
              >
                {__('Choose product', 'cartlane')}
              </button>
            ) : (
              <Link className="cartlane-onboarding-module__link cartlane-type-button cartlane-focus-ring" to={item.route}>
                {item.status === 'active' ? __('Customize', 'cartlane') : __('Review', 'cartlane')}
              </Link>
            )}
          </article>
        ))}
      </div>

      <div className="cartlane-onboarding-panel__footer">
        <p className="cartlane-type-meta-xs">
          {__('Recommended setup enables the Side Cart essentials only. Checkout, recovery, and offers stay under your control.', 'cartlane')}
        </p>
        <Button onClick={onApplyRecommended} loading={applying} disabled={ready}>
          {ready ? __('Side Cart setup ready', 'cartlane') : __('Apply Side Cart setup', 'cartlane')}
        </Button>
      </div>
    </section>
  );
}

function moduleStatusLabel(item) {
  if (item.status === 'active') {
    if (item.key === 'order_bump' && Number(item.count) > 0) {
      return `${item.count} ${Number(item.count) === 1 ? __('offer', 'cartlane') : __('offers', 'cartlane')}`;
    }
    return __('Active', 'cartlane');
  }
  if (item.status === 'optional') return __('Optional', 'cartlane');
  return __('Needs setup', 'cartlane');
}
