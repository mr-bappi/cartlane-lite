import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAdminPageActions } from '../app/adminActions.jsx';
import { api } from '../api/index.js';
import { __ } from "../lib/i18n.js";
import { DEFAULT_PRESETS } from './side-cart/config.js';
import {
  SideCartBehaviorSection,
  SideCartDesignSection,
  SideCartEditorTabs,
  SideCartRewardSection
} from './side-cart/SideCartPanels.jsx';
import { SideCartPreview } from './side-cart/SideCartPreview.jsx';
import { StatusPill } from './side-cart/SideCartShared.jsx';
import { StoreExperienceLoading, StoreExperienceShell } from './store-experience/StoreExperienceShell.jsx';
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
  const [activeSection, setActiveSection] = useState('behavior');
  const [previewViewport, setPreviewViewport] = useState('desktop');
  const [previewState, setPreviewState] = useState('cart');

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
  const position = settings?.cartlane_side_cart_position || DEFAULT_PRESETS.cartlane_side_cart_position;
  const width = settings?.cartlane_side_cart_width || DEFAULT_PRESETS.cartlane_side_cart_width;
  const freeShippingGoal = Number(settings?.cartlane_side_cart_free_shipping || 0);
  const previewClassName = useMemo(
    () => getSideCartPreviewClassName({ accent, layout, position, radius, theme, width }),
    [accent, layout, position, radius, theme, width]
  );

  if (isLoading || !settings) {
    return (
      <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page">
        <StoreExperienceLoading title={__("Side Cart", "cartlane")} />
      </div>
    );
  }

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page">
      <StoreExperienceShell
        ariaLabel={__('Side cart store experience editor', 'cartlane')}
        title={__("Side Cart", "cartlane")}
        status={<StatusPill enabled={settings.cartlane_side_cart_enabled === 'yes'} />}
        tabs={<SideCartEditorTabs activeSection={activeSection} onChange={setActiveSection} />}
        previewState={previewState}
        previewStateOptions={[
          { value: 'cart', label: __('Cart with items', 'cartlane') },
          { value: 'empty', label: __('Empty cart', 'cartlane') },
          { value: 'reward', label: __('Reward unlocked', 'cartlane') },
          { value: 'recommendation', label: __('Recommendation', 'cartlane') },
        ]}
        onPreviewStateChange={setPreviewState}
        previewViewport={previewViewport}
        onPreviewViewportChange={setPreviewViewport}
        previewTitle={__('Side cart storefront', 'cartlane')}
        preview={(
          <SideCartPreview
            currencySymbol={currencySymbol}
            freeShippingGoal={freeShippingGoal}
            previewClassName={previewClassName}
            previewState={previewState}
            showCoupon={settings.cartlane_side_cart_show_coupon === 'yes'}
            showReward={settings.cartlane_side_cart_show_reward === 'yes'}
            showViewCart={settings.cartlane_side_cart_show_view_cart === 'yes'}
          />
        )}
      >
        {'behavior' === activeSection && (
          <div id="cartlane-sidecart-panel-behavior">
            <SideCartBehaviorSection settings={settings} setSetting={set} />
          </div>
        )}

        {'design' === activeSection && (
          <div id="cartlane-sidecart-panel-design">
            <SideCartDesignSection
              accent={accent}
              layout={layout}
              position={position}
              radius={radius}
              setSetting={set}
              theme={theme}
              width={width}
            />
          </div>
        )}

        {'reward' === activeSection && (
          <div id="cartlane-sidecart-panel-reward">
            <SideCartRewardSection
              currencySymbol={currencySymbol}
              settings={settings}
              setSetting={set}
            />
          </div>
        )}
      </StoreExperienceShell>
    </div>
  );
}
