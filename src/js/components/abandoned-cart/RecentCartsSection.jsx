import { ChevronLeft, ChevronRight, Eye, Filter, Trash2 } from 'lucide-react';
import { SearchField, Spinner } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';

export default function RecentCartsSection({
  carts,
  currencyCode,
  currencySymbol,
  deletingCart,
  isLoading,
  page,
  pagination,
  searchTerm,
  selectedCartId,
  statusFilter,
  StatusBadge,
  formatMoney,
  onDelete,
  onPageChange,
  onSearchChange,
  onStatusFilterChange,
  onView
}) {
  const totalPages = Math.max(1, pagination.total_pages || 1);
  let tableContent;

  if (isLoading) {
    tableContent = (
      <div className="cartlane-ac-empty">
        <Spinner />
      </div>
    );
  } else if (carts.length === 0) {
    tableContent = <p className="cartlane-ac-empty cartlane-type-meta-sm">{__("No abandoned carts captured yet.", "cartlane")}</p>;
  } else {
    tableContent = (
      <>
        <div className="cartlane-ac-table-wrap">
          <table className="cartlane-ac-table">
            <thead>
              <tr>
                {[__("Customer", "cartlane"), __("Cart total", "cartlane"), __("Sequence", "cartlane"), __("Status", "cartlane"), __("Actions", "cartlane")].map((heading) => (
                  <th key={heading} className="cartlane-type-label">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {carts.map((cart) => (
                <tr key={cart.id}>
                  <td className="cartlane-ac-table__email cartlane-type-body">{cart.email}</td>
                  <td className="cartlane-type-data-md">{formatMoney(cart.cart_total, cart.currency || currencyCode, currencySymbol)}</td>
                  <td className="cartlane-type-data-sm text-(--cartlane-ac-ink-4)">{cart.emails_sent}{__("/3", "cartlane")}</td>
                  <td><StatusBadge status={cart.status} /></td>
                  <td>
                    <div className="cartlane-ac-table__actions">
                      <button
                        type="button"
                        className="cartlane-ac-icon-button cartlane-ac-icon-button--ghost"
                        onClick={() => onView(cart)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span className="sr-only">{__("View cart details", "cartlane")}</span>
                      </button>
                      <button
                        type="button"
                        className="cartlane-ac-icon-button cartlane-ac-icon-button--danger"
                        disabled={deletingCart && selectedCartId === cart.id}
                        onClick={() => onDelete(cart)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span className="sr-only">{__("Delete abandoned cart", "cartlane")}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="cartlane-ac-table-footer">
          <p className="cartlane-type-meta-sm text-(--cartlane-ac-ink-3)">
            {__("Showing", "cartlane")} {carts.length} {__("of", "cartlane")} {pagination.total || carts.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button"
              disabled={page <= 1 || isLoading}
              onClick={() => onPageChange(Math.max(1, page - 1))}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              {__("Prev", "cartlane")}
            </button>
            <span className="cartlane-type-data-sm min-w-[82px] text-center text-(--cartlane-ac-ink-3)">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button"
              disabled={page >= totalPages || isLoading}
              onClick={() => onPageChange(page + 1)}
            >
              {__("Next", "cartlane")}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <section className="cartlane-ac-card">
      <div className="cartlane-ac-card__header">
        <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Recent carts", "cartlane")}</div>
        <div className="cartlane-ac-table-tools" role="search">
          <div className="cartlane-ac-table-tools__search">
            <SearchField
              size="sm"
              value={searchTerm}
              ariaLabel={__("Search abandoned carts", "cartlane")}
              onChange={onSearchChange}
              placeholder={__("Email, phone, source", "cartlane")}
              clearable
            />
          </div>
          <div className="cartlane-ac-table-tools__select">
            <Filter className="cartlane-ac-filter-icon h-3.5 w-3.5" aria-hidden="true" />
            <select
              aria-label={__("Filter carts by status", "cartlane")}
              className="cartlane-ac-field cartlane-ac-field--select cartlane-type-body"
              value={statusFilter}
              onChange={(event) => onStatusFilterChange(event.target.value)}
            >
              <option value="all">{__("All", "cartlane")}</option>
              <option value="active">{__("Active", "cartlane")}</option>
              <option value="abandoned">{__("Abandoned", "cartlane")}</option>
              <option value="recovered">{__("Recovered", "cartlane")}</option>
              <option value="unsubscribed">{__("Unsubscribed", "cartlane")}</option>
            </select>
            <span className="cartlane-ac-select-caret" aria-hidden="true" />
          </div>
        </div>
      </div>
      {tableContent}
    </section>
  );
}
