import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api/index.js';

const FILTER_KEYS = ['status', 'payment_method', 'date_from', 'date_to', 'min_total', 'max_total'];
const VALID_VIEWS = new Set(['all', 'needs_action', 'processing', 'completed']);
const SEARCH_DEBOUNCE_MS = 300;

function readView(params) {
  const rawView = params.get('view') || 'all';
  const view = rawView === 'needs-action' ? 'needs_action' : rawView;
  return VALID_VIEWS.has(view) ? view : 'all';
}

function readPage(params) {
  const page = Number.parseInt(params.get('page') || '1', 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

function setOrDelete(params, key, value) {
  const nextValue = String(value ?? '').trim();
  if (nextValue) params.set(key, nextValue);
  else params.delete(key);
}

export function useOrdersController() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(() => searchParams.get('search') || '');
  const view = readView(searchParams);
  const page = readPage(searchParams);
  useEffect(() => {
    const currentSearch = searchParams.get('search') || '';
    if (searchInput === currentSearch) return undefined;

    const timer = window.setTimeout(() => {
      setSearchParams((current) => {
        const next = new window.URLSearchParams(current);
        setOrDelete(next, 'search', searchInput);
        next.delete('page');
        return next;
      });
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [searchInput, searchParams, setSearchParams]);

  const filters = useMemo(() => {
    const result = {};
    FILTER_KEYS.forEach((key) => {
      const value = searchParams.get(key) || '';
      if (value) result[key] = value;
    });
    return result;
  }, [searchParams]);

  const queryParams = useMemo(() => ({
    view,
    page,
    per_page: 20,
    search: searchParams.get('search') || '',
    ...filters,
  }), [filters, page, searchParams, view]);

  const query = useQuery({
    queryKey: ['orders', 'list', queryParams],
    queryFn: () => api.getOrders(queryParams),
    placeholderData: (previous) => previous,
    staleTime: 30_000,
  });
  const updateParams = (mutator) => {
    setSearchParams((current) => {
      const next = new window.URLSearchParams(current);
      mutator(next);
      return next;
    });
  };

  const setView = (nextView) => updateParams((next) => {
    if (nextView && nextView !== 'all') next.set('view', nextView);
    else next.delete('view');
    next.delete('page');
  });

  const setPage = (nextPage) => updateParams((next) => {
    const normalized = Math.max(1, Number(nextPage) || 1);
    if (normalized === 1) next.delete('page');
    else next.set('page', String(normalized));
  });

  const applyFilters = (nextFilters) => updateParams((next) => {
    FILTER_KEYS.forEach((key) => setOrDelete(next, key, nextFilters?.[key]));
    next.delete('page');
  });

  const resetFilters = () => updateParams((next) => {
    FILTER_KEYS.forEach((key) => next.delete(key));
    next.delete('page');
  });

  const openOrder = (orderId) => updateParams((next) => {
    setOrDelete(next, 'order', orderId);
  });

  const hasAdvancedFilters = FILTER_KEYS.some((key) => Boolean(filters[key]));
  const hasSearch = Boolean(searchParams.get('search'));

  return {
    ...query,
    data: query.data || null,
    view,
    page,
    filters,
    searchInput,
    setSearchInput,
    setView,
    setPage,
    applyFilters,
    resetFilters,
    openOrder,
    hasAdvancedFilters,
    hasSearch,
    selectedOrderId: searchParams.get('order') || '',
  };
}

export { FILTER_KEYS, SEARCH_DEBOUNCE_MS };
