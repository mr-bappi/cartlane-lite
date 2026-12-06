import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { PackageCheck, Search, X } from 'lucide-react';
import { Badge } from '../UI/index.jsx';
import { api } from '../../api/index.js';
import { useDebouncedValue } from '../../lib/useDebouncedValue.js';
import { __, sprintf } from '../../lib/i18n.js';


function normalizeSearchProduct(item) {
  return {
    id: Number(item?.id || 0),
    title: item?.name || item?.title || '',
    meta: [item?.price_text || item?.price_formatted, item?.sku ? `SKU ${item.sku}` : ''].filter(Boolean).join(' · '),
    imageUrl: item?.image || item?.image_url || item?.imageUrl || '',
  };
}

function normalizeIdList(value) {
  if (!Array.isArray(value)) return [];

  return Array.from(
    new Set(
      value
        .map((item) => Number.parseInt(item, 10))
        .filter((item) => Number.isInteger(item) && item > 0)
    )
  );
}

function normalizeProductItem(productId, item) {
  return {
    id: productId,
    title: item?.title || sprintf(
      /* translators: %d is a WooCommerce product ID. */
      __('Product #%d', 'cartlane'),
      productId
    ),
    meta: item?.meta || __('Selected product', 'cartlane'),
    imageUrl: item?.imageUrl || '',
  };
}

export function ProductPicker({
  label,
  description,
  value,
  onChange,
  error,
}) {
  const selectedIds = useMemo(() => normalizeIdList(value), [value]);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const generatedId = useId();
  const fieldId = `cartlane-recommendation-product-search-${String(generatedId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const listboxId = `${fieldId}-results`;
  const debouncedQuery = useDebouncedValue(query.trim(), 240);
  const selectedKey = selectedIds.join(',');

  const { data: selectedData } = useQuery({
    queryKey: ['recommendation-selected-products', selectedKey],
    queryFn: async () => {
      if (selectedIds.length === 0) {
        return { items: [] };
      }

      const responses = await Promise.all(
        selectedIds.map((productId) => api.searchProducts({ id: productId }).then((items) => ({ items: (items || []).map(normalizeSearchProduct) })).catch(() => ({ items: [] })))
      );

      return {
        items: responses.flatMap((response) => response?.items || []),
      };
    },
    enabled: selectedIds.length > 0,
    staleTime: 60_000,
    gcTime: 5 * 60_000,
  });

  const { data: searchData, isLoading, isError, error: searchError, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['recommendation-product-search', debouncedQuery],
    queryFn: ({ pageParam }) => api.searchProductPage({ q: debouncedQuery, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage?.hasMore ? (Number(lastPage.page) || 1) + 1 : undefined,
    enabled: isOpen,
    staleTime: 10_000,
    gcTime: 2 * 60_000,
  });

  const selectedById = useMemo(() => {
    const map = new Map();
    (selectedData?.items || []).forEach((item) => {
      map.set(Number(item.id), item);
    });
    return map;
  }, [selectedData?.items]);

  const selectedProducts = useMemo(
    () => selectedIds.map((productId) => normalizeProductItem(productId, selectedById.get(productId))),
    [selectedById, selectedIds]
  );

  const searchItems = useMemo(() => Array.from(new Map(
    (searchData?.pages || []).flatMap((page) => page?.items || []).map(normalizeSearchProduct).map((item) => [item.id, item])
  ).values()), [searchData?.pages]);
  const availableSearchItems = useMemo(
    () => searchItems.filter((item) => !selectedIds.includes(Number(item.id))),
    [searchItems, selectedIds]
  );
  const showResults = isOpen;

  useEffect(() => {
    if (!isOpen) return undefined;

    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen]);

  const addProduct = (productId) => {
    const normalizedId = Number.parseInt(productId, 10);
    if (!Number.isInteger(normalizedId) || normalizedId <= 0 || selectedIds.includes(normalizedId)) {
      return;
    }

    onChange([...selectedIds, normalizedId]);
    setQuery('');
    setIsOpen(false);
  };

  const removeProduct = (productId) => {
    onChange(selectedIds.filter((id) => id !== productId));
  };

  return (
    <div ref={rootRef} className="cartlane-recommendations-product-picker">
      <div className="cartlane-recommendations-product-picker__header">
        <div>
          {label && <label htmlFor={fieldId} className="cartlane-type-label">{label}</label>}
          {description && <p className="cartlane-type-meta-xs">{description}</p>}
        </div>
        <Badge variant="neutral" rounded="full" size="xs">
          {sprintf(
            /* translators: %d is the number of selected products. */
            __('%d selected', 'cartlane'),
            selectedIds.length
          )}
        </Badge>
      </div>

      <div className="cartlane-recommendations-product-picker__search">
        <Search className="cartlane-recommendations-product-picker__search-icon" aria-hidden="true" />
        <input
          id={fieldId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          placeholder={__('Search products by name or SKU', 'cartlane')}
          className="cartlane-recommendations-product-picker__input cartlane-type-body"
          role="combobox"
          aria-autocomplete="list"
          aria-controls={showResults ? listboxId : undefined}
          aria-expanded={showResults}
        />
      </div>

      {showResults && (
        <div id={listboxId} className="cartlane-recommendations-product-picker__results" role="listbox">
          {isLoading ? (
            <div className="cartlane-recommendations-product-picker__message cartlane-type-body">{__('Searching products...', 'cartlane')}</div>
          ) : isError ? (
            <div className="cartlane-recommendations-product-picker__message cartlane-type-body" role="alert">
              {searchError?.message || __('Product search is unavailable.', 'cartlane')}
            </div>
          ) : availableSearchItems.length === 0 ? (
            <div className="cartlane-recommendations-product-picker__message cartlane-type-body">
              {hasNextPage ? __('No unselected products on this page.', 'cartlane') : __('No products found.', 'cartlane')}
              {hasNextPage && (
                <button type="button" className="cartlane-recommendations-product-picker__more cartlane-type-button" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
                  {isFetchingNextPage ? __('Loading more products...', 'cartlane') : __('Load more products', 'cartlane')}
                </button>
              )}
            </div>
          ) : (
            <div className="cartlane-recommendations-product-picker__list">
              {availableSearchItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => addProduct(item.id)}
                  className="cartlane-recommendations-product-picker__option"
                  role="option"
                  aria-selected="false"
                >
                  <span className="cartlane-recommendations-product-picker__thumb" aria-hidden="true">
                    {item.imageUrl ? <img src={item.imageUrl} alt="" /> : <PackageCheck />}
                  </span>
                  <span className="cartlane-recommendations-product-picker__option-copy">
                    <strong className="cartlane-type-button">{item.title}</strong>
                    <span className="cartlane-type-meta-xs">{item.meta || sprintf(
                      /* translators: %d is a WooCommerce product ID. */
                      __('Product ID %d', 'cartlane'),
                      item.id
                    )}</span>
                  </span>
                  <span className="cartlane-recommendations-product-picker__option-id cartlane-type-label">
                    {sprintf(
                      /* translators: %d is a WooCommerce product ID. */
                      __('ID %d', 'cartlane'),
                      item.id
                    )}
                  </span>
                </button>
              ))}
              {hasNextPage && (
                <button
                  type="button"
                  className="cartlane-recommendations-product-picker__more cartlane-type-button"
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                >
                  {isFetchingNextPage ? __('Loading more products...', 'cartlane') : __('Load more products', 'cartlane')}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {selectedProducts.length > 0 ? (
        <div className="cartlane-recommendations-product-picker__selected" aria-label={__('Selected products', 'cartlane')}>
          {selectedProducts.map((product) => (
            <div key={product.id} className="cartlane-recommendations-product-picker__chip">
              <span className="cartlane-recommendations-product-picker__thumb" aria-hidden="true">
                {product.imageUrl ? <img src={product.imageUrl} alt="" /> : <PackageCheck />}
              </span>
              <span className="cartlane-recommendations-product-picker__chip-copy">
                <strong className="cartlane-type-button">{product.title}</strong>
                <span className="cartlane-type-meta-xs">{product.meta}</span>
              </span>
              <button
                type="button"
                className="cartlane-recommendations-product-picker__remove"
                onClick={() => removeProduct(product.id)}
                aria-label={sprintf(
                  /* translators: %s is a product title. */
                  __('Remove %s', 'cartlane'),
                  product.title
                )}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="cartlane-recommendations-product-picker__empty cartlane-type-meta-sm">
          {__('Search and select products instead of typing IDs manually.', 'cartlane')}
        </div>
      )}

      {error && <p className="cartlane-recommendations-editor__error cartlane-type-meta-xs">{error}</p>}
    </div>
  );
}
