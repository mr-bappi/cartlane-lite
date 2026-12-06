import { ConfirmDialog } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { formatOrderMoney } from './ordersUtils.js';

function dialogContent(actionKey, order) {
  const orderNumber = order?.number || order?.id || '';
  const total = formatOrderMoney(order?.total, order?.currency);

  if (actionKey === 'confirm_payment') {
    return {
      title: __('Confirm received payment?', 'cartlane'),
      description: sprintf(
        __('Confirm that you have received %1$s for order #%2$s. WooCommerce will record the payment and choose the correct paid status.', 'cartlane'),
        total,
        orderNumber
      ),
      confirmLabel: __('Confirm received payment', 'cartlane'),
    };
  }

  if (actionKey === 'mark_completed') {
    return {
      title: __('Mark order completed?', 'cartlane'),
    description: sprintf(
      __('Mark order #%s completed only after fulfilment is finished.', 'cartlane'),
      orderNumber
    ),
      confirmLabel: __('Mark completed', 'cartlane'),
    };
  }

  return null;
}

export function OrderActionDialog({
  action,
  error,
  loading,
  onConfirm,
  onOpenChange,
  order,
}) {
  const actionKey = String(action?.key || '');
  if (!actionKey) return null;
  const content = dialogContent(actionKey, order);
  if (!content) return null;

  return (
    <ConfirmDialog
      open
      title={content.title}
      description={(
        <span className="cartlane-orders-action-dialog__copy">
          <span>{content.description}</span>
          {error ? <span className="cartlane-orders-action-dialog__error" role="alert">{error}</span> : null}
        </span>
      )}
      confirmLabel={content.confirmLabel}
      confirmVariant="primary"
      loading={loading}
      onConfirm={onConfirm}
      onOpenChange={onOpenChange}
    />
  );
}
