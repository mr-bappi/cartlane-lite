import { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Button, FilterToolbar, Input, SearchField, Select } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';

const EMPTY_FILTERS = {
  status: '',
  payment_method: '',
  date_from: '',
  date_to: '',
  min_total: '',
  max_total: '',
};

const STATUS_OPTIONS = [
  { value: '', label: __('Any status', 'cartlane') },
  { value: 'pending', label: __('Pending payment', 'cartlane') },
  { value: 'on-hold', label: __('On hold', 'cartlane') },
  { value: 'processing', label: __('Processing', 'cartlane') },
  { value: 'completed', label: __('Completed', 'cartlane') },
  { value: 'cancelled', label: __('Cancelled', 'cartlane') },
  { value: 'refunded', label: __('Refunded', 'cartlane') },
  { value: 'failed', label: __('Failed', 'cartlane') },
];

export function OrdersFilters({ filters = EMPTY_FILTERS, hasActiveFilters = false, onApply, onReset, onSearchChange, paymentOptions = [], searchValue = '', view = 'all' }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => ({ ...EMPTY_FILTERS, ...filters }));
  const rootRef = useRef(null);
  const activeCount = Object.values(filters || {}).filter((value) => String(value || '').trim()).length;

  useEffect(() => {
    if (open) setDraft({ ...EMPTY_FILTERS, ...filters });
  }, [filters, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      rootRef.current?.querySelector('[aria-controls="cartlane-orders-filter-popover"]')?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const updateDraft = (key, value) => setDraft((current) => ({ ...current, [key]: value }));
  const methods = [{ value: '', label: __('Any payment method', 'cartlane') }, ...paymentOptions];
  const triggerLabel = activeCount
    ? sprintf(__('Filters, %d active filters', 'cartlane'), activeCount)
    : __('Filters', 'cartlane');

  return (
    <div className="cartlane-orders-filters" ref={rootRef}>
      <FilterToolbar
        search={<SearchField ariaLabel={__('Search orders', 'cartlane')} clearable onChange={onSearchChange} placeholder={__('Search by order, customer, or email…', 'cartlane')} value={searchValue} />}
        action={(
          <Button
            variant={hasActiveFilters || open ? 'secondary' : 'outline'}
            size="sm"
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-controls="cartlane-orders-filter-popover"
            aria-label={triggerLabel}
            onClick={() => setOpen((current) => !current)}
          >
            <SlidersHorizontal width={15} height={15} aria-hidden="true" />
            {__('Filters', 'cartlane')}
            {activeCount ? <span className="cartlane-orders-filter-count" aria-hidden="true">{activeCount}</span> : null}
          </Button>
        )}
      />

      {open ? (
        <div id="cartlane-orders-filter-popover" className="cartlane-orders-filter-popover" role="dialog" aria-label={__('Order filters', 'cartlane')}>
          <div className="cartlane-orders-filter-popover__grid">
            <Select label={__('Order status', 'cartlane')} value={draft.status} onChange={(value) => updateDraft('status', value)} options={STATUS_OPTIONS} disabled={view !== 'all'} />
            <Select label={__('Payment method', 'cartlane')} value={draft.payment_method} onChange={(value) => updateDraft('payment_method', value)} options={methods} />
            <Input label={__('Date from', 'cartlane')} type="date" value={draft.date_from} onChange={(value) => updateDraft('date_from', value)} />
            <Input label={__('Date to', 'cartlane')} type="date" value={draft.date_to} onChange={(value) => updateDraft('date_to', value)} />
            <Input label={__('Minimum total', 'cartlane')} type="number" min="0" value={draft.min_total} onChange={(value) => updateDraft('min_total', value)} />
            <Input label={__('Maximum total', 'cartlane')} type="number" min="0" value={draft.max_total} onChange={(value) => updateDraft('max_total', value)} />
          </div>
          <div className="cartlane-orders-filter-popover__actions">
            <Button variant="ghost" size="sm" onClick={() => { setDraft(EMPTY_FILTERS); onReset?.(); setOpen(false); }}>{__('Reset filters', 'cartlane')}</Button>
            <Button variant="primary" size="sm" onClick={() => { onApply?.(draft); setOpen(false); }}>{__('Apply filters', 'cartlane')}</Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default OrdersFilters;
