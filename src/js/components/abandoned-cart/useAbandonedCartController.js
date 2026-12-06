import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/index.js';
import { useAdminPageActions } from '../../app/adminActions.jsx';
import { decodeHtmlEntities } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import {
  cartlaneAdminConfig,
  currencySymbol,
  EMAIL_MESSAGE_DEFAULTS,
  emailMessageKey,
  getBarWidthClass,
  normalizeHexColor,
  rangeToDates,
  sortRecentCarts,
  toDelay,
  VIEW_RANGES
} from './abandonedCartUtils.js';

export default function useAbandonedCartController() {
  const { registerSaveHandler, setDirtyState } = useAdminPageActions();
  const qc = useQueryClient();
  const [settings, setSettings] = useState(null);
  const [original, setOriginal] = useState(null);
  const [testEmail, setTestEmail] = useState('');
  const [testNum, setTestNum] = useState(1);
  const [testSent, setTestSent] = useState(false);
  const [testError, setTestError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedCartId, setSelectedCartId] = useState(null);
  const [editingEmailNumber, setEditingEmailNumber] = useState(null);
  const [viewRange, setViewRange] = useState('all');
  const [emailPreview, setEmailPreview] = useState(null);
  const [settingsDrawerOpen, setSettingsDrawerOpen] = useState(false);
  const [pipelineAnimated, setPipelineAnimated] = useState(false);

  const { data: settingsData, isLoading: loadingSettings } = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setPipelineAnimated(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchTerm.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [searchTerm]);

  const abandonFilters = useMemo(
    () => ({
      page,
      per_page: 10,
      status: statusFilter === 'all' ? '' : statusFilter,
      search: debouncedSearch,
      ...rangeToDates(viewRange)
    }),
    [debouncedSearch, page, statusFilter, viewRange]
  );

  const { data: abandonData, isLoading: loadingAbandoned } = useQuery({
    queryKey: ['abandoned', abandonFilters],
    queryFn: () => api.getAbandoned(abandonFilters),
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });

  const { data: selectedCart, isLoading: loadingSelectedCart } = useQuery({
    queryKey: ['abandoned-cart', selectedCartId],
    queryFn: () => api.getAbandonedCart(selectedCartId),
    enabled: Boolean(selectedCartId),
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });

  useEffect(() => {
    if (!settingsData) return;
    setSettings(settingsData);
    setOriginal(JSON.stringify(settingsData));
    setTestEmail((current) => current || cartlaneAdminConfig.adminEmail || '');
  }, [settingsData]);

  const { mutateAsync: saveSettings } = useMutation({
    mutationFn: api.saveSettings,
    onSuccess() {
      setOriginal(JSON.stringify(settings));
      qc.invalidateQueries({ queryKey: ['settings'] });
    }
  });

  const { mutate: sendTest, isPending: sendingTest } = useMutation({
    mutationFn: ({ email, num }) => api.testEmail(String(email || '').trim(), num),
    onMutate() {
      setTestError('');
      setTestSent(false);
    },
    onSuccess() {
      setTestError('');
      setTestSent(true);
    },
    onError(error) {
      setTestSent(false);
      setTestError(error?.message || __('Failed to send email. Check your mail configuration.', 'cartlane'));
    }
  });

  const { mutate: previewEmail, isPending: loadingPreview } = useMutation({
    mutationFn: (num) => api.previewAbandonedEmail(num),
    onSuccess(data) {
      setEmailPreview(data);
    }
  });

  const { mutate: resendEmail, isPending: resendingEmail } = useMutation({
    mutationFn: ({ id, num }) => api.resendAbandonedEmail(id, num),
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['abandoned'] });
      if (selectedCartId) {
        qc.invalidateQueries({ queryKey: ['abandoned-cart', selectedCartId] });
      }
    }
  });

  const { mutate: deleteCart, isPending: deletingCart } = useMutation({
    mutationFn: api.deleteAbandonedCart,
    onSuccess() {
      setSelectedCartId(null);
      qc.invalidateQueries({ queryKey: ['abandoned'] });
    }
  });

  const set = useCallback((key, value) => setSettings((current) => ({ ...current, [key]: value })), []);
  const hasChanges = settings && JSON.stringify(settings) !== original;
  const stats = abandonData?.stats || {};
  const scheduler = abandonData?.scheduler || {};
  const carts = useMemo(() => abandonData?.items || abandonData?.carts || [], [abandonData?.carts, abandonData?.items]);
  const pagination = abandonData?.pagination || { page, per_page: 10, total: carts.length, total_pages: 1 };
  const abandonedCurrency = abandonData?.currency || cartlaneAdminConfig.currency || {};
  const abandonedCurrencySymbol = decodeHtmlEntities(abandonedCurrency.symbol || currencySymbol);
  const activeSettings = useMemo(() => settings || {}, [settings]);
  const activeBrandColor = normalizeHexColor(activeSettings.cartlane_abandon_brand_color || '#B85C28');
  const totalAbandoned = Number(stats.total_abandoned || pagination.total || carts.length || 0);
  const totalRecovered = Number(stats.total_recovered || 0);
  const revenueRecovered = Number(stats.revenue_recovered || 0);
  const emailsSentTotal = Number(stats.emails_sent || carts.reduce((total, cart) => total + Number(cart.emails_sent || 0), 0));
  const idleRevenue = Number(
    stats.revenue_abandoned ||
    stats.total_abandoned_revenue ||
    carts.reduce((total, cart) => total + Number(cart.cart_total || 0), 0)
  );
  const recoveryRate = totalAbandoned > 0 ? totalRecovered / totalAbandoned : 0;
  const avgCartValue = totalAbandoned > 0 ? idleRevenue / totalAbandoned : 0;
  const revenuePerSend = emailsSentTotal > 0 ? revenueRecovered / emailsSentTotal : 0;
  const emailsPerCart = totalAbandoned > 0 ? emailsSentTotal / totalAbandoned : 0;
  const recoveredBarWidthClass = getBarWidthClass(recoveryRate * 100);
  const emailsBarWidthClass = getBarWidthClass(Math.min(100, emailsPerCart / 3 * 100));
  const topRecoveringEmail = stats.top_recovering_email || null;
  const topRecoveringEmailNumber = Number(topRecoveringEmail?.email_number || 0);
  const bestSendTimeMinutes = Number(topRecoveringEmail?.delay_minutes || 0);
  const hasRecoveryEmailStats = topRecoveringEmailNumber > 0;
  const bestSendTimeLabel = bestSendTimeMinutes > 0 ? toDelay(bestSendTimeMinutes) : __('No recovery yet', 'cartlane');
  const topRecoveringEmailLabel = hasRecoveryEmailStats ? __('No.', 'cartlane') + ` ${topRecoveringEmailNumber}` : __('No recovery yet', 'cartlane');
  const currentViewLabel = stats.view_label || __('All time', 'cartlane');

  const getEmailMessageValue = useCallback(
    (number, field) => {
      const value = activeSettings[emailMessageKey(number, field)];
      return value === undefined || value === null || value === false || value === '' ? EMAIL_MESSAGE_DEFAULTS[number]?.[field] || '' : value;
    },
    [activeSettings]
  );

  const setEmailMessageValue = useCallback(
    (number, field, value) => set(emailMessageKey(number, field), value),
    [set]
  );

  const sequenceRows = [
    {
      emailNumber: 1,
      number: '01',
      label: __('Friendly reminder', 'cartlane'),
      subtitle: __('Just a nudge - no pressure yet', 'cartlane'),
      value: activeSettings.cartlane_abandon_email_1_delay || 60,
      onChange: (value) => set('cartlane_abandon_email_1_delay', Number.parseInt(value, 10) || 60),
      onEdit: () => setEditingEmailNumber(1)
    },
    {
      emailNumber: 2,
      number: '02',
      label: __('Discount follow-up', 'cartlane'),
      subtitle: __('Your strongest recoverer - add a coupon if needed', 'cartlane'),
      value: activeSettings.cartlane_abandon_email_2_delay || 1440,
      onChange: (value) => set('cartlane_abandon_email_2_delay', Number.parseInt(value, 10) || 1440),
      couponValue: activeSettings.cartlane_abandon_coupon_2 || '',
      onCouponChange: (value) => set('cartlane_abandon_coupon_2', value),
      onEdit: () => setEditingEmailNumber(2)
    },
    {
      emailNumber: 3,
      number: '03',
      label: __('Final reminder', 'cartlane'),
      subtitle: __('A final reminder without unsupported urgency', 'cartlane'),
      value: activeSettings.cartlane_abandon_email_3_delay || 4320,
      onChange: (value) => set('cartlane_abandon_email_3_delay', Number.parseInt(value, 10) || 4320),
      couponValue: activeSettings.cartlane_abandon_coupon_3 || '',
      onCouponChange: (value) => set('cartlane_abandon_coupon_3', value),
      onEdit: () => setEditingEmailNumber(3)
    }
  ];
  const editingEmail = sequenceRows.find((row) => row.emailNumber === editingEmailNumber) || null;
  const recoveryEnabled = (activeSettings.cartlane_abandon_enabled || 'yes') === 'yes';
  const marketingConsentRequired = activeSettings.cartlane_abandon_require_marketing_consent === 'yes';
  const capturePhoneEnabled = (activeSettings.cartlane_abandon_capture_phone || 'yes') === 'yes';
  const senderName = activeSettings.cartlane_abandon_email_from_name || cartlaneAdminConfig.siteName || __('CartLane Store', 'cartlane');
  const senderEmail = activeSettings.cartlane_abandon_email_from_email || cartlaneAdminConfig.adminEmail || '';
  const minCartValue = Number(activeSettings.cartlane_abandon_min_cart_value || 0);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const root = document.documentElement;
    root.style.setProperty('--cartlane-ac-brand', activeBrandColor);

    return () => {
      root.style.removeProperty('--cartlane-ac-brand');
    };
  }, [activeBrandColor]);

  useEffect(() => {
    setDirtyState(Boolean(hasChanges));
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);

  const saveCurrentPage = useCallback(async () => {
    if (!hasChanges) return;
    await saveSettings(settings);
  }, [hasChanges, saveSettings, settings]);

  const appendEmailBodyToken = useCallback(
    (token) => {
      if (!editingEmailNumber) return;
      const currentBody = getEmailMessageValue(editingEmailNumber, 'body');
      const separator = currentBody && !currentBody.endsWith('\n') ? '\n' : '';
      setEmailMessageValue(editingEmailNumber, 'body', `${currentBody}${separator}${token}`);
    },
    [editingEmailNumber, getEmailMessageValue, setEmailMessageValue]
  );

  useEffect(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);

  const timeline = useMemo(
    () => sortRecentCarts(carts).slice(0, 8),
    [carts]
  );

  return {
    abandonedCurrency,
    abandonedCurrencySymbol,
    appendEmailBodyToken,
    avgCartValue,
    bestSendTimeLabel,
    capturePhoneEnabled,
    carts,
    currentViewLabel,
    deleteCart,
    deletingCart,
    editingEmail,
    emailPreview,
    emailsBarWidthClass,
    emailsPerCart,
    emailsSentTotal,
    getEmailMessageValue,
    hasChanges,
    hasRecoveryEmailStats,
    idleRevenue,
    loadingAbandoned,
    loadingPreview,
    loadingSelectedCart,
    loadingSettings,
    marketingConsentRequired,
    minCartValue,
    page,
    pagination,
    pipelineAnimated,
    previewEmail,
    recoveredBarWidthClass,
    recoveryEnabled,
    recoveryRate,
    resendEmail,
    resendingEmail,
    revenuePerSend,
    revenueRecovered,
    saveCurrentPage,
    scheduler,
    searchTerm,
    selectedCart,
    selectedCartId,
    senderEmail,
    senderName,
    sendTest,
    sendingTest,
    sequenceRows,
    set,
    setEmailMessageValue,
    setEmailPreview,
    setEditingEmailNumber,
    setPage,
    setSearchTerm,
    setSelectedCartId,
    setSettingsDrawerOpen,
    setStatusFilter,
    setTestEmail,
    setTestError,
    setTestNum,
    setTestSent,
    setViewRange,
    settings,
    settingsDrawerOpen,
    statusFilter,
    testEmail,
    testError,
    testNum,
    testSent,
    timeline,
    topRecoveringEmailLabel,
    totalAbandoned,
    totalRecovered,
    viewRange,
    viewRanges: VIEW_RANGES
  };
}
