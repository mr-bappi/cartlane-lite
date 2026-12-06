import { Link } from 'react-router-dom';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { buttonVariants, Icon } from '../UI/index.jsx';

export function OnboardingCompletionHub({ onboarding }) {
  const summary = Array.isArray(onboarding?.summary) ? onboarding.summary : [];
  const activeTools = summary.filter((item) => item.status === 'active').length;

  return (
    <div className="cartlane-ac-token-scope cartlane-onboarding-page cartlane-onboarding-page--complete">
      <main className="cartlane-onboarding-complete" aria-labelledby="cartlane-onboarding-complete-title">
        <section className="cartlane-onboarding-complete__card">
          <span className="cartlane-onboarding-complete__icon" aria-hidden="true">
            <Icon name="check" size={26} />
          </span>

          <span className="cartlane-onboarding-complete__status cartlane-type-label">
            {__('Setup complete', 'cartlane')}
          </span>

          <div className="cartlane-onboarding-complete__copy">
            <h1 id="cartlane-onboarding-complete-title" className="cartlane-type-heading-lg">
              {__('Your Side Cart is live-ready', 'cartlane')}
            </h1>
            <p className="cartlane-type-body">
              {__('Your store is connected and the Side Cart journey is verified. Add recovery, offers, checkout enhancements, and analytics workflows when they fit your store.', 'cartlane')}
            </p>
          </div>

          <div className="cartlane-onboarding-complete__actions">
            <Link className={cn(buttonVariants({ variant: 'primary', size: 'md' }))} to="/">
              {__('Go to Dashboard', 'cartlane')}
            </Link>
            <Link
              className={cn(buttonVariants({ variant: 'outline', size: 'md' }))}
              to="/onboarding?review=1&step=store_check"
            >
              {__('Review setup', 'cartlane')}
            </Link>
          </div>

          <ul className="cartlane-onboarding-complete__summary" aria-label={__('Activation summary', 'cartlane')}>
            <CompletionItem
              label={__('Store connected', 'cartlane')}
              description={__('WooCommerce foundation confirmed', 'cartlane')}
            />
            <CompletionItem
              label={__('Side Cart ready', 'cartlane')}
              description={activeToolsLabel(activeTools)}
            />
            <CompletionItem
              label={__('Side Cart test verified', 'cartlane')}
              description={__('Add-to-cart and Side Cart signals detected', 'cartlane')}
            />
          </ul>

          <div className="cartlane-onboarding-complete__note">
            <span aria-hidden="true">
              <Icon name="analytics" size={16} />
            </span>
            <p className="cartlane-type-meta-sm">
              {__('Analytics will begin updating after real shopper activity is recorded.', 'cartlane')}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

function CompletionItem({ label, description }) {
  return (
    <li>
      <span className="cartlane-onboarding-complete__item-icon" aria-hidden="true">
        <Icon name="check" size={14} />
      </span>
      <span className="cartlane-onboarding-complete__item-copy">
        <strong className="cartlane-type-button">{label}</strong>
        <span className="cartlane-type-meta-xs">{description}</span>
      </span>
    </li>
  );
}

function activeToolsLabel(count) {
  if (count === 1) {
    return __('1 conversion tool active', 'cartlane');
  }

  if (count > 1) {
    return __('%d conversion tools active', 'cartlane').replace('%d', String(count));
  }

  return __('Recommended tools are enabled', 'cartlane');
}
