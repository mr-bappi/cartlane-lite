import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowDown, ArrowLeft, ArrowUp, ChevronDown, Clock3, GripVertical, Sparkles, X } from 'lucide-react';
import { Alert, Badge, Button, CardHeader, SearchField, SegmentedControl, StatusBadge } from '../UI/index.jsx';
import { api } from '../../api/index.js';
import { cn } from '../../lib/utils.js';
import { __, sprintf } from "../../lib/i18n.js";
import { useDebouncedValue } from '../../lib/useDebouncedValue.js';
import { useProAccess } from '../../lib/proAccess.js';
import {
  CONDITIONS,
  DEFAULT_DISPLAY_SETTINGS,
  DISPLAY_ORDER_ITEMS,
  TIMER_EXPIRY_BEHAVIORS,
  TIMER_MODE_OPTIONS
} from "./config.js";
import {
  getSafeBumpTemplate,
  normalizeDisplayOrder,
  normalizeFreeBumpPayload,
  normalizeFreeDisplaySettings,
  scrollAdminContentToTop,
  toPlainPrice
} from "./utils.js";
import { FieldRow, LockedFeatureCard, TemplatePicker } from "./OrderBumpsShared.jsx";

const ORDER_BUMP_EDITOR_TABS = [
  { value: 'setup', label: __('Setup', 'cartlane') },
  { value: 'content', label: __('Content', 'cartlane') },
  { value: 'advanced', label: __('Advanced', 'cartlane') }
];

export function OrderBumpEditor({ bump, onBack, onNotify }) {
  const qc = useQueryClient();
  const isNew = !bump.id;
  const { capabilities } = useProAccess('order_bumps');
  const canUseHighlightTemplate = Boolean(capabilities.highlight_template);
  const canUseCountdownTimer = Boolean(capabilities.countdown_timer);
  const canUseCustomDisplayOrder = Boolean(capabilities.custom_display_order);

  const [form, setForm] = useState({
    title: bump.title || '',
    product_id: bump.product_id || '',
    condition_type: bump.condition_type || 'all',
    template: getSafeBumpTemplate(bump.template || 'classic', capabilities),
    status: bump.status !== undefined ? bump.status : 1,
    display_settings: normalizeFreeDisplaySettings({ ...DEFAULT_DISPLAY_SETTINGS, ...(bump.display_settings || {}) }, capabilities)
  });

  const [productSearch, setProductSearch] = useState('');
  const [productResults, setProductResults] = useState([]);
  const [productPage, setProductPage] = useState(1);
  const [productHasMore, setProductHasMore] = useState(false);
  const [productSearchActive, setProductSearchActive] = useState(false);
  const [productLoading, setProductLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(
    bump.product_id ?
      {
        id: bump.product_id,
        name: bump.product_name,
        price_value: bump.product_price_value,
        price_formatted: bump.product_price_formatted,
        image: bump.product_image
      } :
      null
  );
  const [productError, setProductError] = useState('');
  const [activeSection, setActiveSection] = useState('setup');
  const debouncedProductSearch = useDebouncedValue(productSearch.trim(), 260);
  const productSearchRequestRef = useRef(0);
  const activeTemplate = getSafeBumpTemplate(form.template, capabilities);

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return undefined;

    scrollAdminContentToTop();

    const timers = [
      window.setTimeout(scrollAdminContentToTop, 0),
      window.setTimeout(scrollAdminContentToTop, 80)
    ];

    window.requestAnimationFrame(() => {
      scrollAdminContentToTop();
    });

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [bump.id]);

  const { mutate: save, isPending: saving } = useMutation({
    mutationFn: () => {
      const payload = normalizeFreeBumpPayload(form, capabilities);
      return isNew ? api.createBump(payload) : api.updateBump(bump.id, payload);
    },
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['bumps'] });
      onNotify?.({
        type: 'success',
        message: __("Order bump saved successfully.", "cartlane")
      });
      onBack();
    },
    onError(err) {
      onNotify?.({
        type: 'error',
        message: err?.message || __("Failed to save order bump.", "cartlane")
      });
    }
  });

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const setDisplay = (key, value) => setForm((current) => ({ ...current, display_settings: { ...current.display_settings, [key]: value } }));

  useEffect(() => {
    const query = debouncedProductSearch;

    if (!productSearchActive || (query && query === selectedProduct?.name)) {
      productSearchRequestRef.current += 1;
      setProductLoading(false);
      setProductResults([]);
      setProductHasMore(false);
      setProductError('');
      return undefined;
    }

    const requestId = productSearchRequestRef.current + 1;
    productSearchRequestRef.current = requestId;
    let cancelled = false;
    setProductLoading(true);

    api.searchProductPage({ q: query, page: productPage })
      .then((response) => {
        if (cancelled || productSearchRequestRef.current !== requestId) {
          return;
        }

        setProductResults((current) => productPage === 1 ? (response.items || []) : Array.from(
          new Map([...current, ...(response.items || [])].map((product) => [product.id, product])).values()
        ));
        setProductHasMore(Boolean(response.hasMore));
        setProductLoading(false);
        setProductError('');
      })
      .catch((err) => {
        if (cancelled || productSearchRequestRef.current !== requestId) {
          return;
        }

        setProductLoading(false);
        setProductError(err?.message || __("Failed to search products.", "cartlane"));
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedProductSearch, selectedProduct?.name, productPage, productSearchActive]);

  function selectProduct(product) {
    setSelectedProduct(product);
    setField('product_id', product.id);
    setProductSearch(product.name);
    setProductResults([]);
    setProductHasMore(false);
    setProductSearchActive(false);
    setProductError('');
  }

  const ctaText = form.display_settings.cta_text || __("Yes! Add to my order", "cartlane");
  const previewTemplate = activeTemplate;
  const displayOrder = normalizeDisplayOrder(form.display_settings.display_order);
  const previewBadgeText = form.display_settings.badge_text || __("Special Offer", "cartlane");
  const previewHeadline = form.display_settings.headline || __("Wait! Special One-Time Offer", "cartlane");
  const previewDescription = form.display_settings.description || __("Add this to your order now!", "cartlane");
  const timerMode = form.display_settings.timer_mode || (form.display_settings.timer_enabled ? 'custom' : 'off');
  const timerEnabled = timerMode !== 'off';
  const timerMinutes = Math.max(1, Math.min(120, Number.parseInt(form.display_settings.timer_minutes, 10) || 10));
  const timerExpiryBehavior = form.display_settings.timer_expiry_behavior || 'hide';
  const previewProductName = selectedProduct?.name || __("Selected product will appear here", "cartlane");
  const previewProductPrice = selectedProduct?.price_formatted ?
    toPlainPrice(selectedProduct.price_formatted) :
    __("Choose a product to preview price", "cartlane");
  const previewStyles = {
    classic: {
      wrapper: 'is-classic',
      badge: 'is-classic',
      productImage: 'is-classic',
      cta: 'is-classic'
    },
    highlight: {
      wrapper: 'is-highlight',
      accentBar: true,
      badge: 'is-highlight',
      productImage: 'is-highlight',
      cta: 'is-highlight'
    },
    minimal: {
      wrapper: 'is-minimal',
      badge: 'is-minimal',
      cta: 'is-minimal'
    }
  };
  const previewClasses = previewStyles[previewTemplate] || previewStyles.classic;

  const moveDisplayItem = (key, direction) => {
    const currentIndex = displayOrder.indexOf(key);
    const nextIndex = currentIndex + direction;

    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= displayOrder.length) {
      return;
    }

    const nextOrder = [...displayOrder];
    [nextOrder[currentIndex], nextOrder[nextIndex]] = [nextOrder[nextIndex], nextOrder[currentIndex]];
    setDisplay('display_order', nextOrder);
  };

  const previewContent = {
    headline: (
      <p key="headline" className="cartlane-order-bumps-preview__headline">
        {previewHeadline}
      </p>
    ),
    product_summary: (
      <p key="product_summary" className="cartlane-order-bumps-preview__summary">
        {previewProductName}
        <span aria-hidden="true">-</span>
        <strong className="cartlane-type-number">{previewProductPrice}</strong>
      </p>
    ),
    description: (
      <p key="description" className="cartlane-order-bumps-preview__description">{previewDescription}</p>
    ),
    timer: timerEnabled ? (
      <div key="timer" className="cartlane-order-bumps-preview__timer">
        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{timerMode === 'global' ? __("Uses checkout timer", "cartlane") : sprintf(
          /* translators: %d is the number of minutes in the order bump offer timer. */
          __("%d min offer timer", "cartlane"),
          timerMinutes
        )}</span>
      </div>
    ) : null,
    cta_button: (
      <button
        key="cta_button"
        type="button"
        className={cn('cartlane-order-bumps-preview__cta cartlane-type-button', previewClasses.cta)}>
        {ctaText}
      </button>
    )
  };

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page">
      <header className="cartlane-order-bumps-hero">
        <div>
          <h1 className="cartlane-order-bumps-title cartlane-type-heading-lg">
            {isNew ? __("New checkout offer.", "cartlane") : form.title || __("Edit checkout offer.", "cartlane")}
          </h1>
        </div>
        <div className="cartlane-order-bumps-hero-actions">
          <Button type="button" variant="secondary" size="lg" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {__("Back", "cartlane")}
          </Button>
          <Button type="button" size="lg" onClick={save} disabled={!form.product_id || saving} loading={saving}>
            {!saving && <Sparkles className="h-4 w-4" aria-hidden="true" />}
            {isNew ? __("Create bump", "cartlane") : __("Save changes", "cartlane")}
          </Button>
        </div>
      </header>

      <div className="cartlane-order-bumps-editor-grid">
        <div className="cartlane-order-bumps-editor-main">
          <SegmentedControl
            ariaLabel={__("Order bump editor sections", "cartlane")}
            className="cartlane-order-bumps-editor-tabs"
            onChange={setActiveSection}
            options={ORDER_BUMP_EDITOR_TABS}
            size="sm"
            value={activeSection}
          />

          {activeSection === 'setup' ? (
            <section className="cartlane-order-bumps-panel">
            <CardHeader
              className="cartlane-order-bumps-panel__header"
              title={__("Basic settings", "cartlane")}
              action={<StatusBadge status={form.status ? 'active' : 'inactive'} size="sm" />}
            />
            <div className="cartlane-order-bumps-panel__body">
              <FieldRow label={__("Bump title", "cartlane")}>
                <input
                  className="cartlane-order-bumps-field cartlane-type-body"
                  value={form.title}
                  onChange={(event) => setField('title', event.target.value)}
                  placeholder={__("Checkout Upsell - Protein Bar", "cartlane")}
                />
              </FieldRow>

              <FieldRow label={__("Product", "cartlane")}>
                <div className="cartlane-order-bumps-product-search">
                  <SearchField
                    size="lg"
                    value={productSearch}
                    onChange={(nextValue) => { setProductSearch(nextValue); setProductPage(1); setProductResults([]); }}
                    onFocus={() => { setProductSearchActive(true); setProductPage(1); }}
                    placeholder={__("Search products...", "cartlane")}
                    ariaLabel={__("Search products", "cartlane")}
                    clearable
                  />
                  {!!productError && (
                    <Alert type="error" compact onDismiss={() => setProductError('')}>
                      {productError}
                    </Alert>
                  )}
                  {productSearchActive && (
                    <div className="cartlane-order-bumps-product-results" aria-label={__("Product search results", "cartlane")}>
                      {productResults.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => selectProduct(product)}
                          className="cartlane-order-bumps-product-result"
                        >
                          {!!product.image && <img src={product.image} width={36} height={36} alt="" />}
                          <span>
                            <strong>{product.name}</strong>
                            <small className="cartlane-type-number">{toPlainPrice(product.price_formatted)}</small>
                          </span>
                        </button>
                      ))}
                      {productLoading && <div className="cartlane-order-bumps-product-message" role="status">{__("Searching products...", "cartlane")}</div>}
                      {!productLoading && !productError && productResults.length === 0 && <div className="cartlane-order-bumps-product-message">{__("No products found.", "cartlane")}</div>}
                      {productHasMore && (
                        <button type="button" className="cartlane-order-bumps-product-more cartlane-type-button" disabled={productLoading} onClick={() => setProductPage((page) => page + 1)}>
                          {productLoading ? __("Loading more products...", "cartlane") : __("Load more products", "cartlane")}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {!!selectedProduct && (
                  <div className="cartlane-order-bumps-selected-product">
                    {!!selectedProduct.image && <img src={selectedProduct.image} width={36} height={36} alt="" />}
                    <span>{selectedProduct.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProduct(null);
                        setField('product_id', '');
                        setProductSearch('');
                        setProductPage(1);
                        setProductSearchActive(false);
                      }}
                      aria-label={__("Remove selected product", "cartlane")}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </FieldRow>

              <TemplatePicker value={activeTemplate} onChange={(value) => setField('template', value)} canUseHighlight={canUseHighlightTemplate} />

              <FieldRow label={__("Show when", "cartlane")}>
                <div className="cartlane-order-bumps-select is-wide">
                  <select
                    className="cartlane-select-reset"
                    value={form.condition_type}
                    onChange={(event) => setField('condition_type', event.target.value)}
                  >
                    {CONDITIONS.map((condition) => (
                      <option key={condition.value} value={condition.value}>{condition.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </div>
              </FieldRow>

              <label className="cartlane-order-bumps-toggle-row">
                <span>
                  <strong>{__("Bump active", "cartlane")}</strong>
                  <small>{__("Only active bumps are shown on checkout.", "cartlane")}</small>
                </span>
                <span className="cartlane-order-bumps-switch">
                  <input
                    type="checkbox"
                    checked={!!form.status}
                    onChange={(event) => setField('status', event.target.checked ? 1 : 0)}
                  />
                  <span aria-hidden="true" />
                </span>
              </label>
            </div>
            </section>
          ) : null}

          {activeSection === 'advanced' ? (
            <section className="cartlane-order-bumps-panel">
            <CardHeader
              className="cartlane-order-bumps-panel__header"
              title={__("Offer timer", "cartlane")}
              action={<Badge variant="neutral" rounded="full">{timerMode}</Badge>}
            />
            <div className="cartlane-order-bumps-panel__body">
              {canUseCountdownTimer ? (
                <>
                  <FieldRow label={__("Timer source", "cartlane")} note={__("Choose whether this bump ignores timers, follows Checkout Manager, or uses its own timer.", "cartlane")}>
                    <div className="cartlane-order-bumps-select is-wide">
                      <select
                        className="cartlane-select-reset"
                        value={timerMode}
                        onChange={(event) => {
                          const value = event.target.value;
                          setForm((current) => ({
                            ...current,
                            display_settings: {
                              ...current.display_settings,
                              timer_mode: value,
                              timer_enabled: value !== 'off'
                            }
                          }));
                        }}
                      >
                        {TIMER_MODE_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </FieldRow>

                  {timerEnabled && (
                    <div className="cartlane-order-bumps-field-grid">
                      {timerMode === 'custom' && (
                        <FieldRow label={__("Timer duration", "cartlane")} note={__("Use 5-15 minutes for stronger but believable urgency.", "cartlane")}>
                          <div className="cartlane-order-bumps-unit-field">
                            <input
                              type="number"
                              value={timerMinutes}
                              onChange={(event) => setDisplay('timer_minutes', Math.max(1, Math.min(120, Number.parseInt(event.target.value, 10) || 10)))}
                              className="cartlane-type-body"
                            />
                            <span>{__("minutes", "cartlane")}</span>
                          </div>
                        </FieldRow>
                      )}
                      <FieldRow label={__("After expiry", "cartlane")} note={timerMode === 'global' ? __("Runs when the Checkout Manager timer reaches zero.", "cartlane") : __("Hide, disable, or keep the expired bump visible.", "cartlane")}>
                        <div className="cartlane-order-bumps-select is-wide">
                          <select
                            className="cartlane-select-reset"
                            value={timerExpiryBehavior}
                            onChange={(event) => setDisplay('timer_expiry_behavior', event.target.value)}
                          >
                            {TIMER_EXPIRY_BEHAVIORS.map((option) => (
                              <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                          </select>
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </FieldRow>
                    </div>
                  )}
                </>
              ) : (
                <LockedFeatureCard
                  title={__("Per-bump timers are Pro", "cartlane")}
                  description={__("Free keeps one global Checkout Manager countdown. Pro unlocks off/global/custom timer source, duration, and expiry behavior for each bump.", "cartlane")}
                />
              )}
            </div>
            </section>
          ) : null}

          {activeSection === 'content' ? (
            <section className="cartlane-order-bumps-panel">
            <CardHeader
              className="cartlane-order-bumps-panel__header"
              title={__("Display content", "cartlane")}
            />
            <div className="cartlane-order-bumps-panel__body">
              <div className="cartlane-order-bumps-field-grid">
                <FieldRow label={__("Headline", "cartlane")}>
                  <input className="cartlane-order-bumps-field cartlane-type-body" value={form.display_settings.headline || ''} onChange={(event) => setDisplay('headline', event.target.value)} />
                </FieldRow>
                <FieldRow label={__("CTA text", "cartlane")}>
                  <input className="cartlane-order-bumps-field cartlane-type-body" value={ctaText} onChange={(event) => setDisplay('cta_text', event.target.value)} />
                </FieldRow>
              </div>
              <FieldRow label={__("Description", "cartlane")}>
                <textarea className="cartlane-order-bumps-field cartlane-type-body" value={form.display_settings.description || ''} onChange={(event) => setDisplay('description', event.target.value)} rows={3} />
              </FieldRow>
              <FieldRow label={__("Badge text", "cartlane")}>
                <input className="cartlane-order-bumps-field cartlane-type-body" value={form.display_settings.badge_text || ''} onChange={(event) => setDisplay('badge_text', event.target.value)} />
              </FieldRow>
            </div>
            </section>
          ) : null}

          {activeSection === 'advanced' ? (
            <section className="cartlane-order-bumps-panel">
              <CardHeader
                className="cartlane-order-bumps-panel__header"
                title={__("Display order", "cartlane")}
              />
              <div className="cartlane-order-bumps-panel__body">
                {canUseCustomDisplayOrder ? (
                  <div className="cartlane-order-bumps-sort-list">
                    {displayOrder.map((key, index) => {
                      const item = DISPLAY_ORDER_ITEMS.find((entry) => entry.key === key);
                      if (!item) return null;

                      return (
                        <div key={item.key} className="cartlane-order-bumps-sort-item">
                          <GripVertical className="h-4 w-4" aria-hidden="true" />
                          <span>{item.label}</span>
                          <button type="button" onClick={() => moveDisplayItem(item.key, -1)} disabled={index === 0} aria-label={sprintf(
                            /* translators: %s is the order bump display item label. */
                            __("Move %s up", "cartlane"),
                            item.label
                          )}>
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button type="button" onClick={() => moveDisplayItem(item.key, 1)} disabled={index === displayOrder.length - 1} aria-label={sprintf(
                            /* translators: %s is the order bump display item label. */
                            __("Move %s down", "cartlane"),
                            item.label
                          )}>
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <LockedFeatureCard
                    title={__("Custom display order is Pro", "cartlane")}
                    description={__("Free uses the optimized default block order. Pro unlocks reorder controls for product summary, headline, timer, description, and CTA.", "cartlane")}
                  />
                )}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="cartlane-order-bumps-editor-side">
          <section className="cartlane-order-bumps-panel">
            <CardHeader
              className="cartlane-order-bumps-panel__header"
              title={__("Live preview", "cartlane")}
              action={(
                <Badge variant="neutral" rounded="full">
                  {previewTemplate}
                </Badge>
              )}
            />
            <div className="cartlane-order-bumps-panel__body">
              <div className={cn('cartlane-order-bumps-preview', previewClasses.wrapper)}>
                {previewClasses.accentBar && <div className="cartlane-order-bumps-preview__accent" />}
                <div className="cartlane-order-bumps-preview__top">
                  <span className={cn('cartlane-order-bumps-preview__badge', previewClasses.badge)}>{previewBadgeText}</span>
                  <span className="cartlane-order-bumps-preview__template">{previewTemplate}</span>
                </div>
                <div className="cartlane-order-bumps-preview__content">
                  <span className="cartlane-order-bumps-preview__checkbox" aria-hidden="true" />
                  {selectedProduct?.image && previewTemplate !== 'minimal' && (
                    <img src={selectedProduct.image} alt={selectedProduct.name} width={64} height={64} className={cn('cartlane-order-bumps-preview__image', previewClasses.productImage)} />
                  )}
                  <div>{displayOrder.map((item) => previewContent[item])}</div>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
