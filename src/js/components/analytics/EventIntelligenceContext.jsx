import { ExternalLink, Mail, MapPin, Package, Phone, ShoppingBag, UserRound } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { formatMoney } from './utils.js';
import { AnalyticsDisclosure } from './AnalyticsDisclosure.jsx';
import { EventExecutiveSummary } from './EventExecutiveSummary.jsx';
import { JourneyPanel } from './JourneyPanel.jsx';
import { InvestigationPanel } from './InvestigationPanel.jsx';
import { SessionPanel } from './SessionPanel.jsx';
import { isOperationalEventType } from './eventDetails.js';

export function EventIntelligenceContext({ eventType = '', context, loading, error, onRetry, currentEventId, onSelectEvent }) {
  if (isOperationalEventType(eventType)) {
    return null;
  }

  if (loading) {
    return (
      <JourneyPanel
        loading
        loadingLabel={__('Loading customer, order and offer context…', 'cartlane')}
      />
    );
  }

  if (error) {
    return (
      <JourneyPanel
        error={error}
        onRetry={onRetry}
        errorTitle={__('Context could not be loaded', 'cartlane')}
      />
    );
  }

  if (!context) return null;

  const customer = context.customer || {};
  const order = context.order || {};
  const offer = context.offer || {};
  const session = context.session || {};
  const businessBadge = businessContextBadge(customer, order, offer);
  const sessionBadge = sessionContextBadge(session);

  return (
    <>
      <EventExecutiveSummary context={context} />
      <InvestigationPanel investigation={context.investigation} onSelectEvent={onSelectEvent} />
      <JourneyPanel journey={context.journey} currentEventId={currentEventId} onSelectEvent={onSelectEvent} />

      <div className="cartlane-analytics-progressive-context" aria-label={__('Additional business context', 'cartlane')}>
        <AnalyticsDisclosure
          title={__('Business context', 'cartlane')}
          description={__('Customer, order and offer details', 'cartlane')}
          badge={businessBadge}
          icon={ShoppingBag}
        >
          <CustomerSection customer={customer} />
          <OrderSection order={order} />
          <OfferSection offer={offer} />
          <QuickActions actions={context.actions} />
        </AnalyticsDisclosure>

        <AnalyticsDisclosure
          title={__('Session evidence', 'cartlane')}
          description={sessionDescription(session)}
          badge={sessionBadge}
          icon={UserRound}
        >
          <SessionPanel session={session} currentEventId={currentEventId} />
        </AnalyticsDisclosure>
      </div>
    </>
  );
}

function CustomerSection({ customer }) {
  if (!customer?.available) {
    return <EmptySection title={__('Customer', 'cartlane')} text={customer?.label || __('Customer details are unavailable for this anonymous event.', 'cartlane')} />;
  }

  return (
    <section className="cartlane-analytics-context-group cartlane-analytics-intelligence-card is-customer">
      <SectionTitle icon={UserRound} title={__('Customer', 'cartlane')} badge={customer.segment} />
      <div className="cartlane-analytics-customer-head">
        <div className="cartlane-analytics-customer-avatar" aria-hidden="true">{initials(customer.name)}</div>
        <div>
          <strong>{customer.name}</strong>
          <span>{customer.label}{customer.user_id ? ` · #${customer.user_id}` : ''}</span>
        </div>
      </div>
      <div className="cartlane-analytics-intelligence-list">
        {customer.email ? <InfoRow icon={Mail} label={__('Email', 'cartlane')} value={customer.email} /> : null}
        {customer.phone ? <InfoRow icon={Phone} label={__('Phone', 'cartlane')} value={customer.phone} /> : null}
        {customer.location ? <InfoRow icon={MapPin} label={__('Location', 'cartlane')} value={customer.location} /> : null}
      </div>
      <div className="cartlane-analytics-intelligence-metrics">
        <Metric label={__('Orders', 'cartlane')} value={customer.orders_count} />
        <Metric label={__('Lifetime spend', 'cartlane')} value={formatMoney(customer.total_spent)} />
        <Metric label={__('Average order', 'cartlane')} value={formatMoney(customer.average_order)} />
      </div>
    </section>
  );
}

function OrderSection({ order }) {
  if (!order?.available) return <EmptySection title={__('Order', 'cartlane')} text={__('This event is not linked to a WooCommerce order.', 'cartlane')} />;

  return (
    <section className="cartlane-analytics-context-group cartlane-analytics-intelligence-card is-order">
      <SectionTitle icon={ShoppingBag} title={__('Order', 'cartlane')} badge={order.status_label} />
      <div className="cartlane-analytics-order-summary">
        <div><span>{__('Order', 'cartlane')}</span><strong>#{order.number}</strong></div>
        <div><span>{__('Total', 'cartlane')}</span><strong>{formatMoney(order.total)}</strong></div>
        <div><span>{__('Payment', 'cartlane')}</span><strong>{order.payment_method_title || order.payment_method || '—'}</strong></div>
        <div><span>{__('Coupons', 'cartlane')}</span><strong>{order.coupon_codes?.length ? order.coupon_codes.join(', ') : __('None', 'cartlane')}</strong></div>
      </div>
      {order.items?.length ? (
        <details className="cartlane-analytics-context-details">
          <summary>
            <span>{__('Line items', 'cartlane')}</span>
            <strong>{sprintf(
              order.items.length === 1
                ? /* translators: %s is the formatted line-item count. */ __('%s item', 'cartlane')
                : /* translators: %s is the formatted line-item count. */ __('%s items', 'cartlane'),
              order.items.length.toLocaleString()
            )}</strong>
          </summary>
          <div className="cartlane-analytics-order-items">
          {order.items.map((item) => (
            <div key={`${item.product_id}-${item.variation_id}-${item.name}`}>
              <Package className="h-4 w-4" aria-hidden="true" />
              <span><strong>{item.name}</strong><small>{sprintf(
                /* translators: %s is the cart item quantity. */
                __('Quantity %s', 'cartlane'),
                item.quantity
              )}</small></span>
              <em>{formatMoney(item.total)}</em>
            </div>
          ))}
          </div>
        </details>
      ) : null}
    </section>
  );
}

function OfferSection({ offer }) {
  if (!offer?.available) return null;
  return (
    <section className="cartlane-analytics-context-group cartlane-analytics-intelligence-card is-offer">
      <SectionTitle icon={Package} title={offerTypeLabel(offer.type)} badge={outcomeLabel(offer.outcome)} />
      <div className="cartlane-analytics-offer-summary">
        <strong>{offer.title}</strong>
        <span>#{offer.id}{offer.status ? ` · ${offer.status}` : ''}</span>
      </div>
    </section>
  );
}

function QuickActions({ actions }) {
  if (!Array.isArray(actions) || !actions.length) return null;
  return (
    <section className="cartlane-analytics-context-group cartlane-analytics-intelligence-actions">
      <div className="cartlane-analytics-event-section__title cartlane-type-label">{__('Quick actions', 'cartlane')}</div>
      <div>
        {actions.map((action) => (
          <a key={action.key} href={action.url} className="cartlane-analytics-event-button is-secondary">
            {action.label}<ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({ icon: Icon, title, badge }) {
  return (
    <div className="cartlane-analytics-intelligence-title">
      <span>
        <span className="cartlane-analytics-intelligence-title__icon" aria-hidden="true">
          <Icon className="h-4 w-4" />
        </span>
        <span>{title}</span>
      </span>
      {badge ? <em>{badge}</em> : null}
    </div>
  );
}

function sessionContextBadge(session) {
  if (!session?.summary?.available) return __('Historical', 'cartlane');
  if (session.summary.converted) return __('Converted', 'cartlane');
  return __('Open', 'cartlane');
}

function InfoRow({ icon: Icon, label, value }) { return <div><Icon className="h-4 w-4" aria-hidden="true" /><span>{label}</span><strong>{value}</strong></div>; }
function Metric({ label, value }) { return <div><span>{label}</span><strong>{value}</strong></div>; }
function EmptySection({ title, text }) { return <section className="cartlane-analytics-context-group cartlane-analytics-intelligence-empty"><strong>{title}</strong><p>{text}</p></section>; }
function initials(name = '') { return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'C'; }
function offerTypeLabel(type) { return ({ order_bump: __('Order bump', 'cartlane'), upsell: __('Upsell offer', 'cartlane'), recommendation: __('Recommendation', 'cartlane'), funnel: __('Funnel', 'cartlane') })[type] || __('Offer', 'cartlane'); }
function outcomeLabel(outcome) { return ({ converted: __('Converted', 'cartlane'), rejected: __('Rejected', 'cartlane'), viewed: __('Viewed', 'cartlane') })[outcome] || __('Recorded', 'cartlane'); }
function businessContextBadge(customer, order, offer) {
  const count = [customer?.available, order?.available, offer?.available].filter(Boolean).length;
  return sprintf(
    count === 1
      ? /* translators: %s is the formatted number of connected business records. */ __('%s record', 'cartlane')
      : /* translators: %s is the formatted number of connected business records. */ __('%s records', 'cartlane'),
    count.toLocaleString()
  );
}
function sessionDescription(session) {
  const summary = session?.summary || {};
  if (!summary.available) return __('Historical event context', 'cartlane');
  const device = ({ desktop: __('Desktop', 'cartlane'), mobile: __('Mobile', 'cartlane'), tablet: __('Tablet', 'cartlane') })[summary.device_type] || __('Unknown device', 'cartlane');
  return sprintf(
    /* translators: 1: device label, 2: number of events. */
    __('%1$s · %2$s events', 'cartlane'),
    device,
    Number(summary.total_events || 0).toLocaleString()
  );
}
