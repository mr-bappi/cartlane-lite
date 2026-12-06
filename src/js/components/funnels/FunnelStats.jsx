import { Skeleton } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';

export function FunnelStats({
  stats,
  activeCount = 0,
  activeLimit = 1,
  isLoading = false,
  isUnavailable = false,
  isPro = false,
}) {
  const activeValue = isPro ? stats.active : activeCount;
  const unavailableValue = isUnavailable ? '—' : null;
  const planNote = isPro || activeLimit === 0
    ? __('Published journeys', 'cartlane')
    : sprintf(
        /* translators: %d is the active funnel quota. */
        __('%d active included', 'cartlane'),
        activeLimit,
      );

  return (
    <section
      className="cartlane-funnels-compact-summary"
      aria-label={__('Funnel configuration summary', 'cartlane')}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <CompactSummarySkeleton />
      ) : (
        <>
          <SummaryItem label={__('Active', 'cartlane')} value={unavailableValue ?? activeValue} />
          <SummaryDivider />
          <SummaryItem label={__('Funnels', 'cartlane')} value={unavailableValue ?? stats.total} />
          <SummaryDivider />
          <SummaryItem label={__('Steps', 'cartlane')} value={unavailableValue ?? stats.steps} />
          <span className="cartlane-funnels-compact-summary__note cartlane-type-meta-xs">{planNote}</span>
        </>
      )}
    </section>
  );
}

function SummaryItem({ label, value }) {
  return (
    <span className="cartlane-funnels-compact-summary__item">
      <strong className="cartlane-type-number">{value}</strong>
      <span>{label}</span>
    </span>
  );
}

function SummaryDivider() {
  return <span className="cartlane-funnels-compact-summary__divider" aria-hidden="true" />;
}

function CompactSummarySkeleton() {
  return (
    <div className="cartlane-funnels-compact-summary__skeleton" aria-hidden="true">
      <Skeleton className="h-4 w-28 motion-reduce:animate-none" />
      <Skeleton className="h-4 w-24 motion-reduce:animate-none" />
      <Skeleton className="h-4 w-24 motion-reduce:animate-none" />
    </div>
  );
}
