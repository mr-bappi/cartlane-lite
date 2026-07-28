import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export function AnalyticsNav() {
  return (
    <nav className="cartlane-analytics-nav" aria-label={__("Analytics sections", "cartlane")}>
      <NavLink end to="/analytics" className={({ isActive }) => cn('cartlane-analytics-nav__link cartlane-type-button', isActive && 'is-active')}>
        {__("Overview", "cartlane")}
      </NavLink>
      <NavLink to="/analytics/events" className={({ isActive }) => cn('cartlane-analytics-nav__link cartlane-type-button', isActive && 'is-active')}>
        {__("Events", "cartlane")}
      </NavLink>
    </nav>
  );
}
