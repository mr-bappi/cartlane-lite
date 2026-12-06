import { Link } from 'react-router-dom';
import { __, sprintf } from '../../lib/i18n.js';
import { formatInt, formatMetricValue, formatMoney, formatPercent, metricStateLabel } from './utils.js';
import { DashboardCardHeader } from './DashboardCardHeader.jsx';

export function DashboardRevenuePerformance({ overview }) {
  const results = Array.isArray(overview?.cartlane_results) ? overview.cartlane_results : [];
  const orderBumps = results.find((item) => item?.key === 'order_bumps');
  const recovery = results.find((item) => item?.key === 'cart_recovery');

  return (
    <section className="cartlane-dashboard-performance-grid" aria-label={__('Revenue performance', 'cartlane')}>
      <DashboardOrderBumpCard result={orderBumps} />
      <DashboardRecoveryCard result={recovery} />
      <DashboardCheckoutCard overview={overview} />
    </section>
  );
}

function DashboardOrderBumpCard({ result }) {
  const metrics = result?.metrics || {};
  const conversionRate = percentMetric(metrics.paid_conversion_rate);
  return (
    <PerformanceCard
      className="is-order-bump"
      icon="gift"
      title={__('Order bumps', 'cartlane')}
      tooltip={__('Checkout offer visibility, acceptance, paid conversions, and attributed bump revenue for the selected range.', 'cartlane')}
      label={__('Verified added revenue', 'cartlane')}
      value={formatMoney(metrics.verified_added_revenue)}
      progressLabel={__('Paid conversion rate', 'cartlane')}
      progressValue={conversionRate}
      tone="bump"
      route="/order-bumps"
      routeLabel={__('View offers', 'cartlane')}
      evidence={[
        [__('Impressions', 'cartlane'), formatInt(metrics.impressions)],
        [__('Acceptances', 'cartlane'), formatInt(metrics.acceptances)],
        [__('Paid conversions', 'cartlane'), formatInt(metrics.paid_conversions)],
      ]}
    />
  );
}

function DashboardRecoveryCard({ result }) {
  const metrics = result?.metrics || {};
  const recoveryRate = percentMetric(metrics.recovery_rate);
  return (
    <PerformanceCard
      className="is-recovery"
      icon="recovery"
      title={__('Cart recovery', 'cartlane')}
      tooltip={__('Captured carts, abandonment, recovery rate, email delivery, and recovered revenue for the selected range.', 'cartlane')}
      label={__('Recovered revenue', 'cartlane')}
      value={formatMoney(metrics.recovered_revenue)}
      progressLabel={__('Recovery rate', 'cartlane')}
      progressValue={recoveryRate}
      tone="recovery"
      route="/abandoned-cart"
      routeLabel={__('Recovery workspace', 'cartlane')}
      evidence={[
        [__('Abandoned carts', 'cartlane'), formatInt(metrics.abandoned_carts)],
        [__('Recovered carts', 'cartlane'), formatInt(metrics.recovered_carts)],
        [__('Delivery failures', 'cartlane'), formatInt(metrics.delivery_failures)],
      ]}
    />
  );
}

function DashboardCheckoutCard({ overview }) {
  const metric = overview?.primary_metrics?.checkout_conversion || {};
  const journey = overview?.checkout_journey || {};
  const conversion = verifiedPercentMetric(metric);
  const sessions = finiteMetric(journey.tracked_checkout_sessions);
  const orders = finiteMetric(journey.matched_completed_orders);
  const metricStatus = String(metric?.status || metric?.data_state || 'unavailable');
  const hasVerifiedValue = !metricStatus || ['ready', 'actual_zero'].includes(metricStatus);
  const value = hasVerifiedValue ? formatMetricValue(metric) : '—';
  const context = hasVerifiedValue && sessions !== null && orders !== null
    ? sprintf(__('%1$s orders · %2$s sessions', 'cartlane'), formatInt(orders), formatInt(sessions))
    : checkoutDataStateCopy(metric);

  return (
    <PerformanceCard
      className="is-checkout"
      icon="checkout"
      title={__('Checkout', 'cartlane')}
      tooltip={__('Verified checkout sessions matched to completed orders for the selected range.', 'cartlane')}
      label={__('Conversion', 'cartlane')}
      value={value}
      progressLabel={__('Verified conversion', 'cartlane')}
      progressValue={conversion}
      hideProgressValue
      tone="checkout"
      route="/analytics"
      routeLabel={__('View analytics', 'cartlane')}
      context={context}
      evidence={[
        [__('Completed orders', 'cartlane'), orders === null ? '—' : formatInt(orders)],
        [__('Tracked sessions', 'cartlane'), sessions === null ? '—' : formatInt(sessions)],
      ]}
    />
  );
}

function checkoutDataStateCopy(metric) {
  const status = String(metric?.status || metric?.data_state || 'unavailable');
  if (status === 'insufficient_data') {
    return __('Not enough verified checkout data yet', 'cartlane');
  }

  return metricStateLabel(metric);
}

function PerformanceCard({ className, icon, title, tooltip, label, value, progressLabel, progressValue, hideProgressValue = false, tone, route, routeLabel, evidence, context = '' }) {
  return (
    <article className={`cartlane-dashboard-card cartlane-dashboard-outcome-card ${className}`}>
      <DashboardCardHeader
        icon={icon}
        title={title}
        tooltip={tooltip}
        action={<Link className="cartlane-dashboard-outcome-card__link cartlane-focus-ring cartlane-type-label" to={route}>{routeLabel}</Link>}
      />
      <div className="cartlane-dashboard-outcome-card__body">
        <div className="cartlane-dashboard-outcome-card__headline">
          <span className="cartlane-type-label">{label}</span>
          <strong className="cartlane-type-data-lg cartlane-type-number">{value}</strong>
          {context ? <small className="cartlane-type-meta-xs">{context}</small> : null}
        </div>
        <OutcomeProgress label={progressLabel} value={progressValue} tone={tone} hideValue={hideProgressValue} />
        <OutcomeMetricGrid items={evidence} />
      </div>
    </article>
  );
}

function OutcomeProgress({ label, value, tone, hideValue = false }) {
  const normalized = value === null ? 0 : Math.min(100, Math.max(0, value));
  return (
    <div className="cartlane-dashboard-outcome-card__progress">
      <div className="cartlane-dashboard-outcome-card__progress-label">
        <span className="cartlane-type-meta-sm">{label}</span>
        {hideValue ? null : <strong className="cartlane-type-button cartlane-type-number">{value === null ? '—' : formatPercent(value)}</strong>}
      </div>
      <progress
        aria-label={label}
        aria-valuetext={value === null ? __('Unavailable', 'cartlane') : formatPercent(value)}
        className={`cartlane-dashboard-progress is-${tone}${value === null ? ' is-unavailable' : ''}`}
        max="100"
        value={normalized}
      />
    </div>
  );
}

function OutcomeMetricGrid({ items }) {
  return (
    <dl className="cartlane-dashboard-outcome-card__metrics">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="cartlane-type-meta-xs">{label}</dt>
          <dd className="cartlane-type-data-sm cartlane-type-number">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function verifiedPercentMetric(metric) {
  if (!metric || !['ready', 'actual_zero'].includes(metric.status)) return null;
  return finiteMetric(metric.value);
}

function percentMetric(value) {
  return finiteMetric(value);
}

function finiteMetric(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
