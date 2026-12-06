import { Icon, Button, buttonVariants } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export function StoreReadinessPanel({ readiness, settingsUrl, onRefresh, refreshing }) {
  const checks = Array.isArray(readiness?.checks) ? readiness.checks : [];
  const ready = readiness?.status === 'ready';

  return (
    <section className="cartlane-onboarding-panel" aria-labelledby="cartlane-store-check-title">
      <div className="cartlane-onboarding-panel__heading">
        <div>
          <span className="cartlane-onboarding-panel__ordinal cartlane-type-ordinal">01</span>
          <div>
            <h2 id="cartlane-store-check-title" className="cartlane-type-heading-md">
              {ready ? __('Your store is ready for CartLane', 'cartlane') : __('Review your store foundation', 'cartlane')}
            </h2>
            <p className="cartlane-type-meta-sm">
              {__('CartLane checks the WooCommerce foundation before enabling conversion tools.', 'cartlane')}
            </p>
          </div>
        </div>
        <span className={`cartlane-onboarding-status is-${ready ? 'ready' : 'attention'} cartlane-type-label`}>
          <Icon name={ready ? 'check' : 'info'} size={14} />
          {ready ? __('Ready', 'cartlane') : __('Needs attention', 'cartlane')}
        </span>
      </div>

      <div className="cartlane-onboarding-checks">
        {checks.map((check) => (
          <div key={check.key} className={`cartlane-onboarding-check is-${check.status}`}>
            <span className="cartlane-onboarding-check__icon" aria-hidden="true">
              <Icon name={check.status === 'ready' ? 'check' : 'info'} size={16} />
            </span>
            <span className="cartlane-onboarding-check__copy">
              <strong className="cartlane-type-button">{check.label}</strong>
              <small className="cartlane-type-meta-xs">{check.description}</small>
            </span>
            <span className="cartlane-onboarding-check__status cartlane-type-label">
              {check.status === 'ready' ? __('Ready', 'cartlane') : (check.required ? __('Required', 'cartlane') : __('Recommended', 'cartlane'))}
            </span>
          </div>
        ))}
      </div>

      <div className="cartlane-onboarding-panel__footer">
        <Button variant="outline" onClick={onRefresh} loading={refreshing}>
          {__('Refresh checks', 'cartlane')}
        </Button>
        {!ready && settingsUrl ? (
          <a
            className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'no-underline')}
            href={settingsUrl}
          >
            {__('Review WooCommerce settings', 'cartlane')}
          </a>
        ) : null}
      </div>
    </section>
  );
}
