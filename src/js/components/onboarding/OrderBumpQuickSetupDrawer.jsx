import { useCallback, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/index.js';
import { __, sprintf } from '../../lib/i18n.js';
import EntitySearchPicker from '../EntitySearchPicker.jsx';
import {
  Alert,
  Badge,
  Button,
  FormField,
  Icon,
  SegmentedControl,
  UIDialog,
  UIDialogDescription,
  UIDialogHeader,
  UIDialogTitle,
  UIDrawerContent,
  UIInput,
} from '../UI/index.jsx';

const TEMPLATE_OPTIONS = [
  { value: 'classic', label: __('Classic', 'cartlane') },
  { value: 'minimal', label: __('Minimal', 'cartlane') },
];

function toEntity(product) {
  const meta = [product.price_text || product.price_formatted, product.sku ? `SKU ${product.sku}` : '']
    .filter(Boolean)
    .join(' · ');

  return {
    id: product.id,
    title: product.name,
    meta,
  };
}

export function OrderBumpQuickSetupDrawer({ open, onOpenChange, onCreated }) {
  const queryClient = useQueryClient();
  const productCache = useRef(new Map());
  const [productId, setProductId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [title, setTitle] = useState('');
  const [template, setTemplate] = useState('classic');

  const searchProducts = useCallback(async ({ q, id, page = 1 }) => {
    if (id) {
      const cachedProduct = productCache.current.get(String(id));
      if (cachedProduct) return { items: [toEntity(cachedProduct)] };
      const products = await api.searchProducts({ id });
      return { items: products.map(toEntity) };
    }

    const response = await api.searchProductPage({ q: q || '', page });
    const products = response.items || [];
    products.forEach((product) => {
      productCache.current.set(String(product.id), product);
    });

    return { items: products.map(toEntity), hasMore: response.hasMore, page: response.page };
  }, []);

  const createMutation = useMutation({
    mutationFn: () => api.createBump({
      title: title.trim() || sprintf(
        /* translators: %s is a WooCommerce product name. */
        __('Add %s at checkout', 'cartlane'),
        selectedProduct?.name || __('this product', 'cartlane')
      ),
      product_id: Number(productId),
      condition_type: 'all',
      template,
      status: 1,
      priority: 0,
    }),
    onSuccess: (createdBump) => {
      queryClient.setQueryData(['bump', createdBump.id], createdBump);
      queryClient.invalidateQueries({ queryKey: ['bumps'] });
      queryClient.invalidateQueries({ queryKey: ['onboarding'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'overview'] });
      clearDraft();
      onCreated?.(createdBump);
    },
  });

  function clearDraft() {
    productCache.current.clear();
    setProductId(null);
    setSelectedProduct(null);
    setTitle('');
    setTemplate('classic');
  }

  function resetDraft() {
    clearDraft();
    createMutation.reset();
  }

  function handleOpenChange(nextOpen) {
    if (!nextOpen && createMutation.isPending) return;
    if (nextOpen) createMutation.reset();
    if (!nextOpen) resetDraft();
    onOpenChange?.(nextOpen);
  }

  function selectProduct(nextProductId) {
    const normalizedId = nextProductId ? String(nextProductId) : '';
    setProductId(nextProductId || null);
    setSelectedProduct(normalizedId ? productCache.current.get(normalizedId) || null : null);
  }

  const canCreate = Boolean(productId && selectedProduct) && !createMutation.isPending;

  return (
    <UIDialog open={open} onOpenChange={handleOpenChange}>
      <UIDrawerContent
        className="cartlane-onboarding-bump-drawer"
        aria-busy={createMutation.isPending}
      >
        <UIDialogHeader className="cartlane-onboarding-bump-drawer__header">
          <span className="cartlane-onboarding-eyebrow cartlane-type-label">
            {__('Order Bump quick setup', 'cartlane')}
          </span>
          <UIDialogTitle>{__('Create your first checkout offer', 'cartlane')}</UIDialogTitle>
          <UIDialogDescription>
            {__('Choose one relevant product, publish the offer, then refine it in the full editor.', 'cartlane')}
          </UIDialogDescription>
        </UIDialogHeader>

        <div className="cartlane-onboarding-bump-drawer__body cartlane-scrollbar">
          {createMutation.isError ? (
            <div role="alert">
              <Alert type="error">
                {createMutation.error?.message || __('CartLane could not create the checkout offer.', 'cartlane')}
              </Alert>
            </div>
          ) : null}

          <section className="cartlane-onboarding-bump-drawer__section" aria-labelledby="cartlane-onboarding-bump-product">
            <div className="cartlane-onboarding-bump-drawer__section-heading">
              <span className="cartlane-onboarding-bump-drawer__step cartlane-type-ordinal">01</span>
              <div>
                <h3 id="cartlane-onboarding-bump-product" className="cartlane-type-heading-sm">
                  {__('Choose an offer product', 'cartlane')}
                </h3>
                <p className="cartlane-type-meta-xs">
                  {__('Select a simple, relevant add-on that is already published in WooCommerce.', 'cartlane')}
                </p>
              </div>
            </div>

            <EntitySearchPicker
              label={__('Offer product', 'cartlane')}
              value={productId}
              onChange={selectProduct}
              type="product"
              placeholder={__('Search products by name or SKU…', 'cartlane')}
              search={searchProducts}
            />

            {selectedProduct ? (
              <div className="cartlane-onboarding-bump-preview" aria-live="polite">
                <div className="cartlane-onboarding-bump-preview__media">
                  {selectedProduct.image ? (
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      width={56}
                      height={56}
                    />
                  ) : (
                    <Icon name="gift" size={20} />
                  )}
                </div>
                <div className="cartlane-onboarding-bump-preview__copy">
                  <Badge variant="neutral" rounded="full" size="xs">
                    {__('WooCommerce product', 'cartlane')}
                  </Badge>
                  <strong className="cartlane-type-button">{selectedProduct.name}</strong>
                  <span className="cartlane-type-meta-xs">
                    {[selectedProduct.price_formatted, selectedProduct.sku ? `SKU ${selectedProduct.sku}` : '']
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </div>
                <span className="cartlane-onboarding-bump-preview__status cartlane-type-label">
                  <Icon name="check" size={13} />
                  {__('Selected', 'cartlane')}
                </span>
              </div>
            ) : null}
          </section>

          <section className="cartlane-onboarding-bump-drawer__section" aria-labelledby="cartlane-onboarding-bump-presentation">
            <div className="cartlane-onboarding-bump-drawer__section-heading">
              <span className="cartlane-onboarding-bump-drawer__step cartlane-type-ordinal">02</span>
              <div>
                <h3 id="cartlane-onboarding-bump-presentation" className="cartlane-type-heading-sm">
                  {__('Set the presentation', 'cartlane')}
                </h3>
                <p className="cartlane-type-meta-xs">
                  {__('The full editor remains available after creation.', 'cartlane')}
                </p>
              </div>
            </div>

            <FormField
              label={__('Offer name', 'cartlane')}
              description={__('Leave blank and CartLane will create a clear product-based name.', 'cartlane')}
            >
              <UIInput
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder={selectedProduct
                  ? sprintf(
                    /* translators: %s is a WooCommerce product name. */
                    __('Add %s at checkout', 'cartlane'),
                    selectedProduct.name
                  )
                  : __('Add a useful product at checkout', 'cartlane')}
                maxLength={190}
              />
            </FormField>

            <div className="cartlane-onboarding-bump-drawer__field">
              <span className="cartlane-type-label">{__('Checkout style', 'cartlane')}</span>
              <SegmentedControl
                ariaLabel={__('Checkout offer style', 'cartlane')}
                value={template}
                onChange={setTemplate}
                options={TEMPLATE_OPTIONS}
                fullWidth
              />
              <p className="cartlane-type-meta-xs">
                {__('Classic adds stronger emphasis. Minimal keeps the checkout more restrained.', 'cartlane')}
              </p>
            </div>
          </section>

          <Alert type="info" compact>
            {__('Quick setup uses the product’s current WooCommerce price. It does not simulate or apply a hidden discount.', 'cartlane')}
          </Alert>

          <div className="cartlane-onboarding-bump-drawer__publish-note">
            <Icon name="check" size={18} />
            <div>
              <strong className="cartlane-type-button">{__('Publish as active', 'cartlane')}</strong>
              <p className="cartlane-type-meta-xs">
                {__('The offer is created for all eligible carts and opens immediately in the existing editor.', 'cartlane')}
              </p>
            </div>
          </div>
        </div>

        <footer className="cartlane-onboarding-bump-drawer__footer">
          <Button
            type="button"
            variant="secondary"
            onClick={() => handleOpenChange(false)}
            disabled={createMutation.isPending}
          >
            {__('Cancel', 'cartlane')}
          </Button>
          <Button
            type="button"
            onClick={() => createMutation.mutate()}
            loading={createMutation.isPending}
            disabled={!canCreate}
          >
            {__('Create and open editor', 'cartlane')}
          </Button>
        </footer>
      </UIDrawerContent>
    </UIDialog>
  );
}
