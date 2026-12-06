import { Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CardHeader, Icon, Spinner } from '../../UI/index.jsx';
import { cn } from '../../../lib/utils.js';
import { __ } from '../../../lib/i18n.js';
import { eventFamilyClass, eventToneClass, getEventConfig } from './config.jsx';
import { eventTableValue } from './details.js';
import { eventLabel, eventShortLabel, formatDate, sprintfSafe } from '../shared/utils.js';

export function RecentEventsPanel({ events, loading, onSelectEvent, eventsRoute = '/analytics/events' }) {
  const recentEvents = Array.isArray(events) ? events : [];
  if (!loading && recentEvents.length === 0) return null;

  const action = (
    <Link to={eventsRoute} className="cartlane-analytics-view-all cartlane-type-button">
      {__("View all events", "cartlane")}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );

  return (
    <section className="cartlane-ui-card cartlane-analytics-events-panel" aria-labelledby="cartlaneAnalyticsRecentEventsTitle">
      <CardHeader
        icon={<Icon name="analytics" size={16} />}
        title={__("Recent analytics events", "cartlane")}
        titleId="cartlaneAnalyticsRecentEventsTitle"
        action={action}
      />
      <RecentEventsTable events={recentEvents} loading={loading} onSelectEvent={onSelectEvent} />
    </section>
  );
}

export function RecentEventsTable({ events, loading, onSelectEvent, selectedEventId = null }) {
  if (loading) {
    return (
      <div className="cartlane-analytics-loading is-panel" role="status" aria-live="polite">
        <Spinner />
        <span className="sr-only">{__("Loading analytics events…", "cartlane")}</span>
      </div>
    );
  }

  if (!events.length) {
    return (
      <div className="cartlane-analytics-empty cartlane-type-body" role="status">
        {__("No analytics events recorded yet.", "cartlane")}
      </div>
    );
  }

  return (
    <div className="cartlane-analytics-table-wrap">
      <table className="cartlane-analytics-table">
        <caption className="sr-only">
          {__("Analytics events. Open an event to review its details.", "cartlane")}
        </caption>
        <thead>
          <tr>
            <th>{__("Event", "cartlane")}</th>
            <th>{__("Order", "cartlane")}</th>
            <th>{__("Revenue", "cartlane")}</th>
            <th>{__("Recorded", "cartlane")}</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className={cn('cartlane-analytics-table__event-row', Number(selectedEventId) === Number(event.id) && 'is-selected')}
            >
              <td>
                <button
                  type="button"
                  className="cartlane-analytics-table__event-trigger"
                  onClick={(pointerEvent) => {
                    pointerEvent.stopPropagation();
                    onSelectEvent(event);
                  }}
                  aria-label={sprintfSafe(
                    /* translators: %s is the analytics event type label. */
                    __("Open details for %s", "cartlane"),
                    eventLabel(event.event_type)
                  )}
                >
                  <span className="cartlane-analytics-event-cell">
                    <span className={cn('cartlane-analytics-event-chip', eventToneClass(event.event_type), eventFamilyClass(event.event_type))}>
                      {eventShortLabel(event.event_type)}
                    </span>
                    <span className="cartlane-analytics-event-cell__meta cartlane-type-meta-xs">
                      {getEventConfig(event.event_type).source}
                    </span>
                  </span>
                </button>
              </td>
              <td className="cartlane-type-number">{event.order_id ? `#${event.order_id}` : '-'}</td>
              <td className="cartlane-type-number">{eventTableValue(event)}</td>
              <td>{formatDate(event.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ActivityRow({ event }) {
  return (
    <div className="cartlane-analytics-activity-row">
      <span><Activity className="h-4 w-4" aria-hidden="true" /></span>
      <div>
        <strong className="cartlane-type-button">{eventShortLabel(event.event_type)}</strong>
        <small className="cartlane-type-meta-xs">{formatDate(event.created_at)}</small>
      </div>
      <em className="cartlane-type-data-sm cartlane-type-number">{eventTableValue(event)}</em>
    </div>
  );
}
