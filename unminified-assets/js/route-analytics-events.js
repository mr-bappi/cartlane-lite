"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[737],{

/***/ 39270
/*!***********************************************************!*\
  !*** ./src/js/components/analytics/events/EventsPage.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AnalyticsEventsPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../api/index.js */ 60107);
/* harmony import */ var _app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../app/proExtensions.jsx */ 52171);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../lib/proAccess.js */ 289);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _core_AccessGate_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../core/AccessGate.jsx */ 45533);
/* harmony import */ var _core_Header_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../core/Header.jsx */ 63297);
/* harmony import */ var _core_Nav_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../core/Nav.jsx */ 35619);
/* harmony import */ var _core_config_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../core/config.js */ 93992);
/* harmony import */ var _Events_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./Events.jsx */ 26271);
/* harmony import */ var _css_routes_analytics_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../css/routes/analytics.css */ 15046);
/* harmony import */ var _css_routes_analytics_events_css_analytics_events_route__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../css/routes/analytics/events.css?analytics-events-route */ 11401);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! react/jsx-runtime */ 74848);
















function ProEventsFallback() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
    className: "cartlane-analytics-loading is-panel",
    "aria-live": "polite",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Spinner, {})
  });
}
function AnalyticsEventsPage() {
  const {
    isPro
  } = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_5__.useProAccess)('analytics_event_export');
  const ProAnalyticsEvents = (0,_app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_4__.useProAdminComponent)('extensions', 'analyticsEvents');
  const [searchParams, setSearchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_2__.useSearchParams)();
  const [selectedEvent, setSelectedEvent] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => searchParams.get('search') || '');
  const deferredSearch = (0,react__WEBPACK_IMPORTED_MODULE_0__.useDeferredValue)(search.trim());
  const days = (0,_core_config_js__WEBPACK_IMPORTED_MODULE_11__.normalizeAnalyticsDays)(searchParams.get('days'), 7, false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const next = new window.URLSearchParams();
    if (days !== 7) next.set('days', String(days));
    if (deferredSearch) next.set('search', deferredSearch);
    setSearchParams(next, {
      replace: true
    });
  }, [days, deferredSearch, setSearchParams]);
  const eventsQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'events', 'free-list', days, deferredSearch],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getAnalyticsEvents({
      mode: 'list',
      days,
      search: deferredSearch
    }),
    enabled: !(isPro && ProAnalyticsEvents),
    placeholderData: previous => previous,
    staleTime: 30_000,
    gcTime: 10 * 60_000
  });
  if (isPro && ProAnalyticsEvents) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
      fallback: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(ProEventsFallback, {}),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(ProAnalyticsEvents, {
        NavComponent: _core_Nav_jsx__WEBPACK_IMPORTED_MODULE_10__.AnalyticsNav
      })
    });
  }
  const result = eventsQuery.data || {};
  const items = Array.isArray(result.items) ? result.items : [];
  const setDays = nextDays => {
    const next = new window.URLSearchParams(searchParams);
    if (nextDays === 7) next.delete('days');else next.set('days', String(nextDays));
    setSearchParams(next, {
      replace: true
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.PageShell, {
    className: "cartlane-analytics-page cartlane-analytics-events-page",
    spacing: "connected",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_core_Header_jsx__WEBPACK_IMPORTED_MODULE_9__.AnalyticsHeader, {
      days: days,
      isPro: isPro,
      onDaysChange: setDays
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_core_Nav_jsx__WEBPACK_IMPORTED_MODULE_10__.AnalyticsNav, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.FilterBar, {
      className: "cartlane-analytics-event-filter-shell is-preview",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Event filters', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("label", {
        className: "cartlane-analytics-event-search",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          className: "screen-reader-text",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Search analytics events', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("input", {
          type: "search",
          value: search,
          onChange: event => setSearch(event.target.value),
          placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Search event or order ID', 'cartlane')
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_core_AccessGate_jsx__WEBPACK_IMPORTED_MODULE_8__.AnalyticsAccessGate, {
      compact: true,
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Unlock complete event history', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Search retained events, export CSV reports, and inspect connected journey context.', 'cartlane'),
      items: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Advanced filters', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('CSV export', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Related records', 'cartlane')],
      actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Unlock history', 'cartlane'),
      feature: "analytics_event_investigation",
      returnTo: "/analytics/events"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
      className: "cartlane-ui-card cartlane-analytics-events-card is-preview",
      "aria-busy": eventsQuery.isFetching,
      "aria-labelledby": "cartlaneAnalyticsEventsTitle",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.CardHeader, {
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
          name: "analytics",
          size: 16
        }),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Analytics events', 'cartlane'),
        titleId: "cartlaneAnalyticsEventsTitle"
      }), eventsQuery.isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
        className: "cartlane-analytics-loading is-panel",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Spinner, {})
      }) : null, eventsQuery.isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-analytics-events-state",
        role: "alert",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Events could not be loaded', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
          children: eventsQuery.error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Refresh the page and try again.', 'cartlane')
        })]
      }) : null, !eventsQuery.isLoading && !eventsQuery.isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_Events_jsx__WEBPACK_IMPORTED_MODULE_12__.RecentEventsTable, {
        events: items,
        loading: false,
        onSelectEvent: setSelectedEvent,
        selectedEventId: selectedEvent?.id
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_Events_jsx__WEBPACK_IMPORTED_MODULE_12__.EventDrawer, {
      event: selectedEvent,
      onClose: () => setSelectedEvent(null)
    })]
  });
}

/***/ },

/***/ 11401
/*!********************************************************************!*\
  !*** ./src/css/routes/analytics/events.css?analytics-events-route ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);