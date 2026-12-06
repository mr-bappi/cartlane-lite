import {
  Eye,
  MoreHorizontal,
  Trash2,
  PackagePlus,
  Plus,
  RefreshCw,
  ShoppingCart,
} from 'lucide-react';
import { Alert, Badge, Button, CardHeader, EmptyState, FilterToolbar, SearchField, Select, Spinner } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';

const STATUS_OPTIONS = [
  { value: '', label: __('All statuses', 'cartlane') },
  { value: 'active', label: __('Active', 'cartlane') },
  { value: 'draft', label: __('Draft', 'cartlane') },
  { value: 'archived', label: __('Archived', 'cartlane') },
];

const PLACEMENT_OPTIONS = [
  { value: '', label: __('All placements', 'cartlane') },
  { value: 'side_cart', label: __('Side Cart', 'cartlane') },
  { value: 'product_page', label: __('Product Page', 'cartlane') },
  { value: 'checkout', label: __('Checkout', 'cartlane') },
  { value: 'post_purchase', label: __('Post-purchase', 'cartlane') },
];

const STATUS_VARIANTS = {
  active: 'success',
  draft: 'warning',
  archived: 'neutral',
};

const STATUS_LABELS = {
  active: __('Active', 'cartlane'),
  draft: __('Draft', 'cartlane'),
  archived: __('Archived', 'cartlane'),
};

const PLACEMENT_LABELS = {
  side_cart: __('Side Cart', 'cartlane'),
  product_page: __('Product Page', 'cartlane'),
  checkout: __('Checkout', 'cartlane'),
  post_purchase: __('Post-purchase', 'cartlane'),
};


const PLAN_BLOCKED_REASON_LABELS = {
  quota: __('Free active quota is already used by a higher-priority campaign.', 'cartlane'),
  placement: __('This placement requires CartLane Pro.', 'cartlane'),
  recommendation_type: __('This recommendation strategy requires CartLane Pro.', 'cartlane'),
  source_type: __('Automatic recommendation sources require CartLane Pro.', 'cartlane'),
  template: __('This Smart Offer template requires CartLane Pro.', 'cartlane'),
  schedule: __('Scheduled Smart Offers require CartLane Pro.', 'cartlane'),
  products: __('Add at least one product to make this campaign eligible in CartLane Free.', 'cartlane'),
  targeting: __('This campaign uses advanced targeting that requires CartLane Pro.', 'cartlane'),
};

function planBlockedReasonLabel(reason) {
  return PLAN_BLOCKED_REASON_LABELS[reason] || __('This active campaign cannot execute under the current plan.', 'cartlane');
}
const TYPE_LABELS = {
  cart_recommendation: __('Cart recommendation', 'cartlane'),
  frequently_bought_together: __('Frequently bought together', 'cartlane'),
  checkout_addon: __('Checkout add-on', 'cartlane'),
  manual_bundle: __('Manual bundle', 'cartlane'),
  recently_viewed: __('Recently viewed', 'cartlane'),
};

function CampaignStatus({ status, planBlocked }) {
  if (planBlocked) {
    return <Badge variant="warning">{__('Plan limited', 'cartlane')}</Badge>;
  }

  return (
    <Badge variant={STATUS_VARIANTS[status] || 'neutral'}>
      {STATUS_LABELS[status] || status || __('Draft', 'cartlane')}
    </Badge>
  );
}

function CampaignMetric({ label, value }) {
  return (
    <div className="cartlane-recommendations-row__metric">
      <span className="cartlane-type-label">{label}</span>
      <strong className="cartlane-type-number tabular-nums">{value}</strong>
    </div>
  );
}

function CampaignRow({ campaign, onDeleteCampaign, onEditCampaign }) {
  const productCount = Array.isArray(campaign.productIds) ? campaign.productIds.length : 0;
  const placement = PLACEMENT_LABELS[campaign.placement] || campaign.placement || __('Side Cart', 'cartlane');
  const recommendationType = TYPE_LABELS[campaign.recommendationType] || campaign.recommendationType || __('Cart recommendation', 'cartlane');

  return (
    <article className="cartlane-recommendations-row">
      <div className="cartlane-recommendations-row__main">
        <span className="cartlane-recommendations-row__icon" aria-hidden="true">
          <ShoppingCart />
        </span>
        <div className="cartlane-recommendations-row__copy">
          <div className="cartlane-recommendations-row__title-line">
            <h3 className="cartlane-type-heading-sm">{campaign.title || __('Untitled smart offer', 'cartlane')}</h3>
            <CampaignStatus status={campaign.status} planBlocked={campaign.planBlocked} />
          </div>
          <p className="cartlane-type-meta-xs">
            {sprintf(
              /* translators: 1: recommendation type, 2: placement label. */
              __('%1$s for %2$s', 'cartlane'),
              recommendationType,
              placement
            )}
          </p>
          {campaign.planBlocked ? (
            <p className="cartlane-recommendations-row__blocked-reason cartlane-type-meta-xs">
              {planBlockedReasonLabel(campaign.planBlockedReason)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="cartlane-recommendations-row__actions">
        <div className="cartlane-recommendations-row__metrics">
          <CampaignMetric label={__('Products', 'cartlane')} value={String(productCount)} />
          <CampaignMetric label={__('Priority', 'cartlane')} value={String(campaign.priority ?? 0)} />
        </div>
        <div className="cartlane-recommendations-row__button-group">
        <Button
          className="cartlane-recommendations-row__open-button"
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => onEditCampaign(campaign)}
        >
          <span className="cartlane-recommendations-row__open-icon" aria-hidden="true">
            <MoreHorizontal className="h-4 w-4" />
          </span>
          {campaign.planBlocked ? <Eye className="h-4 w-4" aria-hidden="true" /> : null}
          <span>{campaign.planBlocked ? __('Details', 'cartlane') : __('Open', 'cartlane')}</span>
        </Button>
        <Button type="button" variant="secondary" size="sm" onClick={() => onDeleteCampaign(campaign)} aria-label={__('Delete Smart Offer', 'cartlane')}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </Button>
        </div>
      </div>
    </article>
  );
}

export function SmartOffersLibrary({
  access,
  error,
  items,
  isLoading,
  isRefetching,
  onCreateCampaign,
  onDeleteCampaign,
  onEditCampaign,
  onRefresh,
  placementFilter,
  search,
  setPlacementFilter,
  setSearch,
  setStatusFilter,
  stats,
  statusFilter,
}) {
  const hasItems = items.length > 0;
  const hasFilters = Boolean(search || statusFilter || placementFilter);

  return (
    <section className="cartlane-recommendations-library" aria-label={__('Smart Offers library', 'cartlane')}>
      <div className="cartlane-recommendations-library__header">
        <CardHeader
          className="cartlane-recommendations-library__title-row"
          divider={false}
          title={__('Campaign library', 'cartlane')}
          action={(
            <Badge variant="neutral">
              {sprintf(
                /* translators: %d is the number of Smart Offers campaigns. */
                __('%d total', 'cartlane'),
                stats.total
              )}
            </Badge>
          )}
        />

        <FilterToolbar
          className="cartlane-recommendations-tools"
          search={(
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder={__('Search Smart Offers', 'cartlane')}
              ariaLabel={__('Search Smart Offers campaigns', 'cartlane')}
              clearable
            />
          )}
          filters={(
            <>
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                options={STATUS_OPTIONS}
                aria-label={__('Filter Smart Offers by status', 'cartlane')}
              />
              <Select
                value={placementFilter}
                onChange={setPlacementFilter}
                options={PLACEMENT_OPTIONS.map((option) => ({ ...option, disabled: Boolean(option.value && option.value !== 'side_cart' && !access?.capabilities?.multiple_placements) }))}
                aria-label={__('Filter Smart Offers by placement', 'cartlane')}
              />
            </>
          )}
          action={(
            <Button
              className="cartlane-recommendations-refresh-button"
              type="button"
              variant="secondary"
              onClick={onRefresh}
              disabled={isLoading || isRefetching}
              aria-busy={isRefetching}
            >
              <RefreshCw className={isRefetching ? 'h-4 w-4 is-refreshing' : 'h-4 w-4'} aria-hidden="true" />
              {__('Refresh', 'cartlane')}
            </Button>
          )}
        />
      </div>

      <div className="cartlane-recommendations-summary-strip">
        <span className="cartlane-recommendations-status-dot" aria-hidden="true" />
        <span className="cartlane-type-meta-xs">
          {sprintf(
            /* translators: 1: active count, 2: draft count, 3: archived count. */
            __('%1$d active · %2$d draft · %3$d archived', 'cartlane'),
            stats.active,
            stats.draft,
            stats.archived
          )}
        </span>
      </div>

      <div className="cartlane-recommendations-list">
        {!!error && <Alert type="error">{error}</Alert>}

        {isLoading ? (
          <div className="cartlane-recommendations-loading" role="status" aria-label={__('Loading Smart Offers', 'cartlane')}>
            <Spinner />
          </div>
        ) : !hasItems && !hasFilters ? (
          <EmptyState
            icon={<PackagePlus className="h-5 w-5" aria-hidden="true" />}
            title={__('No Smart Offers yet.', 'cartlane')}
            description={__('Campaigns will appear here after they are created.', 'cartlane')}
            action={
              <Button type="button" onClick={onCreateCampaign}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {__('Create Smart Offer', 'cartlane')}
              </Button>
            }
            className="cartlane-recommendations-empty"
          />
        ) : !hasItems ? (
          <EmptyState
            title={__('No campaigns match this view.', 'cartlane')}
            description={__('Adjust the search, status, or placement filter.', 'cartlane')}
            className="cartlane-recommendations-empty"
          />
        ) : (
          items.map((campaign) => (
            <CampaignRow key={campaign.id} campaign={campaign} onDeleteCampaign={onDeleteCampaign} onEditCampaign={onEditCampaign} />
          ))
        )}
      </div>
    </section>
  );
}
