import { Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Spinner } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import { eventFamilyClass, eventToneClass, getEventConfig } from './eventConfig.jsx';
import { eventTableValue } from './eventDetails.js';
import { eventLabel, eventShortLabel, formatDate, sprintfSafe } from './utils.js';

export function RecentEventsPanel({ events, loading, onSelectEvent }) {
  return (
    <section className="cartlane-analytics-card">
      <div className="cartlane-analytics-card__header">
        <h2 className="cartlane-type-heading-sm">{__("Recent analytics events", "cartlane")}</h2>
        <Link to="/analytics/events" className="cartlane-analytics-view-all cartlane-type-button">
          {__("View all events", "cartlane")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <RecentEventsTable events={events} loading={loading} onSelectEvent={onSelectEvent} />
    </section>
  );
}

export function RecentEventsTable({ events, loading, onSelectEvent, selectedEventId = null }) {
  if (loading) {
    return <div className="cartlane-analytics-loading is-panel"><Spinner /></div>;
  }

  if (!events.length) {
    return <div className="cartlane-analytics-empty cartlane-type-body">{__("No analytics events recorded yet.", "cartlane")}</div>;
  }

  return (
    <div className="cartlane-analytics-table-wrap">
      <table className="cartlane-analytics-table">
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
              tabIndex={0}
              onClick={() => onSelectEvent(event)}
              onKeyDown={(keyboardEvent) => {
                if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
                  keyboardEvent.preventDefault();
                  onSelectEvent(event);
                }
              }}
              className={cn('cartlane-analytics-table__event-row', Number(selectedEventId) === Number(event.id) && 'is-selected')}
              aria-label={sprintfSafe(
                /* translators: %s is the analytics event type label. */
                __("Open details for %s", "cartlane"),
                eventLabel(event.event_type)
              )}
            >
              <td>
                <div className="cartlane-analytics-event-cell">
                  <span className={cn('cartlane-analytics-event-chip', eventToneClass(event.event_type), eventFamilyClass(event.event_type))}>
                    {eventShortLabel(event.event_type)}
                  </span>
                  <span className="cartlane-analytics-event-cell__meta cartlane-type-meta-xs">
                    {getEventConfig(event.event_type).source}
                  </span>
                </div>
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
