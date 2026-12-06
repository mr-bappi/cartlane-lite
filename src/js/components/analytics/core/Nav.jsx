import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../../lib/utils.js';
import { __ } from '../../../lib/i18n.js';
import { ANALYTICS_SECTIONS, normalizeAnalyticsSection } from './config.js';

function analyticsHref(section, sourceParams) {
  const params = new window.URLSearchParams();
  const days = sourceParams.get('days');
  const segment = sourceParams.get('segment');

  if (section !== 'overview') params.set('section', section);
  if (days) params.set('days', days);
  if (segment) params.set('segment', segment);

  const query = params.toString();
  return query ? `/analytics?${query}` : '/analytics';
}

function eventsHref(sourceParams) {
  const params = new window.URLSearchParams();
  const days = sourceParams.get('days');
  const segment = sourceParams.get('segment');

  if (days) params.set('days', days);
  if (segment) params.set('segment', segment);

  const query = params.toString();
  return query ? `/analytics/events?${query}` : '/analytics/events';
}

function preventPointerFocus(event) {
  if (event.button === 0) {
    event.preventDefault();
  }
}

export function AnalyticsNav() {
  const location = useLocation();
  const params = new window.URLSearchParams(location.search);
  const onOverviewRoute = location.pathname === '/analytics';
  const activeSection = onOverviewRoute ? normalizeAnalyticsSection(params.get('section')) : '';

  return (
    <nav className="cartlane-analytics-nav" aria-label={__("Analytics sections", "cartlane")}>
      <div className="cartlane-analytics-nav__track">
        {ANALYTICS_SECTIONS.map((section) => (
          <Link
            key={section.key}
            to={analyticsHref(section.key, params)}
            onMouseDown={preventPointerFocus}
            className={cn('cartlane-analytics-nav__link cartlane-type-button', activeSection === section.key && 'is-active')}
            aria-current={activeSection === section.key ? 'page' : undefined}
          >
            {section.label}
          </Link>
        ))}
        <Link
          to={eventsHref(params)}
          onMouseDown={preventPointerFocus}
          className={cn('cartlane-analytics-nav__link cartlane-type-button', !onOverviewRoute && 'is-active')}
          aria-current={!onOverviewRoute ? 'page' : undefined}
        >
          {__("Events", "cartlane")}
        </Link>
      </div>
    </nav>
  );
}
