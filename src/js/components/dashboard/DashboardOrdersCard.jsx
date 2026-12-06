import { Link } from 'react-router-dom';
import { __, sprintf } from '../../lib/i18n.js';
import { formatMoney } from './utils.js';
import { DashboardCardHeader } from './DashboardCardHeader.jsx';

export function DashboardOrdersCard({ summary }) {
  if (!summary || summary.status === 'unavailable') return null;

  const items = Array.isArray(summary.items) ? summary.items.slice(0, 3) : [];
  const routes = summary.routes || {};

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-orders-card">
      <DashboardCardHeader
        action={(
          <Link className="cartlane-dashboard-orders-card__view-all cartlane-focus-ring cartlane-type-label" to={routes.view_all || '/orders'}>
            {__('View all', 'cartlane')}
          </Link>
        )}
        icon="orders"
        title={__('Recent orders', 'cartlane')}
      />

      <div className="cartlane-dashboard-orders-card__body">
        {items.length > 0 ? items.map((order) => (
          <Link
            key={order.id}
            className="cartlane-dashboard-orders-card__row cartlane-focus-ring"
            to={order.route || `/orders?order=${order.id}`}
            aria-label={sprintf(__('Order #%s', 'cartlane'), order.number || order.id)}
          >
            <span className="cartlane-dashboard-orders-card__identity">
              <strong className="cartlane-type-button">#{order.number || order.id}</strong>
              <small className="cartlane-type-meta-xs">{order.customer_name || __('Guest customer', 'cartlane')}</small>
            </span>
            <span className={`cartlane-dashboard-orders-card__status ${orderStatusTone(order)} cartlane-type-label`}>{order.status_label || order.status || '—'}</span>
            <strong className="cartlane-dashboard-orders-card__total cartlane-type-button">{formatMoney(order.total)}</strong>
          </Link>
        )) : (
          <div className="cartlane-dashboard-orders-card__empty cartlane-type-body">
            {__('No recent orders to review.', 'cartlane')}
          </div>
        )}
      </div>
    </article>
  );
}

function orderStatusTone(order) {
  const status = String(order?.status || order?.status_label || '').toLowerCase().replace(/[\s_]+/g, '-');
  if (status.includes('completed')) return 'is-success';
  if (status.includes('processing')) return 'is-info';
  if (status.includes('failed') || status.includes('cancelled') || status.includes('refunded')) return 'is-danger';
  if (status.includes('on-hold') || status.includes('pending')) return 'is-warning';
  return 'is-neutral';
}

export default DashboardOrdersCard;
