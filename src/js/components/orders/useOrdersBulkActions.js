import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/index.js';
import { buildOrdersCsv } from './ordersUtils.js';

function downloadCsv(rows) {
  const csv = buildOrdersCsv(rows);
  const link = document.createElement('a');
  link.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
  link.download = 'cartlane-orders.csv';
  link.click();
}

export function useOrdersBulkActions(rows = []) {
  const queryClient = useQueryClient();
  const [selectedIds, setSelectedIds] = useState([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState('');

  const visibleIds = useMemo(() => rows.map((row) => Number(row.id)), [rows]);
  const selectedRows = useMemo(
    () => rows.filter((row) => selectedIds.includes(Number(row.id))),
    [rows, selectedIds]
  );

  useEffect(() => {
    setSelectedIds((current) => {
      const next = current.filter((id) => visibleIds.includes(id));
      return next.length === current.length ? current : next;
    });
  }, [visibleIds]);

  const allVisibleSelected = rows.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
  const someVisibleSelected = visibleIds.some((id) => selectedIds.includes(id));
  const canComplete = selectedRows.length > 0 && selectedRows.every(
    (row) => row.action_state?.primary_action?.key === 'mark_completed'
  );

  const mutation = useMutation({
    mutationFn: async (ids) => {
      const results = await Promise.allSettled(ids.map((id) => api.runOrderAction(id, 'mark_completed')));
      const failures = results.filter((result) => result.status === 'rejected');
      if (failures.length) {
        throw new Error(`${failures.length} selected order${failures.length === 1 ? '' : 's'} could not be completed.`);
      }
      return results;
    },
    onSuccess() {
      setSelectedIds([]);
      setConfirmOpen(false);
      setError('');
    },
    onError(err) {
      setError(err?.message || 'Selected orders could not be completed.');
    },
    onSettled() {
      queryClient.invalidateQueries({ queryKey: ['orders', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'overview'] });
    },
  });

  return {
    selectedIds,
    selectedRows,
    selectedCount: selectedRows.length,
    allVisibleSelected,
    someVisibleSelected,
    canComplete,
    confirmOpen,
    error,
    isCompleting: mutation.isPending,
    toggleOrder(orderId) {
      const id = Number(orderId);
      setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    },
    toggleAll() {
      setSelectedIds((current) => {
        if (allVisibleSelected) return current.filter((id) => !visibleIds.includes(id));
        return Array.from(new Set([...current, ...visibleIds]));
      });
    },
    clearSelection() {
      setSelectedIds([]);
      setError('');
    },
    exportSelected() {
      if (selectedRows.length) downloadCsv(selectedRows);
    },
    requestComplete() {
      if (!canComplete) return;
      setError('');
      setConfirmOpen(true);
    },
    setConfirmOpen,
    confirmComplete() {
      if (!canComplete || mutation.isPending) return;
      mutation.mutate(selectedRows.map((row) => Number(row.id)));
    },
  };
}
