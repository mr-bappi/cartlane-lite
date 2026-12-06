import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Pencil, Plus, Sparkles, Trash2 } from 'lucide-react';
import { Badge, Button, CardHeader, FilterToolbar, SearchField, Select, Spinner, StatusBadge } from '../UI/index.jsx';
import { api } from '../../api/index.js';
import { __, sprintf } from "../../lib/i18n.js";
import { TEMPLATES } from "./config.js";
import { getConditionLabel, getTemplateLabel, scrollAdminContentToTop, toPlainPrice } from "./utils.js";
import { ActivationPrompt } from "../activation/ActivationPrompt.jsx";

export function OrderBumpsListPage({ onEdit, onNotify, onReturnToFunnel, returnToFunnelId = 0 }) {
  const qc = useQueryClient();
  const [deleting, setDeleting] = useState(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [templateFilter, setTemplateFilter] = useState('all');

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['bumps'],
    queryFn: api.getBumps,
    staleTime: 45_000,
    gcTime: 10 * 60_000
  });

  const { mutate: deleteBump, isPending: deletingNow } = useMutation({
    mutationFn: (id) => api.deleteBump(id),
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['bumps'] });
      setDeleting(null);
      onNotify?.({
        type: 'success',
        message: __("Order bump deleted successfully.", "cartlane")
      });
    },
    onError(err) {
      onNotify?.({
        type: 'error',
        message: err?.message || __("Failed to delete order bump.", "cartlane")
      });
    }
  });

  const bumps = useMemo(() => data?.items || [], [data?.items]);
  const limit = Number(data?.limit ?? 0);
  const activeCount = Number(data?.active_count || 0);
  const servingCount = useMemo(
    () => bumps.filter((bump) => Boolean(bump.status) && !bump.plan_blocked).length,
    [bumps]
  );
  const canCreate = Boolean(data?.can_create ?? true);
  const canActivate = Boolean(data?.can_activate ?? (limit === 0 ? true : activeCount < limit));
  const hasFilters = Boolean(query.trim() || statusFilter !== 'all' || templateFilter !== 'all');

  const visibleBumps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bumps.filter((bump) => {
      const matchesQuery = !q ?
        true :
        [
          bump.title,
          bump.product_name,
          bump.product_id ? `Product #${bump.product_id}` : ''
        ].
          filter(Boolean).
          join(' ').
          toLowerCase().
          includes(q);

      let matchesStatus = true;
      if (statusFilter === 'active') {
        matchesStatus = Boolean(bump.status);
      } else if (statusFilter === 'inactive') {
        matchesStatus = !bump.status;
      }

      const matchesTemplate = templateFilter === 'all' || String(bump.template || '') === templateFilter;

      return matchesQuery && matchesStatus && matchesTemplate;
    });
  }, [bumps, query, statusFilter, templateFilter]);

  function openEditor(bump) {
    scrollAdminContentToTop();
    onEdit(bump);
  }

  function resetFilters() {
    setQuery('');
    setStatusFilter('all');
    setTemplateFilter('all');
  }

  let addButtonTitle = '';
  if (canCreate && !canActivate && limit > 0) {
    addButtonTitle = sprintf(
      /* translators: %d is the active order bump limit. */
      __("Active bump limit reached (%d). You can still create an inactive draft.", "cartlane"),
      limit
    );
  }

  const librarySummary = !isLoading && !isError && bumps.length > 0 ? (
    <div className="cartlane-order-bumps-panel__summary cartlane-type-meta-xs">
      <span>
        {sprintf(
          /* translators: %d is the total number of order bumps. */
          __("%d bumps", "cartlane"),
          bumps.length
        )}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        {sprintf(
          /* translators: %d is the number of order bumps currently serving customers. */
          __("%d active", "cartlane"),
          servingCount
        )}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        {limit > 0 ? sprintf(
          /* translators: 1: used active order bump slots, 2: active order bump limit. */
          __("%1$d/%2$d slots", "cartlane"),
          Math.min(servingCount, limit),
          limit
        ) : __("Unlimited slots", "cartlane")}
      </span>
    </div>
  ) : null;

  let libraryContent;
  if (isLoading) {
    libraryContent = <div className="cartlane-order-bumps-loading"><Spinner /></div>;
  } else if (isError) {
    libraryContent = (
      <div className="cartlane-order-bumps-empty is-compact">
        <h3 className="cartlane-type-heading-sm">{__("Order bumps failed to load", "cartlane")}</h3>
        <p className="cartlane-type-body">{error?.message || __("Please retry the request.", "cartlane")}</p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => refetch()}
        >
          {__("Retry", "cartlane")}
        </Button>
      </div>
    );
  } else if (bumps.length === 0) {
    libraryContent = (
      <div className="cartlane-order-bumps-empty">
        <span className="cartlane-order-bumps-empty__icon" aria-hidden="true">
          <Sparkles className="h-5 w-5" />
        </span>
        <h3 className="cartlane-type-heading-sm">{__("No order bumps yet", "cartlane")}</h3>
        <p className="cartlane-type-body">{__("Create your first bump and start lifting average order value.", "cartlane")}</p>
        <Button
          type="button"
          size="lg"
          onClick={() => openEditor({})}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {__("Create first bump", "cartlane")}
        </Button>
      </div>
    );
  } else if (visibleBumps.length === 0) {
    libraryContent = (
      <div className="cartlane-order-bumps-empty is-compact">
        <h3 className="cartlane-type-heading-sm">{__("No matching bumps", "cartlane")}</h3>
        <p className="cartlane-type-body">{__("Try a different search or reset filters.", "cartlane")}</p>
        <Button
          type="button"
          variant="secondary"
          onClick={resetFilters}
        >
          {__("Reset filters", "cartlane")}
        </Button>
      </div>
    );
  } else {
    libraryContent = (
      <div className="cartlane-order-bumps-list">
        {visibleBumps.map((bump) => {
          const productName = bump.product_name
            ? `${bump.product_name} - ${toPlainPrice(bump.product_price_formatted)}`
            : sprintf(
              /* translators: %s is a WooCommerce product ID or fallback label. */
              __("Product #%s", "cartlane"),
              bump.product_id
            );

          return (
            <article key={bump.id} className="cartlane-order-bumps-row">
              <div className="cartlane-order-bumps-row__media">
                {bump.product_image ? (
                  <img src={bump.product_image} alt="" width={48} height={48} />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
              </div>
              <div className="cartlane-order-bumps-row__main">
                <h3 className="cartlane-order-bumps-row__title cartlane-type-button">
                  {bump.title || __("Untitled bump", "cartlane")}
                </h3>
                <p className="cartlane-order-bumps-row__meta cartlane-type-meta-xs">
                  <span>{productName}</span>
                  <span>{getTemplateLabel(bump.template)}</span>
                  <span>{getConditionLabel(bump.condition_type)}</span>
                </p>
              </div>
              <div className="cartlane-order-bumps-row__actions">
                <StatusBadge status={bump.plan_blocked ? 'plan_blocked' : (bump.status ? 'active' : 'inactive')} size="sm" />
                <button
                  type="button"
                  onClick={() => openEditor(bump)}
                  className="cartlane-order-bumps-icon-button"
                  aria-label={__("Edit bump", "cartlane")}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleting(bump.id)}
                  className="cartlane-order-bumps-icon-button is-danger"
                  aria-label={__("Delete bump", "cartlane")}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page">
      <header className="cartlane-order-bumps-hero">
        <div className="cartlane-order-bumps-hero__leading">
          {returnToFunnelId > 0 && onReturnToFunnel ? (
            <Button type="button" variant="ghost" size="sm" onClick={onReturnToFunnel}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {__("Back to funnel", "cartlane")}
            </Button>
          ) : null}
          <h1 className="cartlane-order-bumps-title cartlane-type-heading-lg">{__("Order Bumps", "cartlane")}</h1>
        </div>
        <Button
          type="button"
          onClick={() => openEditor({})}
          disabled={!canCreate}
          title={addButtonTitle}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {__("New bump", "cartlane")}
        </Button>
      </header>

      <ActivationPrompt
        actionLabel={__("Create order bump", "cartlane")}
        description={__("Choose one relevant product and publish your first checkout offer.", "cartlane")}
        icon="gift"
        onAction={() => openEditor({})}
        promptKey="order_bumps"
        show={!isLoading && !isError && activeCount === 0}
        title={__("Create your first checkout offer", "cartlane")}
      />

      <section className="cartlane-order-bumps-panel">
        <CardHeader
          className="cartlane-order-bumps-panel__header"
          title={__("Bump library", "cartlane")}
          meta={librarySummary}
          action={hasFilters ? (
            <Badge variant="neutral" rounded="full">
              {visibleBumps.length} {__("showing", "cartlane")}
            </Badge>
          ) : null}
        />

        <FilterToolbar
          className="cartlane-order-bumps-toolbar"
          search={(
            <SearchField
              value={query}
              onChange={setQuery}
              placeholder={__("Search title, product, or ID", "cartlane")}
              ariaLabel={__("Search order bumps", "cartlane")}
              clearable
            />
          )}
          filters={(
            <>
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                aria-label={__("Filter order bumps by status", "cartlane")}
                options={[
                  { value: 'all', label: __("All status", "cartlane") },
                  { value: 'active', label: __("Active", "cartlane") },
                  { value: 'inactive', label: __("Inactive", "cartlane") }
                ]}
              />
              <Select
                value={templateFilter}
                onChange={setTemplateFilter}
                aria-label={__("Filter order bumps by template", "cartlane")}
                options={[
                  { value: 'all', label: __("All templates", "cartlane") },
                  ...TEMPLATES.map((template) => ({ value: template.value, label: template.label }))
                ]}
              />
            </>
          )}
          action={hasFilters ? (
            <Button
              type="button"
              variant="secondary"
              className="cartlane-order-bumps-clear"
              onClick={resetFilters}
            >
              {__("Clear", "cartlane")}
            </Button>
          ) : null}
        />

        {libraryContent}
      </section>

      {!!deleting && (
        <div className="cartlane-order-bumps-modal" role="dialog" aria-modal="true" aria-labelledby="cartlane-delete-bump-title">
          <div className="cartlane-order-bumps-modal__card">
            <h3 id="cartlane-delete-bump-title" className="cartlane-type-heading-sm">{__("Delete this order bump?", "cartlane")}</h3>
            <p className="cartlane-type-body">{__("This action cannot be undone.", "cartlane")}</p>
            <div className="cartlane-order-bumps-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setDeleting(null)}>
                {__("Cancel", "cartlane")}
              </Button>
              <Button type="button" variant="danger" onClick={() => deleteBump(deleting)} loading={deletingNow}>
                {__("Delete", "cartlane")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
