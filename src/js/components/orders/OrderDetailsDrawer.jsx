import {
  Alert,
  Button,
  Skeleton,
  UIDialog,
  UIDialogDescription,
  UIDialogHeader,
  UIDialogTitle,
  UIDrawerContent,
  buttonVariants,
} from '../UI/index.jsx';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import OrderStatusBadge from './OrderStatusBadge.jsx';
import {
  formatOrderAddress,
  formatOrderDate,
  formatOrderMoney,
  orderActionLabel,
  paymentStateLabel,
} from './ordersUtils.js';
function DetailSection({ children, title, variant = '' }) {
  const className = `cartlane-orders-detail__section${variant ? ` is-${variant}` : ''}`;
  return (
    <section className={className}>
      <h3 className="cartlane-orders-detail__section-title cartlane-type-heading-sm">{title}</h3>
      {children}
    </section>
  );
}

function ContactRow({ icon: Icon, children }) {
  if (!children) return null;
  return (
    <div className="cartlane-orders-detail__contact-row cartlane-type-body">
      <Icon width={15} height={15} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function AddressBlock({ address }) {
  const lines = formatOrderAddress(address);
  if (!lines.length) {
    return <p className="cartlane-orders-detail__muted cartlane-type-meta-sm">{__('No shipping address available.', 'cartlane')}</p>;
  }
  return <address className="cartlane-orders-detail__address cartlane-type-body">{lines.map((line) => <span key={line}>{line}</span>)}</address>;
}
function OrderItems({ currency, items = [] }) {
  return (
    <ul className="cartlane-orders-detail__items">
      {items.map((item) => (
        <li className="cartlane-orders-detail__item" key={item.id || `${item.product_id}-${item.name}`}>
          <div className="cartlane-orders-detail__item-main">
            <strong className="cartlane-type-label">{item.name || __('Order item', 'cartlane')}</strong>
            {Array.isArray(item.meta) && item.meta.length ? (
              <div className="cartlane-orders-detail__item-meta cartlane-type-meta-xs">
                {item.meta.map((entry) => (
                  <span className="cartlane-orders-detail__item-option" key={`${entry.key}-${entry.value}`}>
                    <span>{entry.key}</span>
                    <strong>{entry.value}</strong>
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <span className="cartlane-orders-detail__item-qty cartlane-type-meta-sm">× {Number(item.quantity || 0)}</span>
          <strong className="cartlane-orders-detail__item-total cartlane-type-label">{formatOrderMoney(item.total, currency)}</strong>
        </li>
      ))}
    </ul>
  );
}

function OrderTotals({ currency, totals = {} }) {
  const rows = [
    [__('Subtotal', 'cartlane'), totals.subtotal],
    [__('Discount', 'cartlane'), totals.discount_total ? -Number(totals.discount_total) : 0],
    [__('Shipping', 'cartlane'), totals.shipping_total],
    [__('Tax', 'cartlane'), totals.tax_total],
  ];
  return (
    <dl className="cartlane-orders-detail__totals">
      {rows.map(([label, value]) => (
        <div className="cartlane-orders-detail__total-row" key={label}>
          <dt>{label}</dt>
          <dd>{formatOrderMoney(value, currency)}</dd>
        </div>
      ))}
      <div className="cartlane-orders-detail__total-row is-grand-total">
        <dt>{__('Total', 'cartlane')}</dt>
        <dd>{formatOrderMoney(totals.total, currency)}</dd>
      </div>
    </dl>
  );
}

function ActivityList({ activity = [] }) {
  if (!activity.length) {
    return <p className="cartlane-orders-detail__muted cartlane-type-meta-sm">{__('No recent order activity.', 'cartlane')}</p>;
  }
  return (
    <ol className="cartlane-orders-activity-timeline">
      {activity.map((note, index) => (
        <li className={`cartlane-orders-activity-timeline__item${index === 0 ? ' is-latest' : ''}`} key={note.id || `${note.date_created}-${note.content}`}>
          <span className="cartlane-orders-activity-timeline__marker" aria-hidden="true" />
          <div className="cartlane-orders-activity-timeline__content">
            <p className="cartlane-type-body">{note.content}</p>
            <time className="cartlane-type-meta-xs" dateTime={note.date_created || undefined}>{formatOrderDate(note.date_created)}</time>
          </div>
        </li>
      ))}
    </ol>
  );
}
function DrawerLoadingState() {
  return (
    <div className="cartlane-orders-detail__loading" aria-hidden="true">
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export function OrderDetailsDrawer({
  data,
  error,
  isError,
  isLoading,
  isMutating,
  onClose,
  onPrimaryAction,
  onRetry,
  open,
  orderId,
  primaryAction,
  successMessage,
}) {
  const orderNumber = data?.number || orderId || '';
  const primaryLabel = orderActionLabel(primaryAction?.key);
  const customer = data?.customer || {};
  const payment = data?.payment || {};

  return (
    <UIDialog open={open} onOpenChange={(nextOpen) => {
      if (!nextOpen && !isMutating) onClose();
    }}>
      <UIDrawerContent className="cartlane-orders-drawer">
        <UIDialogHeader className="cartlane-orders-drawer__header">
          <div className="cartlane-orders-drawer__title-row">
            <UIDialogTitle>{`Order #${orderNumber}`}</UIDialogTitle>
            {data ? <OrderStatusBadge status={data.status} label={data.status_label} /> : null}
          </div>
          <UIDialogDescription className="screen-reader-text">{__('Order details', 'cartlane')}</UIDialogDescription>
          {data?.date_created ? <time className="cartlane-orders-drawer__date cartlane-type-meta-xs" dateTime={data.date_created}>{formatOrderDate(data.date_created)}</time> : null}
        </UIDialogHeader>

        <div className="cartlane-orders-drawer__body cartlane-scrollbar">
          {successMessage ? <Alert type="success" compact>{successMessage}</Alert> : null}
          {isLoading ? <DrawerLoadingState /> : null}
          {isError ? (
            <div className="cartlane-orders-detail__error-state">
              <Alert type="error">{error?.message || __('Order details could not be loaded.', 'cartlane')}</Alert>
              <Button variant="outline" size="sm" onClick={() => onRetry()}>{__('Try again', 'cartlane')}</Button>
            </div>
          ) : null}
          {data && !isError ? (
            <div className="cartlane-orders-detail">
              <DetailSection title={__('Customer', 'cartlane')}>
                <div className="cartlane-orders-detail__customer">
                  <strong className="cartlane-type-label">{customer.name || data.customer_name || __('Guest customer', 'cartlane')}</strong>
                  <ContactRow icon={Mail}>{customer.email || data.customer_email}</ContactRow>
                  <ContactRow icon={Phone}>{customer.phone}</ContactRow>
                </div>
              </DetailSection>

              <DetailSection title={__('Shipping', 'cartlane')}>
                <div className="cartlane-orders-detail__location">
                  <MapPin width={15} height={15} aria-hidden="true" />
                  <AddressBlock address={data.shipping} />
                </div>
              </DetailSection>

              <DetailSection title={__('Items', 'cartlane')}>
                <OrderItems currency={data.currency} items={data.items} />
              </DetailSection>

              <DetailSection title={__('Order total', 'cartlane')}>
                <OrderTotals currency={data.currency} totals={data.totals} />
              </DetailSection>
              <DetailSection title={__('Payment', 'cartlane')}>
                <div className="cartlane-orders-detail__payment">
                  <div>
                    <span className="cartlane-type-meta-xs">{__('Method', 'cartlane')}</span>
                    <strong className="cartlane-type-label">{payment.title || data.payment_title || __('Payment method unavailable', 'cartlane')}</strong>
                  </div>
                  <div>
                    <span className="cartlane-type-meta-xs">{__('State', 'cartlane')}</span>
                    <strong className="cartlane-type-label">{paymentStateLabel(data.action_state?.payment_state)}</strong>
                  </div>
                  {payment.date_paid ? (
                    <div>
                      <span className="cartlane-type-meta-xs">{__('Paid', 'cartlane')}</span>
                      <strong className="cartlane-type-label">{formatOrderDate(payment.date_paid)}</strong>
                    </div>
                  ) : null}
                </div>
              </DetailSection>

              <DetailSection title={__('Activity', 'cartlane')} variant="activity">
                <ActivityList activity={data.activity} />
              </DetailSection>
            </div>
          ) : null}
        </div>
        <footer className="cartlane-orders-drawer__footer">
          {data?.edit_url ? (
            <a
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
              href={data.edit_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {__('Open in WooCommerce', 'cartlane')}
              <ExternalLink width={14} height={14} aria-hidden="true" />
            </a>
          ) : <span />}
          {data && primaryLabel ? (
            <Button
              variant="primary"
              size="sm"
              disabled={isMutating}
              onClick={onPrimaryAction}
            >
              {primaryLabel}
            </Button>
          ) : null}
        </footer>
      </UIDrawerContent>
    </UIDialog>
  );
}
