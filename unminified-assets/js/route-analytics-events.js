"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[737],{

/***/ 49411
/*!***************************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsEventFilters.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsEventFilters: () => (/* binding */ AnalyticsEventFilters)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 47348);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 40799);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config.js */ 50094);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





const MODULE_OPTIONS = [['', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('All modules', 'cartlane')], ['checkout', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Checkout', 'cartlane')], ['order_bump', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Order Bump', 'cartlane')], ['recovery', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recovery', 'cartlane')], ['storefront', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Storefront', 'cartlane')], ['recommendations', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Smart Offers', 'cartlane')], ['funnels', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Funnels', 'cartlane')], ['upsells', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Upsells', 'cartlane')], ['analytics', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Analytics', 'cartlane')]];
function AnalyticsEventFilters({
  filters,
  eventTypes,
  segmentOptions = [],
  segmentsLoading = false,
  onChange,
  onReset
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
    className: "cartlane-analytics-event-filters",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Event filters", "cartlane"),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-analytics-event-search",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("label", {
        className: "screen-reader-text",
        htmlFor: "cartlane-event-search",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Search event or order ID", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
        id: "cartlane-event-search",
        type: "search",
        value: filters.search,
        onChange: event => onChange('search', event.target.value),
        placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Order ID, event ID, or keyword", "cartlane")
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("label", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Period", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("select", {
        value: filters.days,
        onChange: event => onChange('days', Number(event.target.value)),
        children: _config_js__WEBPACK_IMPORTED_MODULE_4__.DAY_OPTIONS.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: option.v,
          children: option.l
        }, option.v))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("label", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Customer segment", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("select", {
        value: filters.segment,
        onChange: event => onChange('segment', event.target.value),
        disabled: segmentsLoading,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: "",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("All customers", "cartlane")
        }), segmentOptions.map(segment => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: segment.key,
          children: segment.label
        }, segment.key))]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("label", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("From", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
        type: "date",
        value: filters.date_from,
        onChange: event => onChange('date_from', event.target.value)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("label", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("To", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
        type: "date",
        value: filters.date_to,
        onChange: event => onChange('date_to', event.target.value)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("label", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Event type", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("select", {
        value: filters.event_type,
        onChange: event => onChange('event_type', event.target.value),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: "",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("All event types", "cartlane")
        }), eventTypes.map(type => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: type,
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.eventLabel)(type)
        }, type))]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("label", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Module", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("select", {
        value: filters.module,
        onChange: event => onChange('module', event.target.value),
        children: MODULE_OPTIONS.map(([value, label]) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: value,
          children: label
        }, value || 'all'))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("label", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Revenue", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("select", {
        value: filters.revenue,
        onChange: event => onChange('revenue', event.target.value),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: "all",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("All events", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: "with",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("With revenue", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("option", {
          value: "without",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Without revenue", "cartlane")
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("button", {
      type: "button",
      className: "cartlane-analytics-filter-reset cartlane-type-button",
      onClick: onReset,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Reset", "cartlane")]
    })]
  });
}

/***/ },

/***/ 87340
/*!*************************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsEventsPage.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AnalyticsEventsPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 44810);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 70885);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 87379);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _AnalyticsEventFilters_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./AnalyticsEventFilters.jsx */ 49411);
/* harmony import */ var _AnalyticsEvents_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./AnalyticsEvents.jsx */ 86969);
/* harmony import */ var _AnalyticsNav_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./AnalyticsNav.jsx */ 4727);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./config.js */ 50094);
/* harmony import */ var _export_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./export.js */ 69910);
/* harmony import */ var _css_routes_analytics_css__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../css/routes/analytics.css */ 15046);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! react/jsx-runtime */ 74848);















const DEFAULTS = {
  page: 1,
  days: 7,
  segment: '',
  per_page: 25,
  event_type: '',
  module: '',
  search: '',
  date_from: '',
  date_to: '',
  revenue: 'all',
  sort: 'desc'
};
function filtersFromParams(params) {
  const perPage = [25, 50, 100].includes(Number(params.get('per_page'))) ? Number(params.get('per_page')) : 25;
  return {
    ...DEFAULTS,
    page: Math.max(1, Number(params.get('page')) || 1),
    per_page: perPage,
    days: (0,_config_js__WEBPACK_IMPORTED_MODULE_13__.normalizeAnalyticsDays)(params.get('days'), 7),
    segment: (0,_config_js__WEBPACK_IMPORTED_MODULE_13__.normalizeCustomerSegment)(params.get('segment')),
    event_type: params.get('event_type') || '',
    module: params.get('module') || '',
    search: params.get('search') || '',
    date_from: params.get('date_from') || '',
    date_to: params.get('date_to') || '',
    revenue: ['all', 'with', 'without'].includes(params.get('revenue')) ? params.get('revenue') : 'all',
    sort: params.get('sort') === 'asc' ? 'asc' : 'desc'
  };
}
function getEventsContent({
  eventsQuery,
  items,
  hasActiveFilters,
  segmentFilter,
  resetFilters,
  setSelectedEvent,
  selectedEvent
}) {
  if (eventsQuery.isLoading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
      className: "cartlane-analytics-loading is-panel",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Spinner, {})
    });
  }
  if (eventsQuery.isError) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-analytics-events-state",
      role: "alert",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Events could not be loaded", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
        children: eventsQuery.error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Refresh the page and try again.", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
        type: "button",
        className: "cartlane-analytics-event-button is-secondary",
        onClick: () => eventsQuery.refetch(),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Retry", "cartlane")
      })]
    });
  }
  if (items.length) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_AnalyticsEvents_jsx__WEBPACK_IMPORTED_MODULE_11__.RecentEventsTable, {
      events: items,
      loading: false,
      onSelectEvent: setSelectedEvent,
      selectedEventId: selectedEvent?.id
    });
  }
  const privacyProtected = segmentFilter?.status === 'unavailable';
  const emptyTitle = privacyProtected ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("This segment is privacy protected", "cartlane") : hasActiveFilters ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("No events match these filters", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("No analytics events recorded yet", "cartlane");
  const emptyDescription = privacyProtected ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Matching event membership remains hidden until the aggregate cohort reaches the minimum privacy floor.", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Adjust the filters or reset them to review the complete retained event history.", "cartlane");
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
    className: "cartlane-analytics-events-state",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
      children: emptyTitle
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
      children: emptyDescription
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
      type: "button",
      className: "cartlane-analytics-event-button is-secondary",
      onClick: resetFilters,
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Reset filters", "cartlane")
    })]
  });
}
function AnalyticsEventsPage() {
  const [searchParams, setSearchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_5__.useSearchParams)();
  const [filters, setFilters] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => filtersFromParams(searchParams));
  const [selectedEvent, setSelectedEvent] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [exporting, setExporting] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [toast, setToast] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const toastTimerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const deferredSearch = (0,react__WEBPACK_IMPORTED_MODULE_0__.useDeferredValue)(filters.search.trim());
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const next = new window.URLSearchParams();
    Object.entries({
      ...filters,
      search: deferredSearch
    }).forEach(([key, value]) => {
      if (value !== '' && value !== DEFAULTS[key]) next.set(key, String(value));
    });
    setSearchParams(next, {
      replace: true
    });
  }, [deferredSearch, filters, setSearchParams]);
  const queryFilters = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    ...filters,
    search: deferredSearch
  }), [filters, deferredSearch]);
  const segmentsQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'events', 'segments', filters.days, filters.segment],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.getCustomerSegments(filters.days, filters.segment),
    staleTime: 5 * 60_000,
    gcTime: 15 * 60_000
  });
  const eventsQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'events', 'list', queryFilters],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.getAnalyticsEvents(queryFilters),
    placeholderData: previous => previous,
    staleTime: 30_000,
    gcTime: 10 * 60_000
  });
  const intelligenceQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'events', 'context', selectedEvent?.id],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.getAnalyticsEventContext(selectedEvent.id),
    enabled: Boolean(selectedEvent?.id),
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });
  const result = eventsQuery.data || {};
  const items = Array.isArray(result.items) ? result.items : [];
  const total = Number(result.total || 0);
  const page = Number(result.page || filters.page);
  const totalPages = Math.max(1, Number(result.total_pages || 1));
  const eventTypes = Array.isArray(result.event_types) ? result.event_types : [];
  const readySegmentOptions = Array.isArray(segmentsQuery.data?.segments) ? segmentsQuery.data.segments.filter(segment => segment?.status === 'ready') : [];
  const selectedSegmentOption = segmentsQuery.data?.selection;
  const segmentOptions = filters.segment && selectedSegmentOption?.key === filters.segment && !readySegmentOptions.some(segment => segment?.key === filters.segment) ? [...readySegmentOptions, selectedSegmentOption] : readySegmentOptions;
  const hasActiveFilters = Boolean(filters.days !== 7 || filters.segment || filters.event_type || filters.module || filters.search || filters.date_from || filters.date_to || filters.revenue !== 'all' || filters.sort !== 'desc' || filters.per_page !== 25);
  const setFilter = (key, value) => setFilters(current => ({
    ...current,
    [key]: value,
    page: key === 'page' ? Number(value) : 1
  }));
  const resetFilters = () => setFilters(DEFAULTS);
  const notify = nextToast => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({
      id: Date.now(),
      ...nextToast
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, _UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.TOAST_AUTO_DISMISS_MS);
  };
  const handleExportEvents = async () => {
    if (exporting || eventsQuery.isFetching || total < 1) {
      return;
    }
    setExporting(true);
    try {
      const events = await fetchAllEventsForExport(queryFilters);
      const result = (0,_export_js__WEBPACK_IMPORTED_MODULE_14__.exportAnalyticsEventsCsv)({
        events,
        filters: queryFilters
      });
      notify({
        type: 'success',
        /* translators: 1: event count, 2: downloaded CSV file name. */
        message: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("%1$s events exported: %2$s", "cartlane"), result.rows.toLocaleString(), result.fileName)
      });
    } catch (error) {
      notify({
        type: 'error',
        message: error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Event export failed. Please try again.", "cartlane")
      });
    } finally {
      setExporting(false);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => () => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
  }, []);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-analytics-page cartlane-analytics-events-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("header", {
      className: "cartlane-analytics-events-header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h1", {
          className: "cartlane-analytics-title cartlane-type-heading-lg",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Analytics", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
          className: "cartlane-analytics-subtitle cartlane-type-meta-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Inspect the complete event history without loading the full dataset into your browser.", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
        className: "cartlane-analytics-events-header__spacer",
        "aria-hidden": "true"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_AnalyticsNav_jsx__WEBPACK_IMPORTED_MODULE_12__.AnalyticsNav, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_AnalyticsEventFilters_jsx__WEBPACK_IMPORTED_MODULE_10__.AnalyticsEventFilters, {
      filters: filters,
      eventTypes: eventTypes,
      segmentOptions: segmentOptions,
      segmentsLoading: segmentsQuery.isLoading,
      onChange: setFilter,
      onReset: resetFilters
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("section", {
      className: "cartlane-analytics-card cartlane-analytics-events-card",
      "aria-busy": eventsQuery.isFetching,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-analytics-card__header cartlane-analytics-events-card__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h2", {
            className: "cartlane-type-heading-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Analytics events", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(total === 1 ? /* translators: %s is the formatted analytics event count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%s event matches the current filters.', 'cartlane') : /* translators: %s is the formatted analytics event count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%s events match the current filters.', 'cartlane'), total.toLocaleString())
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          className: "cartlane-analytics-events-controls",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("button", {
            type: "button",
            className: "cartlane-analytics-event-button is-secondary cartlane-analytics-events-export",
            onClick: handleExportEvents,
            disabled: exporting || eventsQuery.isFetching || total < 1,
            "aria-busy": exporting ? "true" : "false",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            }), exporting ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Exporting...", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Export events", "cartlane")]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("label", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
              className: "screen-reader-text",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Sort events", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("select", {
              value: filters.sort,
              onChange: event => setFilter('sort', event.target.value),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
                value: "desc",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Newest first", "cartlane")
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
                value: "asc",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Oldest first", "cartlane")
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("label", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
              className: "screen-reader-text",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Rows per page", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("select", {
              value: filters.per_page,
              onChange: event => setFilter('per_page', Number(event.target.value)),
              children: [25, 50, 100].map(size => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
                value: size,
                children: size
              }, size))
            })]
          })]
        })]
      }), getEventsContent({
        eventsQuery,
        items,
        hasActiveFilters,
        segmentFilter: result.segment_filter,
        resetFilters,
        setSelectedEvent,
        selectedEvent
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("footer", {
        className: "cartlane-analytics-pagination",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Events pagination", "cartlane"),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-meta-sm",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.sprintfSafe)(/* translators: 1: current page number, 2: total page count. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Page %1$s of %2$s", "cartlane"), page, totalPages)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
            type: "button",
            onClick: () => setFilter('page', page - 1),
            disabled: page <= 1 || eventsQuery.isFetching,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Previous page", "cartlane"),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
            type: "button",
            onClick: () => setFilter('page', page + 1),
            disabled: page >= totalPages || eventsQuery.isFetching,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Next page", "cartlane"),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_AnalyticsEvents_jsx__WEBPACK_IMPORTED_MODULE_11__.EventDrawer, {
      event: selectedEvent,
      onClose: () => setSelectedEvent(null),
      intelligence: intelligenceQuery.data || null,
      intelligenceLoading: intelligenceQuery.isLoading,
      intelligenceError: intelligenceQuery.isError ? intelligenceQuery.error : null,
      onRetryIntelligence: () => intelligenceQuery.refetch(),
      onSelectRelatedEvent: setSelectedEvent
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.ToastStack, {
      toasts: toast ? [{
        ...toast,
        onDismiss: () => setToast(null)
      }] : [],
      placement: "bottom-right"
    })]
  });
}
async function fetchAllEventsForExport(filters) {
  const perPage = 100;
  let page = 1;
  let totalPages = 1;
  const events = [];
  do {
    const result = await _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.getAnalyticsEvents({
      ...filters,
      page,
      per_page: perPage
    });
    const items = Array.isArray(result?.items) ? result.items : [];
    events.push(...items);
    totalPages = Math.max(1, Number(result?.total_pages || 1));
    page += 1;
  } while (page <= totalPages);
  return events;
}

/***/ },

/***/ 69910
/*!***********************************************!*\
  !*** ./src/js/components/analytics/export.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   buildAnalyticsEventsExportRows: () => (/* binding */ buildAnalyticsEventsExportRows),
/* harmony export */   exportAnalyticsEventsCsv: () => (/* binding */ exportAnalyticsEventsCsv)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ 67959);


const EVENT_CSV_COLUMNS = ["event_id", "event_type", "event_label", "module", "order_id", "funnel_id", "user_id", "session_id", "revenue", "recorded_at"];
function exportAnalyticsEventsCsv({
  events,
  filters = {}
}) {
  const rows = buildAnalyticsEventsExportRows(events);
  const filterSuffix = getFilterSuffix(filters);
  const csv = toCsv(rows, EVENT_CSV_COLUMNS);
  const fileName = `cartlane-analytics-events${filterSuffix}-${dateStamp()}.csv`;
  downloadTextFile(fileName, csv, "text/csv;charset=utf-8");
  return {
    fileName,
    rows: rows.length
  };
}
function buildAnalyticsEventsExportRows(events = []) {
  return (Array.isArray(events) ? events : []).map(event => ({
    event_id: event?.id || "",
    event_type: event?.event_type || "",
    event_label: (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.eventLabel)(event?.event_type),
    module: moduleLabel(event?.event_type),
    order_id: event?.order_id || "",
    funnel_id: event?.funnel_id || "",
    user_id: event?.user_id || "",
    session_id: event?.session_id || "",
    revenue: (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatNumber)(event?.revenue || 0, 2),
    recorded_at: (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatDate)(event?.created_at)
  }));
}
function toCsv(rows, columns) {
  const lines = [columns.join(","), ...rows.map(item => columns.map(column => csvCell(item[column])).join(","))];
  return `${lines.join("\r\n")}\r\n`;
}
function csvCell(value) {
  const text = String(value ?? "");
  const safeText = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}
function downloadTextFile(fileName, content, mimeType) {
  const blob = new window.Blob([content], {
    type: mimeType
  });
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
  const parts = [filters?.module, filters?.event_type, filters?.revenue && filters.revenue !== "all" ? filters.revenue : ""].filter(Boolean);
  return parts.length ? `-${parts.map(filePart).join("-")}` : "";
}
function filePart(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(?:^-|-$)/g, "");
}
function moduleLabel(eventType) {
  const type = String(eventType || "").toLowerCase();
  if (["order_placed", "order_completed", "checkout_view"].includes(type)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Checkout", "cartlane");
  if (["bump_impression", "bump_accepted", "bump_converted"].includes(type)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Order Bump", "cartlane");
  if (["abandon_email_sent", "abandon_email_failed", "abandoned_cart_recovery_clicked", "abandon_recovery_clicked", "cart_abandoned", "cart_recovered"].includes(type)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recovery", "cartlane");
  if (["add_to_cart", "remove_from_cart", "coupon_applied"].includes(type)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Storefront", "cartlane");
  if (["recommendation_impression", "recommendation_click", "recommendation_accepted", "recommendation_revenue"].includes(type)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Smart Offers", "cartlane");
  if (["funnel_view", "funnel_step_view", "funnel_completed"].includes(type)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Funnels", "cartlane");
  if (["upsell_viewed", "upsell_impression", "upsell_accepted", "upsell_declined", "upsell_rejected", "upsell_payment_failed", "upsell_revenue", "downsell_viewed", "downsell_impression", "downsell_accepted", "downsell_declined", "downsell_rejected", "downsell_payment_failed", "downsell_revenue"].includes(type)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Upsells", "cartlane");
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Analytics", "cartlane");
}

/***/ }

}]);