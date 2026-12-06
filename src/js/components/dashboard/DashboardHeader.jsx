import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { Icon } from '../UI/index.jsx';
import { DAY_OPTIONS } from './config.jsx';
import { DashboardSystemStatus } from './DashboardSystemStatus.jsx';
import { buildUpgradePath } from '../upgrade/context.js';

export function DashboardHeader({ days, onDaysChange, overview = null, loading = false, isPro = false }) {
  return (
    <header className="cartlane-dashboard-hero">
      <div className="cartlane-dashboard-hero__copy">
        <h1 className="cartlane-dashboard-title cartlane-type-heading-lg">{__('Revenue Overview', 'cartlane')}</h1>
      </div>

      <div className="cartlane-dashboard-hero__controls">
        <DashboardSystemStatus health={overview?.system_health} />
        <DashboardPeriodControl days={days} isPro={isPro} onDaysChange={onDaysChange} />
      </div>
    </header>
  );
}

function DashboardPeriodControl({ days, isPro, onDaysChange }) {
  const noticeId = useId();
  const [lockedDays, setLockedDays] = useState(null);

  const selectPeriod = (option) => {
    const locked = !isPro && option.value !== 7;

    if (locked) {
      setLockedDays(option.value);
      return;
    }

    setLockedDays(null);
    onDaysChange?.(option.value);
  };

  return (
    <div className="cartlane-dashboard-period-control">
      <div
        className="cartlane-segmented-control cartlane-dashboard-window"
        role="group"
        aria-label={__('Dashboard period', 'cartlane')}
      >
        {DAY_OPTIONS.map((option) => {
          const active = days === option.value;
          const locked = !isPro && option.value !== 7;
          const ariaLabel = locked
            ? `${option.label}, ${__('CartLane Pro', 'cartlane')}`
            : option.label;

          return (
            <button
              key={option.value}
              type="button"
              className={cn(
                'cartlane-segmented-control__item',
                active && 'is-active',
                locked && 'is-locked'
              )}
              aria-label={ariaLabel}
              aria-pressed={active}
              aria-disabled={locked ? 'true' : undefined}
              aria-describedby={lockedDays === option.value ? noticeId : undefined}
              onClick={() => selectPeriod(option)}
            >
              <span className="cartlane-segmented-control__label">{option.label}</span>
              {locked ? (
                <span className="cartlane-dashboard-window__lock" aria-hidden="true">
                  <Icon name="lock" size={12} />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {lockedDays ? (
        <div id={noticeId} className="cartlane-dashboard-period-lock" role="status">
          <span className="cartlane-dashboard-period-lock__icon" aria-hidden="true">
            <Icon name="lock" size={12} />
          </span>
          <span className="cartlane-dashboard-period-lock__copy">{__('Longer ranges unlock in Pro.', 'cartlane')}</span>
          <Link to={buildUpgradePath('analytics_extended_history', '/')} className="cartlane-dashboard-period-lock__link cartlane-type-button">
            {__('Upgrade', 'cartlane')}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
