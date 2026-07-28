import { cn } from "../../lib/utils.js";
import { __ } from "../../lib/i18n.js";

export function AnalyticsSummary({ loading, summary }) {
  if (loading) {
    return (
      <section className="cartlane-analytics-summary" aria-label={__("Analytics summary loading", "cartlane")} aria-busy="true">
        {summary.map((item) => (
          <AnalyticsSummarySkeleton key={item.label} item={item} />
        ))}
      </section>
    );
  }

  return (
    <section className="cartlane-analytics-summary" aria-label={__("Analytics summary", "cartlane")}>
      {summary.map((item) => (
        <article key={item.label} className={cn('cartlane-analytics-metric', `is-${item.key}`, item.primary && 'is-primary', item.incomplete && 'is-incomplete')}>
          <span className="cartlane-analytics-metric__copy">
            <span className="cartlane-type-label">{item.label}</span>
            <strong className={cn('cartlane-type-data-lg', !item.incomplete && 'cartlane-type-number')}>{item.value}</strong>
            <small className="cartlane-type-meta-xs">{item.sub}</small>
            {Array.isArray(item.details) && item.details.length > 0 ? (
              <span className="cartlane-analytics-metric__details cartlane-type-meta-xs">
                {item.details.map((detail) => <span key={detail}>{detail}</span>)}
              </span>
            ) : null}
            {item.notice ? <span className="cartlane-analytics-cohort-notice cartlane-type-meta-xs">{item.notice}</span> : null}
          </span>
          <span className="cartlane-analytics-metric__mini" aria-hidden="true">
            <i className="is-low" />
            <i className="is-mid" />
            <i className="is-high" />
            <i className="is-mid" />
          </span>
        </article>
      ))}
    </section>
  );
}

function AnalyticsSummarySkeleton({ item }) {
  return (
    <article className={cn('cartlane-analytics-metric is-loading', `is-${item.key}`, item.primary && 'is-primary')} aria-hidden="true">
      <span className="cartlane-analytics-metric__copy">
        <span className="cartlane-type-label">{item.label}</span>
        <span className="cartlane-analytics-metric__skeleton is-value" />
        <span className="cartlane-analytics-metric__skeleton is-sub" />
      </span>
      <span className="cartlane-analytics-metric__mini" aria-hidden="true">
        <i className="is-low" />
        <i className="is-mid" />
        <i className="is-high" />
        <i className="is-mid" />
      </span>
    </article>
  );
}
