import { RotateCcw, Search } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { eventLabel } from './utils.js';
import { DAY_OPTIONS } from './config.js';

const MODULE_OPTIONS = [
  ['', __('All modules', 'cartlane')],
  ['checkout', __('Checkout', 'cartlane')],
  ['order_bump', __('Order Bump', 'cartlane')],
  ['recovery', __('Recovery', 'cartlane')],
  ['storefront', __('Storefront', 'cartlane')],
  ['recommendations', __('Smart Offers', 'cartlane')],
  ['funnels', __('Funnels', 'cartlane')],
  ['upsells', __('Upsells', 'cartlane')],
  ['analytics', __('Analytics', 'cartlane')]
];

export function AnalyticsEventFilters({ filters, eventTypes, segmentOptions = [], segmentsLoading = false, onChange, onReset }) {
  return (
    <section className="cartlane-analytics-event-filters" aria-label={__("Event filters", "cartlane")}>
      <div className="cartlane-analytics-event-search">
        <Search className="h-4 w-4" aria-hidden="true" />
        <label className="screen-reader-text" htmlFor="cartlane-event-search">{__("Search event or order ID", "cartlane")}</label>
        <input
          id="cartlane-event-search"
          type="search"
          value={filters.search}
          onChange={(event) => onChange('search', event.target.value)}
          placeholder={__("Order ID, event ID, or keyword", "cartlane")}
        />
      </div>
      <label>
        <span>{__("Period", "cartlane")}</span>
        <select value={filters.days} onChange={(event) => onChange('days', Number(event.target.value))}>
          {DAY_OPTIONS.map((option) => <option key={option.v} value={option.v}>{option.l}</option>)}
        </select>
      </label>
      <label>
        <span>{__("Customer segment", "cartlane")}</span>
        <select
          value={filters.segment}
          onChange={(event) => onChange('segment', event.target.value)}
          disabled={segmentsLoading}
        >
          <option value="">{__("All customers", "cartlane")}</option>
          {segmentOptions.map((segment) => (
            <option key={segment.key} value={segment.key}>{segment.label}</option>
          ))}
        </select>
      </label>
      <label>
        <span>{__("From", "cartlane")}</span>
        <input type="date" value={filters.date_from} onChange={(event) => onChange('date_from', event.target.value)} />
      </label>
      <label>
        <span>{__("To", "cartlane")}</span>
        <input type="date" value={filters.date_to} onChange={(event) => onChange('date_to', event.target.value)} />
      </label>
      <label>
        <span>{__("Event type", "cartlane")}</span>
        <select value={filters.event_type} onChange={(event) => onChange('event_type', event.target.value)}>
          <option value="">{__("All event types", "cartlane")}</option>
          {eventTypes.map((type) => <option key={type} value={type}>{eventLabel(type)}</option>)}
        </select>
      </label>
      <label>
        <span>{__("Module", "cartlane")}</span>
        <select value={filters.module} onChange={(event) => onChange('module', event.target.value)}>
          {MODULE_OPTIONS.map(([value, label]) => <option key={value || 'all'} value={value}>{label}</option>)}
        </select>
      </label>
      <label>
        <span>{__("Revenue", "cartlane")}</span>
        <select value={filters.revenue} onChange={(event) => onChange('revenue', event.target.value)}>
          <option value="all">{__("All events", "cartlane")}</option>
          <option value="with">{__("With revenue", "cartlane")}</option>
          <option value="without">{__("Without revenue", "cartlane")}</option>
        </select>
      </label>
      <button type="button" className="cartlane-analytics-filter-reset cartlane-type-button" onClick={onReset}>
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        {__("Reset", "cartlane")}
      </button>
    </section>
  );
}
