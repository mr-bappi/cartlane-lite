import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api/index.js';
import { __ } from '../../lib/i18n.js';

const ALLOWED_ORDER_ACTIONS = new Set(['confirm_payment', 'mark_completed']);

const ACTION_SUCCESS_MESSAGES = {
  confirm_payment: __('Payment confirmed in WooCommerce.', 'cartlane'),
  mark_completed: __('Order marked completed in WooCommerce.', 'cartlane'),
};

function readOrderId(searchParams) {
  const value = Number.parseInt(searchParams.get('order') || '', 10);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export function useOrderDetailController() {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const [requestedAction, setRequestedAction] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [actionStarting, setActionStarting] = useState(false);
  const actionLockRef = useRef(false);
  const orderId = readOrderId(searchParams);

  const detailQuery = useQuery({
    queryKey: ['orders', 'detail', orderId],
    queryFn: () => api.getOrder(orderId),
    enabled: orderId > 0,
    staleTime: 15_000,
  });

  const primaryAction = detailQuery.data?.action_state?.primary_action || null;
  const rawPrimaryActionKey = String(primaryAction?.key || '');
  const primaryActionKey = ALLOWED_ORDER_ACTIONS.has(rawPrimaryActionKey) ? rawPrimaryActionKey : '';

  useEffect(() => {
    setRequestedAction(null);
    setSuccessMessage('');
  }, [orderId]);

  useEffect(() => {
    if (!requestedAction) return;
    if (requestedAction.key !== primaryActionKey) {
      setRequestedAction(null);
    }
  }, [primaryActionKey, requestedAction]);

  const mutation = useMutation({
    mutationFn: ({ action }) => api.runOrderAction(orderId, action),
    onSuccess: async (_result, variables) => {
      setRequestedAction(null);
      setSuccessMessage(ACTION_SUCCESS_MESSAGES[variables.action] || __('Order updated in WooCommerce.', 'cartlane'));
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['orders', 'detail', orderId] }),
        queryClient.invalidateQueries({ queryKey: ['orders', 'list'] }),
      ]);
    },
    onSettled: () => {
      actionLockRef.current = false;
      setActionStarting(false);
    },
  });

  const isMutating = actionStarting || mutation.isPending;

  const closeDrawer = () => {
    if (isMutating) return;
    setSearchParams((current) => {
      const next = new window.URLSearchParams(current);
      next.delete('order');
      return next;
    });
  };

  const requestPrimaryAction = () => {
    if (!primaryActionKey || isMutating) return;
    setRequestedAction({ ...primaryAction, key: primaryActionKey });
    mutation.reset();
  };
  const confirmAction = () => {
    if (!requestedAction?.key || isMutating || actionLockRef.current) return;
    actionLockRef.current = true;
    setActionStarting(true);
    mutation.mutate({ action: requestedAction.key });
  };

  return {
    actionError: mutation.error?.message || '',
    confirmAction,
    closeDrawer,
    data: detailQuery.data || null,
    error: detailQuery.error,
    isError: detailQuery.isError,
    isLoading: detailQuery.isLoading,
    isMutating,
    open: orderId > 0,
    orderId,
    primaryAction: primaryActionKey ? primaryAction : null,
    refetch: detailQuery.refetch,
    requestPrimaryAction,
    requestedAction,
    setRequestedAction,
    successMessage,
  };
}
