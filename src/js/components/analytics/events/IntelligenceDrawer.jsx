import { useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { cn } from '../../../lib/utils.js';
import { __ } from '../../../lib/i18n.js';
import { getEventConfig } from './config.jsx';
import { formatDate, formatMoney } from '../shared/utils.js';
import {
  eventContextRows,
  eventMetadata,
  eventReference,
  eventValue,
  getRelatedRecord,
  openRelatedRecord,
} from './details.js';
import { useEventDrawerFocus } from './useDrawerFocus.js';

export function EventDrawer({ event, onClose }) {
  const open = Boolean(event);
  const drawerRef = useRef(null);
  const previousEventIdRef = useRef(null);
  const config = getEventConfig(event?.event_type);
  const EventIcon = config.icon;
  const metadata = event ? eventMetadata(event) : {};
  const reference = event ? eventReference(event, metadata) : { label: __('Reference', 'cartlane'), value: '-' };
  const rows = event ? eventContextRows(event, config, metadata) : [];
  const relatedRecord = event ? getRelatedRecord(event, metadata, config) : null;
  const portalTarget = typeof document !== 'undefined' ? document.querySelector('.cartlane-admin-shell') : null;

  useEventDrawerFocus({ open, drawerRef, eventId: event?.id, previousEventIdRef, onClose });

  const layer = (
    <div className={cn('cartlane-ac-token-scope', 'cartlane-analytics-event-layer', open && 'is-open')}>
      <div className={cn('cartlane-analytics-event-backdrop', open && 'is-open')} onClick={onClose} aria-hidden="true" />
      <aside
        ref={drawerRef}
        className={cn('cartlane-analytics-event-drawer', open && 'is-open', `is-${config.tone}`, `is-${config.moduleKey}`)}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-labelledby="cartlaneAnalyticsEventTitle"
        tabIndex={-1}
      >
        {event ? (
          <>
            <header className="cartlane-analytics-event-drawer__header">
              <div className="cartlane-analytics-event-drawer__identity">
                <span className="cartlane-type-label">{config.eyebrow}</span>
                <h2 id="cartlaneAnalyticsEventTitle" className="cartlane-type-heading-md" data-drawer-initial-focus tabIndex={-1}>{config.title}</h2>
                <p className="cartlane-type-meta-xs">{formatDate(event.created_at)} · {reference.value}</p>
              </div>
              <div className="cartlane-analytics-event-drawer__actions">
                {relatedRecord ? (
                  <button type="button" className="cartlane-analytics-event-icon-button" onClick={() => openRelatedRecord(relatedRecord)} aria-label={relatedRecord.label}>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
                <button type="button" className="cartlane-analytics-event-drawer__close" onClick={onClose} aria-label={__('Close event details', 'cartlane')}>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </header>
            <div className="cartlane-analytics-event-drawer__body">
              <section className="cartlane-analytics-event-hero is-compact">
                <span className="cartlane-analytics-event-hero__icon" aria-hidden="true"><EventIcon className="h-5 w-5" /></span>
                <div className="cartlane-analytics-event-hero__content">
                  <strong>{config.note}</strong>
                  <small>{config.source} · {config.status}</small>
                </div>
                {Number(event.revenue || metadata.revenue || 0) > 0 ? <b>{eventValue(event, metadata) || formatMoney(event.revenue)}</b> : null}
              </section>
              <section className="cartlane-analytics-event-basic-context" aria-labelledby="cartlane-event-context-title">
                <h3 id="cartlane-event-context-title" className="cartlane-type-heading-sm">{config.contextTitle}</h3>
                <dl>
                  <div><dt>{reference.label}</dt><dd>{reference.value}</dd></div>
                  {rows.map((row) => <div key={`${row.label}-${row.value}`}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
                </dl>
              </section>
            </div>
          </>
        ) : null}
      </aside>
    </div>
  );

  return portalTarget ? createPortal(layer, portalTarget) : layer;
}
