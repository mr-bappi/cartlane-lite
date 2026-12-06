import { Link } from 'react-router-dom';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { buttonVariants, Icon } from '../UI/index.jsx';

const STEP_ICONS = {
  store_check: 'check',
  essentials: 'settings',
  test_flow: 'cart',
  go_live: 'analytics',
};

export function DashboardActivationJourney({ activation }) {
  const steps = Array.isArray(activation?.steps) ? activation.steps : [];
  const state = activation?.state || {};

  if (!activation || state.status === 'complete' || steps.length === 0) {
    return null;
  }

  const completed = Number(activation?.progress?.completed || 0);
  const total = Number(activation?.progress?.total || steps.length || 4);
  const nextStep = resolveNextStep(activation, steps);
  const resumeTo = `/onboarding?step=${encodeURIComponent(nextStep.key)}`;

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-activation">
      <div className="cartlane-dashboard-activation__topline">
        <span className="cartlane-dashboard-activation__eyebrow cartlane-type-label">
          {__('Activation journey', 'cartlane')}
        </span>
        <span className="cartlane-dashboard-activation__count cartlane-type-data-sm">
          {formatCount(completed, total)}
        </span>
      </div>

      <div className="cartlane-dashboard-activation__copy">
        <div>
          <h2 className="cartlane-type-heading-md">{__('Finish setting up CartLane', 'cartlane')}</h2>
          <p className="cartlane-type-body">{stepMessage(nextStep.key)}</p>
        </div>
        <Link className={cn(buttonVariants({ variant: 'primary', size: 'md' }))} to={resumeTo}>
          {__('Continue setup', 'cartlane')}
        </Link>
      </div>

      <ol className="cartlane-dashboard-activation__steps" aria-label={__('CartLane setup milestones', 'cartlane')}>
        {steps.map((step) => {
          const current = step.key === nextStep.key;
          const className = step.complete
            ? 'cartlane-dashboard-activation__step is-complete'
            : (current ? 'cartlane-dashboard-activation__step is-current' : 'cartlane-dashboard-activation__step');

          return (
            <li className={className} key={step.key} aria-current={current ? 'step' : undefined}>
              <span className="cartlane-dashboard-activation__step-icon" aria-hidden="true">
                <Icon name={step.complete ? 'check' : (STEP_ICONS[step.key] || 'target')} size={14} />
              </span>
              <span className="cartlane-dashboard-activation__step-copy">
                <strong className="cartlane-type-button">{step.label}</strong>
                <span className="cartlane-type-meta-xs">
                  {step.complete ? __('Complete', 'cartlane') : (current ? __('Next', 'cartlane') : __('Pending', 'cartlane'))}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

function resolveNextStep(activation, steps) {
  const nextKey = activation?.next_step?.key;
  return steps.find((step) => step.key === nextKey)
    || steps.find((step) => !step.complete)
    || steps[steps.length - 1];
}

function stepMessage(stepKey) {
  const messages = {
    store_check: __('Confirm your WooCommerce foundation before enabling conversion tools.', 'cartlane'),
    essentials: __('Enable the core tools that create the first CartLane conversion flow.', 'cartlane'),
    test_flow: __('Open the storefront and verify the customer journey with real test activity.', 'cartlane'),
    go_live: __('Review the setup summary and start measuring store activity.', 'cartlane'),
  };

  return messages[stepKey] || __('Continue the guided setup from your current milestone.', 'cartlane');
}

function formatCount(completed, total) {
  return `${completed} / ${total}`;
}
