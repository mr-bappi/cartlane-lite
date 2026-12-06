import { CircleAlert, Inbox, SearchX } from 'lucide-react';
import { Alert, Button, EmptyState, PageHeader, PageShell } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { buildPaymentOptions } from './ordersUtils.js';
import { OrderActionDialog } from './OrderActionDialog.jsx';
import { OrdersBulkActionDialog } from './OrdersBulkActionDialog.jsx';
import { OrdersBulkActions } from './OrdersBulkActions.jsx';
import { OrderDetailsDrawer } from './OrderDetailsDrawer.jsx';
import { OrdersFilters } from './OrdersFilters.jsx';
import { OrdersSkeleton } from './OrdersSkeletons.jsx';
import { OrdersStatusNav } from './OrdersStatusNav.jsx';
import { OrdersTable } from './OrdersTable.jsx';
import { useOrderDetailController } from './useOrderDetailController.js';
import { useOrdersBulkActions } from './useOrdersBulkActions.js';
import { useOrdersController } from './useOrdersController.js';

function emptyStateFor({ counts, hasAdvancedFilters, hasSearch, view }) {
  if (view === 'needs_action') {
    return {
      icon: <Inbox width={20} height={20} aria-hidden="true" />,
      title: __('No orders need attention', 'cartlane'),
      description: __('Manual-payment and on-hold review queues are clear.', 'cartlane'),
    };
  }

  if (view === 'all' && !hasAdvancedFilters && !hasSearch && Number(counts?.all || 0) === 0) {
    return {
      icon: <Inbox width={20} height={20} aria-hidden="true" />,
      title: __('No orders yet', 'cartlane'),
      description: __('New WooCommerce orders will appear here automatically.', 'cartlane'),
    };
  }

  return {
    icon: <SearchX width={20} height={20} aria-hidden="true" />,
    title: __('No orders match your filters', 'cartlane'),
    description: __('Adjust the current search or filters to widen the queue.', 'cartlane'),
  };
}

function OrdersPagination({ page, total, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + 4);
  const pages = [];
  for (let current = start; current <= end; current += 1) pages.push(current);
  return (
    <div className="cartlane-orders-pagination" aria-label={__('Orders pagination', 'cartlane')}>
      <span className="cartlane-orders-pagination__summary cartlane-type-meta-sm">
        {sprintf(__('%d orders', 'cartlane'), total)}
      </span>
      <div className="cartlane-orders-pagination__controls">
        <Button
          variant="outline"
          size="sm"
          aria-label={__('Previous page', 'cartlane')}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          {__('Previous', 'cartlane')}
        </Button>
        {pages.map((pageNumber) => (
          <Button
            key={pageNumber}
            variant={pageNumber === page ? 'secondary' : 'ghost'}
            size="sm"
            aria-current={pageNumber === page ? 'page' : undefined}
            aria-label={sprintf(__('Page %d', 'cartlane'), pageNumber)}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </Button>
        ))}
        <Button
          variant="outline"
          size="sm"
          aria-label={__('Next page', 'cartlane')}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          {__('Next', 'cartlane')}
        </Button>
      </div>
    </div>
  );
}

export function OrdersWorkspace() {
  const state = useOrdersController();
  const detail = useOrderDetailController();
  const data = state.data;
  const counts = data?.counts || {};
  const items = data?.items || [];
  const bulk = useOrdersBulkActions(items);
  const empty = emptyStateFor(state);
  const paymentOptions = buildPaymentOptions(items);
  const initialLoading = state.isLoading && !data;
  const criticalError = state.isError && !data;
  return (
    <PageShell className="cartlane-orders-page">
      <PageHeader
        title={__('Orders', 'cartlane')}
        description={__('Review and manage store orders without leaving CartLane.', 'cartlane')}
      />

      {initialLoading ? <OrdersSkeleton /> : null}

      {criticalError ? (
        <section className="cartlane-orders-error-state" role="alert">
          <CircleAlert width={22} height={22} aria-hidden="true" />
          <div>
            <h2 className="cartlane-type-heading-sm">{__('Orders could not be loaded', 'cartlane')}</h2>
            <p className="cartlane-type-body">{state.error?.message || __('WooCommerce order data is temporarily unavailable.', 'cartlane')}</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => state.refetch()}>{__('Try again', 'cartlane')}</Button>
        </section>
      ) : null}

      {!initialLoading && !criticalError ? (
        <section className="cartlane-orders-workspace" aria-busy={state.isFetching}>
          <OrdersStatusNav counts={counts} value={state.view} onChange={state.setView} />

          <OrdersFilters
            filters={state.filters}
            hasActiveFilters={state.hasAdvancedFilters}
            onApply={state.applyFilters}
            onReset={state.resetFilters}
            onSearchChange={state.setSearchInput}
            paymentOptions={paymentOptions}
            searchValue={state.searchInput}
            view={state.view}
          />
          <OrdersBulkActions bulk={bulk} />

          {state.isError && data ? (
            <Alert type="error" compact>
              {state.error?.message || __('The order queue could not be refreshed. Existing rows are still shown.', 'cartlane')}
            </Alert>
          ) : null}

          <OrdersTable
            rows={items}
            view={state.view}
            onOpenOrder={state.openOrder}
            selection={{
              selectedIds: bulk.selectedIds,
              allVisibleSelected: bulk.allVisibleSelected,
              someVisibleSelected: bulk.someVisibleSelected,
              onToggleOrder: bulk.toggleOrder,
              onToggleAll: bulk.toggleAll,
            }}
            emptyState={(
              <EmptyState
                icon={empty.icon}
                title={empty.title}
                description={empty.description}
                action={state.hasAdvancedFilters ? (
                  <Button variant="outline" size="sm" onClick={state.resetFilters}>
                    {__('Reset filters', 'cartlane')}
                  </Button>
                ) : null}
              />
            )}
          />

          <OrdersPagination
            page={Number(data?.page || state.page || 1)}
            total={Number(data?.total || 0)}
            totalPages={Number(data?.total_pages || 0)}
            onPageChange={state.setPage}
          />
        </section>
      ) : null}

      <OrderDetailsDrawer
        data={detail.data}
        error={detail.error}
        isError={detail.isError}
        isLoading={detail.isLoading}
        isMutating={detail.isMutating}
        onClose={detail.closeDrawer}
        onPrimaryAction={detail.requestPrimaryAction}
        onRetry={detail.refetch}
        open={detail.open}
        orderId={detail.orderId}
        primaryAction={detail.primaryAction}
        successMessage={detail.successMessage}
      />

      <OrdersBulkActionDialog bulk={bulk} />

      <OrderActionDialog
        action={detail.requestedAction}
        error={detail.actionError}
        loading={detail.isMutating}
        onConfirm={detail.confirmAction}
        onOpenChange={(open) => {
          if (!open && !detail.isMutating) detail.setRequestedAction(null);
        }}
        order={detail.data}
      />
    </PageShell>
  );
}

export default OrdersWorkspace;
