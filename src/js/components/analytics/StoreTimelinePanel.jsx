import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Clock3, History, Info, Settings2, Target } from 'lucide-react';
import { api } from '../../api/index.js';
import { __, sprintf } from '../../lib/i18n.js';
import { Badge } from '../UI/badge.jsx';
import { Tooltip } from '../UI/tooltip.jsx';
import { formatDate, formatInt } from './utils.js';

const PER_PAGE = 5;

const DIMENSION_LABELS = {
  checkout: __('Checkout', 'cartlane'),
  recovery: __('Recovery', 'cartlane'),
  order_bump: __('Order bumps', 'cartlane'),
  smart_offers: __('Smart Offers', 'cartlane'),
  funnels: __('Funnels', 'cartlane'),
  upsells: __('Upsells', 'cartlane'),
  pricing: __('Pricing', 'cartlane'),
  experiments: __('Experiments', 'cartlane'),
  operations: __('Operations', 'cartlane'),
  analytics: __('Revenue Intelligence', 'cartlane'),
};

const CATEGORY_LABELS = {
  all: __('All activity', 'cartlane'),
  system: __('System', 'cartlane'),
  configuration: __('Configuration', 'cartlane'),
  experiment: __('Experiments', 'cartlane'),
  opportunity: __('Opportunities', 'cartlane'),
};

const CONFIGURATION_ACTIONS = {
  created: __('created', 'cartlane'),
  updated: __('updated', 'cartlane'),
  deleted: __('deleted', 'cartlane'),
  archived: __('archived', 'cartlane'),
  duplicated: __('duplicated', 'cartlane'),
  completed: __('completed', 'cartlane'),
};

const OPPORTUNITY_TITLES = {
  viewed: __('Revenue opportunity reviewed', 'cartlane'),
  actioned: __('Revenue opportunity action opened', 'cartlane'),
  dismissed: __('Revenue opportunity dismissed', 'cartlane'),
  restored: __('Revenue opportunity restored', 'cartlane'),
  resolved: __('Revenue opportunity resolved', 'cartlane'),
  reopened: __('Revenue opportunity reopened', 'cartlane'),
};

const SYSTEM_TITLES = {
  released: __('CartLane release updated', 'cartlane'),
  migrated: __('CartLane data migration completed', 'cartlane'),
};

const EXPERIMENT_TITLES = {
  started: __('Experiment started', 'cartlane'),
  paused: __('Experiment paused', 'cartlane'),
  completed: __('Experiment completed', 'cartlane'),
};

const CORRELATION_LABELS = {
  positive: __('Positive movement observed', 'cartlane'),
  negative: __('Negative movement observed', 'cartlane'),
  mixed: __('Mixed movement observed', 'cartlane'),
  observed_only: __('No directional movement', 'cartlane'),
  insufficient_evidence: __('More evidence needed', 'cartlane'),
};

function formatScore(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(1) : '—';
}

function CorrelationEvidence({ item }) {
  const correlation = item?.correlation || {};
  if (item?.category !== 'configuration') return null;

  const label = CORRELATION_LABELS[correlation.label] || __('Observed event only', 'cartlane');
  const before = correlation?.before || {};
  const after = correlation?.after || {};
  const hasComparison = correlation.status === 'ready'
    && Number.isFinite(Number(before.average))
    && Number.isFinite(Number(after.average));

  return (
    <div className="cartlane-store-timeline__evidence">
      <span className={`cartlane-store-timeline__correlation is-${correlation.label || 'observed_only'}`}>
        <History className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </span>
      {hasComparison ? (
        <span className="cartlane-store-timeline__comparison">
          {sprintf(
            /* translators: 1: before score, 2: after score. */
            __('Health score %1$s → %2$s', 'cartlane'),
            formatScore(before.average),
            formatScore(after.average),
          )}
        </span>
      ) : (
        <span className="cartlane-store-timeline__comparison">
          {sprintf(
            /* translators: 1: before samples, 2: after samples. */
            __('Samples %1$s before · %2$s after', 'cartlane'),
            formatInt(before.sample_size || 0),
            formatInt(after.sample_size || 0),
          )}
        </span>
      )}
      {correlation.events_route ? (
        <Link className="cartlane-store-timeline__evidence-link" to={correlation.events_route}>
          {__('View supporting events', 'cartlane')}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}

function itemTitle(item) {
  if (item.category === 'configuration') {
    const dimension = DIMENSION_LABELS[item.dimension] || __('Store configuration', 'cartlane');
    const action = CONFIGURATION_ACTIONS[item.action] || __('changed', 'cartlane');
    return sprintf(
      /* translators: 1: store module, 2: configuration action. */
      __('%1$s %2$s', 'cartlane'),
      dimension,
      action,
    );
  }

  if (item.category === 'system') {
    return SYSTEM_TITLES[item.action] || __('CartLane system activity', 'cartlane');
  }

  if (item.category === 'experiment') {
    return EXPERIMENT_TITLES[item.action] || __('Experiment activity', 'cartlane');
  }

  return OPPORTUNITY_TITLES[item.action] || __('Revenue opportunity activity', 'cartlane');
}

function contextLabel(item) {
  const context = item?.context || {};
  if (context.from_version && context.to_version) {
    return sprintf(
      /* translators: 1: previous version, 2: current version. */
      __('Version %1$s → %2$s', 'cartlane'),
      context.from_version,
      context.to_version,
    );
  }

  if (context.winner) {
    return sprintf(
      /* translators: %s: experiment winner. */
      __('Winner: Variant %s', 'cartlane'),
      String(context.winner).toUpperCase(),
    );
  }

  return '';
}

function timelineIcon(category) {
  if (category === 'configuration') {
    return Settings2;
  }

  if (category === 'opportunity') {
    return Target;
  }

  return History;
}

function TimelineItem({ item }) {
  const Icon = timelineIcon(item.category);
  const dimension = DIMENSION_LABELS[item.dimension] || __('Analytics', 'cartlane');
  const context = contextLabel(item);

  return (
    <article className="cartlane-store-timeline__item">
      <span className="cartlane-store-timeline__icon" aria-hidden="true">
        <Icon className="h-4 w-4" />
      </span>
      <div className="cartlane-store-timeline__content">
        <div className="cartlane-store-timeline__item-header">
          <h3>{itemTitle(item)}</h3>
          <time dateTime={item.occurred_at}>{formatDate(item.occurred_at)}</time>
        </div>
        <p>
          {dimension}
          <span aria-hidden="true"> · </span>
          {context ? (
            <span className="cartlane-store-timeline__context">{context}</span>
          ) : __('Observed store event', 'cartlane')}
        </p>
        <CorrelationEvidence item={item} />
      </div>
      {item.route ? (
        <Link
          className="cartlane-store-timeline__action"
          to={item.route}
          aria-label={sprintf(
            /* translators: %s: timeline event dimension label. */
            __('Open %s', 'cartlane'),
            dimension
          )}
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </article>
  );
}

export function StoreTimelinePanel({ days }) {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    setPage(1);
  }, [days]);

  const { data, isLoading, error } = useQuery({
    queryKey: ['analytics', 'store-timeline', days, page, category],
    queryFn: () => api.getStoreTimeline({ days, page, per_page: PER_PAGE, category }),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
  });

  const items = Array.isArray(data?.items) ? data.items : [];
  const total = Number(data?.pagination?.total || 0);
  const totalPages = Math.max(0, Number(data?.pagination?.total_pages || 0));
  const currentPage = Math.max(1, Number(data?.pagination?.page || page));
  const retention = data?.coverage?.retention || {};
  const retentionDays = Number(retention.configured_days || 0);
  const headerDescription = __(
    'Configuration, experiment, system, and revenue-opportunity activity recorded by CartLane.',
    'cartlane'
  );

  return (
    <section className="cartlane-store-timeline" aria-labelledby="cartlane-store-timeline-title">
      <div className="cartlane-store-timeline__header">
        <div className="cartlane-store-timeline__title">
          <span className="cartlane-store-timeline__header-icon" aria-hidden="true">
            <History className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="cartlane-store-timeline__eyebrow">
              <span className="cartlane-type-label">{__('Operational history', 'cartlane')}</span>
              <Tooltip label={headerDescription} className="cartlane-store-timeline__tooltip-wrap">
                <button
                  type="button"
                  className="cartlane-store-timeline__info"
                  aria-label={__('More information', 'cartlane')}
                >
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </Tooltip>
            </div>
            <h2 id="cartlane-store-timeline-title" className="cartlane-type-heading-md">{__('Store timeline', 'cartlane')}</h2>
          </div>
        </div>
        <div className="cartlane-store-timeline__badges" aria-label={__('Store timeline status', 'cartlane')}>
          <Badge variant="neutral">{__('Contract 1.0', 'cartlane')}</Badge>
          <Badge variant="neutral">{__('Observed evidence only', 'cartlane')}</Badge>
        </div>
      </div>

      <div className="cartlane-store-timeline__toolbar">
        <div
          className="cartlane-store-timeline__filters"
          role="group"
          aria-label={__('Activity type', 'cartlane')}
        >
          <div className="cartlane-store-timeline__filter-options">
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="cartlane-store-timeline__filter"
                aria-pressed={category === value}
                onClick={() => {
                  setCategory(value);
                  setPage(1);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {retentionDays > 0 ? (
          <span className="cartlane-store-timeline__retention">
            {sprintf(
              /* translators: %s: analytics retention days. */
              __('Retained for %s days', 'cartlane'),
              formatInt(retentionDays),
            )}
          </span>
        ) : null}
      </div>

      {isLoading ? (
        <p className="cartlane-store-timeline__state" aria-live="polite">
          {__('Loading store timeline…', 'cartlane')}
        </p>
      ) : null}
      {error ? (
        <p className="cartlane-store-timeline__state" role="alert">
          {__('Store timeline is temporarily unavailable.', 'cartlane')}
        </p>
      ) : null}
      {!isLoading && !error && items.length === 0 ? (
        <p className="cartlane-store-timeline__state">
          {__('No supported store changes were recorded in this period.', 'cartlane')}
        </p>
      ) : null}

      {items.length > 0 ? (
        <div className="cartlane-store-timeline__list">
          {items.map((item) => <TimelineItem item={item} key={item.id} />)}
        </div>
      ) : null}

      {!isLoading && !error ? (
        <div className="cartlane-store-timeline__footer">
          <div className="cartlane-store-timeline__footer-meta">
            <span>
              <Clock3 className="h-4 w-4" aria-hidden="true" />
              {sprintf(
                /* translators: %s is the number of timeline events. */
                __('%s recorded events', 'cartlane'),
                formatInt(total),
              )}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {sprintf(
                /* translators: 1: current page, 2: total pages. */
                __('Page %1$s of %2$s', 'cartlane'),
                formatInt(currentPage),
                formatInt(Math.max(1, totalPages)),
              )}
            </span>
          </div>
          <div className="cartlane-store-timeline__footer-actions">
            <div className="cartlane-store-timeline__pagination" aria-label={__('Store timeline pagination', 'cartlane')}>
            <button
              type="button"
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              disabled={currentPage <= 1 || isLoading}
              aria-label={__('Previous timeline page', 'cartlane')}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPage((value) => value + 1)}
              disabled={!data?.pagination?.has_more || isLoading}
              aria-label={__('Next timeline page', 'cartlane')}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            </div>
            <Link to={`/analytics/events?days=${days}&sort=desc`}>
              {__('View all events', 'cartlane')}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}

      <p className="cartlane-store-timeline__disclaimer">
        {__('Timeline correlations compare bounded before and after health snapshots. CartLane does not claim that a change caused a later result.', 'cartlane')}
      </p>
    </section>
  );
}

export default StoreTimelinePanel;
