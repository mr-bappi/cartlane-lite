import { useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { AnalyticsDisclosure } from './AnalyticsDisclosure.jsx';
import { EventIntelligenceContext } from './EventIntelligenceContext.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import { eventFamilyClass, eventToneClass, getEventConfig } from './eventConfig.jsx';
import { eventShortLabel, formatDate, formatMoney } from './utils.js';
import {
  classNameKey,
  eventContextRows,
  eventJourneyLabel,
  eventMetadata,
  eventMetadataRows,
  eventReference,
  eventValue,
  eventValueLabel,
  getRelatedRecord,
  openRelatedRecord
} from './eventDetails.js';
import { useEventDrawerFocus } from './useEventDrawerFocus.js';

export function EventDrawer({ event, onClose, intelligence, intelligenceLoading = false, intelligenceError = null, onRetryIntelligence, onSelectRelatedEvent }) {
  const open = Boolean(event);
  const config = getEventConfig(event?.event_type);
  const metadata = event ? eventMetadata(event) : {};
  const contextRows = event ? eventContextRows(event, config, metadata) : [];
  const metadataRows = event ? eventMetadataRows(event, metadata) : [];
  const reference = event ? eventReference(event, metadata) : { label: __("Reference", "cartlane"), value: '-' };
  const relatedRecord = event ? getRelatedRecord(event, metadata, config) : null;
  const heroRevenue = event ? eventValue(event, metadata) : formatMoney(0);
  const heroJourney = event ? eventJourneyLabel(event, intelligence) : __("Journey pending", "cartlane");
  const drawerRef = useRef(null);
  const previousEventIdRef = useRef(null);
  const portalTarget = typeof document !== 'undefined'
    ? document.querySelector('.cartlane-admin-shell')
    : null;

  useEventDrawerFocus({ open, drawerRef, eventId: event?.id, previousEventIdRef, onClose });

  const drawer = (
    <EventDrawerLayer
      drawerRef={drawerRef}
      open={open}
      event={event}
      config={config}
      reference={reference}
      relatedRecord={relatedRecord}
      heroRevenue={heroRevenue}
      heroJourney={heroJourney}
      contextRows={contextRows}
      metadataRows={metadataRows}
      intelligence={intelligence}
      intelligenceLoading={intelligenceLoading}
      intelligenceError={intelligenceError}
      onRetryIntelligence={onRetryIntelligence}
      onSelectRelatedEvent={onSelectRelatedEvent}
      onClose={onClose}
    />
  );

  return portalTarget ? createPortal(drawer, portalTarget) : drawer;
}

function EventDrawerLayer({
  drawerRef,
  open,
  event,
  config,
  reference,
  relatedRecord,
  heroRevenue,
  heroJourney,
  contextRows,
  metadataRows,
  intelligence,
  intelligenceLoading,
  intelligenceError,
  onRetryIntelligence,
  onSelectRelatedEvent,
  onClose
}) {
  return (
    <div className={cn('cartlane-ac-token-scope', 'cartlane-analytics-event-layer', open && 'is-open')}>
      <div
        className={cn('cartlane-analytics-event-backdrop', open && 'is-open')}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={drawerRef}
        className={cn('cartlane-analytics-event-drawer', open && 'is-open', `is-${config.tone}`, `is-${config.moduleKey}`)}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-labelledby="cartlaneAnalyticsEventTitle"
      >
        {event ? (
          <EventDrawerContent
            event={event}
            config={config}
            reference={reference}
            relatedRecord={relatedRecord}
            heroRevenue={heroRevenue}
            heroJourney={heroJourney}
            contextRows={contextRows}
            metadataRows={metadataRows}
            intelligence={intelligence}
            intelligenceLoading={intelligenceLoading}
            intelligenceError={intelligenceError}
            onRetryIntelligence={onRetryIntelligence}
            onSelectRelatedEvent={onSelectRelatedEvent}
            onClose={onClose}
          />
        ) : null}
      </aside>
    </div>
  );
}

function EventDrawerContent({
  event,
  config,
  reference,
  relatedRecord,
  heroRevenue,
  heroJourney,
  contextRows,
  metadataRows,
  intelligence,
  intelligenceLoading,
  intelligenceError,
  onRetryIntelligence,
  onSelectRelatedEvent,
  onClose
}) {
  return (
    <>
      <EventDrawerHeader
        event={event}
        config={config}
        reference={reference}
        relatedRecord={relatedRecord}
        onClose={onClose}
      />
      <div className="cartlane-analytics-event-drawer__body">
        <EventHero
          event={event}
          config={config}
          reference={reference}
          heroRevenue={heroRevenue}
          heroJourney={heroJourney}
        />
        <EventContextDisclosure config={config} reference={reference} rows={contextRows} />
        <EventIntelligenceContext
          eventType={event.event_type}
          context={intelligence}
          loading={intelligenceLoading}
          error={intelligenceError}
          onRetry={onRetryIntelligence}
          currentEventId={event.id}
          onSelectEvent={onSelectRelatedEvent}
        />
        <TechnicalMetadataDisclosure rows={metadataRows} />
      </div>
    </>
  );
}

function EventDrawerHeader({ event, config, reference, relatedRecord, onClose }) {
  return (
    <div className="cartlane-analytics-event-drawer__header">
      <div className="cartlane-analytics-event-drawer__identity">
        <div className="cartlane-analytics-event-drawer__eyebrow cartlane-type-label">{config.eyebrow}</div>
        <h2 id="cartlaneAnalyticsEventTitle" className="cartlane-analytics-event-drawer__title cartlane-type-heading-md" tabIndex={-1}>{config.title}</h2>
        <div className="cartlane-analytics-event-drawer__sub cartlane-type-meta-xs">{formatDate(event.created_at)} · {reference.value}</div>
      </div>
      <div className="cartlane-analytics-event-drawer__actions">
        {relatedRecord ? <RelatedRecordButton record={relatedRecord} /> : null}
        <button
          type="button"
          className="cartlane-analytics-event-drawer__close"
          onClick={onClose}
          aria-label={__("Close event details", "cartlane")}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function RelatedRecordButton({ record }) {
  return (
    <button
      type="button"
      className="cartlane-analytics-event-icon-button"
      onClick={() => openRelatedRecord(record)}
      aria-label={record.label}
    >
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

function EventHero({ event, config, reference, heroRevenue, heroJourney }) {
  const Icon = config.icon;

  return (
    <section className="cartlane-analytics-event-hero is-v2">
      <span className="cartlane-analytics-event-hero__icon" aria-hidden="true">
        <Icon className="h-5 w-5" />
      </span>
      <div className="cartlane-analytics-event-hero__content">
        <div className="cartlane-analytics-event-hero__label cartlane-type-label">{eventValueLabel(event)}</div>
        <div className="cartlane-analytics-event-hero__value cartlane-type-number">{heroRevenue}</div>
        <div className="cartlane-analytics-event-hero__note cartlane-type-meta-xs">{config.note}</div>
        <div className="cartlane-analytics-event-hero__evidence" aria-label={__("Event investigation signals", "cartlane")}>
          <span>{reference.label}: <strong>{reference.value}</strong></span>
          <span>{__("Journey", "cartlane")}: <strong>{heroJourney}</strong></span>
        </div>
      </div>
      <div className="cartlane-analytics-event-hero__status">
        <span className={cn('cartlane-analytics-event-chip', eventToneClass(event.event_type), eventFamilyClass(event.event_type))}>
          {eventShortLabel(event.event_type)}
        </span>
        <small>{config.source} · {config.status}</small>
      </div>
    </section>
  );
}

function EventContextDisclosure({ config, reference, rows }) {
  return (
    <AnalyticsDisclosure
      title={config.contextTitle}
      description={__("Event identity and source fields", "cartlane")}
      badge={reference.value}
      defaultOpen
    >
      <div className="cartlane-analytics-event-context">
        {rows.map((row) => <EventContextRow key={row.key || row.label} row={row} />)}
      </div>
    </AnalyticsDisclosure>
  );
}

function TechnicalMetadataDisclosure({ rows }) {
  if (!rows.length) return null;

  return (
    <AnalyticsDisclosure
      title={__("Technical metadata", "cartlane")}
      description={__("Integration references for support", "cartlane")}
      badge={rows.length.toLocaleString()}
      className="is-developer"
    >
      <div className="cartlane-analytics-event-context is-metadata">
        {rows.map((row) => <EventContextRow key={row.key} row={row} />)}
      </div>
    </AnalyticsDisclosure>
  );
}

function EventContextRow({ row }) {
  return (
    <div className={cn(
      'cartlane-analytics-event-context__row',
      row.priority && `is-${row.priority}`,
      row.key && `is-${classNameKey(row.key)}`,
      row.isLong && 'has-long-value',
      'cartlane-type-meta-sm'
    )}>
      <span>{row.label}</span>
      <strong className={cn('cartlane-type-code', row.isLong && 'is-long')} title={row.title || undefined}>{row.value}</strong>
    </div>
  );
}
