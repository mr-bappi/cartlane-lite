import { memo, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, X } from 'lucide-react';
import { cn } from '../lib/utils.js';
import { __, sprintf } from '../lib/i18n.js';
import { useDebouncedValue } from '../lib/useDebouncedValue.js';
import { Badge } from './UI/index.jsx';

function getEntityLabel(type) {
  if (type === 'page') {
    return __('Page', 'cartlane');
  }

  if (type === 'product') {
    return __('Product', 'cartlane');
  }

  return __('Item', 'cartlane');
}

function EntitySearchPicker({
  label,
  value,
  onChange,
  type,
  placeholder,
  search
}) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const generatedId = useId();
  const fieldId = `cartlane-entity-search-${String(generatedId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const listboxId = `${fieldId}-results`;
  const debouncedQuery = useDebouncedValue(query, 220);
  const entityLabel = getEntityLabel(type);
  const trimmedQuery = debouncedQuery.trim();

  const queryFn = typeof search === 'function' ? search : null;

  const { data: selectionData } = useQuery({
    queryKey: ['entity-search-selection', type, value],
    queryFn: () => queryFn({ id: value }),
    enabled: Boolean(value) && Boolean(queryFn),
    staleTime: 60_000,
    gcTime: 5 * 60_000
  });

  const { data: searchData, isLoading } = useQuery({
    queryKey: ['entity-search', type, debouncedQuery],
    queryFn: () => queryFn({ q: debouncedQuery }),
    enabled: Boolean(queryFn) && isOpen && trimmedQuery.length >= 1,
    staleTime: 10_000,
    gcTime: 2 * 60_000
  });

  const selectedItem = useMemo(() => selectionData?.items?.[0] || null, [selectionData?.items]);
  const items = useMemo(() => searchData?.items || [], [searchData?.items]);
  const showResults = isOpen && trimmedQuery.length >= 1;
  const inputPlaceholder = selectedItem && !query
    ? sprintf(
      /* translators: %s is an entity type such as product or page. */
      __('Search another %s...', 'cartlane'),
      String(entityLabel).toLowerCase()
    )
    : placeholder;

  let searchResults;
  if (isLoading) {
    searchResults = <div className="cartlane-entity-search__message cartlane-type-body">{__('Searching...', 'cartlane')}</div>;
  } else if (items.length === 0) {
    searchResults = <div className="cartlane-entity-search__message cartlane-type-body">{__('No results found.', 'cartlane')}</div>;
  } else {
    searchResults = (
      <div className="cartlane-entity-search__list">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onChange(item.id);
              setQuery('');
              setIsOpen(false);
            }}
            className={cn(
              'cartlane-entity-search__option',
              String(item.id) === String(value) && 'is-selected'
            )}
            role="option"
            aria-selected={String(item.id) === String(value)}
          >
            <span className="cartlane-entity-search__option-copy">
              <span className="cartlane-entity-search__option-title cartlane-type-button">{item.title}</span>
              <span className="cartlane-entity-search__option-meta cartlane-type-meta-xs">{item.meta || `#${item.id}`}</span>
            </span>
            <Badge className="cartlane-entity-search__option-id" variant="neutral" rounded="full" size="xs">
              {sprintf(
                /* translators: %s is an entity ID. */
                __('#%s', 'cartlane'),
                item.id
              )}
            </Badge>
          </button>
        ))}
      </div>
    );
  }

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

  return (
    <div ref={rootRef} className="cartlane-entity-search">
      {label && <label htmlFor={fieldId} className="cartlane-entity-search__label cartlane-type-label">{label}</label>}

      <div className={cn('cartlane-entity-search__panel', isOpen && 'is-open')}>
        {selectedItem && !query && (
          <div className="cartlane-entity-search__selected">
            <div className="cartlane-entity-search__selected-copy">
              <div className="cartlane-entity-search__selected-meta">
                <Badge className="cartlane-entity-search__badge" variant="neutral" rounded="full" size="xs">
                  {entityLabel}
                </Badge>
                <span className="cartlane-entity-search__state cartlane-type-meta-xs">{__('Selected', 'cartlane')}</span>
              </div>
              <div className="cartlane-entity-search__title cartlane-type-button">{selectedItem.title}</div>
              <div className="cartlane-entity-search__meta cartlane-type-meta-xs">{selectedItem.meta || `#${selectedItem.id}`}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                onChange(null);
                setQuery('');
                setIsOpen(false);
              }}
              className="cartlane-entity-search__clear"
              aria-label={__('Clear selection', 'cartlane')}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="cartlane-entity-search__input-shell">
          <Search className="cartlane-entity-search__icon" aria-hidden="true" />
          <input
            id={fieldId}
            name={fieldId}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setIsOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setIsOpen(false);
              }
            }}
            placeholder={inputPlaceholder}
            className="cartlane-entity-search__input cartlane-type-body"
            role="combobox"
            aria-autocomplete="list"
            aria-controls={showResults ? listboxId : undefined}
            aria-expanded={showResults}
            aria-label={label || sprintf(
              /* translators: %s is an entity type such as product or page. */
              __('%s search', 'cartlane'),
              entityLabel
            )}
          />
        </div>

        {showResults && (
          <div id={listboxId} className="cartlane-entity-search__results" role="listbox">
            {searchResults}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(EntitySearchPicker);
