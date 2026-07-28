import { cn } from "../../lib/utils.js";
import { __ } from "../../lib/i18n.js";
import { FunnelRow } from "./AnalyticsModules.jsx";
import { checkoutCohortPresentation, healthCopy, progressClass, ratio } from "./utils.js";

export function AnalyticsSidebar({ overview, healthScore, healthStatus }) {
  const checkout = checkoutCohortPresentation(overview);

  return (
    <aside className="cartlane-analytics-side">
      <section className="cartlane-analytics-card">
        <div className="cartlane-analytics-card__header">
          <h2 className="cartlane-type-heading-sm">{__("Conversion path", "cartlane")}</h2>
        </div>
        <div className="cartlane-analytics-funnel">
          <FunnelRow label={__("Checkout", "cartlane")} value={checkout.sessions} progress={100} />
          <FunnelRow label={__("Orders", "cartlane")} value={checkout.orders} progress={checkout.progress} />
          <FunnelRow label={__("Bump accepts", "cartlane")} value={overview?.bump_accepted} progress={ratio(overview?.bump_accepted, overview?.bump_impressions)} />
        </div>
        {checkout.notice ? <p className="cartlane-analytics-cohort-notice cartlane-type-meta-xs">{checkout.notice}</p> : null}
      </section>

      <section className="cartlane-analytics-card">
        <div className="cartlane-analytics-card__header">
          <h2 className="cartlane-type-heading-sm">{__("Performance health", "cartlane")}</h2>
          <span className="cartlane-type-label">{__("Calculated", "cartlane")}</span>
        </div>
        <div className="cartlane-analytics-health">
          <div className={cn('cartlane-analytics-health__score', progressClass(healthScore))}>
            <strong className="cartlane-type-data-lg cartlane-type-number">{healthScore}</strong>
            <span>{healthLabel(healthStatus, healthScore)}</span>
          </div>
          <small className="cartlane-analytics-health__meta cartlane-type-meta-xs">
            {checkout.incomplete
              ? __("Checkout conversion is excluded until tracking is complete.", "cartlane")
              : __("Live conversion, bump, and recovery signals.", "cartlane")}
          </small>
          <p className="cartlane-type-body">
            {checkout.incomplete
              ? __("The health score currently uses only valid measured signals such as order bumps, recovery, and operations.", "cartlane")
              : healthCopy(healthScore)}
          </p>
        </div>
      </section>

    </aside>
  );
}


function healthLabel(status, score) {
  if (status === 'healthy') return __("Healthy", "cartlane");
  if (status === 'attention') return __("Needs attention", "cartlane");
  if (status === 'issue') return __("Action required", "cartlane");
  if (status === 'collecting') return __("Collecting data", "cartlane");
  return score >= 70 ? __("Healthy", "cartlane") : __("Needs focus", "cartlane");
}
