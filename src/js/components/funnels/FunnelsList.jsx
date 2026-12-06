import { useEffect, useState } from 'react';
import { ChevronDown, Plus, SearchX, Sparkles } from 'lucide-react';
import {
  Alert,
  Button,
  EmptyState,
  SearchField,
  SegmentedControl,
  SectionCard,
  Skeleton,
} from '../UI/index.jsx';
import { FUNNEL_FILTERS } from './config.js';
import { FunnelRow } from './FunnelRow.jsx';
import { __, sprintf } from '../../lib/i18n.js';

const INITIAL_VISIBLE_ROWS = 6;
const ROW_INCREMENT = 6;
const SKELETON_ROWS = [2, 4, 3];

export function FunnelsList({
  busyFunnelId,
  creating,
  filterCounts,
  isFetching,
  isLoading,
  items,
  loadError,
  isPro,
  onArchive,
  onClearFilters,
  onCreate,
  onDelete,
  onDraft,
  onDuplicate,
  onEdit,
  onPublish,
  onRetry,
  search,
  setSearch,
  setStatusFilter,
  statusFilter,
  totalItems,
  summaryActive,
  summaryTotal,
  summarySteps,
  summaryLoading = false,
  summaryUnavailable = false,
}) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_ROWS);
  const hasFilters = Boolean(search.trim()) || statusFilter !== 'all';
  const rows = items.slice(0, visibleCount);
  const hiddenCount = Math.max(0, items.length - rows.length);
  return (
    <SectionCard
      className="cartlane-funnels-panel"
      contentClassName="cartlane-funnels-panel__content"
      title={__('Saved funnels', 'cartlane')}
      action={(
        <FunnelListSummary
          active={summaryActive}
          total={summaryTotal}
          steps={summarySteps}
          loading={summaryLoading}
          unavailable={summaryUnavailable}
        />
      )}
    >
      <div className="cartlane-funnels-toolbar">
        <SearchField
          value={search}
          onChange={setSearch}
          onClear={() => setSearch('')}
          placeholder={__('Search title or ID', 'cartlane')}
          ariaLabel={__('Search funnels by title or ID', 'cartlane')}
          className="cartlane-funnels-search"
          clearable
          size="sm"
        />

        <SegmentedControl
          ariaLabel={__('Filter funnels by status', 'cartlane')}
          className="cartlane-funnels-status-filter"
          onChange={setStatusFilter}
          options={FUNNEL_FILTERS.map((filter) => ({
            value: filter.value,
            label: filter.label,
            count: filterCounts[filter.value] || 0,
          }))}
          size="sm"
          value={statusFilter}
        />
      </div>

      <div className="cartlane-funnels-result-meta" role="status" aria-live="polite">
        <span>
          {isLoading
            ? __('Loading funnel journeys…', 'cartlane')
            : isFetching
              ? __('Refreshing funnel journeys…', 'cartlane')
              : sprintf(
                  /* translators: %1$s is the visible result count and %2$s is the matching result count. */
                  __('Showing %1$s of %2$s matching funnels', 'cartlane'),
                  String(rows.length),
                  String(items.length),
                )}
        </span>
        {hasFilters && !isLoading && (
          <button type="button" onClick={onClearFilters}>
            {__('Clear filters', 'cartlane')}
          </button>
        )}
      </div>

      {loadError ? (
        <div className="cartlane-funnels-load-error">
          <Alert type="error">
            {loadError?.message || __('Unable to load funnels.', 'cartlane')}
          </Alert>
          <Button variant="secondary" size="sm" onClick={onRetry}>
            {__('Retry', 'cartlane')}
          </Button>
        </div>
      ) : isLoading ? (
        <FunnelsListSkeleton />
      ) : totalItems === 0 ? (
        <EmptyState
          icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}
          title={__('No funnels yet', 'cartlane')}
          description={__('Create a focused checkout or post-purchase journey.', 'cartlane')}
          action={(
            <Button onClick={onCreate} disabled={creating} loading={creating}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              {__('Create funnel', 'cartlane')}
            </Button>
          )}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<SearchX className="h-5 w-5" aria-hidden="true" />}
          title={__('No matching funnels', 'cartlane')}
          description={__('Try another title, funnel ID, or status filter.', 'cartlane')}
          action={(
            <Button variant="secondary" onClick={onClearFilters}>
              {__('Clear filters', 'cartlane')}
            </Button>
          )}
        />
      ) : (
        <>
          <div className="cartlane-funnels-list">
            {rows.map((funnel) => (
              <FunnelRow
                key={funnel.id}
                funnel={funnel}
                isPro={isPro}
                onEdit={() => onEdit(funnel)}
                onDuplicate={() => onDuplicate(funnel)}
                onPublish={() => onPublish(funnel)}
                onDraft={() => onDraft(funnel)}
                onArchive={() => onArchive(funnel)}
                onDelete={() => onDelete(funnel)}
                busy={Number(busyFunnelId) === Number(funnel.id)}
              />
            ))}
          </div>

          {hiddenCount > 0 ? (
            <div className="cartlane-funnels-list-more">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setVisibleCount((count) => count + ROW_INCREMENT)}
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                {sprintf(
                  /* translators: %d is the number of additional funnels that can be revealed. */
                  __('Show more (%d)', 'cartlane'),
                  hiddenCount,
                )}
              </Button>
            </div>
          ) : null}
        </>
      )}
    </SectionCard>
  );
}

function FunnelListSummary({ active, total, steps, loading, unavailable }) {
  const value = (number) => (unavailable ? '—' : number);

  return (
    <div
      className="cartlane-funnels-list-summary"
      aria-label={__('Funnel workspace summary', 'cartlane')}
      aria-busy={loading}
      role="status"
    >
      {loading ? (
        <>
          <span className="cartlane-funnels-list-summary__skeleton" aria-hidden="true" />
          <span className="cartlane-funnels-list-summary__skeleton" aria-hidden="true" />
          <span className="cartlane-funnels-list-summary__skeleton" aria-hidden="true" />
        </>
      ) : (
        <>
          <SummaryToken value={value(active)} label={__('active', 'cartlane')} />
          <SummaryToken value={value(total)} label={__('total', 'cartlane')} />
          <SummaryToken value={value(steps)} label={__('steps', 'cartlane')} />
        </>
      )}
    </div>
  );
}

function SummaryToken({ value, label }) {
  return (
    <span className="cartlane-funnels-list-summary__item">
      <strong className="cartlane-type-number">{value}</strong>
      <span>{label}</span>
    </span>
  );
}

function FunnelsListSkeleton() {
  return (
    <div className="cartlane-funnels-list cartlane-funnels-list--skeleton" aria-hidden="true">
      {SKELETON_ROWS.map((steps, index) => (
        <FunnelsListSkeletonRow key={index} steps={steps} />
      ))}
    </div>
  );
}

function FunnelsListSkeletonRow({ steps }) {
  return (
    <div className="cartlane-funnels-row cartlane-funnels-row--skeleton">
      <div className="cartlane-funnels-row__top cartlane-funnels-row__top--skeleton">
        <div className="cartlane-funnels-row__identity cartlane-funnels-row__identity--skeleton">
          <Skeleton className="cartlane-funnels-skeleton-icon motion-reduce:animate-none" />
          <div className="cartlane-funnels-skeleton-copy">
            <Skeleton className="cartlane-funnels-skeleton-title motion-reduce:animate-none" />
            <Skeleton className="cartlane-funnels-skeleton-meta motion-reduce:animate-none" />
          </div>
        </div>

        <div className="cartlane-funnels-row__actions cartlane-funnels-row__actions--skeleton">
          <Skeleton className="cartlane-funnels-skeleton-action motion-reduce:animate-none" />
          <Skeleton className="cartlane-funnels-skeleton-kebab motion-reduce:animate-none" />
        </div>
      </div>

      <div className="cartlane-funnels-journey cartlane-funnels-journey--skeleton">
        {Array.from({ length: steps }).map((_, index) => (
          <div key={index} className="cartlane-funnels-journey__group cartlane-funnels-journey__group--skeleton">
            <div className="cartlane-funnels-step cartlane-funnels-step--skeleton">
              <Skeleton className="cartlane-funnels-skeleton-step-label motion-reduce:animate-none" />
              <Skeleton className="cartlane-funnels-skeleton-step-name motion-reduce:animate-none" />
              <Skeleton className="cartlane-funnels-skeleton-step-type motion-reduce:animate-none" />
            </div>
            {index < steps - 1 ? <span className="cartlane-funnels-connector cartlane-funnels-connector--skeleton" /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
