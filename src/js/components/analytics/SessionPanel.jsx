import { Compass, MonitorSmartphone, Route, ShoppingCart } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { getEventConfig } from './eventConfig.jsx';
import { formatDate, formatMoney } from './utils.js';

export function SessionPanel({ session, currentEventId }) {
  const summary = session?.summary || {};
  const acquisition = session?.acquisition || {};
  const cart = session?.cart_snapshot || {};
  const path = Array.isArray(session?.conversion_path) ? session.conversion_path : [];

  if (!summary.available) {
    return (
      <section className="cartlane-analytics-event-section cartlane-analytics-session cartlane-analytics-intelligence-empty">
        <strong>{__('Session', 'cartlane')}</strong>
        <p>{__('Session intelligence is unavailable because this event has no connected session history.', 'cartlane')}</p>
      </section>
    );
  }

  return (
    <section className="cartlane-analytics-event-section cartlane-analytics-session">
      <div className="cartlane-analytics-event-section__head">
        <div className="cartlane-analytics-event-section__title cartlane-type-label">{__('Session', 'cartlane')}</div>
        <span className={cn('cartlane-analytics-session__status', summary.converted && 'is-converted')}>
          {summary.converted ? __('Converted', 'cartlane') : __('Open journey', 'cartlane')}
        </span>
      </div>

      <dl className="cartlane-analytics-session-summary">
        <SummaryMetric icon={MonitorSmartphone} label={__('Device', 'cartlane')} value={deviceLabel(summary.device_type)} />
        <SummaryMetric icon={Compass} label={__('Browser', 'cartlane')} value={browserLabel(summary.browser, summary.browser_version)} />
        <SummaryMetric icon={Route} label={__('Entry source', 'cartlane')} value={sourceLabel(summary.entry_source, summary.entry_medium)} />
        <SummaryMetric icon={ShoppingCart} label={__('Events', 'cartlane')} value={Number(summary.total_events || 0).toLocaleString()} />
      </dl>

      <div className="cartlane-analytics-session-pages">
        <PageCard label={__('Entry page', 'cartlane')} path={summary.entry_page} />
        <PageCard label={__('Exit page', 'cartlane')} path={summary.exit_page} />
      </div>

      {acquisition.available ? <AcquisitionDetails acquisition={acquisition} /> : null}
      <CartSnapshot cart={cart} />
      <ConversionPath path={path} currentEventId={currentEventId} />
    </section>
  );
}

function SummaryMetric({ icon: Icon, label, value }) {
  return (
    <div className="cartlane-analytics-session-summary__metric">
      <dt><Icon className="h-4 w-4" aria-hidden="true" />{label}</dt>
      <dd>{value || __('Unknown', 'cartlane')}</dd>
    </div>
  );
}

function PageCard({ label, path }) {
  return (
    <div>
      <span>{label}</span>
      <strong title={path || undefined}>{path || __('Not captured', 'cartlane')}</strong>
    </div>
  );
}

function AcquisitionDetails({ acquisition }) {
  const details = [
    acquisition.campaign ? [__('Campaign', 'cartlane'), acquisition.campaign] : null,
    acquisition.referrer_host ? [__('Referrer', 'cartlane'), acquisition.referrer_host] : null
  ].filter(Boolean);

  if (!details.length) return null;

  return (
    <dl className="cartlane-analytics-session-acquisition">
      {details.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function CartSnapshot({ cart }) {
  if (!cart?.available) {
    return (
      <div className="cartlane-analytics-session-subsection is-empty">
        <div className="cartlane-analytics-session-subsection__head">
          <strong>{__('Cart snapshot', 'cartlane')}</strong>
          <span>{__('No cart state captured', 'cartlane')}</span>
        </div>
      </div>
    );
  }

  const items = Array.isArray(cart.items) ? cart.items : [];

  return (
    <div className="cartlane-analytics-session-subsection">
      <div className="cartlane-analytics-session-subsection__head">
        <strong>{__('Cart snapshot', 'cartlane')}</strong>
        <span>{cartSummary(cart)}</span>
      </div>
      {items.length ? (
        <ul className="cartlane-analytics-session-cart-list">
          {items.map((item) => (
            <li key={cartItemKey(item)}>
              <span>
                <strong>{item.name || sprintf(
                  /* translators: %s: product ID. */
                  __('Product #%s', 'cartlane'),
                  item.product_id
                )}</strong>
                <small>{sprintf(
                  /* translators: %s: cart item quantity. */
                  __('Quantity %s', 'cartlane'),
                  item.quantity
                )}</small>
              </span>
              <em>{formatMoney(item.line_total, currencyConfig(item.currency || cart.currency))}</em>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="cartlane-analytics-session-cart-total">
        <span>{__('Captured', 'cartlane')} · <time dateTime={dateTimeValue(cart.captured_at)}>{formatDate(cart.captured_at)}</time></span>
        <strong>{formatMoney(cart.total, currencyConfig(cart.currency))}</strong>
      </div>
    </div>
  );
}

function cartItemKey(item) {
  return [
    item.key,
    item.cart_item_key,
    item.line_item_id,
    item.product_id,
    item.variation_id,
    item.name,
    item.quantity,
    item.line_total
  ].filter((part) => part !== null && part !== undefined && part !== '').join('-');
}

function ConversionPath({ path, currentEventId }) {
  if (!path.length) return null;

  return (
    <details className="cartlane-analytics-session-subsection cartlane-analytics-session-path-disclosure">
      <summary className="cartlane-analytics-session-subsection__head">
        <strong>{__('Full conversion path', 'cartlane')}</strong>
        <span>{pathLabel(path.length)}</span>
      </summary>
      <ol className="cartlane-analytics-session-path" aria-label={__('Session conversion path', 'cartlane')}>
        {path.map((step) => {
          const config = getEventConfig(step.event_type);
          const current = Boolean(step.is_current) || Number(step.id) === Number(currentEventId);
          return (
            <li key={step.id} className={cn(current && 'is-current', step.converted && 'is-converted')} aria-current={current ? 'step' : undefined}>
              <span className={cn('cartlane-analytics-session-path__marker', `is-${config.tone}`)} aria-hidden="true" />
              <span>
                <strong>{config.title}</strong>
                <small>{step.page_path || __('Page not captured', 'cartlane')}</small>
              </span>
              <time dateTime={dateTimeValue(step.created_at)}>{formatDate(step.created_at)}</time>
            </li>
          );
        })}
      </ol>
    </details>
  );
}

function deviceLabel(value) {
  return ({
    desktop: __('Desktop', 'cartlane'),
    mobile: __('Mobile', 'cartlane'),
    tablet: __('Tablet', 'cartlane'),
    bot: __('Automated client', 'cartlane')
  })[value] || __('Unknown', 'cartlane');
}

function browserLabel(browser, version) {
  if (!browser) return __('Unknown', 'cartlane');
  return version ? `${browser} ${version}` : browser;
}

function sourceLabel(source, medium) {
  if (!source) return __('Unknown', 'cartlane');
  const normalized = ({ direct: __('Direct', 'cartlane'), internal: __('Internal navigation', 'cartlane') })[source] || source;
  return medium && medium !== 'none' ? `${normalized} · ${medium}` : normalized;
}

function cartSummary(cart) {
  const count = Number(cart.item_count || 0);
  return sprintf(
    count === 1
      ? /* translators: %s is the formatted line-item count. */ __('%s item', 'cartlane')
      : /* translators: %s is the formatted line-item count. */ __('%s items', 'cartlane'),
    count
  );
}

function pathLabel(count) {
  return sprintf(
    count === 1
      ? /* translators: %s is the analytics journey step count. */ __('%s step', 'cartlane')
      : /* translators: %s is the analytics journey step count. */ __('%s steps', 'cartlane'),
    count
  );
}

function currencyConfig(code) {
  if (!code) return null;
  return { symbol: code, position: 'left_space', decimals: 2, decimalSeparator: '.', thousandSeparator: ',' };
}

function dateTimeValue(value) {
  return String(value || '').replace(' ', 'T');
}

export const sessionPanelInternals = {
  browserLabel,
  cartSummary,
  dateTimeValue,
  deviceLabel,
  pathLabel,
  sourceLabel
};
