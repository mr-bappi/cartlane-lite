import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAdminPageActions } from '../../../app/adminActions.jsx';
import { api } from '../../../api/index.js';
import { getAdminColorPreset, normalizeAdminColorPreset } from '../../../lib/adminTheme.js';

function getAdminConfig() {
  return window.cartlaneAdmin || {};
}

export function useSettings() {
  const { registerSaveHandler, setDirtyState } = useAdminPageActions();
  const queryClient = useQueryClient();
  const [settings, setSettings] = useState(null);
  const [original, setOriginal] = useState(null);
  const persistedPresetRef = useRef(normalizeAdminColorPreset(getAdminConfig().adminColorPreset));

  const settingsQuery = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  useEffect(() => {
    if (!settingsQuery.data) return;

    const nextSettings = settingsQuery.data;
    persistedPresetRef.current = normalizeAdminColorPreset(
      nextSettings.cartlane_admin_color_preset
    );
    setSettings(nextSettings);
    setOriginal(JSON.stringify(nextSettings));
  }, [settingsQuery.data]);

  useEffect(() => {
    const themeRoot = document.querySelector('.cartlane-admin-theme');
    if (!themeRoot || !settings) return;

    themeRoot.dataset.cartlanePreset = normalizeAdminColorPreset(
      settings.cartlane_admin_color_preset
    );
  }, [settings]);

  useEffect(() => () => {
    const themeRoot = document.querySelector('.cartlane-admin-theme');
    if (!themeRoot) return;

    themeRoot.dataset.cartlanePreset = persistedPresetRef.current;
  }, []);

  const saveMutation = useMutation({
    mutationFn: api.saveSettings,
    onSuccess(_response, savedSettings) {
      persistedPresetRef.current = normalizeAdminColorPreset(
        savedSettings.cartlane_admin_color_preset
      );
      setSettings(savedSettings);
      setOriginal(JSON.stringify(savedSettings));
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  const setSetting = useCallback((key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
  }, []);

  const hasChanges = Boolean(settings && JSON.stringify(settings) !== original);

  useEffect(() => {
    setDirtyState(hasChanges);
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);

  const saveCurrentPage = useCallback(async () => {
    if (!hasChanges || !settings) return;
    await saveMutation.mutateAsync(settings);
  }, [hasChanges, saveMutation, settings]);

  useEffect(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);

  const discardChanges = useCallback(() => {
    if (!settingsQuery.data) return;

    setSettings(settingsQuery.data);
    setOriginal(JSON.stringify(settingsQuery.data));
    saveMutation.reset();
  }, [saveMutation, settingsQuery.data]);

  const activePreset = useMemo(
    () => getAdminColorPreset(settings?.cartlane_admin_color_preset),
    [settings?.cartlane_admin_color_preset]
  );

  const persistedPreset = useMemo(
    () => normalizeAdminColorPreset(
      settingsQuery.data?.cartlane_admin_color_preset ?? persistedPresetRef.current
    ),
    [settingsQuery.data?.cartlane_admin_color_preset]
  );

  const presetChanged = Boolean(
    settings && normalizeAdminColorPreset(settings.cartlane_admin_color_preset) !== persistedPreset
  );

  const moduleCount = useMemo(() => [
    settings?.cartlane_side_cart_enabled === 'yes',
    settings?.cartlane_checkout_optimized === 'yes',
  ].filter(Boolean).length, [
    settings?.cartlane_checkout_optimized,
    settings?.cartlane_side_cart_enabled,
  ]);

  const config = getAdminConfig();
  const woocommerceConnected = Boolean(
    config.woocommerce?.active ?? config.wc?.active ?? config.wc?.version
  );

  return {
    activePreset,
    config,
    discardChanges,
    hasChanges,
    isLoading: settingsQuery.isLoading,
    keepData: settings?.cartlane_keep_data_on_uninstall === 'yes',
    loadError: settingsQuery.error,
    moduleCount,
    presetChanged,
    retry: settingsQuery.refetch,
    saveCurrentPage,
    saveError: saveMutation.error,
    saving: saveMutation.isPending,
    setSetting,
    settings,
    woocommerceConnected,
  };
}
