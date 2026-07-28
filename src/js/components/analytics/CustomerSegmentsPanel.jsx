import { ChevronDown, Info, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Spinner } from '../UI/index.jsx';
import { Tooltip } from '../UI/tooltip.jsx';
import { __ } from '../../lib/i18n.js';
import { formatInt, formatMoney, formatPercent, sprintfSafe } from './utils.js';
import { CustomerSegmentTrend } from './CustomerSegmentTrend.jsx';

const STATUS_BADGES = {
  ready: { label: __('Ready', 'cartlane'), variant: 'success' },
  partial: { label: __('Partial coverage', 'cartlane'), variant: 'warning' },
  collecting: { label: __('Collecting data', 'cartlane'), variant: 'neutral' },
};

function segmentStatusCopy(segment) {
  if (segment?.status === 'insufficient') {
    return sprintfSafe(
      /* translators: %s is the minimum aggregate cohort size. */
      __('Hidden until at least %s observations are available.', 'cartlane'),
      formatInt(segment?.evidence?.minimum_population || 5)
    );
  }

  if (segment?.status === 'collecting') {
    return __('More commerce activity is required before this segment can be calculated.', 'cartlane');
  }

  return '';
}

function SegmentMetrics({ segment }) {
  const metrics = segment?.metrics || {};
  return (
    <dl className="cartlane-customer-segments__metrics">
      <div>
        <dt>{__('Population', 'cartlane')}</dt>
        <dd>{formatInt(segment?.population)}</dd>
      </div>
      <div>
        <dt>{__('Orders', 'cartlane')}</dt>
        <dd>{formatInt(metrics.orders)}</dd>
      </div>
      <div>
        <dt>{__('Revenue', 'cartlane')}</dt>
        <dd>{formatMoney(metrics.revenue)}</dd>
      </div>
      <div>
        <dt>{__('Conversion', 'cartlane')}</dt>
        <dd>
          {metrics.conversion_rate === null || metrics.conversion_rate === undefined
            ? '—'
            : formatPercent(metrics.conversion_rate)}
        </dd>
      </div>
    </dl>
  );
}

function SegmentRow({ segment }) {
  const ready = segment?.status === 'ready';
  const affinityLabel = segment?.evidence?.entity_label || '';

  return (
    <article className={`cartlane-customer-segments__row${ready ? '' : ' is-muted'}`}>
      <div className="cartlane-customer-segments__row-heading">
        <div>
          <h4 className="cartlane-type-heading-sm">{segment?.label || __('Customer segment', 'cartlane')}</h4>
          <p className="cartlane-type-meta-xs">{segment?.description || ''}</p>
        </div>
        <Badge variant={ready ? 'success' : 'neutral'}>
          {ready ? __('Available', 'cartlane') : __('Protected', 'cartlane')}
        </Badge>
      </div>

      {affinityLabel ? (
        <p className="cartlane-type-body cartlane-customer-segments__affinity">
          <span>{__('Leading affinity', 'cartlane')}</span>
          <strong>{affinityLabel}</strong>
        </p>
      ) : null}

      {ready ? <SegmentMetrics segment={segment} /> : (
        <p className="cartlane-type-meta-sm cartlane-customer-segments__suppressed">
          {segmentStatusCopy(segment)}
        </p>
      )}
    </article>
  );
}

function signedPercent(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }

  const number = Number(value);
  return `${number > 0 ? '+' : ''}${formatPercent(number)}`;
}

function SegmentSelection({ selection, eventsRoute, onClear }) {
  const ready = selection?.status === 'ready';
  const metrics = selection?.metrics || {};
  const comparison = selection?.comparison || {};
  const comparisonPartial = comparison?.status === 'partial';

  return (
    <div className={`cartlane-customer-segments__selection${ready ? '' : ' is-protected'}`} role="status">
      <div className="cartlane-customer-segments__selection-heading">
        <div>
          <span className="cartlane-type-label">{__('Active segment', 'cartlane')}</span>
          <h3 className="cartlane-type-heading-sm">{selection?.label || __('Customer segment', 'cartlane')}</h3>
          <p className="cartlane-type-meta-sm">{selection?.description || ''}</p>
        </div>
        <button type="button" className="cartlane-customer-segments__clear" onClick={onClear}>
          {__('Clear segment', 'cartlane')}
        </button>
      </div>

      {ready ? (
        <>
          <dl className="cartlane-customer-segments__selection-metrics">
            <div>
              <dt>{__('Revenue', 'cartlane')}</dt>
              <dd>{formatMoney(metrics.revenue)}</dd>
              <span>{sprintfSafe(
                /* translators: %s: formatted revenue share percentage. */
                __('%s of observed revenue', 'cartlane'),
                formatPercent(comparison.revenue_share)
              )}</span>
            </div>
            <div>
              <dt>{__('Orders', 'cartlane')}</dt>
              <dd>{formatInt(metrics.orders)}</dd>
              <span>{sprintfSafe(
                /* translators: %s: formatted order share percentage. */
                __('%s of observed orders', 'cartlane'),
                formatPercent(comparison.order_share)
              )}</span>
            </div>
            <div>
              <dt>{__('Conversion difference', 'cartlane')}</dt>
              <dd>{signedPercent(comparison.conversion_delta)}</dd>
              <span>{__('Compared with all observed commerce', 'cartlane')}</span>
            </div>
          </dl>
          {comparisonPartial ? (
            <p className="cartlane-type-meta-xs cartlane-customer-segments__comparison-note">
              {__('Comparison shares are directional because a bounded query limit was reached.', 'cartlane')}
            </p>
          ) : null}
          <CustomerSegmentTrend trend={selection?.trend} />
          <Link className="cartlane-customer-segments__events-link" to={eventsRoute}>
            {__('View matching events', 'cartlane')}
          </Link>
        </>
      ) : (
        <>
          <p className="cartlane-type-meta-sm cartlane-customer-segments__suppressed">
            {__('This cohort remains protected until the minimum observation threshold is reached.', 'cartlane')}
          </p>
          <CustomerSegmentTrend trend={selection?.trend} />
        </>
      )}
    </div>
  );
}

export function CustomerSegmentsPanel({
  segments,
  loading = false,
  error = null,
  selectedSegment = '',
  onSegmentChange = () => {},
  eventsRoute = '/analytics/events',
}) {
  if (loading) {
    return (
      <section className="cartlane-customer-segments" aria-label={__('Customer segments', 'cartlane')}>
        <div className="cartlane-customer-segments__loading" role="status">
          <Spinner size={16} />
          <span>{__('Building privacy-safe customer segments…', 'cartlane')}</span>
        </div>
      </section>
    );
  }

  if (error || !segments) {
    return (
      <section className="cartlane-customer-segments" aria-labelledby="cartlane-customer-segments-title">
        <header className="cartlane-customer-segments__header">
          <div>
            <span className="cartlane-type-label">{__('Customer segments', 'cartlane')}</span>
            <h2 id="cartlane-customer-segments-title" className="cartlane-type-heading-md">
              {__('Understand who is converting', 'cartlane')}
            </h2>
          </div>
        </header>
        <p className="cartlane-type-body cartlane-customer-segments__error" role="alert">
          {__('Segment aggregates are temporarily unavailable. Analytics remains usable.', 'cartlane')}
        </p>
      </section>
    );
  }

  const items = Array.isArray(segments?.segments) ? segments.segments : [];
  const readySegments = items.filter((segment) => segment?.status === 'ready');
  const selection = segments?.selection || null;
  const filterableSegments = readySegments.filter((segment) => segment?.key);
  const featured = readySegments
    .slice()
    .sort((left, right) => {
      const revenueDelta = Number(right?.metrics?.revenue || 0) - Number(left?.metrics?.revenue || 0);
      return revenueDelta || Number(right?.population || 0) - Number(left?.population || 0);
    })[0];
  const status = STATUS_BADGES[segments?.status] || STATUS_BADGES.collecting;
  const minimumPopulation = Number(segments?.minimum_population || 5);
  const availableCount = Number(segments?.coverage?.available_segments || readySegments.length);
  const protectedCount = Number(segments?.coverage?.suppressed_segments || 0)
    + Number(segments?.coverage?.collecting_segments || 0);
  const headerDescription = __(
    'Deterministic commerce cohorts with minimum-population privacy safeguards.',
    'cartlane'
  );

  return (
    <section className="cartlane-customer-segments" aria-labelledby="cartlane-customer-segments-title">
      <header className="cartlane-customer-segments__header">
        <div className="cartlane-customer-segments__title">
          <span className="cartlane-customer-segments__icon" aria-hidden="true">
            <UsersRound className="h-4 w-4" />
          </span>
          <div>
            <div className="cartlane-customer-segments__eyebrow">
              <span className="cartlane-type-label">{__('Customer segments', 'cartlane')}</span>
              <Tooltip label={headerDescription} className="cartlane-customer-segments__tooltip-wrap">
                <button
                  type="button"
                  className="cartlane-customer-segments__info"
                  aria-label={__('More information', 'cartlane')}
                >
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </Tooltip>
            </div>
            <h2 id="cartlane-customer-segments-title" className="cartlane-type-heading-md">
              {__('Understand who is converting', 'cartlane')}
            </h2>
          </div>
        </div>
        <div className="cartlane-customer-segments__badges" aria-label={__('Segment status', 'cartlane')}>
          <Badge variant={status.variant}>{status.label}</Badge>
          <Badge variant="neutral">{__('Aggregate only', 'cartlane')}</Badge>
        </div>
      </header>

      <div className="cartlane-customer-segments__filters" role="group" aria-label={__('Customer segment filter', 'cartlane')}>
        <button
          type="button"
          className={!selectedSegment ? 'is-active' : ''}
          aria-pressed={!selectedSegment}
          onClick={() => onSegmentChange('')}
        >
          {__('All customers', 'cartlane')}
        </button>
        {filterableSegments.map((segment) => (
          <button
            key={segment.key}
            type="button"
            className={selectedSegment === segment.key ? 'is-active' : ''}
            aria-pressed={selectedSegment === segment.key}
            onClick={() => onSegmentChange(segment.key)}
          >
            {segment.label}
          </button>
        ))}
      </div>

      <div className="cartlane-customer-segments__summary">
        <div>
          <span className="cartlane-type-label">{__('Available', 'cartlane')}</span>
          <strong className="cartlane-type-data-lg cartlane-type-number">{formatInt(availableCount)}</strong>
          <span className="cartlane-type-meta-xs">
            {availableCount === 1 ? __('segment ready', 'cartlane') : __('segments ready', 'cartlane')}
          </span>
        </div>
        <div>
          <span className="cartlane-type-label">{__('Privacy floor', 'cartlane')}</span>
          <strong className="cartlane-type-data-lg cartlane-type-number">{formatInt(minimumPopulation)}</strong>
          <span className="cartlane-type-meta-xs">{__('minimum observations', 'cartlane')}</span>
        </div>
        <div>
          <span className="cartlane-type-label">{__('Protected', 'cartlane')}</span>
          <strong className="cartlane-type-data-lg cartlane-type-number">{formatInt(protectedCount)}</strong>
          <span className="cartlane-type-meta-xs">{__('small or incomplete cohorts', 'cartlane')}</span>
        </div>
      </div>

      {selectedSegment && selection ? (
        <SegmentSelection
          selection={selection}
          eventsRoute={eventsRoute}
          onClear={() => onSegmentChange('')}
        />
      ) : featured ? (
        <div className="cartlane-customer-segments__featured">
          <div>
            <span className="cartlane-type-label">{__('Leading observed cohort', 'cartlane')}</span>
            <h3 className="cartlane-type-heading-sm">{featured.label}</h3>
            <p className="cartlane-type-meta-sm">
              {sprintfSafe(
                /* translators: 1: cohort population, 2: completed orders. */
                __('%1$s observed population · %2$s completed orders', 'cartlane'),
                formatInt(featured.population),
                formatInt(featured?.metrics?.orders)
              )}
            </p>
          </div>
          <strong className="cartlane-type-data-lg cartlane-type-number">
            {formatMoney(featured?.metrics?.revenue)}
          </strong>
        </div>
      ) : (
        <p className="cartlane-type-body cartlane-customer-segments__collecting">
          {__(
            'Keep collecting checkout and completed-order activity. Segment metrics appear after the privacy floor is reached.',
            'cartlane'
          )}
        </p>
      )}

      <details className="cartlane-customer-segments__details">
        <summary className="cartlane-focus-ring">
          <span>{__('Explore segment performance', 'cartlane')}</span>
          <span className="cartlane-type-meta-xs">
            {sprintfSafe(
              /* translators: %s is the number of segment definitions. */
              __('%s definitions', 'cartlane'),
              formatInt(items.length)
            )}
          </span>
          <ChevronDown className="cartlane-customer-segments__summary-icon" aria-hidden="true" />
        </summary>
        <div className="cartlane-customer-segments__list">
          {items.map((segment) => <SegmentRow key={segment.key} segment={segment} />)}
        </div>
      </details>
    </section>
  );
}
