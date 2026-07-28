import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api/index.js';
import { __, sprintf } from '../../lib/i18n.js';
import { sprintfSafe } from './utils.js';
import { Spinner, ToastStack, TOAST_AUTO_DISMISS_MS } from '../UI/index.jsx';
import { AnalyticsEventFilters } from './AnalyticsEventFilters.jsx';
import { EventDrawer, RecentEventsTable } from './AnalyticsEvents.jsx';
import { AnalyticsNav } from './AnalyticsNav.jsx';
import { normalizeAnalyticsDays, normalizeCustomerSegment } from './config.js';
import { exportAnalyticsEventsCsv } from './export.js';
import '../../../css/routes/analytics.css';

const DEFAULTS = {
  page: 1,
  days: 7,
  segment: '',
  per_page: 25,
  event_type: '',
  module: '',
  search: '',
  date_from: '',
  date_to: '',
  revenue: 'all',
  sort: 'desc'
};

function filtersFromParams(params) {
  const perPage = [25, 50, 100].includes(Number(params.get('per_page'))) ? Number(params.get('per_page')) : 25;
  return {
    ...DEFAULTS,
    page: Math.max(1, Number(params.get('page')) || 1),
    per_page: perPage,
    days: normalizeAnalyticsDays(params.get('days'), 7),
    segment: normalizeCustomerSegment(params.get('segment')),
    event_type: params.get('event_type') || '',
    module: params.get('module') || '',
    search: params.get('search') || '',
    date_from: params.get('date_from') || '',
    date_to: params.get('date_to') || '',
    revenue: ['all', 'with', 'without'].includes(params.get('revenue')) ? params.get('revenue') : 'all',
    sort: params.get('sort') === 'asc' ? 'asc' : 'desc'
  };
}


function getEventsContent({ eventsQuery, items, hasActiveFilters, segmentFilter, resetFilters, setSelectedEvent, selectedEvent }) {
  if (eventsQuery.isLoading) {
    return <div className="cartlane-analytics-loading is-panel"><Spinner /></div>;
  }

  if (eventsQuery.isError) {
    return (
      <div className="cartlane-analytics-events-state" role="alert">
        <strong>{__("Events could not be loaded", "cartlane")}</strong>
        <p>{eventsQuery.error?.message || __("Refresh the page and try again.", "cartlane")}</p>
        <button type="button" className="cartlane-analytics-event-button is-secondary" onClick={() => eventsQuery.refetch()}>{__("Retry", "cartlane")}</button>
      </div>
    );
  }

  if (items.length) {
    return <RecentEventsTable events={items} loading={false} onSelectEvent={setSelectedEvent} selectedEventId={selectedEvent?.id} />;
  }

  const privacyProtected = segmentFilter?.status === 'unavailable';
  const emptyTitle = privacyProtected
    ? __("This segment is privacy protected", "cartlane")
    : hasActiveFilters
      ? __("No events match these filters", "cartlane")
      : __("No analytics events recorded yet", "cartlane");
  const emptyDescription = privacyProtected
    ? __("Matching event membership remains hidden until the aggregate cohort reaches the minimum privacy floor.", "cartlane")
    : __("Adjust the filters or reset them to review the complete retained event history.", "cartlane");

  return (
    <div className="cartlane-analytics-events-state">
      <strong>{emptyTitle}</strong>
      <p>{emptyDescription}</p>
      <button type="button" className="cartlane-analytics-event-button is-secondary" onClick={resetFilters}>{__("Reset filters", "cartlane")}</button>
    </div>
  );
}

export default function AnalyticsEventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => filtersFromParams(searchParams));
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const deferredSearch = useDeferredValue(filters.search.trim());

  useEffect(() => {
    const next = new window.URLSearchParams();
    Object.entries({ ...filters, search: deferredSearch }).forEach(([key, value]) => {
      if (value !== '' && value !== DEFAULTS[key]) next.set(key, String(value));
    });
    setSearchParams(next, { replace: true });
  }, [deferredSearch, filters, setSearchParams]);

  const queryFilters = useMemo(() => ({ ...filters, search: deferredSearch }), [filters, deferredSearch]);
  const segmentsQuery = useQuery({
    queryKey: ['analytics', 'events', 'segments', filters.days, filters.segment],
    queryFn: () => api.getCustomerSegments(filters.days, filters.segment),
    staleTime: 5 * 60_000,
    gcTime: 15 * 60_000
  });
  const eventsQuery = useQuery({
    queryKey: ['analytics', 'events', 'list', queryFilters],
    queryFn: () => api.getAnalyticsEvents(queryFilters),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
    gcTime: 10 * 60_000
  });

  const intelligenceQuery = useQuery({
    queryKey: ['analytics', 'events', 'context', selectedEvent?.id],
    queryFn: () => api.getAnalyticsEventContext(selectedEvent.id),
    enabled: Boolean(selectedEvent?.id),
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });

  const result = eventsQuery.data || {};
  const items = Array.isArray(result.items) ? result.items : [];
  const total = Number(result.total || 0);
  const page = Number(result.page || filters.page);
  const totalPages = Math.max(1, Number(result.total_pages || 1));
  const eventTypes = Array.isArray(result.event_types) ? result.event_types : [];
  const readySegmentOptions = Array.isArray(segmentsQuery.data?.segments)
    ? segmentsQuery.data.segments.filter((segment) => segment?.status === 'ready')
    : [];
  const selectedSegmentOption = segmentsQuery.data?.selection;
  const segmentOptions = filters.segment
    && selectedSegmentOption?.key === filters.segment
    && !readySegmentOptions.some((segment) => segment?.key === filters.segment)
    ? [...readySegmentOptions, selectedSegmentOption]
    : readySegmentOptions;
  const hasActiveFilters = Boolean(
    filters.days !== 7
    || filters.segment
    || filters.event_type
    || filters.module
    || filters.search
    || filters.date_from
    || filters.date_to
    || filters.revenue !== 'all'
    || filters.sort !== 'desc'
    || filters.per_page !== 25
  );

  const setFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value, page: key === 'page' ? Number(value) : 1 }));
  const resetFilters = () => setFilters(DEFAULTS);
  const notify = (nextToast) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }

    setToast({
      id: Date.now(),
      ...nextToast,
    });

    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, TOAST_AUTO_DISMISS_MS);
  };

  const handleExportEvents = async () => {
    if (exporting || eventsQuery.isFetching || total < 1) {
      return;
    }

    setExporting(true);

    try {
      const events = await fetchAllEventsForExport(queryFilters);
      const result = exportAnalyticsEventsCsv({ events, filters: queryFilters });
      notify({
        type: 'success',
        /* translators: 1: event count, 2: downloaded CSV file name. */
        message: sprintfSafe(__("%1$s events exported: %2$s", "cartlane"), result.rows.toLocaleString(), result.fileName),
      });
    } catch (error) {
      notify({
        type: 'error',
        message: error?.message || __("Event export failed. Please try again.", "cartlane"),
      });
    } finally {
      setExporting(false);
    }
  };

  useEffect(() => () => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
  }, []);

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-analytics-page cartlane-analytics-events-page">
      <header className="cartlane-analytics-events-header">
        <div>
          <h1 className="cartlane-analytics-title cartlane-type-heading-lg">{__("Analytics", "cartlane")}</h1>
          <p className="cartlane-analytics-subtitle cartlane-type-meta-md">{__("Inspect the complete event history without loading the full dataset into your browser.", "cartlane")}</p>
        </div>
        <div className="cartlane-analytics-events-header__spacer" aria-hidden="true" />
      </header>
      <AnalyticsNav />
      <AnalyticsEventFilters
        filters={filters}
        eventTypes={eventTypes}
        segmentOptions={segmentOptions}
        segmentsLoading={segmentsQuery.isLoading}
        onChange={setFilter}
        onReset={resetFilters}
      />

      <section className="cartlane-analytics-card cartlane-analytics-events-card" aria-busy={eventsQuery.isFetching}>
        <div className="cartlane-analytics-card__header cartlane-analytics-events-card__header">
          <div>
            <h2 className="cartlane-type-heading-sm">{__("Analytics events", "cartlane")}</h2>
            <p className="cartlane-type-meta-sm">
              {sprintf(
                total === 1
                  ? /* translators: %s is the formatted analytics event count. */ __('%s event matches the current filters.', 'cartlane')
                  : /* translators: %s is the formatted analytics event count. */ __('%s events match the current filters.', 'cartlane'),
                total.toLocaleString()
              )}
            </p>
          </div>
          <div className="cartlane-analytics-events-controls">
            <button
              type="button"
              className="cartlane-analytics-event-button is-secondary cartlane-analytics-events-export"
              onClick={handleExportEvents}
              disabled={exporting || eventsQuery.isFetching || total < 1}
              aria-busy={exporting ? "true" : "false"}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {exporting ? __("Exporting...", "cartlane") : __("Export events", "cartlane")}
            </button>
            <label>
              <span className="screen-reader-text">{__("Sort events", "cartlane")}</span>
              <select value={filters.sort} onChange={(event) => setFilter('sort', event.target.value)}>
                <option value="desc">{__("Newest first", "cartlane")}</option>
                <option value="asc">{__("Oldest first", "cartlane")}</option>
              </select>
            </label>
            <label>
              <span className="screen-reader-text">{__("Rows per page", "cartlane")}</span>
              <select value={filters.per_page} onChange={(event) => setFilter('per_page', Number(event.target.value))}>
                {[25, 50, 100].map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
            </label>
          </div>
        </div>

        {getEventsContent({
          eventsQuery,
          items,
          hasActiveFilters,
          segmentFilter: result.segment_filter,
          resetFilters,
          setSelectedEvent,
          selectedEvent
        })}

        <footer className="cartlane-analytics-pagination" aria-label={__("Events pagination", "cartlane")}>
          <span className="cartlane-type-meta-sm">{sprintfSafe(
            /* translators: 1: current page number, 2: total page count. */
            __("Page %1$s of %2$s", "cartlane"),
            page,
            totalPages
          )}</span>
          <div>
            <button type="button" onClick={() => setFilter('page', page - 1)} disabled={page <= 1 || eventsQuery.isFetching} aria-label={__("Previous page", "cartlane")}><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" onClick={() => setFilter('page', page + 1)} disabled={page >= totalPages || eventsQuery.isFetching} aria-label={__("Next page", "cartlane")}><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
          </div>
        </footer>
      </section>
      <EventDrawer
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        intelligence={intelligenceQuery.data || null}
        intelligenceLoading={intelligenceQuery.isLoading}
        intelligenceError={intelligenceQuery.isError ? intelligenceQuery.error : null}
        onRetryIntelligence={() => intelligenceQuery.refetch()}
        onSelectRelatedEvent={setSelectedEvent}
      />
      <ToastStack
        toasts={toast ? [{ ...toast, onDismiss: () => setToast(null) }] : []}
        placement="bottom-right"
      />
    </div>
  );
}

async function fetchAllEventsForExport(filters) {
  const perPage = 100;
  let page = 1;
  let totalPages = 1;
  const events = [];

  do {
    const result = await api.getAnalyticsEvents({
      ...filters,
      page,
      per_page: perPage,
    });
    const items = Array.isArray(result?.items) ? result.items : [];
    events.push(...items);
    totalPages = Math.max(1, Number(result?.total_pages || 1));
    page += 1;
  } while (page <= totalPages);

  return events;
}
