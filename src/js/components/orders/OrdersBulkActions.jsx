import { Download, X } from 'lucide-react';
import { Button } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';

export function OrdersBulkActions({ bulk }) {
  if (!bulk.selectedCount) return null;
  const disabledReason = !bulk.canComplete
    ? __('Mark completed is available only when every selected order is eligible.', 'cartlane')
    : '';

  return (
    <div className="cartlane-orders-bulk-bar" role="region" aria-label={__('Bulk order actions', 'cartlane')}>
      <div className="cartlane-orders-bulk-bar__summary">
        <strong className="cartlane-type-label">
          {sprintf(__('%d selected', 'cartlane'), bulk.selectedCount)}
        </strong>
        {disabledReason ? <span className="cartlane-type-meta-xs">{disabledReason}</span> : null}
      </div>
      <div className="cartlane-orders-bulk-bar__actions">
        <Button variant="outline" size="sm" onClick={bulk.exportSelected}>
          <Download width={14} height={14} aria-hidden="true" />
          {__('Export selected', 'cartlane')}
        </Button>
        <Button
          variant="primary"
          size="sm"
          disabled={!bulk.canComplete || bulk.isCompleting}
          title={disabledReason}
          onClick={bulk.requestComplete}
        >
          {__('Mark completed', 'cartlane')}
        </Button>
        <Button variant="ghost" size="sm" aria-label={__('Clear selection', 'cartlane')} onClick={bulk.clearSelection}>
          <X width={14} height={14} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

export default OrdersBulkActions;
