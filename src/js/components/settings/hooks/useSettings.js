import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAdminPageActions } from '../../../app/adminActions.jsx';
import { api } from '../../../api/index.js';
import {
  getAdminColorPreset,
  getAdminFontPreset,
  normalizeAdminColorPreset,
  normalizeAdminFontPreset,
} from '../../../lib/adminTheme.js';

function getAdminConfig() {
  return window.cartlaneAdmin || {};
}

function getAdminThemeRoots() {
  const roots = [
    document.getElementById('cartlane-admin-app'),
    document.querySelector('.cartlane-admin-shell'),
  ].filter(Boolean);

  if (roots.length > 0) {
    return [...new Set(roots)];
  }

  const fallback = document.querySelector('.cartlane-admin-theme');
  return fallback ? [fallback] : [];
}

function applyAdminAppearance(colorPreset, fontPreset) {
  const normalizedColorPreset = normalizeAdminColorPreset(colorPreset);
  const normalizedFontPreset = normalizeAdminFontPreset(fontPreset);

  document.documentElement.dataset.cartlaneFontPreset = normalizedFontPreset;

  getAdminThemeRoots().forEach((themeRoot) => {
    themeRoot.dataset.cartlanePreset = normalizedColorPreset;
    themeRoot.dataset.cartlaneFontPreset = normalizedFontPreset;
  });
}

export function useSettings() {
  const { registerSaveHandler, setDirtyState } = useAdminPageActions();
  const queryClient = useQueryClient();
  const [settings, setSettings] = useState(null);
  const [original, setOriginal] = useState(null);
  const config = getAdminConfig();
  const persistedColorPresetRef = useRef(normalizeAdminColorPreset(config.adminColorPreset));
  const persistedFontPresetRef = useRef(normalizeAdminFontPreset(config.adminFontPreset));

  const settingsQuery = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  useEffect(() => {
    if (!settingsQuery.data) return;

    const nextSettings = settingsQuery.data;
    persistedColorPresetRef.current = normalizeAdminColorPreset(
      nextSettings.cartlane_admin_color_preset
    );
    persistedFontPresetRef.current = normalizeAdminFontPreset(
      nextSettings.cartlane_admin_font_preset
    );
    setSettings(nextSettings);
    setOriginal(JSON.stringify(nextSettings));
  }, [settingsQuery.data]);

  useEffect(() => {
    if (!settings) return;

    applyAdminAppearance(
      settings.cartlane_admin_color_preset,
      settings.cartlane_admin_font_preset
    );
  }, [settings]);

  useEffect(() => () => {
    applyAdminAppearance(
      persistedColorPresetRef.current,
      persistedFontPresetRef.current
    );
  }, []);

  const saveMutation = useMutation({
    mutationFn: api.saveSettings,
    onSuccess(_response, savedSettings) {
      persistedColorPresetRef.current = normalizeAdminColorPreset(
        savedSettings.cartlane_admin_color_preset
      );
      persistedFontPresetRef.current = normalizeAdminFontPreset(
        savedSettings.cartlane_admin_font_preset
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

  const activeFontPreset = useMemo(
    () => getAdminFontPreset(settings?.cartlane_admin_font_preset),
    [settings?.cartlane_admin_font_preset]
  );

  const persistedColorPreset = useMemo(
    () => normalizeAdminColorPreset(
      settingsQuery.data?.cartlane_admin_color_preset ?? persistedColorPresetRef.current
    ),
    [settingsQuery.data?.cartlane_admin_color_preset]
  );

  const persistedFontPreset = useMemo(
    () => normalizeAdminFontPreset(
      settingsQuery.data?.cartlane_admin_font_preset ?? persistedFontPresetRef.current
    ),
    [settingsQuery.data?.cartlane_admin_font_preset]
  );

  const presetChanged = Boolean(
    settings && normalizeAdminColorPreset(settings.cartlane_admin_color_preset) !== persistedColorPreset
  );

  const fontPresetChanged = Boolean(
    settings && normalizeAdminFontPreset(settings.cartlane_admin_font_preset) !== persistedFontPreset
  );

  const moduleCount = useMemo(() => [
    settings?.cartlane_side_cart_enabled === 'yes',
    settings?.cartlane_checkout_optimized === 'yes',
  ].filter(Boolean).length, [
    settings?.cartlane_checkout_optimized,
    settings?.cartlane_side_cart_enabled,
  ]);

  const woocommerceConnected = Boolean(
    config.woocommerce?.active ?? config.wc?.active ?? config.wc?.version
  );

  return {
    activeFontPreset,
    activePreset,
    appearanceChanged: presetChanged || fontPresetChanged,
    config,
    discardChanges,
    fontPresetChanged,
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
