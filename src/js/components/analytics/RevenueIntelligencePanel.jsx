import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Clock3, Info, MoreHorizontal, Pencil, TrendingUp } from 'lucide-react';
import { Badge } from '../UI/badge.jsx';
import { UIButton, buttonVariants } from '../UI/button.jsx';
import { Tooltip } from '../UI/tooltip.jsx';
import { cn } from '../../lib/utils.js';
import { api } from '../../api/index.js';
import { __ } from '../../lib/i18n.js';
import { formatInt, formatMoney, formatPercent, sprintfSafe } from './utils.js';
import {
  ACTION_ROUTES,
  DIMENSION_ROUTES,
  actionLabel,
  dimensionActionLabel,
  dimensionEvidence,
  dimensionReason,
  dimensionTitle,
  healthTrendAriaLabel,
  healthTrendLabel,
  healthTrendStatus,
  healthAttributionActionLabel,
  healthAttributionDescription,
  healthAttributionTitle,
  opportunityCooldownLabel,
  opportunityHistoryDescription,
  opportunityHistoryStateLabel,
  opportunityDescription,
  opportunityLifecycleLabel,
  opportunityPriorityLabel,
  recentlyResolvedLabel,
  opportunityTitle,
} from './revenueIntelligenceCopy.js';

function statusLabel(status) {
  const labels = {
    healthy: __('Healthy', 'cartlane'),
    attention: __('Needs attention', 'cartlane'),
    issue: __('Action required', 'cartlane'),
    collecting: __('Collecting data', 'cartlane'),
    unmeasured: __('Not measured', 'cartlane'),
  };

  return labels[status] || labels.collecting;
}

function confidenceLabel(confidence) {
  const labels = {
    high: __('High confidence', 'cartlane'),
    medium: __('Medium confidence', 'cartlane'),
    low: __('Low confidence', 'cartlane'),
    none: __('Baseline only', 'cartlane'),
  };

  return labels[confidence] || labels.none;
}

function statusVariant(status) {
  if (status === 'healthy') return 'success';
  if (status === 'issue') return 'danger';
  if (status === 'attention') return 'warning';
  return 'neutral';
}

function dimensionPriority(dimension) {
  const statusOrder = {
    issue: 0,
    attention: 1,
    collecting: 2,
    healthy: 3,
    unmeasured: 4,
  };

  return [statusOrder[dimension?.status] ?? 5, -(Number(dimension?.weight) || 0), String(dimension?.key || '')];
}

function compareDimensions(left, right) {
  const leftPriority = dimensionPriority(left);
  const rightPriority = dimensionPriority(right);

  for (let index = 0; index < leftPriority.length; index += 1) {
    if (leftPriority[index] < rightPriority[index]) return -1;
    if (leftPriority[index] > rightPriority[index]) return 1;
  }

  return 0;
}

function safeOpportunityRoute(opportunity) {
  const serverRoute = String(opportunity?.action_route || '');
  if (serverRoute.startsWith('/') && !serverRoute.startsWith('//')) {
    return serverRoute;
  }

  return ACTION_ROUTES[opportunity?.action_key || opportunity?.action] || '/analytics/events';
}

function segmentEvidenceCopy(evidence) {
  if (!evidence || evidence.status !== 'ready') {
    return '';
  }

  if (evidence.metric === 'checkout_conversion_rate') {
    const delta = Number(evidence.value) - Number(evidence.baseline);
    return sprintfSafe(
      /* translators: 1: segment conversion rate, 2: signed difference from all observed commerce. */
      __('%1$s conversion · %2$s vs all observed commerce', 'cartlane'),
      formatPercent(evidence.value),
      `${delta > 0 ? '+' : ''}${formatPercent(delta)}`
    );
  }

  if (evidence.metric === 'recovered_revenue') {
    return sprintfSafe(
      /* translators: %s is recovered revenue for the selected segment. */
      __('%s recovered revenue in this segment', 'cartlane'),
      formatMoney(evidence.value)
    );
  }

  if (evidence.metric === 'segment_population') {
    return sprintfSafe(
      /* translators: %s is the minimum-safe observed segment population. */
      __('%s minimum-safe observed population', 'cartlane'),
      formatInt(evidence.value)
    );
  }

  return sprintfSafe(
    /* translators: %s is a segment share percentage. */
    __('%s of observed commerce activity', 'cartlane'),
    formatPercent(evidence.value)
  );
}

function segmentTrendCopy(trend) {
  if (!trend || !['ready', 'partial'].includes(trend.status)) {
    return '';
  }

  const direction = trend.direction;
  if (direction === 'growing') return __('Growing versus the previous period', 'cartlane');
  if (direction === 'declining') return __('Declining versus the previous period', 'cartlane');
  if (direction === 'mixed') return __('Mixed movement versus the previous period', 'cartlane');
  return __('Stable versus the previous period', 'cartlane');
}

function SegmentOpportunityEvidence({ evidence }) {
  if (!evidence || evidence.status !== 'ready') {
    return null;
  }

  const trendCopy = segmentTrendCopy(evidence.trend);

  return (
    <div className="cartlane-revenue-intelligence__segment-evidence">
      <Badge variant="info">{evidence.segment_label}</Badge>
      <span className="cartlane-type-meta-xs">{segmentEvidenceCopy(evidence)}</span>
      {trendCopy ? <span className="cartlane-type-meta-xs">{trendCopy}</span> : null}
      <Link to={evidence.events_route || '/analytics/events'}>{__('View cohort events', 'cartlane')}</Link>
    </div>
  );
}

function severityVariant(severity) {
  if (severity === 'critical') return 'danger';
  if (severity === 'warning') return 'warning';
  return 'info';
}

const viewedOpportunityIds = new Set();

function validOpportunityId(id) {
  return /^op_[a-f0-9]{16}$/.test(String(id || ''));
}

function recordOpportunityTelemetry(opportunity, event, days) {
  const id = String(opportunity?.id || '');
  if (!validOpportunityId(id) || typeof window === 'undefined' || !window.cartlaneAdmin?.nonce) {
    return;
  }

  void api.recordRevenueOpportunityTelemetry(id, event, days).catch(() => {});
}

function OpportunityTelemetry({ opportunities, days }) {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.cartlaneAdmin?.nonce) {
      return;
    }

    opportunities.slice(0, 3).forEach((opportunity) => {
      const id = String(opportunity?.id || '');
      if (!validOpportunityId(id) || viewedOpportunityIds.has(id)) {
        return;
      }

      viewedOpportunityIds.add(id);
      recordOpportunityTelemetry(opportunity, 'viewed', days);
    });
  }, [days, opportunities]);

  return null;
}

function OpportunityLifecycleControls({ opportunity, days, onRefresh }) {
  const [reason, setReason] = useState('planned_later');
  const [durationDays, setDurationDays] = useState('7');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (opportunity?.severity === 'critical' || !opportunity?.lifecycle?.mutation_supported) {
    return null;
  }

  const dismiss = async () => {
    setBusy(true);
    setError('');
    try {
      await api.updateRevenueOpportunityLifecycle(opportunity.id, {
        action: 'dismiss',
        days,
        duration_days: Number(durationDays),
        reason,
      });
      await onRefresh?.();
    } catch (requestError) {
      setError(requestError?.message || __('The opportunity could not be dismissed.', 'cartlane'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <details className="cartlane-revenue-intelligence__manage">
      <summary aria-label={__('Manage opportunity', 'cartlane')}>
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
        <span className="screen-reader-text">{__('Manage', 'cartlane')}</span>
      </summary>
      <div className="cartlane-revenue-intelligence__manage-fields">
        <label>
          <span className="cartlane-type-label">{__('Reason', 'cartlane')}</span>
          <select value={reason} onChange={(event) => setReason(event.target.value)} disabled={busy}>
            <option value="planned_later">{__('Review later', 'cartlane')}</option>
            <option value="not_relevant">{__('Not relevant', 'cartlane')}</option>
            <option value="already_handled">{__('Already handled', 'cartlane')}</option>
            <option value="false_positive">{__('Incorrect signal', 'cartlane')}</option>
          </select>
        </label>
        <label>
          <span className="cartlane-type-label">{__('Hide for', 'cartlane')}</span>
          <select value={durationDays} onChange={(event) => setDurationDays(event.target.value)} disabled={busy}>
            <option value="7">{__('7 days', 'cartlane')}</option>
            <option value="14">{__('14 days', 'cartlane')}</option>
            <option value="30">{__('30 days', 'cartlane')}</option>
          </select>
        </label>
        <UIButton variant="outline" size="sm" onClick={dismiss} disabled={busy}>
          <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
          {busy ? __('Saving…', 'cartlane') : __('Dismiss temporarily', 'cartlane')}
        </UIButton>
        {error ? <p className="cartlane-type-meta-xs is-error" role="alert">{error}</p> : null}
      </div>
    </details>
  );
}

function OpportunityHistory({ contract, days, onRefresh }) {
  const items = Array.isArray(contract?.history_preview) ? contract.history_preview : [];
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');

  if (!contract?.history_supported || items.length === 0) {
    return null;
  }

  const restore = async (item) => {
    setBusyId(item.id);
    setError('');
    try {
      await api.updateRevenueOpportunityLifecycle(item.id, {
        action: 'restore',
        days,
        duration_days: 7,
        reason: 'planned_later',
      });
      await onRefresh?.();
    } catch (requestError) {
      setError(requestError?.message || __('The opportunity could not be restored.', 'cartlane'));
    } finally {
      setBusyId('');
    }
  };

  return (
    <details className="cartlane-revenue-intelligence__history">
      <summary>
        <div>
          <span className="cartlane-type-label">{__('Opportunity history', 'cartlane')}</span>
          <strong className="cartlane-type-heading-sm">{__('Review recent lifecycle changes', 'cartlane')}</strong>
        </div>
        <span className="cartlane-type-meta-xs">
          {sprintfSafe(
            /* translators: %s is the number of history entries. */
            __('%s recent', 'cartlane'),
            formatInt(items.length)
          )}
        </span>
      </summary>
      <div className="cartlane-revenue-intelligence__history-list">
        {items.map((item) => (
          <article key={`${item.id}-${item.updated_at}`} className="cartlane-revenue-intelligence__history-item">
            <div>
              <Badge variant={item.state === 'resolved' ? 'success' : item.state === 'dismissed' ? 'neutral' : 'info'}>
                {opportunityHistoryStateLabel(item.state)}
              </Badge>
              <div>
                <h4 className="cartlane-type-heading-sm">{opportunityTitle(item.key)}</h4>
                <p className="cartlane-type-meta-xs">{opportunityHistoryDescription(item)}</p>
              </div>
            </div>
            {item.state === 'dismissed' ? (
              <UIButton
                variant="ghost"
                size="sm"
                onClick={() => restore(item)}
                disabled={busyId === item.id}
              >
                {busyId === item.id ? __('Restoring…', 'cartlane') : __('Restore', 'cartlane')}
              </UIButton>
            ) : null}
          </article>
        ))}
      </div>
      {error ? <p className="cartlane-type-meta-xs is-error" role="alert">{error}</p> : null}
    </details>
  );
}

function trendVariant(direction) {
  if (direction === 'improved') return 'success';
  if (direction === 'declined') return 'danger';
  if (direction === 'stable') return 'neutral';
  return 'info';
}

function trendPoints(series) {
  const points = Array.isArray(series) ? series.slice(-24) : [];
  if (points.length < 2) return '';

  return points
    .map((point, index) => {
      const x = (index / Math.max(1, points.length - 1)) * 100;
      const score = Math.max(0, Math.min(100, Number(point?.score) || 0));
      const y = 34 - (score / 100) * 30;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');
}

function RevenueHealthTrend({ history }) {
  if (!history || history.status === 'unsupported') {
    return null;
  }

  const comparison = history.comparison || {};
  const points = trendPoints(history.series);
  const direction = comparison.direction || 'collecting';

  return (
    <div className="cartlane-revenue-intelligence__trend">
      <div className="cartlane-revenue-intelligence__trend-copy">
        <Badge variant={trendVariant(direction)}>{healthTrendStatus(direction)}</Badge>
        <span className="cartlane-type-meta-xs">{healthTrendLabel(history)}</span>
      </div>
      {points ? (
        <svg
          className="cartlane-revenue-intelligence__trend-chart"
          viewBox="0 0 100 38"
          preserveAspectRatio="none"
          role="img"
          aria-label={healthTrendAriaLabel(history)}
        >
          <polyline points={points} vectorEffect="non-scaling-stroke" />
        </svg>
      ) : null}
    </div>
  );
}

function RevenueHealthAttribution({ history }) {
  const attribution = history?.comparison?.attribution;
  const items = Array.isArray(attribution?.items) ? attribution.items : [];

  if (attribution?.status !== 'ready' || items.length === 0) {
    return null;
  }

  return (
    <details className="cartlane-revenue-intelligence__attribution">
      <summary>
        <div>
          <span className="cartlane-type-label">{__('Score explanation', 'cartlane')}</span>
          <strong className="cartlane-type-heading-sm">{__('Why this score changed', 'cartlane')}</strong>
        </div>
        <span className="cartlane-type-meta-xs">
          {sprintfSafe(
            /* translators: %s is the number of supporting changes. */
            __('%s signals', 'cartlane'),
            formatInt(items.length)
          )}
        </span>
      </summary>
      <div className="cartlane-revenue-intelligence__attribution-list">
        {items.map((item) => {
          const actionRoute = item.kind === 'configuration' ? item.route : item.events_route;

          return (
            <article key={item.key} className="cartlane-revenue-intelligence__attribution-item">
              <div>
                <Badge variant={item.kind === 'configuration' ? 'neutral' : 'info'}>
                  {item.kind === 'configuration' ? __('Configuration', 'cartlane') : __('Analytics event', 'cartlane')}
                </Badge>
                <div>
                  <h4 className="cartlane-type-heading-sm">{healthAttributionTitle(item)}</h4>
                  <p className="cartlane-type-meta-sm">{healthAttributionDescription(item)}</p>
                </div>
              </div>
              <Link to={actionRoute || '/analytics/events'}>{healthAttributionActionLabel(item)}</Link>
            </article>
          );
        })}
      </div>
    </details>
  );
}

export function RevenueIntelligencePanel({ intelligence, loading, error, onRefresh }) {
  if (loading) {
    return <RevenueIntelligenceSkeleton />;
  }

  if (error || !intelligence?.overall) {
    return (
      <section className="cartlane-revenue-intelligence is-unavailable" aria-labelledby="cartlane-revenue-intelligence-title">
        <div>
          <span className="cartlane-type-label">{__('Revenue intelligence', 'cartlane')}</span>
          <h2 id="cartlane-revenue-intelligence-title" className="cartlane-type-heading-md">
            {__('Intelligence is temporarily unavailable', 'cartlane')}
          </h2>
          <p className="cartlane-type-body">
            {__('Core analytics remain available. CartLane will retry this derived intelligence on the next refresh.', 'cartlane')}
          </p>
        </div>
      </section>
    );
  }

  const overall = intelligence.overall;
  const hasOverallScore = overall.status !== 'collecting' || Number(overall.weighted_coverage || 0) >= 40;
  const opportunities = Array.isArray(intelligence.opportunities)
    ? intelligence.opportunities.slice(0, 3)
    : [];
  const dimensions = Array.isArray(intelligence.dimensions)
    ? [...intelligence.dimensions].sort(compareDimensions)
    : [];

  const recentlyResolved = Array.isArray(intelligence.opportunity_contract?.recently_resolved)
    ? intelligence.opportunity_contract.recently_resolved
    : [];
  const telemetryDays = Math.max(1, Number(intelligence.days) || 7);
  const headerDescription = __(
    'Deterministic signals from checkout, recovery, offer performance, and available CartLane modules.',
    'cartlane'
  );

  return (
    <section className="cartlane-revenue-intelligence" aria-labelledby="cartlane-revenue-intelligence-title">
      <OpportunityTelemetry opportunities={opportunities} days={telemetryDays} />
      <header className="cartlane-revenue-intelligence__header">
        <div className="cartlane-revenue-intelligence__title">
          <span className="cartlane-revenue-intelligence__icon" aria-hidden="true">
            <TrendingUp className="h-4 w-4" />
          </span>
          <div>
            <div className="cartlane-revenue-intelligence__eyebrow">
              <span className="cartlane-type-label">{__('Revenue intelligence', 'cartlane')}</span>
              <Tooltip label={headerDescription} className="cartlane-revenue-intelligence__tooltip-wrap">
                <button
                  type="button"
                  className="cartlane-revenue-intelligence__info"
                  aria-label={__('More information', 'cartlane')}
                >
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </Tooltip>
            </div>
            <h2 id="cartlane-revenue-intelligence-title" className="cartlane-type-heading-md">
              {__('Know the next revenue move', 'cartlane')}
            </h2>
          </div>
        </div>
        <div className="cartlane-revenue-intelligence__badges" aria-label={__('Intelligence status', 'cartlane')}>
          <Badge variant={statusVariant(overall.status)}>{statusLabel(overall.status)}</Badge>
          <Badge variant="neutral">{confidenceLabel(overall.confidence)}</Badge>
        </div>
      </header>

      <div className="cartlane-revenue-intelligence__body">
        <div className="cartlane-revenue-intelligence__score">
          <span className="cartlane-type-label">{__('Revenue health', 'cartlane')}</span>
          <strong className="cartlane-type-data-xl cartlane-type-number">
            {hasOverallScore ? formatInt(overall.score) : '—'}
          </strong>
          <span className="cartlane-type-meta-xs cartlane-revenue-intelligence__coverage">
            {sprintfSafe(
              /* translators: 1: measured dimensions, 2: total dimensions, 3: weighted coverage percentage. */
              __('%1$s of %2$s measured · %3$s weighted coverage', 'cartlane'),
              formatInt(overall.measured_dimensions),
              formatInt(overall.total_dimensions),
              `${formatInt(overall.weighted_coverage)}%`
            )}
          </span>
          <RevenueHealthTrend history={intelligence.history} />
        </div>

        <div className="cartlane-revenue-intelligence__opportunities">
          <div className="cartlane-revenue-intelligence__section-heading">
            <div>
              <span className="cartlane-type-label">{__('Priority queue', 'cartlane')}</span>
              <h3 className="cartlane-type-heading-sm">
                {opportunities.length > 0
                  ? __('Highest-impact signals', 'cartlane')
                  : overall.status === 'healthy'
                    ? __('No urgent opportunities', 'cartlane')
                    : __('No ranked action yet', 'cartlane')}
              </h3>
            </div>
            <span className="cartlane-type-meta-xs">
              {sprintfSafe(
                /* translators: %s is the number of ranked opportunities. */
                __('%s ranked', 'cartlane'),
                formatInt(intelligence.opportunity_contract?.count ?? intelligence.opportunities?.length ?? 0)
              )}
            </span>
          </div>

          {opportunities.length > 0 ? (
            <div className="cartlane-revenue-intelligence__list">
              {opportunities.map((opportunity, index) => {
                const route = safeOpportunityRoute(opportunity);
                const rank = Number(opportunity.rank) > 0 ? Number(opportunity.rank) : index + 1;

                const lifecycleLabel = opportunityLifecycleLabel(opportunity);
                const cooldownLabel = opportunityCooldownLabel(opportunity);

                return (
                  <article key={opportunity.id || opportunity.key} className="cartlane-revenue-intelligence__item">
                    <div className="cartlane-revenue-intelligence__item-copy">
                      <div className="cartlane-revenue-intelligence__item-headline">
                        <Badge variant={severityVariant(opportunity.severity)}>
                          {opportunity.severity === 'critical' ? __('Critical', 'cartlane') : __('Opportunity', 'cartlane')}
                        </Badge>
                        <div className="cartlane-revenue-intelligence__item-meta cartlane-type-meta-xs">
                          <span>
                            {sprintfSafe(
                              /* translators: %s is the ranked position of an opportunity. */
                              __('Rank %s', 'cartlane'),
                              formatInt(rank)
                            )}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{opportunityPriorityLabel(opportunity.priority_tier)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{confidenceLabel(opportunity.confidence)}</span>
                          {lifecycleLabel ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="is-lifecycle">{lifecycleLabel}</span>
                            </>
                          ) : null}
                          {cooldownLabel ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="is-cooldown">{cooldownLabel}</span>
                            </>
                          ) : null}
                        </div>
                        <Link
                          className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'cartlane-revenue-intelligence__action')}
                          to={route}
                          onClick={() => recordOpportunityTelemetry(opportunity, 'actioned', telemetryDays)}
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          {actionLabel(opportunity.action_key || opportunity.action)}
                        </Link>
                        <OpportunityLifecycleControls
                          opportunity={opportunity}
                          days={telemetryDays}
                          onRefresh={onRefresh}
                        />
                      </div>
                      <div>
                        <h4 className="cartlane-type-heading-sm">{opportunityTitle(opportunity.key)}</h4>
                        <p className="cartlane-type-meta-sm">{opportunityDescription(opportunity)}</p>
                        <SegmentOpportunityEvidence evidence={opportunity.segment_evidence} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="cartlane-revenue-intelligence__healthy">
              <strong className="cartlane-type-heading-sm">
                {overall.status === 'healthy'
                  ? __('Current measured signals are within the healthy range.', 'cartlane')
                  : __('More evidence is required before CartLane recommends an action.', 'cartlane')}
              </strong>
              <p className="cartlane-type-meta-sm">
                {__('Keep collecting data. CartLane will surface a ranked action when a verified threshold is crossed.', 'cartlane')}
              </p>
            </div>
          )}

          {recentlyResolved.length > 0 ? (
            <div className="cartlane-revenue-intelligence__resolved" role="status">
              <Badge variant="success">{__('Recently resolved', 'cartlane')}</Badge>
              <span className="cartlane-type-meta-xs">{recentlyResolvedLabel(recentlyResolved.length)}</span>
            </div>
          ) : null}

          <OpportunityHistory
            contract={intelligence.opportunity_contract}
            days={telemetryDays}
            onRefresh={onRefresh}
          />
        </div>
      </div>

      <RevenueHealthAttribution history={intelligence.history} />

      {dimensions.length > 0 ? (
        <details className="cartlane-revenue-intelligence__breakdown">
          <summary>
            <div>
              <span className="cartlane-type-label">{__('Health breakdown', 'cartlane')}</span>
              <strong className="cartlane-type-heading-sm">{__('Explain every dimension score', 'cartlane')}</strong>
            </div>
            <span className="cartlane-type-meta-xs">
              {sprintfSafe(
                /* translators: %s is the number of health dimensions. */
                __('%s dimensions', 'cartlane'),
                formatInt(dimensions.length)
              )}
            </span>
            <ChevronDown className="cartlane-revenue-intelligence__summary-icon" aria-hidden="true" />
          </summary>
          <div className="cartlane-revenue-intelligence__dimension-grid">
            {dimensions.map((dimension) => {
              const route = DIMENSION_ROUTES[dimension.key] || '/analytics/events';
              const hasScore = dimension.status !== 'unmeasured' && dimension.confidence !== 'none';

              return (
                <article key={dimension.key} className="cartlane-revenue-intelligence__dimension">
                  <div className="cartlane-revenue-intelligence__dimension-header">
                    <div>
                      <span className="cartlane-type-label">{dimensionTitle(dimension.key)}</span>
                      <strong className="cartlane-type-data-md cartlane-type-number">
                        {hasScore ? formatInt(dimension.score) : '—'}
                      </strong>
                    </div>
                    <Badge variant={statusVariant(dimension.status)}>{statusLabel(dimension.status)}</Badge>
                  </div>
                  <p className="cartlane-type-meta-sm">{dimensionReason(dimension)}</p>
                  <div className="cartlane-revenue-intelligence__dimension-footer">
                    <span className="cartlane-type-meta-xs">{dimensionEvidence(dimension)}</span>
                    <Link to={route}>{dimensionActionLabel(dimension.key)}</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </details>
      ) : null}
    </section>
  );
}

function RevenueIntelligenceSkeleton() {
  return (
    <section className="cartlane-revenue-intelligence is-loading" aria-label={__('Revenue intelligence loading', 'cartlane')} aria-busy="true">
      <div className="cartlane-revenue-intelligence__skeleton is-heading" />
      <div className="cartlane-revenue-intelligence__skeleton is-body" />
    </section>
  );
}
