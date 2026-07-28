import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  Info,
  Minus,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../api/index.js';
import { __, sprintf } from '../../lib/i18n.js';
import { Badge } from '../UI/badge.jsx';
import { Tooltip } from '../UI/tooltip.jsx';
import { formatInt, formatMoney, formatPercent } from './utils.js';

const MODULE_LABELS = {
  order_bump: __('Order bump', 'cartlane'),
  smart_offer: __('Smart offer', 'cartlane'),
  funnel: __('Funnel', 'cartlane'),
  upsell: __('Upsell', 'cartlane'),
  downsell: __('Downsell', 'cartlane'),
  pricing: __('Pricing', 'cartlane'),
  experiment: __('Experiment', 'cartlane'),
};

const HEALTH_LABELS = {
  strong: __('Strong', 'cartlane'),
  healthy: __('Healthy', 'cartlane'),
  watch: __('Watch', 'cartlane'),
  underperforming: __('Needs attention', 'cartlane'),
  collecting: __('Collecting', 'cartlane'),
  unavailable: __('Unavailable', 'cartlane'),
  protected: __('Protected', 'cartlane'),
};

const ACTION_COPY = {
  review_offer_targeting: __('Review targeting and offer relevance.', 'cartlane'),
  review_offer_conversion: __('Verify accepted offers reach attributed orders.', 'cartlane'),
  review_offer_change: __('Review recent offer or audience changes.', 'cartlane'),
  review_offer_value: __('Verify offer value and revenue attribution.', 'cartlane'),
  inspect_offer: __('Inspect the offer and supporting evidence.', 'cartlane'),
};

function hasValue(value) {
  return value !== null && value !== undefined;
}

function Metric({ label, value, detail }) {
  return (
    <div className="cartlane-offer-performance__metric">
      <span>{label}</span>
      <strong>{value}</strong>
      {detail ? <small>{detail}</small> : null}
    </div>
  );
}

function TrendBadge({ comparison }) {
  const trend = comparison?.trend || 'unavailable';
  const icons = {
    improving: ArrowUpRight,
    declining: ArrowDownRight,
    stable: Minus,
    new: ArrowUpRight,
    collecting: Minus,
    unavailable: Minus,
  };
  const labels = {
    improving: __('Improving', 'cartlane'),
    declining: __('Declining', 'cartlane'),
    stable: __('Stable', 'cartlane'),
    new: __('New baseline', 'cartlane'),
    collecting: __('Comparison collecting', 'cartlane'),
    unavailable: __('No comparison', 'cartlane'),
  };
  const Icon = icons[trend] || Minus;

  return (
    <span className={`cartlane-offer-performance__trend is-${trend}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {labels[trend] || labels.unavailable}
    </span>
  );
}

function comparisonDetail(offer) {
  const comparison = offer?.comparison;
  if (!comparison || comparison.status !== 'ready') {
    return null;
  }

  if (
    comparison.primary_metric === 'revenue_per_impression'
    && hasValue(comparison.deltas?.revenue_per_impression_percent)
  ) {
    const value = comparison.deltas.revenue_per_impression_percent;
    return sprintf(
      /* translators: %s: formatted revenue-per-impression change. */
      __('%s vs previous period', 'cartlane'),
      `${value > 0 ? '+' : ''}${formatPercent(value)}`,
    );
  }

  if (
    comparison.primary_metric === 'acceptance_rate'
    && hasValue(comparison.deltas?.acceptance_rate_points)
  ) {
    const value = comparison.deltas.acceptance_rate_points;
    return sprintf(
      /* translators: %s: formatted acceptance-rate point change. */
      __('%s points vs previous period', 'cartlane'),
      `${value > 0 ? '+' : ''}${value.toFixed(1)}`,
    );
  }

  return null;
}

function OfferRow({ offer }) {
  const health = offer.health?.status || offer.status;
  const recommendation = ACTION_COPY[offer.health?.action_key] || '';

  return (
    <article className="cartlane-offer-performance__row">
      <div className="cartlane-offer-performance__row-header">
        <div className="cartlane-offer-performance__meta">
          <span>{MODULE_LABELS[offer.module] || offer.module}</span>
          <span className={`cartlane-offer-performance__health is-${health}`}>
            {HEALTH_LABELS[health] || health}
          </span>
          <TrendBadge comparison={offer.comparison} />
        </div>
        {offer.action_url ? (
          <Link
            className="cartlane-offer-performance__action"
            to={offer.action_url}
            aria-label={sprintf(
              /* translators: %s: offer label. */
              __('Open %s', 'cartlane'),
              offer.label
            )}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      <div className="cartlane-offer-performance__identity">
        <h3>{offer.label}</h3>
        <p>
          {offer.status === 'collecting'
            ? sprintf(
              /* translators: %s: formatted observed impression count. */
              __('Low sample: %s observed impressions', 'cartlane'),
              formatInt(offer.sample_size)
            )
            : recommendation || sprintf(
              /* translators: 1: confidence label, 2: formatted impression count. */
              __('%1$s confidence · %2$s impressions', 'cartlane'),
              offer.confidence,
              formatInt(offer.sample_size),
            )}
        </p>
      </div>
      <div className="cartlane-offer-performance__metrics">
        <Metric
          label={__('Acceptance', 'cartlane')}
          value={hasValue(offer.acceptance_rate) ? formatPercent(offer.acceptance_rate) : '—'}
        />
        <Metric
          label={__('Revenue / impression', 'cartlane')}
          value={hasValue(offer.revenue_per_impression) ? formatMoney(offer.revenue_per_impression) : '—'}
          detail={comparisonDetail(offer)}
        />
        <Metric
          label={__('Attributed revenue', 'cartlane')}
          value={hasValue(offer.attributed_revenue) ? formatMoney(offer.attributed_revenue) : '—'}
        />
      </div>
    </article>
  );
}

function OfferGroup({ title, description, offers, emptyCopy, icon: Icon }) {
  return (
    <section className="cartlane-offer-performance__group" aria-label={title}>
      <div className="cartlane-offer-performance__group-header">
        <span className="cartlane-offer-performance__group-icon">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      {offers.length > 0 ? (
        <div className="cartlane-offer-performance__list">
          {offers.map((offer) => (
            <OfferRow offer={offer} key={`${offer.module}:${offer.offer_id}`} />
          ))}
        </div>
      ) : (
        <p className="cartlane-offer-performance__group-empty">{emptyCopy}</p>
      )}
    </section>
  );
}

export function OfferPerformancePanel({ days }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['analytics', 'offer-performance', days],
    queryFn: () => api.getOfferPerformance(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
  });

  const offers = Array.isArray(data?.offers) ? data.offers : [];
  const offerMap = new Map(offers.map((offer) => [`${offer.module}:${offer.offer_id}`, offer]));
  const topOffers = (data?.groups?.top || []).map((identity) => offerMap.get(identity)).filter(Boolean);
  const attentionOffers = (data?.groups?.attention || []).map((identity) => offerMap.get(identity)).filter(Boolean);
  const summary = data?.summary || {};
  const headerDescription = sprintf(
    /* translators: %s: formatted comparison-window day count. */
    __('Verified offer efficiency compared with the previous %s days.', 'cartlane'),
    formatInt(days),
  );

  return (
    <section className="cartlane-offer-performance" aria-labelledby="cartlane-offer-performance-title">
      <div className="cartlane-offer-performance__header">
        <div className="cartlane-offer-performance__title">
          <span className="cartlane-offer-performance__icon" aria-hidden="true">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="cartlane-offer-performance__eyebrow">
              <span className="cartlane-type-label">{__('Offer intelligence', 'cartlane')}</span>
              <Tooltip label={headerDescription} className="cartlane-offer-performance__tooltip-wrap">
                <button
                  type="button"
                  className="cartlane-offer-performance__info"
                  aria-label={__('More information', 'cartlane')}
                >
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </Tooltip>
            </div>
            <h2 id="cartlane-offer-performance-title" className="cartlane-type-heading-md">{__('Offer performance', 'cartlane')}</h2>
          </div>
        </div>
        <div className="cartlane-offer-performance__badges" aria-label={__('Offer performance status', 'cartlane')}>
          <Badge variant="neutral">{__('Contract 1.0', 'cartlane')}</Badge>
          <Badge variant="neutral">{__('Equal-period comparison', 'cartlane')}</Badge>
        </div>
      </div>

      {isLoading ? (
        <p className="cartlane-offer-performance__state" aria-live="polite">
          {__('Loading offer performance…', 'cartlane')}
        </p>
      ) : null}
      {error ? (
        <p className="cartlane-offer-performance__state" role="alert">
          {__('Offer performance is temporarily unavailable.', 'cartlane')}
        </p>
      ) : null}
      {!isLoading && !error && offers.length === 0 ? (
        <p className="cartlane-offer-performance__state">
          {__('Collecting attributable offer activity. Metrics appear after supported offers receive traffic.', 'cartlane')}
        </p>
      ) : null}

      {offers.length > 0 ? (
        <>
          <div className="cartlane-offer-performance__summary" aria-label={__('Offer performance summary', 'cartlane')}>
            <Metric label={__('Comparable offers', 'cartlane')} value={formatInt(summary.comparable || 0)} />
            <Metric label={__('Collecting', 'cartlane')} value={formatInt(summary.collecting || 0)} />
            <Metric
              label={__('Needs attention', 'cartlane')}
              value={formatInt((summary.watch || 0) + (summary.underperforming || 0))}
            />
          </div>
          <div className="cartlane-offer-performance__groups">
            <OfferGroup
              title={__('Top offers', 'cartlane')}
              description={__('Highest ranked offers with sufficient current-period evidence.', 'cartlane')}
              offers={topOffers}
              emptyCopy={__('No offer has enough evidence for ranking yet.', 'cartlane')}
              icon={ShieldCheck}
            />
            <OfferGroup
              title={__('Needs attention', 'cartlane')}
              description={__('Observed efficiency signals that warrant a merchant review.', 'cartlane')}
              offers={attentionOffers}
              emptyCopy={__('No sufficiently sampled offer currently needs attention.', 'cartlane')}
              icon={AlertTriangle}
            />
          </div>
          {Array.isArray(data?.coverage?.gaps) && data.coverage.gaps.length > 0 ? (
            <p className="cartlane-offer-performance__coverage">
              {__('Pricing and experiment attribution remain unmeasured until canonical attributable events are available.', 'cartlane')}
            </p>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
