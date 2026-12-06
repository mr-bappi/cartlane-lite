import { ConfirmDialog } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';

export function OrdersBulkActionDialog({ bulk }) {
  if (!bulk.confirmOpen) return null;
  const count = bulk.selectedCount;
  return (
    <ConfirmDialog
      open
      title={count === 1 ? __('Mark selected order completed?', 'cartlane') : __('Mark selected orders completed?', 'cartlane')}
      description={(
        <span className="cartlane-orders-action-dialog__copy">
          <span>{sprintf(__('Confirm fulfilment is finished for %d selected order(s).', 'cartlane'), count)}</span>
          {bulk.error ? <span className="cartlane-orders-action-dialog__error" role="alert">{bulk.error}</span> : null}
        </span>
      )}
      confirmLabel={__('Confirm completion', 'cartlane')}
      confirmVariant="primary"
      loading={bulk.isCompleting}
      onConfirm={bulk.confirmComplete}
      onOpenChange={(open) => {
        if (!bulk.isCompleting) bulk.setConfirmOpen(open);
      }}
    />
  );
}

export default OrdersBulkActionDialog;
