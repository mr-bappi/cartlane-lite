import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Alert,
  Button,
  ConfirmDialog,
  Input,
  PageHeader,
  PageShell,
  Select,
  Skeleton,
  UIDialog,
  UIDrawerContent,
  UIDialogDescription,
  UIDialogHeader,
  UIDialogTitle,
} from './UI/index.jsx';
import { AdminRailLayout } from './layout/AdminRailLayout.jsx';
import { useProAdminComponent } from '../app/proExtensions.jsx';
import { api } from '../api/index.js';
import { __, sprintf } from '../lib/i18n.js';
import { useProAccess } from '../lib/proAccess.js';
import { getInitialFunnelSettings } from './funnels/config.js';
import { FunnelCreateMenu } from './funnels/FunnelCreateMenu.jsx';
import { FunnelGuidance } from './funnels/FunnelGuidance.jsx';
import { FunnelsList } from './funnels/FunnelsList.jsx';
import {
  filterFunnels,
  getFunnelFilterCounts,
  getFunnelStats,
  isBlankDraftFunnel,
} from './funnels/utils.js';
import '../../css/routes/funnels.css';

const FUNNEL_PAGE_SIZE = 100;

const STATUS_OPTIONS = [
  { value: 'draft', label: __('Draft', 'cartlane') },
  { value: 'active', label: __('Active', 'cartlane') },
  { value: 'archived', label: __('Archived', 'cartlane') },
];

const STEP_OPTIONS = [
  { value: 'landing', label: __('Landing page', 'cartlane') },
  { value: 'checkout', label: __('Checkout', 'cartlane') },
  { value: 'thankyou', label: __('Thank-you page', 'cartlane') },
];

const EMPTY_FORM = {
  title: '',
  status: 'draft',
  firstType: 'landing',
  firstPageId: '',
  secondType: 'checkout',
  secondPageId: '',
};

function node(id, stepType, pageId) {
  return {
    id,
    type: 'step',
    data: {
      stepType,
      pageId: Math.max(0, Number(pageId || 0)),
    },
  };
}

function toFreePayload(form) {
  const nodes = [node('step-1', form.firstType, form.firstPageId)];

  if (form.secondType) {
    nodes.push(node('step-2', form.secondType, form.secondPageId));
  }

  return {
    title: form.title.trim(),
    status: form.status,
    settings: {
      version: 1,
      graph: {
        nodes,
        edges: nodes.length === 2
          ? [{ id: 'edge-1-2', source: 'step-1', target: 'step-2' }]
          : [],
      },
    },
  };
}

function formFromFunnel(funnel) {
  const nodes = Array.isArray(funnel?.settings?.graph?.nodes)
    ? funnel.settings.graph.nodes
    : [];
  const first = nodes[0]?.data || {};
  const second = nodes[1]?.data || {};

  return {
    ...EMPTY_FORM,
    title: funnel?.title || '',
    status: funnel?.status || 'draft',
    firstType: first.stepType || first.step_type || 'landing',
    firstPageId: String(first.pageId || first.page_id || ''),
    secondType: second.stepType || second.step_type || '',
    secondPageId: String(second.pageId || second.page_id || ''),
  };
}

function FreeFunnelDialog({ funnel, open, onOpenChange }) {
  const qc = useQueryClient();
  const [form, setForm] = useState(() => formFromFunnel(funnel));
  const readOnly = Boolean(funnel?.planBlocked || funnel?.freeCompatible === false);
  const mutation = useMutation({
    mutationFn: (data) => (
      funnel?.id ? api.updateFunnel(funnel.id, data) : api.createFunnel(data)
    ),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['funnels'] });
      onOpenChange(false);
    },
  });
  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  return (
    <UIDialog open={open} onOpenChange={onOpenChange}>
      <UIDrawerContent className="cartlane-funnels-free-drawer">
        <div className="cartlane-funnels-free-drawer__header">
          <UIDialogHeader>
            <UIDialogTitle>
              {readOnly
                ? __('Funnel details', 'cartlane')
                : funnel?.id
                  ? __('Edit funnel', 'cartlane')
                  : __('Create funnel', 'cartlane')}
            </UIDialogTitle>
            <UIDialogDescription>
              {readOnly
                ? __('This advanced journey is preserved, but editing its Pro-only graph is unavailable in Free.', 'cartlane')
                : __('Build a focused linear journey with up to two executable steps.', 'cartlane')}
            </UIDialogDescription>
          </UIDialogHeader>
        </div>

        <div className="cartlane-funnels-free-drawer__body">
          {mutation.isError ? (
            <Alert type="error">
              {mutation.error?.message || __('Funnel could not be saved.', 'cartlane')}
            </Alert>
          ) : null}

          {readOnly ? (
            <Alert type="warning">
              {__('Upgrade to edit branching, deeper journeys, advanced targeting, and multi-offer sequences. Your saved funnel remains intact.', 'cartlane')}
            </Alert>
          ) : (
            <>
              <section className="cartlane-funnels-editor-section">
                <div className="cartlane-funnels-editor-section__head">
                  <span className="cartlane-funnels-editor-section__eyebrow">
                    {__('Details', 'cartlane')}
                  </span>
                  <h3>{__('Funnel details', 'cartlane')}</h3>
                  <p>{__('Name the journey and choose whether it should run.', 'cartlane')}</p>
                </div>
                <div className="cartlane-funnels-editor-details-grid">
                  <Input
                    label={__('Funnel name', 'cartlane')}
                    value={form.title}
                    onChange={(value) => update('title', value)}
                    maxLength={190}
                  />
                  <Select
                    label={__('Status', 'cartlane')}
                    value={form.status}
                    onChange={(value) => update('status', value)}
                    options={STATUS_OPTIONS}
                  />
                </div>
              </section>

              <section className="cartlane-funnels-editor-section">
                <div className="cartlane-funnels-editor-section__head">
                  <span className="cartlane-funnels-editor-section__eyebrow">
                    {__('Journey', 'cartlane')}
                  </span>
                  <h3>{__('Linear path', 'cartlane')}</h3>
                  <p>{__('Free supports one direct path with a maximum of two executable steps.', 'cartlane')}</p>
                </div>

                <div className="cartlane-funnels-free-editor-grid">
                  <div className="cartlane-funnels-free-editor-step">
                    <div className="cartlane-funnels-free-editor-step__head">
                      <span className="cartlane-funnels-free-editor-step__index">01</span>
                      <div>
                        <strong>{__('Entry step', 'cartlane')}</strong>
                        <span>{__('Start the customer journey.', 'cartlane')}</span>
                      </div>
                    </div>
                    <div className="cartlane-funnels-free-editor-step__fields">
                      <Select
                        label={__('Step type', 'cartlane')}
                        value={form.firstType}
                        onChange={(value) => update('firstType', value)}
                        options={STEP_OPTIONS}
                      />
                      <Input
                        label={__('WordPress page ID', 'cartlane')}
                        type="number"
                        min="0"
                        value={form.firstPageId}
                        onChange={(value) => update('firstPageId', value)}
                        description={__('Use 0 when the step does not need a custom page.', 'cartlane')}
                      />
                    </div>
                  </div>

                  <div className="cartlane-funnels-free-editor-connector" aria-hidden="true" />

                  <div className="cartlane-funnels-free-editor-step">
                    <div className="cartlane-funnels-free-editor-step__head">
                      <span className="cartlane-funnels-free-editor-step__index">02</span>
                      <div>
                        <strong>{__('Next step', 'cartlane')}</strong>
                        <span>{__('Complete the direct path.', 'cartlane')}</span>
                      </div>
                    </div>
                    <div className="cartlane-funnels-free-editor-step__fields">
                      <Select
                        label={__('Step type', 'cartlane')}
                        value={form.secondType}
                        onChange={(value) => update('secondType', value)}
                        options={[
                          { value: '', label: __('No second step', 'cartlane') },
                          ...STEP_OPTIONS,
                        ]}
                      />
                      <Input
                        label={__('WordPress page ID', 'cartlane')}
                        type="number"
                        min="0"
                        value={form.secondPageId}
                        onChange={(value) => update('secondPageId', value)}
                        disabled={!form.secondType}
                      />
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>

        <div className="cartlane-funnels-free-drawer__footer">
          <Button variant="secondary" type="button" onClick={() => onOpenChange(false)}>
            {readOnly ? __('Close', 'cartlane') : __('Cancel', 'cartlane')}
          </Button>
          {!readOnly ? (
            <Button
              type="button"
              loading={mutation.isPending}
              disabled={!form.title.trim()}
              onClick={() => mutation.mutate(toFreePayload(form))}
            >
              {funnel?.id ? __('Save changes', 'cartlane') : __('Create funnel', 'cartlane')}
            </Button>
          ) : null}
        </div>
      </UIDrawerContent>
    </UIDialog>
  );
}

export default function Funnels() {
  const nav = useNavigate();
  const { id } = useParams();
  const qc = useQueryClient();
  const ProBuilder = useProAdminComponent('routes', 'funnelBuilder');
  const access = useProAccess('funnels');
  const isPro = Boolean(access.isPro);
  const [editing, setEditing] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [createChoiceOpen, setCreateChoiceOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [mutationError, setMutationError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const {
    data,
    error: loadError,
    isError,
    isFetching,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['funnels'],
    queryFn: () => api.getFunnels({ page: 1, per_page: FUNNEL_PAGE_SIZE }),
    staleTime: 15_000,
    gcTime: 5 * 60_000,
  });

  const rawItems = useMemo(() => {
    if (Array.isArray(data)) {
      return data;
    }

    return Array.isArray(data?.items) ? data.items : [];
  }, [data]);
  const items = useMemo(
    () => rawItems.filter((funnel) => !isBlankDraftFunnel(funnel)),
    [rawItems],
  );
  const stats = useMemo(() => getFunnelStats(items), [items]);
  const filterCounts = useMemo(() => getFunnelFilterCounts(items), [items]);
  const visibleItems = useMemo(
    () => filterFunnels(items, { search, status: statusFilter }),
    [items, search, statusFilter],
  );
  const activeLimit = Number(window.cartlaneAdmin?.features?.funnels?.limits?.active ?? 1);
  const activeCount = items.filter(
    (item) => item.status === 'active' && !item.planBlocked,
  ).length;

  const invalidate = () => qc.invalidateQueries({ queryKey: ['funnels'] });

  const createMutation = useMutation({
    mutationFn: (payload) => api.createFunnel(payload),
    onMutate: () => setMutationError(''),
    onSuccess: (created) => {
      invalidate();
      if (created?.id && isPro && ProBuilder) {
        nav(`/funnels/${created.id}`);
      }
    },
    onError: (error) => {
      setMutationError(error?.message || __('Failed to create funnel.', 'cartlane'));
    },
  });

  const statusMutation = useMutation({
    mutationFn: ({ funnelId, status }) => api.updateFunnel(funnelId, { status }),
    onMutate: () => setMutationError(''),
    onSuccess: invalidate,
    onError: (error) => {
      setMutationError(error?.message || __('Failed to update funnel status.', 'cartlane'));
    },
  });

  const duplicateMutation = useMutation({
    mutationFn: (funnelId) => api.duplicateFunnel(funnelId),
    onMutate: () => setMutationError(''),
    onSuccess: invalidate,
    onError: (error) => {
      setMutationError(error?.message || __('Failed to duplicate funnel.', 'cartlane'));
    },
  });

  const archiveMutation = useMutation({
    mutationFn: (funnelId) => api.archiveFunnel(funnelId),
    onMutate: () => setMutationError(''),
    onSuccess: invalidate,
    onError: (error) => {
      setMutationError(error?.message || __('Failed to archive funnel.', 'cartlane'));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (funnelId) => api.deleteFunnel(funnelId),
    onMutate: () => setMutationError(''),
    onSuccess: () => {
      setDeleteTarget(null);
      invalidate();
    },
    onError: (error) => {
      setMutationError(error?.message || __('Failed to delete funnel.', 'cartlane'));
    },
  });

  const openFreeEditor = (funnel = null) => {
    setEditing(funnel);
    setDialogOpen(true);
    if (funnel?.id) {
      nav(`/funnels/${funnel.id}`);
    }
  };

  const openFunnel = (funnel) => {
    if (isPro && ProBuilder) {
      nav(`/funnels/${funnel.id}`);
      return;
    }

    openFreeEditor(funnel);
  };

  const createProFunnel = (funnelType) => {
    const defaultTitles = {
      store_revenue: __('Store Revenue Funnel', 'cartlane'),
      product_sales: __('Product Sales Funnel', 'cartlane'),
      custom: __('Custom Funnel', 'cartlane'),
    };
    setCreateChoiceOpen(false);
    createMutation.mutate({
      title: defaultTitles[funnelType] || __('New Funnel', 'cartlane'),
      status: 'draft',
      settings: getInitialFunnelSettings(funnelType),
    });
  };

  const handleCreate = () => {
    if (!isPro || !ProBuilder) {
      openFreeEditor();
      return;
    }
    setCreateChoiceOpen(true);
  };

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('all');
  };

  useEffect(() => {
    if (!id || isPro || dialogOpen || !items.length) {
      return;
    }

    const current = items.find((item) => String(item.id) === String(id));
    if (current) {
      setEditing(current);
      setDialogOpen(true);
    }
  }, [dialogOpen, id, isPro, items]);

  if (isPro && id && ProBuilder) {
    return <ProBuilder />;
  }

  const busyFunnelId = statusMutation.isPending
    ? statusMutation.variables?.funnelId
    : duplicateMutation.isPending
      ? duplicateMutation.variables
      : archiveMutation.isPending
        ? archiveMutation.variables
        : deleteMutation.isPending
          ? deleteMutation.variables
          : 0;

  return (
    <PageShell className="cartlane-funnels-page">
      <PageHeader
        className="cartlane-funnels-hero"
        title={__('Funnels', 'cartlane')}
        description={__('Build and manage checkout and post-purchase journeys.', 'cartlane')}
        action={(
          <FunnelCreateMenu
            open={createChoiceOpen}
            onOpenChange={setCreateChoiceOpen}
            onSelect={createProFunnel}
            pending={createMutation.isPending}
          />
        )}
      />

      {!!mutationError && (
        <Alert type="error" onDismiss={() => setMutationError('')}>
          {mutationError}
        </Alert>
      )}


      <AdminRailLayout
        className="cartlane-funnels-workspace"
        ariaLabel={__('Funnel management workspace', 'cartlane')}
        rail={isLoading ? (
          <FunnelGuidanceSkeleton />
        ) : !isError ? (
          <FunnelGuidance
            items={items}
            stats={stats}
            activeCount={activeCount}
            activeLimit={activeLimit}
            isPro={isPro}
            onCreate={handleCreate}
            onOpen={openFunnel}
          />
        ) : null}
      >
        <FunnelsList
          busyFunnelId={busyFunnelId}
          creating={createMutation.isPending}
          filterCounts={filterCounts}
          isFetching={isFetching}
          isLoading={isLoading}
          items={visibleItems}
          loadError={loadError}
          isPro={isPro}
          onArchive={(funnel) => archiveMutation.mutate(funnel.id)}
          onClearFilters={handleClearFilters}
          onCreate={handleCreate}
          onDelete={setDeleteTarget}
          onDraft={(funnel) => statusMutation.mutate({ funnelId: funnel.id, status: 'draft' })}
          onDuplicate={(funnel) => duplicateMutation.mutate(funnel.id)}
          onEdit={openFunnel}
          onPublish={(funnel) => statusMutation.mutate({ funnelId: funnel.id, status: 'active' })}
          onRetry={() => refetch()}
          search={search}
          setSearch={setSearch}
          setStatusFilter={setStatusFilter}
          statusFilter={statusFilter}
          totalItems={items.length}
          summaryActive={isPro ? stats.active : activeCount}
          summaryTotal={stats.total}
          summarySteps={stats.steps}
          summaryLoading={isLoading}
          summaryUnavailable={isError}
        />
      </AdminRailLayout>

      {!isPro && dialogOpen ? (
        <FreeFunnelDialog
          key={editing?.id || 'new'}
          funnel={editing}
          open={dialogOpen}
          onOpenChange={(next) => {
            setDialogOpen(next);
            if (!next) {
              nav('/funnels');
            }
          }}
        />
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(next) => {
          if (!next) {
            setDeleteTarget(null);
          }
        }}
        title={__('Delete funnel?', 'cartlane')}
        description={deleteTarget
          ? sprintf(
              /* translators: %s is the funnel title. */
              __('“%s” will be permanently deleted. This cannot be undone.', 'cartlane'),
              deleteTarget.title || __('Untitled funnel', 'cartlane'),
            )
          : ''}
        confirmLabel={__('Delete permanently', 'cartlane')}
        loading={deleteMutation.isPending}
        onConfirm={() => {
          if (deleteTarget?.id) {
            deleteMutation.mutate(deleteTarget.id);
          }
        }}
      />
    </PageShell>
  );
}

function FunnelGuidanceSkeleton() {
  return (
    <aside className="cartlane-funnels-side is-loading" aria-hidden="true">
      <section className="cartlane-funnels-rail-card cartlane-funnels-side-skeleton-card">
        <div className="cartlane-funnels-rail-section cartlane-funnels-side-skeleton is-action">
          <div className="cartlane-funnels-side-skeleton__header">
            <Skeleton className="cartlane-funnels-side-skeleton__icon motion-reduce:animate-none" />
            <Skeleton className="cartlane-funnels-side-skeleton__chip motion-reduce:animate-none" />
          </div>
          <Skeleton className="cartlane-funnels-side-skeleton__title motion-reduce:animate-none" />
          <Skeleton className="cartlane-funnels-side-skeleton__copy motion-reduce:animate-none" />
          <Skeleton className="cartlane-funnels-side-skeleton__copy is-short motion-reduce:animate-none" />
          <Skeleton className="cartlane-funnels-side-skeleton__button motion-reduce:animate-none" />
        </div>

        <div className="cartlane-funnels-rail-section cartlane-funnels-side-skeleton is-structure">
          <div className="cartlane-funnels-side-skeleton__header">
            <Skeleton className="cartlane-funnels-side-skeleton__icon motion-reduce:animate-none" />
            <Skeleton className="cartlane-funnels-side-skeleton__chip motion-reduce:animate-none" />
            <Skeleton className="cartlane-funnels-side-skeleton__meta motion-reduce:animate-none" />
          </div>

          <div className="cartlane-funnels-side-skeleton__list">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="cartlane-funnels-side-skeleton__item">
                <Skeleton className="cartlane-funnels-side-skeleton__item-icon motion-reduce:animate-none" />
                <div className="cartlane-funnels-side-skeleton__item-copy">
                  <Skeleton className="cartlane-funnels-side-skeleton__item-label motion-reduce:animate-none" />
                  <Skeleton className="cartlane-funnels-side-skeleton__item-value motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>

          <Skeleton className="cartlane-funnels-side-skeleton__note motion-reduce:animate-none" />
        </div>
      </section>
    </aside>
  );
}
