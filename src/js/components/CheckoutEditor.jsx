import { useCallback, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAdminPageActions } from '../app/adminActions.jsx';
import { api } from '../api/index.js';
import { __ } from '../lib/i18n.js';
import { useProAccess } from '../lib/proAccess.js';
import { CheckoutFieldsPanel, getVisibleCheckoutFields } from './checkout/CheckoutFieldsPanel.jsx';
import {
  CheckoutEditorTabs,
  CheckoutSetupSection,
  CheckoutSignalsSection
} from './checkout/CheckoutPanels.jsx';
import { CheckoutPreview } from './checkout/CheckoutPreview.jsx';
import { StatusPill } from './checkout/CheckoutShared.jsx';
import { StoreExperienceLoading, StoreExperienceShell } from './store-experience/StoreExperienceShell.jsx';
import {
  getCheckoutColorPreset,
  getCheckoutPreviewClassName,
  normalizeCheckoutSettings,
} from './checkout/utils.js';
import '../../css/routes/checkout.css';

export default function CheckoutEditor() {
  const { registerSaveHandler, setDirtyState } = useAdminPageActions();
  const qc = useQueryClient();
  const [settings, setSettings] = useState(null);
  const [original, setOriginal] = useState(null);
  const [activeSection, setActiveSection] = useState('setup');
  const [previewViewport, setPreviewViewport] = useState('desktop');
  const [previewState, setPreviewState] = useState('default');

  const { data: settingsData, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  useEffect(() => {
    if (!settingsData) return;
    const normalized = normalizeCheckoutSettings(settingsData);
    setSettings(normalized);
    setOriginal(JSON.stringify(normalized));
  }, [settingsData]);

  const { mutateAsync: save } = useMutation({
    mutationFn: api.saveSettings,
    onSuccess() {
      setOriginal(JSON.stringify(settings));
      qc.invalidateQueries(['settings']);
    },
  });

  const set = (key, value) => setSettings((current) => ({ ...current, [key]: value }));
  const hasChanges = settings && JSON.stringify(settings) !== original;

  useEffect(() => {
    setDirtyState(Boolean(hasChanges));
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);

  const saveCurrentPage = useCallback(async () => {
    if (!hasChanges) return;
    await save(settings);
  }, [hasChanges, save, settings]);

  useEffect(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);

  const { isPro } = useProAccess('checkout');

  if (isLoading || !settings) {
    return (
      <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page">
        <StoreExperienceLoading title={__('Checkout', 'cartlane')} />
      </div>
    );
  }

  const countdownMinutes = Number.parseInt(settings.cartlane_checkout_countdown_mins, 10) || 15;
  const stockThreshold = Number.parseInt(settings.cartlane_checkout_stock_threshold, 10) || 5;
  const checkoutColorPreset = getCheckoutColorPreset(settings, isPro);
  const checkoutPreviewClassName = getCheckoutPreviewClassName(checkoutColorPreset);
  const optimized = settings.cartlane_checkout_optimized === 'yes';
  const countdownEnabled = settings.cartlane_checkout_countdown === 'yes';
  const trustBadgesEnabled = settings.cartlane_checkout_trust_badges === 'yes';
  const multistepEnabled = settings.cartlane_checkout_multistep === 'yes';
  const stockScarcityEnabled = settings.cartlane_checkout_stock_scarcity !== 'no';
  const visibleFields = getVisibleCheckoutFields(settings.cartlane_field_settings);

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page">
      <StoreExperienceShell
        ariaLabel={__('Checkout store experience editor', 'cartlane')}
        title={__('Checkout', 'cartlane')}
        status={<StatusPill enabled={optimized} compact />}
        tabs={<CheckoutEditorTabs activeSection={activeSection} onChange={setActiveSection} />}
        previewState={previewState}
        previewStateOptions={[
          { value: 'default', label: __('Default checkout', 'cartlane') },
          { value: 'validation', label: __('Validation', 'cartlane') },
          { value: 'offer', label: __('Checkout offer', 'cartlane') },
          { value: 'low-stock', label: __('Low stock', 'cartlane') },
        ]}
        onPreviewStateChange={setPreviewState}
        previewViewport={previewViewport}
        onPreviewViewportChange={setPreviewViewport}
        previewTitle={__('Checkout storefront', 'cartlane')}
        preview={(
          <CheckoutPreview
            checkoutPreviewClassName={checkoutPreviewClassName}
            countdownEnabled={countdownEnabled}
            countdownMinutes={countdownMinutes}
            multistepEnabled={multistepEnabled}
            optimized={optimized}
            previewState={previewState}
            selectedTrustItems={settings.cartlane_checkout_trust_items}
            stockScarcityEnabled={stockScarcityEnabled}
            stockThreshold={stockThreshold}
            trustBadgesEnabled={trustBadgesEnabled}
            visibleFields={visibleFields}
          />
        )}
      >
        {'setup' === activeSection && (
          <div id="cartlane-checkout-panel-setup">
            <CheckoutSetupSection
              checkoutColorPreset={checkoutColorPreset}
              isPro={isPro}
              multistepEnabled={multistepEnabled}
              optimized={optimized}
              setSetting={set}
            />
          </div>
        )}

        {'fields' === activeSection && (
          <div id="cartlane-checkout-panel-fields">
            <CheckoutFieldsPanel
              fieldSettings={settings.cartlane_field_settings}
              onChange={(value) => set('cartlane_field_settings', value)}
            />
          </div>
        )}

        {'signals' === activeSection && (
          <div id="cartlane-checkout-panel-signals">
            <CheckoutSignalsSection
              countdownEnabled={countdownEnabled}
              countdownMinutes={countdownMinutes}
              selectedTrustItems={settings.cartlane_checkout_trust_items}
              setSetting={set}
              onPreviewStateChange={setPreviewState}
              stockScarcityEnabled={stockScarcityEnabled}
              stockThreshold={stockThreshold}
              trustBadgesEnabled={trustBadgesEnabled}
            />
          </div>
        )}

      </StoreExperienceShell>
    </div>
  );
}
