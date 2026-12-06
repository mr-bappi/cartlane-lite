import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, ShieldCheck } from 'lucide-react';
import { api } from '../api/index.js';
import {
  Button,
  ConfirmDialog,
  Dialog,
  DialogContent,
  Icon,
  UIDialogIdentityHeader,
} from './UI/index.jsx';
import { __, sprintf } from '../lib/i18n.js';
import { useDebouncedValue } from '../lib/useDebouncedValue.js';
import { useProAccess } from '../lib/proAccess.js';
import { PricingHero } from './pricing/PricingHero.jsx';
import { PricingRuleForm } from './pricing/PricingRuleForm.jsx';
import { PricingRulesLibrary } from './pricing/PricingRulesLibrary.jsx';
import { PricingSidebar } from './pricing/PricingSidebar.jsx';
import { AdminRailLayout } from './layout/AdminRailLayout.jsx';
import {
  getPricingStats,
  getTypeCounts,
  normalizeRule,
  payloadFromForm,
} from './pricing/utils.js';
import '../../css/routes/pricing.css';

export default function Pricing() {
  const access = useProAccess('pricing');
  const qc = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [ruleTypeFilter, setRuleTypeFilter] = useState('');
  const [error, setError] = useState('');
  const debouncedSearch = useDebouncedValue(search);

  const { data, isLoading } = useQuery({
    queryKey: ['pricing-rules', debouncedSearch, statusFilter],
    queryFn: () => api.getPricingRules({ page: 1, per_page: 100, search: debouncedSearch, status: statusFilter }),
    staleTime: 15_000,
    gcTime: 5 * 60_000,
  });

  const items = useMemo(() => data?.items || [], [data?.items]);
  const filteredItems = useMemo(() => {
    if (!ruleTypeFilter) {
      return items;
    }

    return items.filter((rule) => rule.ruleType === ruleTypeFilter);
  }, [items, ruleTypeFilter]);

  const stats = useMemo(() => getPricingStats(items, filteredItems), [items, filteredItems]);
  const typeCounts = useMemo(() => getTypeCounts(items), [items]);
  const freeActiveQuotaFull = !access.isPro && stats.active >= 1;
  const editingWasActive = Boolean(
    editing?.id
    && items.some((rule) => String(rule.id) === String(editing.id) && rule.status === 'active' && !rule.planBlocked)
  );
  const invalidatePricingRules = () => qc.invalidateQueries({ queryKey: ['pricing-rules'] });

  const saveMutation = useMutation({
    mutationFn: (form) => {
      const payload = payloadFromForm(form);
      return form.id ? api.updatePricingRule(form.id, payload) : api.createPricingRule(payload);
    },
    onSuccess: () => {
      setError('');
      setEditing(null);
      invalidatePricingRules();
    },
    onError: (err) => setError(err?.message || __('Could not save pricing rule.', 'cartlane')),
  });

  const archiveMutation = useMutation({
    mutationFn: (id) => api.archivePricingRule(id),
    onSuccess: () => {
      setError('');
      invalidatePricingRules();
    },
    onError: (err) => setError(err?.message || __('Could not archive pricing rule.', 'cartlane')),
  });

  const duplicateMutation = useMutation({
    mutationFn: (id) => api.duplicatePricingRule(id),
    onSuccess: () => {
      setError('');
      invalidatePricingRules();
    },
    onError: (err) => setError(err?.message || __('Could not duplicate pricing rule.', 'cartlane')),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.deletePricingRule(id),
    onSuccess: () => {
      setError('');
      setDeleteTarget(null);
      invalidatePricingRules();
    },
    onError: (err) => setError(err?.message || __('Could not delete pricing rule.', 'cartlane')),
  });

  const openCreateRule = (defaults = {}) => setEditing(normalizeRule(defaults));
  const openRule = (rule) => setEditing(normalizeRule(rule));
  const scrollToSafety = () => document.getElementById('cartlane-pricing-safety')?.scrollIntoView({ block: 'start' });
  const mutating = archiveMutation.isPending || duplicateMutation.isPending || deleteMutation.isPending;

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-pricing-page">
      <PricingHero
        title={__('Pricing & BOGO', 'cartlane')}
        description={__('Discounts, BOGO, targeting, schedules, usage limits, and deterministic rule priority.', 'cartlane')}
        action={(
          <div className="cartlane-pricing-hero__actions">
            <Button variant="secondary" type="button" onClick={scrollToSafety}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {__('Check conflicts', 'cartlane')}
            </Button>
            <Button type="button" onClick={() => openCreateRule()}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              {__('New rule', 'cartlane')}
            </Button>
          </div>
        )}
      />


      <AdminRailLayout
        className="cartlane-pricing-layout"
        ariaLabel={__('Pricing rules workspace', 'cartlane')}
        rail={<PricingSidebar stats={stats} typeCounts={typeCounts} access={access} />}
      >
        <PricingRulesLibrary
          access={access}
          error={error}
          filteredItems={filteredItems}
          isLoading={isLoading}
          items={items}
          mutating={mutating}
          ruleTypeFilter={ruleTypeFilter}
          search={search}
          setEditing={openRule}
          setError={setError}
          setRuleTypeFilter={setRuleTypeFilter}
          setSearch={setSearch}
          setStatusFilter={setStatusFilter}
          stats={stats}
          statusFilter={statusFilter}
          onArchive={(id) => archiveMutation.mutate(id)}
          onCreate={() => openCreateRule()}
          onDelete={(rule) => setDeleteTarget(rule)}
          onDuplicate={(id) => duplicateMutation.mutate(id)}
        />
      </AdminRailLayout>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="cartlane-admin-theme cartlane-ac-token-scope cartlane-pricing-rule-drawer">
          <UIDialogIdentityHeader
            className="cartlane-pricing-rule-drawer__header"
            icon={<Icon name="pricing" size={17} />}
            title={editing?.id ? __('Edit pricing rule', 'cartlane') : __('Create pricing rule', 'cartlane')}
            description={access.isPro
              ? __('Configure rule type, targeting, pricing logic, schedule and limits.', 'cartlane')
              : __('Use the same Pricing workspace as Pro. Advanced controls stay visible and unlock when CartLane Pro is active.', 'cartlane')}
          />
          {editing && (
            <PricingRuleForm
              access={access}
              activeQuotaLocked={freeActiveQuotaFull && !editingWasActive}
              form={editing}
              readOnly={Boolean(!access.isPro && (editing.planBlocked || editing.freeCompatible === false))}
              setForm={setEditing}
              onCancel={() => setEditing(null)}
              onSave={() => saveMutation.mutate(editing)}
              saving={saveMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={__('Delete pricing rule?', 'cartlane')}
        description={deleteTarget
          ? sprintf(
            /* translators: %s is the pricing rule title. */
            __('“%s” will be permanently deleted. This cannot be undone.', 'cartlane'),
            deleteTarget.title || __('Untitled rule', 'cartlane')
          )
          : ''}
        confirmLabel={__('Delete rule', 'cartlane')}
        confirmVariant="danger"
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
        loading={deleteMutation.isPending}
      />
    </div>
  );
}
