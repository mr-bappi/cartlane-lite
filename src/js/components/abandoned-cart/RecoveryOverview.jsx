import { ArrowRight } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

export default function RecoveryOverview({
  avgCartValue,
  bestSendTimeLabel,
  currencyCode,
  currencySymbol,
  currentViewLabel,
  emailsBarWidthClass,
  emailsPerCart,
  emailsSentTotal,
  formatMoney,
  formatNumber,
  formatPercent,
  hasRecoveryEmailStats,
  idleRevenue,
  onRangeChange,
  pipelineAnimated,
  recoveredBarWidthClass,
  recoveryRate,
  revenuePerSend,
  revenueRecovered,
  topRecoveringEmailLabel,
  totalAbandoned,
  totalRecovered,
  viewRange,
  viewRanges
}) {
  return (
    <>
      <header className="cartlane-page-header">
        <div>
          <h1 className="cartlane-page-title cartlane-type-heading-lg">
            {__("Abandoned cart recovery", "cartlane")}
          </h1>
          <p className="cartlane-page-subtitle cartlane-type-meta-md">
            {__("Track lost carts, recovery emails, and restored revenue.", "cartlane")}
          </p>
        </div>
        <div className="cartlane-ac-view-tabs" aria-label={__("Recovery date range", "cartlane")}>
          {viewRanges.map((range) => (
            <button
              key={range.value}
              type="button"
              className={cn('cartlane-ac-view-tab cartlane-type-label', viewRange === range.value && 'is-active')}
              onClick={() => onRangeChange(range.value)}
            >
              {range.label}
            </button>
          ))}
        </div>
      </header>

      <section className={cn('cartlane-ac-card cartlane-ac-pipeline', pipelineAnimated && 'is-animated')}>
        <div className="cartlane-ac-pipeline__header">
          <div className="cartlane-ac-pipeline__title cartlane-type-heading-md">{__("The recovery pipeline", "cartlane")}</div>
          <div className="cartlane-ac-pipeline__period cartlane-type-label">{currentViewLabel}</div>
        </div>
        <div className="cartlane-ac-pipeline__grid">
          <div className="cartlane-ac-pipeline__stage">
            <div className="cartlane-ac-pipeline__value cartlane-type-data-xl">{formatNumber(totalAbandoned)}</div>
            <div className="cartlane-ac-pipeline__label cartlane-ac-pipeline__label--copper cartlane-type-label">{__("Carts abandoned", "cartlane")}</div>
            <div className="cartlane-ac-pipeline__bar-wrap">
              <div className="cartlane-ac-pipeline__bar cartlane-ac-pipeline__bar--copper w-full" />
            </div>
            <div className="cartlane-ac-pipeline__sub cartlane-type-meta-sm">
              <span className="cartlane-type-number">{formatMoney(idleRevenue, currencyCode, currencySymbol)}</span> {__("sitting idle", "cartlane")}
            </div>
          </div>
          <div className="cartlane-ac-pipeline__arrow">
            <ArrowRight className="h-[18px] w-[18px]" />
          </div>
          <div className="cartlane-ac-pipeline__stage">
            <div className="cartlane-ac-pipeline__value cartlane-type-data-xl">{formatNumber(emailsSentTotal)}</div>
            <div className="cartlane-ac-pipeline__label cartlane-ac-pipeline__label--muted cartlane-type-label">{__("Emails sent", "cartlane")}</div>
            <div className="cartlane-ac-pipeline__bar-wrap">
              <div className={cn('cartlane-ac-pipeline__bar cartlane-ac-pipeline__bar--muted', emailsBarWidthClass)} />
            </div>
            <div className="cartlane-ac-pipeline__sub cartlane-type-meta-sm">
              <span className="cartlane-type-number">{emailsPerCart.toFixed(1)}</span> {__("sends per cart, avg.", "cartlane")}
            </div>
          </div>
          <div className="cartlane-ac-pipeline__arrow">
            <ArrowRight className="h-[18px] w-[18px]" />
          </div>
          <div className="cartlane-ac-pipeline__stage">
            <div className="cartlane-ac-pipeline__value cartlane-ac-pipeline__value--moss cartlane-type-data-xl">
              {formatNumber(totalRecovered)}
              <span className="cartlane-ac-pipeline__pct cartlane-type-button cartlane-type-number">{formatPercent(recoveryRate)}</span>
            </div>
            <div className="cartlane-ac-pipeline__label cartlane-ac-pipeline__label--moss cartlane-type-label">{__("Carts recovered", "cartlane")}</div>
            <div className="cartlane-ac-pipeline__bar-wrap">
              <div className={cn('cartlane-ac-pipeline__bar cartlane-ac-pipeline__bar--moss', recoveredBarWidthClass)} />
            </div>
            <div className="cartlane-ac-pipeline__sub cartlane-type-meta-sm">
              <span className="cartlane-type-number">{formatMoney(revenueRecovered, currencyCode, currencySymbol)}</span> {__("back in revenue", "cartlane")}
            </div>
          </div>
        </div>
      </section>

      <section className="cartlane-ac-stat-strip">
        <MetricCard label={__("Avg. cart value", "cartlane")} value={formatMoney(avgCartValue, currencyCode, currencySymbol)} />
        <MetricCard label={__("Best send time", "cartlane")} value={bestSendTimeLabel} empty={!hasRecoveryEmailStats} />
        <MetricCard label={__("Top recovering email", "cartlane")} value={topRecoveringEmailLabel} serif empty={!hasRecoveryEmailStats} />
        <MetricCard label={__("Revenue per send", "cartlane")} value={formatMoney(revenuePerSend, currencyCode, currencySymbol)} moss />
      </section>
    </>
  );
}

function MetricCard({ label, value, serif = false, moss = false, empty = false }) {
  return (
    <article className="cartlane-ac-card cartlane-ac-stat">
      <div className="cartlane-ac-stat__label cartlane-type-label">{label}</div>
      <div className={cn('cartlane-ac-stat__value', empty ? 'cartlane-ac-stat__empty cartlane-type-meta-md' : 'cartlane-type-data-lg', serif && !empty && 'cartlane-ac-stat__value--serif', moss && 'cartlane-ac-stat__value--moss')}>
        {value}
      </div>
    </article>
  );
}
