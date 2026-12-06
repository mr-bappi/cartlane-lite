import { Activity, Layers3, LockKeyhole, ShieldCheck } from 'lucide-react';
import { Badge } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';
import { __, sprintf } from '../../lib/i18n.js';

function PricingRailHeader({ icon: Icon, title, meta }) {
  return (
    <div className="cartlane-pricing-rail-header">
      <span className="cartlane-pricing-rail-header__icon" aria-hidden="true">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <h2 className="cartlane-type-heading-sm">{title}</h2>
      {meta ? <strong className="cartlane-pricing-rail-header__meta">{meta}</strong> : null}
    </div>
  );
}

function SideStat({ label, value }) {
  return (
    <div className="cartlane-pricing-side-stat">
      <span className="cartlane-type-label">{label}</span>
      <strong className="cartlane-type-number">{value}</strong>
    </div>
  );
}

function PricingSideSummary({ stats, access }) {
  return (
    <div className="cartlane-pricing-rail-section cartlane-pricing-side-card--summary">
      <PricingRailHeader icon={Activity} title={__('Pricing status', 'cartlane')} />
      <div className="cartlane-pricing-side-stats" aria-label={__('Pricing status counts', 'cartlane')}>
        <SideStat label={access?.isPro ? __('Active', 'cartlane') : __('Active · 1 max', 'cartlane')} value={String(stats.active)} />
        <SideStat label={__('Draft', 'cartlane')} value={String(stats.draft)} />
        <SideStat label={__('Plan limited', 'cartlane')} value={String(stats.planBlocked)} />
        <SideStat label={__('Total', 'cartlane')} value={String(stats.total)} />
      </div>
    </div>
  );
}

function SafetyRow({ index, title, description, locked = false }) {
  return (
    <div className={cn('cartlane-pricing-guidance-row', locked && 'is-locked')}>
      <span className="cartlane-pricing-guidance-row__icon cartlane-type-number">{locked ? <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" /> : index}</span>
      <div>
        <div className="cartlane-pricing-guidance-row__title-line">
          <h3>{title}</h3>
          {locked ? <Badge variant="neutral">{__('Pro', 'cartlane')}</Badge> : null}
        </div>
        <p>{description}</p>
      </div>
    </div>
  );
}

function CoverageRow({ item }) {
  const Icon = item.icon;

  return (
    <div className="cartlane-pricing-guidance-row">
      <span className={cn('cartlane-pricing-guidance-row__icon', item.count > 0 && 'is-active')}>
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <div>
        <h3>{item.shortLabel}</h3>
        <p>{sprintf(
          /* translators: %d is the number of pricing rules in a rule type. */
          __('%d rules', 'cartlane'),
          item.count
        )}</p>
      </div>
    </div>
  );
}

export function PricingSidebar({ stats, typeCounts, access }) {
  const usageCapsLocked = !access?.capabilities?.usage_limits;

  return (
    <aside className="cartlane-pricing-sidebar" aria-label={__('Pricing rule guidance', 'cartlane')}>
      <section className="cartlane-pricing-card cartlane-pricing-side-card cartlane-pricing-rail-card">
        <PricingSideSummary stats={stats} access={access} />

        <div id="cartlane-pricing-safety" className="cartlane-pricing-rail-section">
          <PricingRailHeader icon={ShieldCheck} title={__('Conflict safety', 'cartlane')} />
          <div className="cartlane-pricing-guidance-list">
            <SafetyRow index="1" title={__('Priority wins first', 'cartlane')} description={__('Lower priority numbers run before later rules.', 'cartlane')} />
            <SafetyRow index="2" title={__('Coupon compatible', 'cartlane')} description={__('Server validation keeps discounts predictable.', 'cartlane')} />
            <SafetyRow locked={usageCapsLocked} index="3" title={__('Usage caps', 'cartlane')} description={usageCapsLocked ? __('Global and per-customer redemption caps unlock with Pro.', 'cartlane') : __('Limit redemptions before campaigns go live.', 'cartlane')} />
          </div>
        </div>

        <div className="cartlane-pricing-rail-section cartlane-pricing-side-card--coverage">
          <PricingRailHeader icon={Layers3} title={__('Rule coverage', 'cartlane')} meta={String(stats.total)} />
          <div className="cartlane-pricing-guidance-list">
            {typeCounts.map((item) => (
              <CoverageRow key={item.value} item={item} />
            ))}
          </div>
        </div>
      </section>
    </aside>
  );
}
