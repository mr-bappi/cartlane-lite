import { ChevronLeft, ChevronRight, Eye, Filter, Trash2 } from 'lucide-react';
import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { RowActionsMenu, SearchField } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { RecentCartsTableSkeleton } from './AbandonedCartLoadingSkeleton.jsx';

export default function RecentCartsSection({
  carts,
  currencyCode,
  currencySymbol,
  deletingCart,
  embedded = false,
  workspaceHeaderTargetId = '',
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
  const [workspaceHeaderTarget, setWorkspaceHeaderTarget] = useState(null);
  let tableContent;

  useLayoutEffect(() => {
    if (!embedded || !workspaceHeaderTargetId) {
      setWorkspaceHeaderTarget(null);
      return;
    }

    setWorkspaceHeaderTarget(document.getElementById(workspaceHeaderTargetId));
  }, [embedded, workspaceHeaderTargetId]);

  if (isLoading) {
    return <RecentCartsTableSkeleton />;
  }

  if (carts.length === 0) {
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
                <tr key={cart.id} className="cartlane-ac-cart-row">
                  <td className="cartlane-ac-table__email cartlane-ac-cart-row__customer cartlane-type-body">
                    <span className="cartlane-ac-customer-cell">
                      <CustomerAvatar cart={cart} />
                      <button
                        type="button"
                        className="cartlane-ac-customer-email cartlane-ac-customer-email--action"
                        onClick={() => onView(cart)}
                      >
                        {cart.email}
                      </button>
                    </span>
                  </td>
                  <td className="cartlane-ac-cart-row__total cartlane-type-data-md">
                    <span className="cartlane-ac-cart-row__label cartlane-type-label">{__("Cart total", "cartlane")}</span>
                    <span>{formatMoney(cart.cart_total, cart.currency || currencyCode, currencySymbol)}</span>
                  </td>
                  <td className="cartlane-ac-cart-row__sequence cartlane-type-data-sm text-(--cartlane-ac-ink-4)">
                    <span className="cartlane-ac-cart-row__label cartlane-type-label">{__("Sequence", "cartlane")}</span>
                    <span>{cart.emails_sent}{__("/3", "cartlane")}</span>
                  </td>
                  <td className="cartlane-ac-cart-row__status"><StatusBadge status={cart.status} /></td>
                  <td className="cartlane-ac-cart-row__actions-cell">
                    <div className="cartlane-ac-table__actions">
                      <CartActionsMenu
                        cart={cart}
                        deleting={deletingCart}
                        onDelete={onDelete}
                        onView={onView}
                      />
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
          <div className="cartlane-ac-table-footer__pagination">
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

  const tableTools = (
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
  );

  return (
    <>
      {embedded && workspaceHeaderTarget ? createPortal(tableTools, workspaceHeaderTarget) : null}
      <section className={`cartlane-ac-card ${embedded ? 'cartlane-ac-card--embedded' : ''}`.trim()}>
        {!embedded ? (
          <div className="cartlane-ac-card__header">
            <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Recent carts", "cartlane")}</div>
            {tableTools}
          </div>
        ) : null}
        {tableContent}
      </section>
    </>
  );
}


function CartActionsMenu({ cart, deleting, onDelete, onView }) {
  const customerLabel = cart.email || __('cart', 'cartlane');

  return (
    <RowActionsMenu
      ariaLabel={sprintf(__('Actions for %s', 'cartlane'), customerLabel)}
      menuLabel={__('Cart actions', 'cartlane')}
      boundarySelector=".cartlane-ac-workspace"
      items={[
        {
          id: 'view',
          label: __('View details', 'cartlane'),
          icon: <Eye aria-hidden="true" />,
          onSelect: () => onView(cart),
        },
        {
          id: 'delete',
          label: __('Delete cart', 'cartlane'),
          icon: <Trash2 aria-hidden="true" />,
          tone: 'danger',
          separatorBefore: true,
          loading: deleting,
          onSelect: () => onDelete(cart),
        },
      ]}
    />
  );
}

function CustomerAvatar({ cart }) {
  const [imageAvailable, setImageAvailable] = useState(true);
  const initials = getCustomerInitials(cart.email);
  const avatarUrl = typeof cart.avatar_url === 'string' ? cart.avatar_url : '';
  const showImage = Boolean(avatarUrl && imageAvailable);

  const handleImageError = () => {
    setImageAvailable(false);
  };

  return (
    <span className={`cartlane-ac-customer-avatar ${showImage ? 'is-image' : 'is-fallback'}`} aria-hidden="true">
      {showImage ? (
        <img
          alt=""
          className="cartlane-ac-customer-avatar__image"
          loading="lazy"
          src={avatarUrl}
          onError={handleImageError}
        />
      ) : null}
      <span className="cartlane-ac-customer-avatar__fallback">{initials}</span>
    </span>
  );
}

function getCustomerInitials(email) {
  const localPart = String(email || '').split('@')[0] || '';
  const parts = localPart
    .replace(/[._-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) {
    return 'C';
  }

  const initials = parts.length > 1
    ? `${parts[0][0] || ''}${parts[1][0] || ''}`
    : parts[0].slice(0, 2);

  return initials.toUpperCase();
}
