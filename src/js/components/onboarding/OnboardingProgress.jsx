import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';

export function OnboardingProgress({ steps = [], activeStep, onSelect, disabled }) {
  return (
    <nav className="cartlane-onboarding-progress" aria-label={__('Onboarding steps', 'cartlane')}>
      <ol>
        {steps.map((step, index) => {
          const isActive = step.key === activeStep;
          const className = [
            'cartlane-onboarding-progress__step',
            isActive ? 'is-active' : '',
            step.complete ? 'is-complete' : '',
          ].filter(Boolean).join(' ');

          return (
            <li key={step.key} className={className}>
              <button
                type="button"
                onClick={() => onSelect(step.key)}
                disabled={disabled}
                aria-current={isActive ? 'step' : undefined}
                className="cartlane-onboarding-progress__button cartlane-focus-ring"
              >
                <span className="cartlane-onboarding-progress__marker" aria-hidden="true">
                  {step.complete ? <Icon name="check" size={14} /> : String(index + 1).padStart(2, '0')}
                </span>
                <span className="cartlane-onboarding-progress__copy">
                  <strong className="cartlane-type-button">{step.label}</strong>
                  <small className="cartlane-type-meta-xs">{step.description}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
