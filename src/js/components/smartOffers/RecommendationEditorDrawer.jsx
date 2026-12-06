import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Alert,
  Badge,
  Button,
  CardHeader,
  Icon,
  FormField,
  Select,
  Spinner,
  UIDialog,
  UIDrawerContent,
  UIDialogIdentityHeader,
  UIInput,
} from '../UI/index.jsx';
import { api } from '../../api/index.js';
import { useDebouncedValue } from '../../lib/useDebouncedValue.js';
import { __, sprintf } from '../../lib/i18n.js';
import { RuleBuilder, getRuleValidationErrors, normalizeRuleGroup, ruleGroupFromConditions } from '../rules/RuleBuilder.jsx';
import { ProductPicker } from './ProductPicker.jsx';

const STATUS_OPTIONS = [
  { value: 'draft', label: __('Draft', 'cartlane') },
  { value: 'active', label: __('Active', 'cartlane') },
  { value: 'archived', label: __('Archived', 'cartlane') },
];

const PLACEMENT_OPTIONS = [
  { value: 'side_cart', label: __('Side Cart', 'cartlane') },
  { value: 'product_page', label: __('Product Page', 'cartlane') },
  { value: 'checkout', label: __('Checkout', 'cartlane') },
  { value: 'post_purchase', label: __('Post-purchase', 'cartlane') },
];

const RECOMMENDATION_TYPE_OPTIONS = [
  { value: 'cart_recommendation', label: __('Cart recommendation', 'cartlane') },
  { value: 'frequently_bought_together', label: __('Frequently bought together', 'cartlane') },
  { value: 'checkout_addon', label: __('Checkout add-on', 'cartlane') },
  { value: 'manual_bundle', label: __('Manual bundle', 'cartlane') },
  { value: 'recently_viewed', label: __('Recently viewed', 'cartlane') },
];

const SOURCE_TYPE_OPTIONS = [
  { value: 'manual', label: __('Manual products', 'cartlane') },
  { value: 'category', label: __('Category based', 'cartlane') },
  { value: 'product_based', label: __('Product based', 'cartlane') },
  { value: 'cart_based', label: __('Cart based', 'cartlane') },
  { value: 'order_history', label: __('Order history', 'cartlane') },
];

const SOURCE_STRATEGY_OPTIONS = [
  { value: 'same_category', label: __('Same category', 'cartlane') },
  { value: 'cross_sells', label: __('Cross-sells', 'cartlane') },
  { value: 'upsells', label: __('Upsells', 'cartlane') },
  { value: 'manual', label: __('Manual IDs', 'cartlane') },
];

const DEFAULT_FORM = {
  title: '',
  status: 'draft',
  placement: 'side_cart',
  recommendationType: 'cart_recommendation',
  sourceType: 'manual',
  sourceStrategy: 'same_category',
  productIdsText: '',
  sourceIdsText: '',
  priority: '10',
  template: 'default',
  startAt: '',
  endAt: '',
  rules: ruleGroupFromConditions({}),
  previewLimit: '3',
  previewCurrentProductId: '',
  previewCandidateIdsText: '',
  previewExcludeIdsText: '',
  previewCartProductIdsText: '',
  previewCartCategoryIdsText: '',
  previewCartSubtotal: '',
  previewCartItemCount: '',
  previewCustomerLoggedIn: 'false',
  previewCustomerRolesText: '',
  previewNow: '',
};

function toDateTimeInput(value) {
  if (!value) return '';
  return String(value).replace(' ', 'T').slice(0, 16);
}

function toApiDateTime(value) {
  if (!value) return null;

  const normalized = String(value).replace('T', ' ').slice(0, 16);
  return normalized.length === 16 ? `${normalized}:00` : normalized;
}

function parseIdList(value) {
  if (!value) return [];

  return Array.from(
    new Set(
      String(value)
        .split(/[\s,]+/)
        .map((item) => Number.parseInt(item, 10))
        .filter((item) => Number.isInteger(item) && item > 0)
    )
  );
}

function getSourceValue(campaign) {
  const sourceValue = campaign?.sourceValue ?? campaign?.source_value ?? {};
  if (typeof sourceValue === 'string') {
    try {
      const parsed = JSON.parse(sourceValue);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  return sourceValue && typeof sourceValue === 'object' && !Array.isArray(sourceValue) ? sourceValue : {};
}

function sourceIdsFromSourceValue(sourceValue) {
  return sourceValue.categoryIds
    ?? sourceValue.category_ids
    ?? sourceValue.productIds
    ?? sourceValue.product_ids
    ?? sourceValue.sourceProductId
    ?? sourceValue.source_product_id
    ?? [];
}

function formFromCampaign(campaign, mode) {
  if (mode !== 'edit' && !campaign) {
    return {
      ...DEFAULT_FORM,
      title: __('New Smart Offer', 'cartlane'),
    };
  }

  const draft = campaign || {};
  const sourceValue = getSourceValue(draft);
  const productIds = Array.isArray(draft.productIds) ? draft.productIds : [];
  const conditions = draft.conditions && typeof draft.conditions === 'object' ? draft.conditions : {};
  const sourceIds = sourceIdsFromSourceValue(sourceValue);

  return {
    ...DEFAULT_FORM,
    title: draft.title || __('New Smart Offer', 'cartlane'),
    status: draft.status || 'draft',
    placement: draft.placement || 'side_cart',
    recommendationType: draft.recommendationType || 'cart_recommendation',
    sourceType: draft.sourceType || 'manual',
    sourceStrategy: sourceValue.strategy || sourceValue.mode || 'same_category',
    productIdsText: productIds.join(', '),
    sourceIdsText: Array.isArray(sourceIds) ? sourceIds.join(', ') : String(sourceIds || ''),
    priority: String(draft.priority ?? 10),
    template: draft.template || 'default',
    startAt: toDateTimeInput(draft.startAt),
    endAt: toDateTimeInput(draft.endAt),
    rules: ruleGroupFromConditions(conditions),
  };
}


function normalizeNumber(value, fallback = 0) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : fallback;
}

function normalizeInteger(value, fallback = 0) {
  const number = Number.parseInt(value, 10);
  return Number.isInteger(number) ? number : fallback;
}

function clampInteger(value, min, max, fallback) {
  return Math.min(max, Math.max(min, normalizeInteger(value, fallback)));
}

function buildPreviewContext(form) {
  const cartProductIds = parseIdList(form.previewCartProductIdsText);
  const cartItemCount = form.previewCartItemCount === ''
    ? cartProductIds.length
    : normalizeInteger(form.previewCartItemCount, cartProductIds.length);

  return {
    placement: form.placement,
    limit: clampInteger(form.previewLimit, 1, 12, 3),
    currentProductId: normalizeInteger(form.previewCurrentProductId, 0),
    candidateProductIds: parseIdList(form.previewCandidateIdsText),
    excludeProductIds: parseIdList(form.previewExcludeIdsText),
    cartItems: cartProductIds.map((productId) => ({ product_id: productId })),
    cartCategoryIds: parseIdList(form.previewCartCategoryIdsText),
    cartSubtotal: form.previewCartSubtotal === '' ? 0 : normalizeNumber(form.previewCartSubtotal, 0),
    cartItemCount: Math.max(0, cartItemCount),
    customerLoggedIn: form.previewCustomerLoggedIn === 'true',
    customerRoles: String(form.previewCustomerRolesText || '')
      .split(/[\s,]+/)
      .map((role) => role.trim().toLowerCase().replace(/[^a-z0-9_-]/g, ''))
      .filter(Boolean),
    now: form.previewNow ? toApiDateTime(form.previewNow) : '',
  };
}

function buildPreviewParams(payload, previewContext) {
  return {
    ...payload,
    ...previewContext,
  };
}

function buildPayload(form) {
  const sourceIds = parseIdList(form.sourceIdsText);
  const productIds = parseIdList(form.productIdsText);
  const sourceValue = {};

  if (form.sourceType === 'category') {
    sourceValue.categoryIds = sourceIds;
  }

  if (form.sourceType === 'product_based') {
    sourceValue.strategy = form.sourceStrategy;
    sourceValue.sourceProductId = sourceIds[0] || 0;
    if (form.sourceStrategy === 'manual') {
      sourceValue.productIds = productIds;
    }
  }

  if (form.sourceType === 'cart_based') {
    sourceValue.strategy = form.sourceStrategy;
  }

  const conditions = normalizeRuleGroup(form.rules);

  return {
    title: form.title.trim(),
    status: form.status,
    placement: form.placement,
    recommendationType: form.recommendationType,
    sourceType: form.sourceType,
    sourceValue,
    productIds,
    conditions,
    displaySettings: {},
    template: form.template.trim() || 'default',
    priority: Number.parseInt(form.priority, 10),
    startAt: toApiDateTime(form.startAt),
    endAt: toApiDateTime(form.endAt),
  };
}

function validateForm(form) {
  const errors = {};
  const priority = Number.parseInt(form.priority, 10);
  const productIds = parseIdList(form.productIdsText);
  const sourceIds = parseIdList(form.sourceIdsText);
  const ruleErrors = getRuleValidationErrors(form.rules);

  if (!form.title.trim()) {
    errors.title = __('Campaign title is required.', 'cartlane');
  }

  if (form.title.trim().length > 120) {
    errors.title = __('Campaign title must be 120 characters or fewer.', 'cartlane');
  }

  if (!Number.isInteger(priority) || priority < 0 || priority > 999) {
    errors.priority = __('Priority must be a number between 0 and 999.', 'cartlane');
  }

  if (form.sourceType === 'manual' && productIds.length === 0) {
    errors.productIdsText = __('Add at least one product ID for manual recommendations.', 'cartlane');
  }

  if (form.sourceType === 'category' && sourceIds.length === 0) {
    errors.sourceIdsText = __('Add at least one category ID for category-based recommendations.', 'cartlane');
  }

  if (form.sourceType === 'product_based' && sourceIds.length === 0) {
    errors.sourceIdsText = __('Add a source product ID for product-based recommendations.', 'cartlane');
  }

  if (ruleErrors.length > 0) {
    errors.rules = ruleErrors;
  }

  if (form.startAt && form.endAt && new Date(form.startAt).getTime() > new Date(form.endAt).getTime()) {
    errors.endAt = __('End date must be after the start date.', 'cartlane');
  }

  return errors;
}


function getBasicRuleValue(group, type) {
  const normalized = normalizeRuleGroup(group);
  const condition = (normalized.conditions || []).find((item) => item?.type === type && item?.operator === 'gte');
  return condition ? Number(condition.value || 0) : 0;
}

function setBasicRuleValue(group, type, value) {
  const normalized = normalizeRuleGroup(group);
  const numericValue = Math.max(0, Number(value || 0));
  const conditions = (normalized.conditions || []).filter((item) => item?.type !== type);
  if (numericValue > 0) {
    conditions.push({ type, operator: 'gte', value: numericValue });
  }
  return { ...normalized, conditions };
}

function sectionHeadingId(sectionKey) {
  return `cartlane-recommendation-editor-${sectionKey}`;
}

function EditorSection({ icon, sectionKey, title, badge = __('Configured', 'cartlane'), children }) {
  const headingId = sectionHeadingId(sectionKey);

  return (
    <section className="cartlane-recommendations-editor__section" aria-labelledby={headingId}>
      <CardHeader
        action={<Badge variant="neutral">{badge}</Badge>}
        className="cartlane-recommendations-editor__section-header"
        headingLevel="h3"
        icon={<Icon name={icon} size={16} />}
        title={title}
        titleId={headingId}
      />
      {children && <div className="cartlane-recommendations-editor__section-fields">{children}</div>}
    </section>
  );
}

function FieldGrid({ children }) {
  return <div className="cartlane-recommendations-editor__field-grid">{children}</div>;
}

function FieldTextArea({ id, value, onChange, rows = 3, ...props }) {
  return (
    <textarea
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      rows={rows}
      className="cartlane-recommendations-editor__textarea cartlane-type-body"
      {...props}
    />
  );
}

function PreviewResultList({ enabled, isFetching, error, productIds, products }) {
  if (!enabled) {
    return (
      <div className="cartlane-recommendations-editor__preview-state cartlane-type-meta-sm">
        {__('Resolve validation issues before the API preview can run.', 'cartlane')}
      </div>
    );
  }

  if (isFetching) {
    return (
      <div className="cartlane-recommendations-editor__preview-state" role="status" aria-label={__('Loading Smart Offers preview', 'cartlane')}>
        <Spinner />
        <span className="cartlane-type-meta-sm">{__('Resolving preview products...', 'cartlane')}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cartlane-recommendations-editor__preview-state is-error cartlane-type-meta-sm">
        {error?.message || __('Could not resolve the preview.', 'cartlane')}
      </div>
    );
  }

  if (productIds.length === 0) {
    return (
      <div className="cartlane-recommendations-editor__preview-state cartlane-type-meta-sm">
        {__('No products match this campaign and preview context yet.', 'cartlane')}
      </div>
    );
  }

  return (
    <ul className="cartlane-recommendations-editor__preview-products" aria-label={__('Resolved preview products', 'cartlane')}>
      {productIds.map((productId) => {
        const product = products.find((item) => Number(item.id) === Number(productId));
        const productLabel = product?.name || sprintf(
          /* translators: %d is a WooCommerce product ID. */
          __('Product #%d', 'cartlane'),
          productId
        );

        return (
          <li key={productId} className="cartlane-recommendations-editor__preview-product">
            <span className="cartlane-recommendations-editor__preview-product-id cartlane-type-label">
              {sprintf(
                /* translators: %d is a WooCommerce product ID. */
                __('ID %d', 'cartlane'),
                productId
              )}
            </span>
            <strong className="cartlane-type-button">{productLabel}</strong>
            <span className="cartlane-type-meta-xs">
              {sprintf(
                /* translators: %s is the resolved product price. */
                __('Price: %s', 'cartlane'),
                product?.price ?? __('Not available', 'cartlane')
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function RecommendationEditorDrawer({ access, activeQuotaFull = false, campaign, open, mode = 'create', onClose, onSaved }) {
  const queryClient = useQueryClient();
  const isEditing = mode === 'edit' && Boolean(campaign);
  const isPro = Boolean(access?.isPro);
  const activeStatusLocked = Boolean(!isPro && activeQuotaFull && !(isEditing && campaign?.status === 'active' && !campaign?.planBlocked));
  const advancedTargeting = Boolean(access?.capabilities?.advanced_targeting);
  const advancedPlacements = Boolean(access?.capabilities?.multiple_placements);
  const recommendationScoring = Boolean(access?.capabilities?.recommendation_scoring);
  const recipesUnlocked = Boolean(access?.capabilities?.recipes);
  const [form, setForm] = useState(() => formFromCampaign(campaign, mode));
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(formFromCampaign(campaign, mode));
      setActionError('');
    }
  }, [campaign, mode, open]);

  const errors = useMemo(() => validateForm(form), [form]);
  const payload = useMemo(() => buildPayload(form), [form]);
  const previewContext = useMemo(() => buildPreviewContext(form), [form]);
  const previewParams = useMemo(() => buildPreviewParams(payload, previewContext), [payload, previewContext]);
  const previewParamsKey = useMemo(() => JSON.stringify(previewParams), [previewParams]);
  const debouncedPreviewParamsKey = useDebouncedValue(previewParamsKey, 360);
  const debouncedPreviewParams = useMemo(() => {
    try {
      return JSON.parse(debouncedPreviewParamsKey);
    } catch {
      return previewParams;
    }
  }, [debouncedPreviewParamsKey, previewParams]);
  const isValid = Object.keys(errors).length === 0;
  const productCount = payload.productIds.length;
  const previewEnabled = open && isValid;
  const previewQuery = useQuery({
    queryKey: ['recommendations-preview', debouncedPreviewParamsKey],
    queryFn: () => api.previewRecommendation(debouncedPreviewParams),
    enabled: previewEnabled,
    staleTime: 10_000,
    retry: false,
  });
  const previewProductIds = Array.isArray(previewQuery.data?.productIds) ? previewQuery.data.productIds : [];
  const previewProducts = Array.isArray(previewQuery.data?.products) ? previewQuery.data.products : [];
  const campaignTitle = form.title.trim() || __('New Smart Offer', 'cartlane');
  const campaignId = Number.parseInt(campaign?.id, 10);
  const hasCampaignId = Number.isInteger(campaignId) && campaignId > 0;

  const refreshCampaigns = () => {
    queryClient.invalidateQueries({ queryKey: ['recommendations'] });
  };

  const closeAfterSuccess = (nextCampaign = null) => {
    refreshCampaigns();
    onSaved?.(nextCampaign);
    onClose();
  };

  const saveMutation = useMutation({
    mutationFn: () => {
      if (isEditing && !hasCampaignId) {
        throw new Error(__('Smart Offer ID is missing.', 'cartlane'));
      }

      return isEditing ? api.updateRecommendation(campaignId, payload) : api.createRecommendation(payload);
    },
    onSuccess: (savedCampaign) => closeAfterSuccess(savedCampaign),
    onError: (error) => setActionError(error?.message || __('Could not save Smart Offer.', 'cartlane')),
  });

  const archiveMutation = useMutation({
    mutationFn: () => api.archiveRecommendation(campaignId),
    onSuccess: (archivedCampaign) => closeAfterSuccess(archivedCampaign),
    onError: (error) => setActionError(error?.message || __('Could not archive Smart Offer.', 'cartlane')),
  });

  const duplicateMutation = useMutation({
    mutationFn: () => api.duplicateRecommendation(campaignId),
    onSuccess: (duplicatedCampaign) => closeAfterSuccess(duplicatedCampaign),
    onError: (error) => setActionError(error?.message || __('Could not duplicate Smart Offer.', 'cartlane')),
  });

  const readOnlyPlanBlocked = Boolean(!isPro && campaign?.planBlocked);
  const isMutating = saveMutation.isPending || archiveMutation.isPending || duplicateMutation.isPending;

  const updateField = (field, value) => {
    setActionError('');
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSave = () => {
    if (!isValid || isMutating || readOnlyPlanBlocked) {
      return;
    }

    setActionError('');
    saveMutation.mutate();
  };

  const handleArchive = () => {
    if (!isEditing || !hasCampaignId || isMutating) {
      return;
    }

    setActionError('');
    archiveMutation.mutate();
  };

  const handleDuplicate = () => {
    if (!isEditing || !hasCampaignId || isMutating) {
      return;
    }

    setActionError('');
    duplicateMutation.mutate();
  };

  return (
    <UIDialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <UIDrawerContent className="cartlane-admin-theme cartlane-ac-token-scope cartlane-recommendations-editor">
        <UIDialogIdentityHeader
          className="cartlane-recommendations-editor__header"
          icon={<Icon name="upsell" size={17} />}
          title={campaignTitle}
          description={isEditing
            ? sprintf(
              /* translators: 1: campaign status, 2: number of products. */
              __('Save edits for this campaign. Status: %1$s. Products: %2$d.', 'cartlane'),
              form.status,
              productCount
            )
            : __('Configure campaign fields, validate the payload, and save a draft Smart Offer.', 'cartlane')}
        />

        <div className="cartlane-recommendations-editor__body">
          {!!actionError && (
            <Alert type="error" onDismiss={() => setActionError('')}>
              {actionError}
            </Alert>
          )}

          <div className="cartlane-recommendations-editor__sections">
            <EditorSection
              icon="document"
              sectionKey="details"
              title={__('Details', 'cartlane')}
              badge={isValid ? __('Valid', 'cartlane') : __('Needs input', 'cartlane')}
            >
              <FieldGrid>
                <FormField label={__('Campaign name', 'cartlane')} error={errors.title}>
                  <UIInput
                    value={form.title}
                    onChange={(event) => updateField('title', event.target.value)}
                    placeholder={__('Example: Cart drawer accessory offer', 'cartlane')}
                  />
                </FormField>
                <FormField label={__('Status', 'cartlane')}>
                  <Select value={form.status} onChange={(value) => updateField('status', value)} options={STATUS_OPTIONS.map((option) => ({ ...option, disabled: option.value === 'active' && activeStatusLocked }))} />
                </FormField>
                <FormField
                  label={__('Priority', 'cartlane')}
                  description={__('Lower or higher priority can be used later to order competing campaigns.', 'cartlane')}
                  error={errors.priority}
                >
                  <UIInput
                    type="number"
                    min="0"
                    max="999"
                    value={form.priority}
                    onChange={(event) => updateField('priority', event.target.value)}
                  />
                </FormField>
                <FormField label={__('Template key', 'cartlane')}>
                  <UIInput
                    value={form.template}
                    disabled={!recipesUnlocked}
                    onChange={(event) => updateField('template', event.target.value)}
                    placeholder={__('default', 'cartlane')}
                  />
                </FormField>
              </FieldGrid>
            </EditorSection>

            <EditorSection
              icon="target"
              sectionKey="placement"
              title={__('Placement', 'cartlane')}
            >
              <FieldGrid>
                <FormField label={__('Placement', 'cartlane')}>
                  <Select value={form.placement} onChange={(value) => updateField('placement', value)} options={PLACEMENT_OPTIONS.map((option) => ({ ...option, disabled: option.value !== 'side_cart' && !advancedPlacements }))} />
                </FormField>
                <FormField label={__('Recommendation type', 'cartlane')}>
                  <Select value={form.recommendationType} onChange={(value) => updateField('recommendationType', value)} options={RECOMMENDATION_TYPE_OPTIONS.map((option) => ({ ...option, disabled: option.value !== 'cart_recommendation' && !recommendationScoring }))} />
                </FormField>
              </FieldGrid>
            </EditorSection>

            <EditorSection
              icon="gift"
              sectionKey="products"
              title={__('Products', 'cartlane')}
              badge={productCount > 0 || form.sourceType !== 'manual' ? __('Configured', 'cartlane') : __('Needs products', 'cartlane')}
            >
              <FieldGrid>
                <FormField label={__('Source type', 'cartlane')}>
                  <Select value={form.sourceType} onChange={(value) => updateField('sourceType', value)} options={SOURCE_TYPE_OPTIONS.map((option) => ({ ...option, disabled: option.value !== 'manual' && !recommendationScoring }))} />
                </FormField>
                <FormField label={__('Source strategy', 'cartlane')}>
                  <Select value={form.sourceStrategy} disabled={!recommendationScoring} onChange={(value) => updateField('sourceStrategy', value)} options={SOURCE_STRATEGY_OPTIONS} />
                </FormField>
              </FieldGrid>
              <div className="cartlane-recommendations-editor__product-picker-wrap">
                <ProductPicker
                  label={__('Recommended products', 'cartlane')}
                  description={__('Search WooCommerce products and build the offer selection visually.', 'cartlane')}
                  value={parseIdList(form.productIdsText)}
                  onChange={(ids) => updateField('productIdsText', ids.join(', '))}
                  error={errors.productIdsText}
                />
              </div>

              <FieldGrid>
                <FormField
                  label={__('Source IDs', 'cartlane')}
                  description={__('Use category IDs for category campaigns or source product IDs for product-based campaigns.', 'cartlane')}
                  error={errors.sourceIdsText}
                >
                  <FieldTextArea
                    value={form.sourceIdsText}
                    disabled={!recommendationScoring}
                    onChange={(value) => updateField('sourceIdsText', value)}
                    placeholder={__('45, 78', 'cartlane')}
                  />
                </FormField>
                <FormField
                  label={__('Advanced product IDs', 'cartlane')}
                  description={__('Optional fallback for bulk paste or support workflows. Search selection stays in sync.', 'cartlane')}
                >
                  <FieldTextArea
                    value={form.productIdsText}
                    disabled={!recommendationScoring}
                    onChange={(value) => updateField('productIdsText', value)}
                    placeholder={__('101, 102, 103', 'cartlane')}
                    rows={2}
                  />
                </FormField>
              </FieldGrid>
            </EditorSection>

            <EditorSection
              icon="target"
              sectionKey="rules"
              title={__('Targeting rules', 'cartlane')}
              badge={payload.conditions.conditions.length > 0 ? __('Targeted', 'cartlane') : __('Open targeting', 'cartlane')}
            >
              {advancedTargeting ? (
                <RuleBuilder
                  value={form.rules}
                  onChange={(rules) => updateField('rules', rules)}
                  errors={errors.rules || []}
                />
              ) : (
                <div className="cartlane-recommendations-editor__basic-targeting">
                  <FieldGrid>
                    <FormField label={__('Minimum cart subtotal', 'cartlane')}>
                      <UIInput
                        type="number"
                        min="0"
                        step="0.01"
                        value={getBasicRuleValue(form.rules, 'cart_subtotal')}
                        onChange={(event) => updateField('rules', setBasicRuleValue(form.rules, 'cart_subtotal', event.target.value))}
                      />
                    </FormField>
                    <FormField label={__('Minimum cart items', 'cartlane')}>
                      <UIInput
                        type="number"
                        min="0"
                        step="1"
                        value={getBasicRuleValue(form.rules, 'cart_item_count')}
                        onChange={(event) => updateField('rules', setBasicRuleValue(form.rules, 'cart_item_count', event.target.value))}
                      />
                    </FormField>
                  </FieldGrid>
                  <p className="cartlane-type-meta-sm">{__('Advanced shopper, product, role, and nested targeting unlock with Pro.', 'cartlane')}</p>
                </div>
              )}
            </EditorSection>

            <EditorSection
              icon="calendar"
              sectionKey="schedule"
              title={__('Schedule', 'cartlane')}
              badge={form.startAt || form.endAt ? __('Scheduled', 'cartlane') : __('Always on', 'cartlane')}
            >
              <FieldGrid>
                <FormField label={__('Start at', 'cartlane')}>
                  <UIInput
                    type="datetime-local"
                    disabled={!advancedTargeting}
                    value={form.startAt}
                    onChange={(event) => updateField('startAt', event.target.value)}
                  />
                </FormField>
                <FormField label={__('End at', 'cartlane')} error={errors.endAt}>
                  <UIInput
                    type="datetime-local"
                    disabled={!advancedTargeting}
                    value={form.endAt}
                    onChange={(event) => updateField('endAt', event.target.value)}
                  />
                </FormField>
              </FieldGrid>
            </EditorSection>

            <EditorSection
              icon="analytics"
              sectionKey="preview"
              title={__('Preview', 'cartlane')}
              badge={previewQuery.isFetching ? __('Refreshing', 'cartlane') : __('API preview', 'cartlane')}
            >
              <FieldGrid>
                <FormField
                  label={__('Preview limit', 'cartlane')}
                  description={__('Maximum products to resolve from the recommendation engine.', 'cartlane')}
                >
                  <UIInput
                    type="number"
                    min="1"
                    max="12"
                    value={form.previewLimit}
                    onChange={(event) => updateField('previewLimit', event.target.value)}
                  />
                </FormField>
                <FormField
                  label={__('Current product ID', 'cartlane')}
                  description={__('Used for product-page and same-category preview contexts.', 'cartlane')}
                >
                  <UIInput
                    type="number"
                    min="0"
                    value={form.previewCurrentProductId}
                    onChange={(event) => updateField('previewCurrentProductId', event.target.value)}
                    placeholder="0"
                  />
                </FormField>
              </FieldGrid>
              <FieldGrid>
                <FormField
                  label={__('Candidate product IDs', 'cartlane')}
                  description={__('Optional catalog candidates for category and same-category resolution.', 'cartlane')}
                >
                  <FieldTextArea
                    value={form.previewCandidateIdsText}
                    onChange={(value) => updateField('previewCandidateIdsText', value)}
                    placeholder={__('301, 302, 303', 'cartlane')}
                  />
                </FormField>
                <FormField
                  label={__('Exclude product IDs', 'cartlane')}
                  description={__('Products to remove from this preview result.', 'cartlane')}
                >
                  <FieldTextArea
                    value={form.previewExcludeIdsText}
                    onChange={(value) => updateField('previewExcludeIdsText', value)}
                    placeholder={__('401, 402', 'cartlane')}
                  />
                </FormField>
              </FieldGrid>
              <FieldGrid>
                <FormField
                  label={__('Cart product IDs', 'cartlane')}
                  description={__('Used to simulate in-cart exclusions and cart-based recommendations.', 'cartlane')}
                >
                  <FieldTextArea
                    value={form.previewCartProductIdsText}
                    onChange={(value) => updateField('previewCartProductIdsText', value)}
                    placeholder={__('201, 202', 'cartlane')}
                  />
                </FormField>
                <FormField
                  label={__('Cart category IDs', 'cartlane')}
                  description={__('Used by category targeting rules in the preview context.', 'cartlane')}
                >
                  <FieldTextArea
                    value={form.previewCartCategoryIdsText}
                    onChange={(value) => updateField('previewCartCategoryIdsText', value)}
                    placeholder={__('12, 14', 'cartlane')}
                  />
                </FormField>
              </FieldGrid>
              <FieldGrid>
                <div className="cartlane-recommendations-editor__preview-context-grid">
                  <FormField label={__('Cart subtotal', 'cartlane')}>
                    <UIInput
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.previewCartSubtotal}
                      onChange={(event) => updateField('previewCartSubtotal', event.target.value)}
                      placeholder="0.00"
                    />
                  </FormField>
                  <FormField label={__('Cart item count', 'cartlane')}>
                    <UIInput
                      type="number"
                      min="0"
                      value={form.previewCartItemCount}
                      onChange={(event) => updateField('previewCartItemCount', event.target.value)}
                      placeholder="0"
                    />
                  </FormField>
                </div>
                <div className="cartlane-recommendations-editor__preview-context-grid">
                  <FormField label={__('Customer logged in', 'cartlane')}>
                    <Select
                      value={form.previewCustomerLoggedIn}
                      onChange={(value) => updateField('previewCustomerLoggedIn', value)}
                      options={[
                        { value: 'false', label: __('No', 'cartlane') },
                        { value: 'true', label: __('Yes', 'cartlane') },
                      ]}
                    />
                  </FormField>
                  <FormField label={__('Customer roles', 'cartlane')}>
                    <UIInput
                      value={form.previewCustomerRolesText}
                      onChange={(event) => updateField('previewCustomerRolesText', event.target.value)}
                      placeholder={__('customer, wholesale_customer', 'cartlane')}
                    />
                  </FormField>
                </div>
              </FieldGrid>
              <FieldGrid>
                <FormField
                  label={__('Preview date/time', 'cartlane')}
                  description={__('Optional date used by date range targeting rules.', 'cartlane')}
                >
                  <UIInput
                    type="datetime-local"
                    value={form.previewNow}
                    onChange={(event) => updateField('previewNow', event.target.value)}
                  />
                </FormField>
              </FieldGrid>

              <dl className="cartlane-recommendations-editor__payload-grid">
                <div>
                  <dt className="cartlane-type-label">{__('Payload products', 'cartlane')}</dt>
                  <dd className="cartlane-type-meta-sm">{String(payload.productIds.length)}</dd>
                </div>
                <div>
                  <dt className="cartlane-type-label">{__('Rules', 'cartlane')}</dt>
                  <dd className="cartlane-type-meta-sm">{String(payload.conditions.conditions.length)}</dd>
                </div>
                <div>
                  <dt className="cartlane-type-label">{__('Resolved products', 'cartlane')}</dt>
                  <dd className="cartlane-type-meta-sm">{String(previewProductIds.length)}</dd>
                </div>
              </dl>

              <div className="cartlane-recommendations-editor__preview-panel" aria-live="polite">
                <PreviewResultList
                  enabled={previewEnabled}
                  isFetching={previewQuery.isFetching}
                  error={previewQuery.error}
                  productIds={previewProductIds}
                  products={previewProducts}
                />
              </div>
            </EditorSection>
          </div>
        </div>

        <footer className="cartlane-recommendations-editor__footer">
          <Button type="button" variant="secondary" size="sm" onClick={onClose} disabled={isMutating}>
            {__('Close', 'cartlane')}
          </Button>
          <div className="cartlane-recommendations-editor__footer-actions">
            <span className="cartlane-type-meta-xs" aria-live="polite">
              {isValid ? __('Form validation passed.', 'cartlane') : __('Save is disabled until validation passes.', 'cartlane')}
            </span>
            {isEditing && (
              <div className="cartlane-recommendations-editor__secondary-actions">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleDuplicate}
                  disabled={!hasCampaignId || isMutating}
                  loading={duplicateMutation.isPending}
                >
                  {__('Duplicate', 'cartlane')}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleArchive}
                  disabled={!hasCampaignId || isMutating || form.status === 'archived'}
                  loading={archiveMutation.isPending}
                >
                  {__('Archive', 'cartlane')}
                </Button>
              </div>
            )}
            <Button
              type="button"
              size="sm"
              onClick={handleSave}
              disabled={!isValid || isMutating || readOnlyPlanBlocked}
              loading={saveMutation.isPending}
            >
              {isEditing ? __('Save changes', 'cartlane') : __('Create Smart Offer', 'cartlane')}
            </Button>
          </div>
        </footer>
      </UIDrawerContent>
    </UIDialog>
  );
}
