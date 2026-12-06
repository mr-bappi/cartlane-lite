import { cn } from '../../lib/utils.js';

export function PricingHero({ title, description, action }) {
  return (
    <header className="cartlane-pricing-hero">
      <div>
        <h1 className="cartlane-pricing-title cartlane-type-heading-lg">{title}</h1>
        {description ? <span className="screen-reader-text">{description}</span> : null}
      </div>
      {action}
    </header>
  );
}

function PricingStat({ label, value, description, tone = 'neutral' }) {
  return (
    <article className={cn('cartlane-pricing-stat', tone === 'primary' && 'is-primary')}>
      <span className="cartlane-pricing-stat__label cartlane-type-label">{label}</span>
      <strong className="cartlane-pricing-stat__value cartlane-type-data-lg cartlane-type-number">{value}</strong>
      <span className="cartlane-pricing-stat__description cartlane-type-meta-xs">{description}</span>
    </article>
  );
}

export function PricingSummaryGrid({ stats, labels }) {
  return (
    <section className="cartlane-pricing-summary-grid" aria-label={labels.ariaLabel}>
      <PricingStat
        label={labels.active}
        value={stats.active}
        description={labels.activeDescription}
        tone="primary"
      />
      <PricingStat label={labels.total} value={stats.total} description={labels.totalDescription} />
      <PricingStat label={labels.bogo} value={stats.bogo} description={labels.bogoDescription} />
      <PricingStat label={labels.filtered} value={stats.filtered} description={labels.filteredDescription} />
    </section>
  );
}
