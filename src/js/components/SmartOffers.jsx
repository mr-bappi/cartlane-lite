import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BadgeCheck, BarChart3, CircleDollarSign, Plus, Sparkles } from 'lucide-react';
import { api } from '../api/index.js';
import { Button, ConfirmDialog, PageHeader, PageShell } from './UI/index.jsx';
import { useDebouncedValue } from '../lib/useDebouncedValue.js';
import { useProAccess } from '../lib/proAccess.js';
import { __, sprintf } from '../lib/i18n.js';
import { formatInt, formatMoney, formatPercent } from './analytics/shared/utils.js';
import { RecommendationEditorDrawer } from './smartOffers/RecommendationEditorDrawer.jsx';
import { OfferTemplateLibrary } from './smartOffers/OfferTemplateLibrary.jsx';
import { SmartOffersLibrary } from './smartOffers/SmartOffersLibrary.jsx';
import { campaignFromTemplate } from './smartOffers/templates.js';
import { campaignFromRecipe } from './smartOffers/recipes.js';
import '../../css/routes/smart-offers.css';

function getStats(items) {
  return items.reduce((stats, campaign) => {
    stats.total += 1;
    if (campaign.effective) stats.active += 1;
    if (campaign.status === 'draft') stats.draft += 1;
    if (campaign.status === 'archived') stats.archived += 1;
    if (campaign.planBlocked) stats.planBlocked += 1;
    return stats;
  }, { total: 0, active: 0, draft: 0, archived: 0, planBlocked: 0 });
}

function SummaryCard({ icon: Icon, label, value, detail, primary = false }) {
  return (
    <section className={primary ? 'cartlane-recommendations-stat is-primary' : 'cartlane-recommendations-stat'}>
      <div className="cartlane-recommendations-stat__icon" aria-hidden="true"><Icon /></div>
      <span className="cartlane-recommendations-stat__label cartlane-type-label">{label}</span>
      <strong className="cartlane-recommendations-stat__value cartlane-type-number tabular-nums">{value}</strong>
      <span className="cartlane-recommendations-stat__detail cartlane-type-meta-xs">{detail}</span>
    </section>
  );
}

export default function SmartOffers() {
  const access = useProAccess('smart_offers');
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [placementFilter, setPlacementFilter] = useState('');
  const [editorState, setEditorState] = useState({ open: false, mode: 'create', campaign: null });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const debouncedSearch = useDebouncedValue(search);

  const { data, error, isLoading, isRefetching, refetch } = useQuery({
    queryKey: ['recommendations', debouncedSearch, statusFilter, placementFilter],
    queryFn: () => api.getRecommendations({ page: 1, per_page: 100, search: debouncedSearch, status: statusFilter, placement: placementFilter }),
    staleTime: 15_000,
    gcTime: 5 * 60_000,
    retry: false,
  });

  const { data: analytics } = useQuery({
    queryKey: ['recommendations', 'analytics', 30],
    queryFn: () => api.getRecommendationAnalytics(30),
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    retry: false,
  });

  const items = useMemo(() => data?.items || [], [data?.items]);
  const stats = useMemo(() => getStats(items), [items]);
  const activeLimit = Number(access.limits?.active ?? 1);
  const activeQuotaFull = !access.isPro && activeLimit > 0 && stats.active >= activeLimit;

  const deleteMutation = useMutation({
    mutationFn: (id) => api.deleteRecommendation(id),
    onSuccess: () => {
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ['recommendations'] });
    },
  });

  const openCreateDrawer = (campaign = null) => setEditorState({ open: true, mode: 'create', campaign });
  const openEditDrawer = (campaign) => setEditorState({ open: true, mode: 'edit', campaign });
  const closeEditorDrawer = () => setEditorState((current) => ({ ...current, open: false }));
  const openTemplateDrawer = (template) => openCreateDrawer(campaignFromTemplate(template));
  const openRecipeDrawer = (recipe) => openCreateDrawer(campaignFromRecipe(recipe));

  return (
    <PageShell className="cartlane-recommendations-page">
      <PageHeader
        className="cartlane-recommendations-hero"
        title={__('Smart Offers', 'cartlane')}
        description={__('Manage product recommendations with one consistent workspace across CartLane Free and Pro.', 'cartlane')}
        action={(
          <Button type="button" onClick={() => openCreateDrawer()}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {__('Create Smart Offer', 'cartlane')}
          </Button>
        )}
      />

      <section className="cartlane-recommendations-summary" aria-label={__('Smart Offers performance summary', 'cartlane')}>
        <SummaryCard
          primary
          icon={Sparkles}
          label={access.isPro ? __('Active campaigns', 'cartlane') : __('Active · Free 1 max', 'cartlane')}
          value={String(stats.active)}
          detail={access.isPro
            ? sprintf(/* translators: %d: total campaign count. */ __('%d total campaigns', 'cartlane'), stats.total)
            : sprintf(/* translators: 1: draft count, 2: plan-limited count. */ __('%1$d draft · %2$d plan limited', 'cartlane'), stats.draft, stats.planBlocked)}
        />
        <SummaryCard
          icon={BadgeCheck}
          label={__('Accepted', 'cartlane')}
          value={formatInt(analytics?.accepted)}
          detail={sprintf(
            /* translators: %s: Smart Offer impression count. */
            __('From %s impressions', 'cartlane'),
            formatInt(analytics?.impressions),
          )}
        />
        <SummaryCard icon={CircleDollarSign} label={__('Tracked revenue', 'cartlane')} value={formatMoney(analytics?.revenue, analytics?.currency)} detail={__('From accepted Smart Offers', 'cartlane')} />
        <SummaryCard icon={BarChart3} label={__('Conversion rate', 'cartlane')} value={formatPercent(analytics?.acceptance_rate)} detail={__('Offer acceptance', 'cartlane')} />
      </section>

      <OfferTemplateLibrary
        locked={!access.capabilities?.recipes}
        onUseRecipe={openRecipeDrawer}
        onUseTemplate={openTemplateDrawer}
      />

      <SmartOffersLibrary
        access={access}
        error={error?.message || deleteMutation.error?.message || ''}
        items={items}
        isLoading={isLoading}
        isRefetching={isRefetching}
        onCreateCampaign={() => openCreateDrawer()}
        onDeleteCampaign={setDeleteTarget}
        onEditCampaign={openEditDrawer}
        onRefresh={() => refetch()}
        placementFilter={placementFilter}
        search={search}
        setPlacementFilter={setPlacementFilter}
        setSearch={setSearch}
        setStatusFilter={setStatusFilter}
        stats={stats}
        statusFilter={statusFilter}
      />

      <RecommendationEditorDrawer
        access={access}
        activeQuotaFull={activeQuotaFull}
        campaign={editorState.campaign}
        mode={editorState.mode}
        onClose={closeEditorDrawer}
        open={editorState.open}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={__('Delete Smart Offer?', 'cartlane')}
        description={deleteTarget
          ? sprintf(/* translators: %s: Smart Offer title. */ __('“%s” will be permanently deleted. This cannot be undone.', 'cartlane'), deleteTarget.title || __('Untitled Smart Offer', 'cartlane'))
          : ''}
        confirmLabel={__('Delete Smart Offer', 'cartlane')}
        confirmVariant="danger"
        loading={deleteMutation.isPending}
        onConfirm={() => deleteTarget?.id && deleteMutation.mutate(deleteTarget.id)}
      />
    </PageShell>
  );
}
