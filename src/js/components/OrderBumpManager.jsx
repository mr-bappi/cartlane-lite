import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/index.js';
import { __ } from '../lib/i18n.js';
import { OrderBumpsListPage } from './order-bumps/OrderBumpsListPage.jsx';
import { OrderBumpEditor } from './order-bumps/OrderBumpEditor.jsx';
import { Alert, Button, Spinner, ToastStack, TOAST_AUTO_DISMISS_MS } from './UI/index.jsx';
import '../../css/routes/order-bumps.css';

export default function OrderBumpManager() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const routeBumpId = Number.parseInt(params.id || '', 10);
  const hasRouteBump = Number.isFinite(routeBumpId) && routeBumpId > 0;
  const searchParams = new window.URLSearchParams(location.search || '');
  const returnToFunnelId = searchParams.get('from') === 'funnel'
    ? Number.parseInt(searchParams.get('funnel') || '', 10)
    : 0;
  const hasFunnelReturn = Number.isFinite(returnToFunnelId) && returnToFunnelId > 0;
  const returnSearch = hasFunnelReturn ? `?from=funnel&funnel=${returnToFunnelId}` : '';

  const {
    data: routeBump,
    isLoading: routeBumpLoading,
    isError: routeBumpError,
    error: routeBumpErrorDetails
  } = useQuery({
    queryKey: ['bump', routeBumpId],
    queryFn: () => api.getBump(routeBumpId),
    enabled: hasRouteBump,
    staleTime: 45_000,
    gcTime: 10 * 60_000
  });

  useEffect(() => {
    if (!toast?.message || toast.type === 'error') return undefined;

    const timerId = window.setTimeout(() => {
      setToast(null);
    }, TOAST_AUTO_DISMISS_MS);

    return () => window.clearTimeout(timerId);
  }, [toast?.message, toast?.type]);

  const notify = (nextToast) => {
    setToast(nextToast);
  };

  const openEditor = (bump) => {
    setEditing(bump);

    if (bump?.id) {
      navigate(`/order-bumps/${bump.id}${returnSearch}`);
    }
  };

  const closeEditor = () => {
    setEditing(null);
    navigate(`/order-bumps${returnSearch}`);
  };

  const activeBump = hasRouteBump ? routeBump : editing;
  let pageContent;

  if (hasRouteBump && routeBumpLoading) {
    pageContent = (
      <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page">
        <div className="cartlane-order-bumps-loading"><Spinner /></div>
      </div>
    );
  } else if (hasRouteBump && routeBumpError) {
    pageContent = (
      <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page">
        <Alert type="error">
          {routeBumpErrorDetails?.message || __("Order bump failed to load.", "cartlane")}
        </Alert>
        <Button type="button" variant="secondary" onClick={closeEditor}>
          {__("Back to order bumps", "cartlane")}
        </Button>
      </div>
    );
  } else if (activeBump !== null && activeBump !== undefined) {
    pageContent = (
      <OrderBumpEditor
        bump={activeBump}
        onBack={closeEditor}
        onNotify={notify}
      />
    );
  } else {
    pageContent = (
      <OrderBumpsListPage
        onEdit={openEditor}
        onNotify={notify}
        onReturnToFunnel={hasFunnelReturn ? () => navigate(`/funnels/${returnToFunnelId}`) : undefined}
        returnToFunnelId={hasFunnelReturn ? returnToFunnelId : 0}
      />
    );
  }

  return (
    <>
      <ToastStack
        toasts={[{
          id: 'order-bumps-action-feedback',
          type: toast?.type || 'info',
          message: toast?.message || '',
          onDismiss: () => setToast(null)
        }]}
      />

      {pageContent}
    </>
  );
}
