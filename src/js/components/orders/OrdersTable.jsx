import { useEffect, useRef } from 'react';
import { Check, Eye, Minus } from 'lucide-react';
import { Button, DataTable } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import OrderStatusBadge from './OrderStatusBadge.jsx';
import {
  attentionReasonLabel,
  formatOrderDate,
  formatOrderMoney,
  formatRelativeOrderDate,
} from './ordersUtils.js';


function SelectionCheckbox({ checked, indeterminate = false, label, onChange }) {
  const inputRef = useRef(null);
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className="cartlane-orders-check">
      <input
        ref={inputRef}
        className="sr-only"
        type="checkbox"
        checked={checked}
        aria-label={label}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="cartlane-orders-check__box" aria-hidden="true">
        {indeterminate ? <Minus width={12} height={12} /> : checked ? <Check width={12} height={12} /> : null}
      </span>
    </label>
  );
}

function selectionColumn(selection) {
  return {
    key: 'selection',
    headerClassName: 'cartlane-orders-table__selection',
    cellClassName: 'cartlane-orders-table__selection',
    header: (
      <SelectionCheckbox
        checked={selection.allVisibleSelected}
        indeterminate={selection.someVisibleSelected && !selection.allVisibleSelected}
        label={__('Select all orders on this page', 'cartlane')}
        onChange={() => selection.onToggleAll?.()}
      />
    ),
    render: (order) => (
      <SelectionCheckbox
        checked={selection.selectedIds.includes(Number(order.id))}
        label={sprintf(__('Select order #%s', 'cartlane'), order.number)}
        onChange={() => selection.onToggleOrder?.(order.id)}
      />
    ),
  };
}

function OrderIdentity({ order, onOpen }) {
  return (
    <div className="cartlane-orders-order-cell">
      <button
        type="button"
        className="cartlane-orders-order-link cartlane-focus-ring"
        aria-label={sprintf(__('Open order #%s', 'cartlane'), order.number)}
        onClick={() => onOpen?.(order.id)}
      >
        #{order.number}
      </button>
      <span className="cartlane-orders-order-cell__meta cartlane-type-meta-xs">
        {sprintf(
          order.item_count === 1 ? __('%d item', 'cartlane') : __('%d items', 'cartlane'),
          order.item_count || 0
        )}
      </span>
    </div>
  );
}

function CustomerCell({ order }) {
  return (
    <div className="cartlane-orders-customer-cell">
      <span className="cartlane-orders-customer-cell__name cartlane-type-label">{order.customer_name || __('Guest', 'cartlane')}</span>
      {order.customer_email ? <span className="cartlane-type-meta-xs">{order.customer_email}</span> : null}
    </div>
  );
}

function PreviewOrderButton({ order, onOpen }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="cartlane-orders-preview-button"
      aria-label={sprintf(__('Preview order #%s', 'cartlane'), order.number)}
      onClick={() => onOpen?.(order.id)}
    >
      <Eye width={16} height={16} aria-hidden="true" />
    </Button>
  );
}
function defaultColumns(onOpen, selection) {
  return [
    selectionColumn(selection),
    {
      key: 'order',
      header: __('Order', 'cartlane'),
      render: (order) => <OrderIdentity order={order} onOpen={onOpen} />,
    },
    {
      key: 'customer',
      header: __('Customer', 'cartlane'),
      render: (order) => <CustomerCell order={order} />,
    },
    {
      key: 'payment',
      header: __('Payment', 'cartlane'),
      render: (order) => <span>{order.payment_title || order.payment_method || '—'}</span>,
    },
    {
      key: 'total',
      header: __('Total', 'cartlane'),
      cellClassName: 'cartlane-orders-table__total',
      render: (order) => <span>{formatOrderMoney(order.total, order.currency)}</span>,
    },
    {
      key: 'status',
      header: __('Status', 'cartlane'),
      render: (order) => <OrderStatusBadge status={order.status} label={order.status_label} />,
    },
    {
      key: 'date',
      header: __('Date', 'cartlane'),
      render: (order) => (
        <time dateTime={order.date_created || undefined} title={formatOrderDate(order.date_created)}>
          {formatRelativeOrderDate(order.date_created)}
        </time>
      ),
    },
    {
      key: 'action',
      header: <span className="sr-only">{__('Preview', 'cartlane')}</span>,
      cellClassName: 'cartlane-orders-table__action',
      render: (order) => <PreviewOrderButton order={order} onOpen={onOpen} />,
    },
  ];
}

function needsActionColumns(onOpen, selection) {
  return [
    selectionColumn(selection),
    { key: 'order', header: __('Order', 'cartlane'), render: (order) => <OrderIdentity order={order} onOpen={onOpen} /> },
    { key: 'customer', header: __('Customer', 'cartlane'), render: (order) => <CustomerCell order={order} /> },
    {
      key: 'reason',
      header: __('Reason', 'cartlane'),
      render: (order) => <span>{attentionReasonLabel(order.action_state?.attention_reason)}</span>,
    },
    {
      key: 'total',
      header: __('Total', 'cartlane'),
      cellClassName: 'cartlane-orders-table__total',
      render: (order) => <span>{formatOrderMoney(order.total, order.currency)}</span>,
    },
    {
      key: 'waiting',
      header: __('Waiting', 'cartlane'),
      render: (order) => (
        <time dateTime={order.date_created || undefined} title={formatOrderDate(order.date_created)}>
          {formatRelativeOrderDate(order.date_created)}
        </time>
      ),
    },
    {
      key: 'action',
      header: <span className="sr-only">{__('Preview', 'cartlane')}</span>,
      cellClassName: 'cartlane-orders-table__action',
      render: (order) => <PreviewOrderButton order={order} onOpen={onOpen} />,
    },
  ];
}

export function OrdersTable({ emptyState, onOpenOrder, rows = [], selection, view = 'all' }) {
  const safeSelection = selection || { selectedIds: [], allVisibleSelected: false, someVisibleSelected: false };
  const columns = view === 'needs_action' ? needsActionColumns(onOpenOrder, safeSelection) : defaultColumns(onOpenOrder, safeSelection);

  return (
    <DataTable
      className="cartlane-orders-table"
      tableClassName="cartlane-orders-table__table"
      columns={columns}
      rows={rows}
      getRowKey={(order) => order.id}
      emptyState={emptyState}
    />
  );
}

export default OrdersTable;
