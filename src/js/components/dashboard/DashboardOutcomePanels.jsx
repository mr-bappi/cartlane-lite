import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { formatInt, formatMoney, formatPercent, metricStateLabel } from './utils.js';
import { DashboardCardHeader } from './DashboardCardHeader.jsx';

export function DashboardPerformancePanels({ overview }) {
  const results = Array.isArray(overview?.cartlane_results) ? overview.cartlane_results : [];
  const orderBumps = results.find((item) => item?.key === 'order_bumps');
  const recovery = results.find((item) => item?.key === 'cart_recovery');

  return (
    <section className="cartlane-dashboard-performance-grid" aria-label={__('Conversion performance', 'cartlane')}>
      <DashboardOrderBumpCard result={orderBumps} />
      <DashboardRecoveryCard result={recovery} />
    </section>
  );
}

export function DashboardCheckoutJourney({ journey }) {
  const trackedSessions = numericMetric(journey?.tracked_checkout_sessions);
  const matchedOrders = numericMetric(journey?.matched_completed_orders);
  const sessionsWithoutOrder = numericMetric(journey?.tracked_sessions_without_order);
  const conversionRate = percentMetric(journey?.verified_checkout_conversion);
  const conversionAvailable = conversionRate !== null;
  const journeyStatus = String(journey?.status || 'unavailable');

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-journey">
      <DashboardCardHeader
        icon="checkout"
        title={__('Checkout journey', 'cartlane')}
        tooltip={__('Verified checkout cohort summary for the selected period. Unmatched sessions are not labeled as lost customers.', 'cartlane')}
      />
      <div className="cartlane-dashboard-journey__body">
        <div className="cartlane-dashboard-journey__headline">
          <div>
            <span className="cartlane-type-label">{__('Verified conversion', 'cartlane')}</span>
            <strong className="cartlane-type-data-xl cartlane-type-number">
              {conversionAvailable ? formatPercent(conversionRate) : '—'}
            </strong>
            <p className="cartlane-type-meta-sm">{__('Matched completed orders from tracked checkout sessions.', 'cartlane')}</p>
          </div>
          <span className={`cartlane-dashboard-journey__state is-${journeyStatus} cartlane-type-label`}>
            {journeyStatusLabel(journeyStatus)}
          </span>
        </div>

        <DashboardProgress
          ariaLabel={__('Verified checkout conversion', 'cartlane')}
          value={conversionRate}
          tone="checkout"
        />

        <ol className="cartlane-dashboard-journey__steps">
          <JourneyStep icon="checkout" label={__('Tracked sessions', 'cartlane')} value={formatInt(trackedSessions)} />
          <JourneyStep icon="orders" label={__('Matched orders', 'cartlane')} value={formatInt(matchedOrders)} />
          <JourneyStep icon="info" label={__('Sessions without order', 'cartlane')} value={formatInt(sessionsWithoutOrder)} />
        </ol>
      </div>
    </article>
  );
}

function DashboardOrderBumpCard({ result }) {
  const metrics = result?.metrics || {};
  const conversionRate = percentMetric(metrics.paid_conversion_rate);

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-outcome-card is-order-bump">
      <DashboardCardHeader
        icon="gift"
        title={__('Order bump performance', 'cartlane')}
        tooltip={__('Checkout offer visibility, acceptance, paid conversions, and attributed bump revenue for the selected range.', 'cartlane')}
      />
      <div className="cartlane-dashboard-outcome-card__body">
        <OutcomeHeadline
          label={__('Verified added revenue', 'cartlane')}
          value={formatMoney(metrics.verified_added_revenue)}
          meta={__('Revenue from paid, attributed bump conversions.', 'cartlane')}
        />
        <OutcomeProgress
          label={__('Paid conversion rate', 'cartlane')}
          value={conversionRate}
          tone="bump"
        />
        <OutcomeMetricGrid items={[
          [__('Impressions', 'cartlane'), formatInt(metrics.impressions)],
          [__('Acceptances', 'cartlane'), formatInt(metrics.acceptances)],
          [__('Paid conversions', 'cartlane'), formatInt(metrics.paid_conversions)],
        ]} />
      </div>
    </article>
  );
}

function DashboardRecoveryCard({ result }) {
  const metrics = result?.metrics || {};
  const recoveryRate = percentMetric(metrics.recovery_rate);

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-outcome-card is-recovery">
      <DashboardCardHeader
        icon="recovery"
        title={__('Cart recovery performance', 'cartlane')}
        tooltip={__('Captured carts, abandonment, recovery rate, email delivery, and recovered revenue for the selected range.', 'cartlane')}
      />
      <div className="cartlane-dashboard-outcome-card__body">
        <OutcomeHeadline
          label={__('Recovered revenue', 'cartlane')}
          value={formatMoney(metrics.recovered_revenue)}
          meta={__('Verified revenue from recovered carts in this range.', 'cartlane')}
        />
        <OutcomeProgress
          label={__('Recovery rate', 'cartlane')}
          value={recoveryRate}
          tone="recovery"
        />
        <OutcomeMetricGrid items={[
          [__('Abandoned carts', 'cartlane'), formatInt(metrics.abandoned_carts)],
          [__('Recovered carts', 'cartlane'), formatInt(metrics.recovered_carts)],
          [__('Delivery failures', 'cartlane'), formatInt(metrics.delivery_failures)],
        ]} />
      </div>
    </article>
  );
}

function OutcomeHeadline({ label, value, meta }) {
  return (
    <div className="cartlane-dashboard-outcome-card__headline">
      <span className="cartlane-type-label">{label}</span>
      <strong className="cartlane-type-data-lg cartlane-type-number">{value}</strong>
      <p className="cartlane-type-meta-xs">{meta}</p>
    </div>
  );
}

function OutcomeProgress({ label, value, tone }) {
  return (
    <div className="cartlane-dashboard-outcome-card__progress">
      <div className="cartlane-dashboard-outcome-card__progress-label">
        <span className="cartlane-type-meta-sm">{label}</span>
        <strong className="cartlane-type-button cartlane-type-number">{value === null ? '—' : formatPercent(value)}</strong>
      </div>
      <DashboardProgress ariaLabel={label} value={value} tone={tone} />
    </div>
  );
}

function DashboardProgress({ ariaLabel, value, tone }) {
  const normalized = value === null ? 0 : Math.min(100, Math.max(0, value));

  return (
    <progress
      aria-label={ariaLabel}
      aria-valuetext={value === null ? __('Unavailable', 'cartlane') : formatPercent(value)}
      className={`cartlane-dashboard-progress is-${tone}${value === null ? ' is-unavailable' : ''}`}
      max="100"
      value={normalized}
    />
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

function JourneyStep({ icon, label, value }) {
  return (
    <li>
      <span className="cartlane-dashboard-journey__step-icon" aria-hidden="true"><Icon name={icon} size={15} /></span>
      <span className="cartlane-dashboard-journey__step-copy">
        <span className="cartlane-type-meta-xs">{label}</span>
        <strong className="cartlane-type-data-md cartlane-type-number">{value}</strong>
      </span>
    </li>
  );
}

function journeyStatusLabel(status) {
  return metricStateLabel({ status: status || 'unavailable' });
}

function numericMetric(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function percentMetric(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
