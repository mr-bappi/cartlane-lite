import { CheckCircle2, Clock3, GitBranch } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { getEventConfig } from './eventConfig.jsx';
import { formatDate, formatMoney } from './utils.js';

export function JourneyPanel({
  journey,
  currentEventId,
  onSelectEvent,
  loading = false,
  error = null,
  onRetry,
  loadingLabel = __('Loading journey context…', 'cartlane'),
  errorTitle = __('Journey could not be loaded', 'cartlane')
}) {
  if (loading) {
    return (
      <section className="cartlane-analytics-event-section cartlane-analytics-journey" aria-busy="true" aria-live="polite">
        <SectionHeading />
        <div className="cartlane-analytics-journey-skeleton" aria-label={loadingLabel}>
          <span className="screen-reader-text">{loadingLabel}</span>
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="cartlane-analytics-event-section cartlane-analytics-journey" role="alert">
        <SectionHeading />
        <div className="cartlane-analytics-journey-state is-error">
          <strong>{errorTitle}</strong>
          <p>{error?.message || __('Refresh the investigation context and try again.', 'cartlane')}</p>
          {onRetry ? <button type="button" onClick={onRetry}>{__('Retry', 'cartlane')}</button> : null}
        </div>
      </section>
    );
  }

  const summary = journey?.summary || {};
  const timeline = Array.isArray(journey?.timeline) ? journey.timeline : [];
  const relatedEvents = Array.isArray(journey?.related_events) ? journey.related_events : [];

  if (!summary.available || timeline.length === 0) {
    return (
      <section className="cartlane-analytics-event-section cartlane-analytics-journey">
        <SectionHeading />
        <div className="cartlane-analytics-journey-state">
          <GitBranch className="h-5 w-5" aria-hidden="true" />
          <strong>{__('No connected journey found', 'cartlane')}</strong>
          <p>{__('This event does not have an order, session, or customer identifier that can connect it to other events.', 'cartlane')}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="cartlane-analytics-event-section cartlane-analytics-journey">
      <SectionHeading badge={journeyScopeLabel(summary.grouped_by)} />
      <JourneySummary summary={summary} />
      <ol className="cartlane-analytics-journey-timeline" aria-label={__('Customer journey timeline', 'cartlane')}>
        {timeline.map((item) => (
          <JourneyTimelineItem
            key={item.id}
            event={item}
            current={Boolean(item.is_current) || Number(item.id) === Number(currentEventId)}
            onSelectEvent={onSelectEvent}
          />
        ))}
      </ol>
      {relatedEvents.length ? (
        <div className="cartlane-analytics-related-events">
          <div className="cartlane-analytics-related-events__head">
            <strong>{__('Related events', 'cartlane')}</strong>
            <span>{relatedEventsLabel(relatedEvents.length)}</span>
          </div>
          <ul className="cartlane-analytics-related-events__list">
            {relatedEvents.map((item) => (
              <RelatedEventItem key={item.id} event={item} onSelectEvent={onSelectEvent} />
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

function SectionHeading({ badge = '' }) {
  return (
    <div className="cartlane-analytics-event-section__head">
      <div className="cartlane-analytics-event-section__title cartlane-type-label">{__('Journey', 'cartlane')}</div>
      {badge ? <span className="cartlane-analytics-journey__scope">{badge}</span> : null}
    </div>
  );
}

function JourneySummary({ summary }) {
  return (
    <dl className="cartlane-analytics-journey-summary">
      <SummaryMetric metricKey="events" label={__('Events', 'cartlane')} value={Number(summary.total_events || 0).toLocaleString()} />
      <SummaryMetric metricKey="duration" label={__('Duration', 'cartlane')} value={formatDuration(summary.duration_seconds)} />
      <SummaryMetric metricKey="started" label={__('Started', 'cartlane')} value={formatDate(summary.started_at)} />
      <SummaryMetric metricKey="ended" label={__('Ended', 'cartlane')} value={formatDate(summary.ended_at)} />
      <SummaryMetric
        metricKey="status"
        label={__('Status', 'cartlane')}
        value={summary.completed ? __('Completed', 'cartlane') : __('In progress', 'cartlane')}
        tone={summary.completed ? 'success' : 'neutral'}
      />
    </dl>
  );
}

function SummaryMetric({ metricKey, label, value, tone = '' }) {
  return (
    <div className={cn('cartlane-analytics-journey-summary__metric', metricKey && `is-${metricKey}`, tone && `is-${tone}`)}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function JourneyTimelineItem({ event, current, onSelectEvent }) {
  const config = getEventConfig(event.event_type);
  const Icon = current ? CheckCircle2 : Clock3;

  return (
    <li className={cn('cartlane-analytics-journey-timeline__item', current && 'is-current')} aria-current={current ? 'step' : undefined}>
      <span className="cartlane-analytics-journey-timeline__track" aria-hidden="true">
        <span className={cn('cartlane-analytics-journey-timeline__dot', `is-${config.tone}`)}><Icon className="h-3 w-3" /></span>
      </span>
      <button type="button" onClick={() => !current && onSelectEvent?.(event)} disabled={current}>
        <span>
          <strong>{config.title}</strong>
          <small>{config.source} · <time dateTime={dateTimeValue(event.created_at)}>{formatDate(event.created_at)}</time></small>
        </span>
        <em>{current ? __('Current event', 'cartlane') : eventReference(event)}</em>
      </button>
    </li>
  );
}

function RelatedEventItem({ event, onSelectEvent }) {
  const config = getEventConfig(event.event_type);

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelectEvent?.(event)}
        aria-label={sprintf(
          /* translators: %s is the analytics event title. */
          __('Investigate %s', 'cartlane'),
          config.title
        )}
      >
        <span className={cn('cartlane-analytics-related-events__marker', `is-${config.tone}`)} aria-hidden="true" />
        <span>
          <strong>{config.title}</strong>
          <small>{relationLabel(event.relation)} · <time dateTime={dateTimeValue(event.created_at)}>{formatDate(event.created_at)}</time></small>
        </span>
        <em>{eventReference(event)}</em>
      </button>
    </li>
  );
}

function dateTimeValue(value) {
  return String(value || '').replace(' ', 'T');
}

function eventReference(event) {
  return Number(event.revenue || 0) > 0 ? formatMoney(event.revenue) : `#${event.id}`;
}

function relatedEventsLabel(count) {
  return Number(count) === 1
    ? __('1 nearby event', 'cartlane')
    : sprintf(
      /* translators: %s is the nearby analytics event count. */
      __('%s nearby events', 'cartlane'),
      count
    );
}

function formatDuration(value) {
  const seconds = Math.max(0, Number(value || 0));
  if (seconds < 60) return sprintf(
    /* translators: %s is a duration in seconds. */
    __('%s sec', 'cartlane'),
    Math.round(seconds)
  );
  if (seconds < 3600) return sprintf(
    /* translators: %s is a duration in minutes. */
    __('%s min', 'cartlane'),
    Math.max(1, Math.round(seconds / 60))
  );
  if (seconds < 86400) return sprintf(
    /* translators: %s is a duration in hours. */
    __('%s hr', 'cartlane'),
    Math.max(1, Math.round(seconds / 3600))
  );
  return sprintf(
    /* translators: %s is a duration in days. */
    __('%s days', 'cartlane'),
    Math.max(1, Math.round(seconds / 86400))
  );
}

function journeyScopeLabel(value) {
  return ({
    order_id: __('Order journey', 'cartlane'),
    session_id: __('Session journey', 'cartlane'),
    user_id: __('Customer journey', 'cartlane')
  })[value] || '';
}

function relationLabel(value) {
  return value === 'before' ? __('Before', 'cartlane') : __('After', 'cartlane');
}

export const journeyPanelInternals = {
  formatDuration,
  journeyScopeLabel,
  relationLabel,
  relatedEventsLabel,
  dateTimeValue
};
