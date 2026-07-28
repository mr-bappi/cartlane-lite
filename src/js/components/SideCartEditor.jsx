import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Spinner } from './UI/index.jsx';
import { useAdminPageActions } from '../app/adminActions.jsx';
import { api } from '../api/index.js';
import { __ } from "../lib/i18n.js";
import { DEFAULT_PRESETS } from './side-cart/config.js';
import { SideCartBehaviorPanel, SideCartVisualPanel } from './side-cart/SideCartPanels.jsx';
import { SideCartPreview } from './side-cart/SideCartPreview.jsx';
import { StatusPill } from './side-cart/SideCartShared.jsx';
import {
  getSideCartCurrencySymbol,
  getSideCartPreviewClassName,
  normalizeSideCartSettings
} from './side-cart/utils.js';
import '../../css/routes/side-cart.css';

const currencySymbol = getSideCartCurrencySymbol();

export default function SideCartEditor() {
  const { registerSaveHandler, setDirtyState } = useAdminPageActions();
  const qc = useQueryClient();
  const [settings, setSettings] = useState(null);
  const [original, setOriginal] = useState(null);

  const { data: settingsData, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });

  useEffect(() => {
    if (!settingsData) return;
    const normalized = normalizeSideCartSettings(settingsData);
    setSettings(normalized);
    setOriginal(JSON.stringify(normalized));
  }, [settingsData]);

  const { mutateAsync: save } = useMutation({
    mutationFn: api.saveSettings,
    onSuccess() {
      setOriginal(JSON.stringify(settings));
      qc.invalidateQueries(['settings']);
    }
  });

  const hasChanges = settings && JSON.stringify(settings) !== original;

  useEffect(() => {
    setDirtyState(Boolean(hasChanges));
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);

  const set = (key, value) => setSettings((current) => ({ ...current, [key]: value }));
  const saveCurrentPage = useCallback(async () => {
    if (!hasChanges) return;
    await save(settings);
  }, [hasChanges, save, settings]);

  useEffect(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);

  const layout = settings?.cartlane_side_cart_layout || DEFAULT_PRESETS.cartlane_side_cart_layout;
  const theme = settings?.cartlane_side_cart_theme || DEFAULT_PRESETS.cartlane_side_cart_theme;
  const radius = settings?.cartlane_side_cart_radius || DEFAULT_PRESETS.cartlane_side_cart_radius;
  const accent = settings?.cartlane_side_cart_accent || DEFAULT_PRESETS.cartlane_side_cart_accent;
  const freeShippingGoal = Number(settings?.cartlane_side_cart_free_shipping || 0);
  const previewClassName = useMemo(
    () => getSideCartPreviewClassName({ accent, layout, radius, theme }),
    [accent, layout, radius, theme]
  );

  if (isLoading || !settings) {
    return (
      <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page">
        <div className="cartlane-sidecart-loading"><Spinner /></div>
      </div>
    );
  }

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page">
      <header className="cartlane-sidecart-hero">
        <div>
          <h1 className="cartlane-sidecart-title cartlane-type-heading-lg">{__("Side Cart Editor", "cartlane")}</h1>
          <p className="cartlane-sidecart-subtitle cartlane-type-meta-md">
            {__("Drawer behavior, cart content, and storefront preview.", "cartlane")}
          </p>
        </div>
        <StatusPill enabled={settings.cartlane_side_cart_enabled === 'yes'} />
      </header>

      <section className="cartlane-sidecart-grid">
        <div className="cartlane-sidecart-panel-stack">
          <SideCartBehaviorPanel
            currencySymbol={currencySymbol}
            freeShippingGoal={freeShippingGoal}
            settings={settings}
            setSetting={set}
          />
          <SideCartVisualPanel
            accent={accent}
            layout={layout}
            radius={radius}
            setSetting={set}
            theme={theme}
          />
        </div>

        <SideCartPreview
          currencySymbol={currencySymbol}
          freeShippingGoal={freeShippingGoal}
          previewClassName={previewClassName}
        />
      </section>
    </div>
  );
}
