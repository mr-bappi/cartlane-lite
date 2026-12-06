import { setWindowAppRoute } from "../../app/routes.js";
import { buildUpgradePath } from "../upgrade/context.js";
import { decodeHtmlEntities, normalizeWhitespace, stripHtmlTags } from "../../lib/utils.js";
import { __ } from "../../lib/i18n.js";
import { DEFAULT_DISPLAY_ORDER, FREE_ORDER_BUMP_TEMPLATES, TEMPLATES, CONDITIONS } from "./config.js";

export function normalizeDisplayOrder(value) {
  const incoming = Array.isArray(value) ? value : [];
  const allowed = new Set(DEFAULT_DISPLAY_ORDER);
  const ordered = incoming.filter((item, index) => allowed.has(item) && incoming.indexOf(item) === index);
  return [...ordered, ...DEFAULT_DISPLAY_ORDER.filter((item) => !ordered.includes(item))];
}

export function isFreeBumpTemplate(template) {
  return FREE_ORDER_BUMP_TEMPLATES.includes(String(template || ''));
}

export function getSafeBumpTemplate(template, capabilities = {}) {
  const value = String(template || 'classic');
  if (capabilities.highlight_template || isFreeBumpTemplate(value)) {
    return value;
  }
  return 'classic';
}

export function normalizeFreeDisplaySettings(settings, capabilities = {}) {
  const nextSettings = {
    ...settings,
    display_order: normalizeDisplayOrder(settings?.display_order)
  };

  const normalized = { ...nextSettings };

  if (!capabilities.custom_display_order) {
    normalized.display_order = DEFAULT_DISPLAY_ORDER;
  }

  if (!capabilities.countdown_timer) {
    normalized.timer_mode = 'off';
    normalized.timer_enabled = false;
    normalized.timer_minutes = 10;
    normalized.timer_expiry_behavior = 'hide';
  }

  return normalized;
}

export function normalizeFreeBumpPayload(form, capabilities = {}) {
  return {
    ...form,
    template: getSafeBumpTemplate(form.template, capabilities),
    display_settings: normalizeFreeDisplaySettings(form.display_settings || {}, capabilities)
  };
}

export function getOptionLabel(options, value, fallback = '') {
  const option = options.find((item) => item.value === value);
  return option?.label || fallback || String(value || '').split('_').join(' ');
}

export function getTemplateLabel(value) {
  return getOptionLabel(TEMPLATES, String(value || 'classic'), __("Classic", "cartlane"));
}

export function getConditionLabel(value) {
  return getOptionLabel(CONDITIONS, String(value || 'all'), __("Show on all orders", "cartlane"));
}

export function openUpgradePage() {
  setWindowAppRoute(buildUpgradePath('order_bumps', '/order-bumps'));
}

export function scrollAdminContentToTop() {
  if (typeof document === 'undefined') return;

  const containers = [
    document.querySelector('main'),
    document.querySelector('[class*="overflow-y-auto"]'),
    document.scrollingElement,
    document.documentElement,
    document.body
  ].filter(Boolean);

  containers.forEach((container) => {
    try {
      container.scrollTop = 0;
      container.scrollLeft = 0;
      if (typeof container.scrollTo === 'function') {
        container.scrollTo(0, 0);
      }
    } catch (error) {
      container.scrollTop = 0;
    }
  });
}

export function toPlainPrice(value) {
  if (!value) return '';
  const withoutHtml = stripHtmlTags(value);
  return normalizeWhitespace(decodeHtmlEntities(withoutHtml));
}
