import { Link } from 'react-router-dom';
import { ArrowUpRight, Calculator } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { Button } from '../UI/index.jsx';
import { formatMoney } from './utils.js';
import {
  forecastEvidenceLabel,
  forecastEvidenceRequirements,
  formatSignedForecastMoney,
  nextForecastPeriod,
} from './revenueForecastConfig.js';

export function ForecastLoading() {
  return (
    <div className="cartlane-revenue-forecast__state" aria-live="polite">
      <span className="cartlane-revenue-forecast__state-icon" aria-hidden="true"><Calculator className="h-5 w-5" /></span>
      <div>
        <strong>{__('Loading forecast evidence…', 'cartlane')}</strong>
        <p>{__('Preparing the selected store baseline.', 'cartlane')}</p>
      </div>
    </div>
  );
}

export function ForecastCollecting({ lever, scenario, days, onPeriodChange }) {
  const nextPeriod = nextForecastPeriod(days);
  const requirements = forecastEvidenceRequirements(lever, scenario?.evidence);

  return (
    <div className="cartlane-revenue-forecast__state is-collecting" aria-live="polite">
      <div className="cartlane-revenue-forecast__state-heading">
        <span>{__('Evidence needed', 'cartlane')}</span>
        <strong>{lever.label}</strong>
        <p>
          {sprintf(
            /* translators: 1: evidence count, 2: forecast period in days. */
            __('%1$s observed in the last %2$s days.', 'cartlane'),
            forecastEvidenceLabel(lever, scenario?.evidence),
            days
          )}
        </p>
      </div>

      <ul className="cartlane-revenue-forecast__requirements" aria-label={__('Evidence requirements', 'cartlane')}>
        {requirements.map((requirement) => (
          <li key={requirement.key} className={requirement.met ? 'is-met' : 'is-missing'}>
            <div>
              <span>{requirement.label}</span>
              <strong>{requirement.value}</strong>
            </div>
            {typeof requirement.required === 'number' ? (
              <progress
                max={requirement.required}
                value={Math.min(requirement.current, requirement.required)}
                aria-label={sprintf(
                  /* translators: 1: evidence label, 2: current count, 3: required count. */
                  __('%1$s: %2$s of %3$s', 'cartlane'),
                  requirement.label,
                  requirement.current,
                  requirement.required
                )}
              />
            ) : (
              <span className="cartlane-revenue-forecast__requirement-status">
                {requirement.met ? __('Ready', 'cartlane') : __('Needed', 'cartlane')}
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="cartlane-revenue-forecast__state-actions">
        {nextPeriod ? (
          <Button size="sm" onClick={() => onPeriodChange(nextPeriod)}>
            {sprintf(
              /* translators: %s is the next evidence period in days. */
              __('Check %s days', 'cartlane'),
              nextPeriod
            )}
          </Button>
        ) : null}
        <Link className="cartlane-revenue-forecast__state-link" to={scenario?.evidence?.action_url || lever.moduleRoute}>
          {lever.moduleLabel}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function ForecastRange({ estimate }) {
  const levels = [
    ['low', __('Conservative', 'cartlane')],
    ['base', __('Expected', 'cartlane')],
    ['high', __('Upper range', 'cartlane')],
  ];

  return (
    <div className="cartlane-revenue-forecast__range" aria-label={__('Forecast range', 'cartlane')}>
      {levels.map(([key, label]) => (
        <article key={key} className={`cartlane-revenue-forecast__range-card is-${key}`}>
          <span>{label}</span>
          <strong>{formatSignedForecastMoney(estimate?.change?.[key])}</strong>
          <small>
            {sprintf(
              /* translators: %s is projected store revenue for the selected period. */
              __('Projected revenue %s', 'cartlane'),
              formatMoney(estimate?.projected_revenue?.[key])
            )}
          </small>
        </article>
      ))}
    </div>
  );
}
