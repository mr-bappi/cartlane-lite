import { __ } from "../../lib/i18n.js";
import {
  formatDate,
  eventLabel,
  formatNumber,
} from "./utils.js";

const EVENT_CSV_COLUMNS = [
  "event_id",
  "event_type",
  "event_label",
  "module",
  "order_id",
  "funnel_id",
  "user_id",
  "session_id",
  "revenue",
  "recorded_at",
];

export function exportAnalyticsEventsCsv({ events, filters = {} }) {
  const rows = buildAnalyticsEventsExportRows(events);
  const filterSuffix = getFilterSuffix(filters);
  const csv = toCsv(rows, EVENT_CSV_COLUMNS);
  const fileName = `cartlane-analytics-events${filterSuffix}-${dateStamp()}.csv`;

  downloadTextFile(fileName, csv, "text/csv;charset=utf-8");

  return {
    fileName,
    rows: rows.length,
  };
}

export function buildAnalyticsEventsExportRows(events = []) {
  return (Array.isArray(events) ? events : []).map((event) => ({
    event_id: event?.id || "",
    event_type: event?.event_type || "",
    event_label: eventLabel(event?.event_type),
    module: moduleLabel(event?.event_type),
    order_id: event?.order_id || "",
    funnel_id: event?.funnel_id || "",
    user_id: event?.user_id || "",
    session_id: event?.session_id || "",
    revenue: formatNumber(event?.revenue || 0, 2),
    recorded_at: formatDate(event?.created_at),
  }));
}

function toCsv(rows, columns) {
  const lines = [
    columns.join(","),
    ...rows.map((item) => columns.map((column) => csvCell(item[column])).join(",")),
  ];

  return `${lines.join("\r\n")}\r\n`;
}

function csvCell(value) {
  const text = String(value ?? "");
  const safeText = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}

function downloadTextFile(fileName, content, mimeType) {
  const blob = new window.Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(url);
}

function dateStamp() {
  return new Date().toISOString().slice(0, 10);
}

function getFilterSuffix(filters) {
  const parts = [
    filters?.module,
    filters?.event_type,
    filters?.revenue && filters.revenue !== "all" ? filters.revenue : "",
  ].filter(Boolean);

  return parts.length ? `-${parts.map(filePart).join("-")}` : "";
}

function filePart(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(?:^-|-$)/g, "");
}

function moduleLabel(eventType) {
  const type = String(eventType || "").toLowerCase();

  if (["order_placed", "order_completed", "checkout_view"].includes(type)) return __("Checkout", "cartlane");
  if (["bump_impression", "bump_accepted", "bump_converted"].includes(type)) return __("Order Bump", "cartlane");
  if (["abandon_email_sent", "abandon_email_failed", "abandoned_cart_recovery_clicked", "abandon_recovery_clicked", "cart_abandoned", "cart_recovered"].includes(type)) return __("Recovery", "cartlane");
  if (["add_to_cart", "remove_from_cart", "coupon_applied"].includes(type)) return __("Storefront", "cartlane");
  if (["recommendation_impression", "recommendation_click", "recommendation_accepted", "recommendation_revenue"].includes(type)) return __("Smart Offers", "cartlane");
  if (["funnel_view", "funnel_step_view", "funnel_completed"].includes(type)) return __("Funnels", "cartlane");
  if ([
    "upsell_viewed", "upsell_impression", "upsell_accepted", "upsell_declined", "upsell_rejected", "upsell_payment_failed", "upsell_revenue",
    "downsell_viewed", "downsell_impression", "downsell_accepted", "downsell_declined", "downsell_rejected", "downsell_payment_failed", "downsell_revenue"
  ].includes(type)) return __("Upsells", "cartlane");

  return __("Analytics", "cartlane");
}
