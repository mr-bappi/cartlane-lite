import { useCallback, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Spinner } from './UI/index.jsx';
import { useAdminPageActions } from '../app/adminActions.jsx';
import { api } from '../api/index.js';
import { __ } from '../lib/i18n.js';
import { useProAccess } from '../lib/proAccess.js';
import { CheckoutModulesPanel, CheckoutStylePanel } from './checkout/CheckoutPanels.jsx';
import { CheckoutPreview } from './checkout/CheckoutPreview.jsx';
import { StatusPill } from './checkout/CheckoutShared.jsx';
import { getCheckoutColorPreset, getCheckoutPreviewClassName } from './checkout/utils.js';
import '../../css/routes/checkout.css';


export default function CheckoutEditor() {
  const { registerSaveHandler, setDirtyState } = useAdminPageActions();
  const qc = useQueryClient();
  const [settings, setSettings] = useState(null);
  const [original, setOriginal] = useState(null);

  const { data: settingsData, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  useEffect(() => {
    if (!settingsData) return;
    setSettings(settingsData);
    setOriginal(JSON.stringify(settingsData));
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
  const countdownMinutes = Number.parseInt(settings?.cartlane_checkout_countdown_mins, 10) || 15;
  const checkoutColorPreset = getCheckoutColorPreset(settings, isPro);
  const checkoutPreviewClassName = getCheckoutPreviewClassName(checkoutColorPreset);

  if (isLoading || !settings) {
    return (
      <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page">
        <div className="cartlane-checkout-loading">
          <Spinner />
        </div>
      </div>
    );
  }

  const optimized = settings.cartlane_checkout_optimized === 'yes';
  const countdownEnabled = settings.cartlane_checkout_countdown === 'yes';
  const trustBadgesEnabled = settings.cartlane_checkout_trust_badges === 'yes';
  const multistepEnabled = settings.cartlane_checkout_multistep === 'yes';

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page">
      <header className="cartlane-checkout-hero">
        <div>
          <h1 className="cartlane-checkout-title cartlane-type-heading-lg">{__('Checkout Editor', 'cartlane')}</h1>
          <p className="cartlane-checkout-subtitle cartlane-type-meta-md">
            {__('Tune urgency, trust cues, and checkout styling from one compact production surface.', 'cartlane')}
          </p>
        </div>
        <StatusPill enabled={optimized} />
      </header>

      <section className="cartlane-checkout-grid">
        <div className="cartlane-checkout-panel-stack">
          <CheckoutModulesPanel
            countdownEnabled={countdownEnabled}
            countdownMinutes={countdownMinutes}
            multistepEnabled={multistepEnabled}
            optimized={optimized}
            setSetting={set}
            trustBadgesEnabled={trustBadgesEnabled}
          />
          <CheckoutStylePanel
            checkoutColorPreset={checkoutColorPreset}
            isPro={isPro}
            setSetting={set}
          />
        </div>

        <CheckoutPreview
          checkoutPreviewClassName={checkoutPreviewClassName}
          countdownEnabled={countdownEnabled}
          countdownMinutes={countdownMinutes}
          multistepEnabled={multistepEnabled}
          trustBadgesEnabled={trustBadgesEnabled}
        />
      </section>
    </div>
  );
}
