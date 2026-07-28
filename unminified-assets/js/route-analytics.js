"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[69],{

/***/ 95519
/*!*****************************************!*\
  !*** ./src/js/components/Analytics.jsx ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Analytics)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _analytics_AnalyticsHeader_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./analytics/AnalyticsHeader.jsx */ 10165);
/* harmony import */ var _analytics_AnalyticsModules_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./analytics/AnalyticsModules.jsx */ 96527);
/* harmony import */ var _analytics_AnalyticsNav_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./analytics/AnalyticsNav.jsx */ 4727);
/* harmony import */ var _analytics_AnalyticsSidebar_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./analytics/AnalyticsSidebar.jsx */ 5764);
/* harmony import */ var _analytics_AnalyticsSummary_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./analytics/AnalyticsSummary.jsx */ 15880);
/* harmony import */ var _analytics_AnalyticsTrendChart_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./analytics/AnalyticsTrendChart.jsx */ 29661);
/* harmony import */ var _analytics_RevenueIntelligencePanel_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./analytics/RevenueIntelligencePanel.jsx */ 62533);
/* harmony import */ var _analytics_OfferPerformancePanel_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./analytics/OfferPerformancePanel.jsx */ 50396);
/* harmony import */ var _analytics_StoreTimelinePanel_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./analytics/StoreTimelinePanel.jsx */ 57840);
/* harmony import */ var _analytics_CustomerSegmentsPanel_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./analytics/CustomerSegmentsPanel.jsx */ 86802);
/* harmony import */ var _analytics_AnalyticsEvents_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./analytics/AnalyticsEvents.jsx */ 86969);
/* harmony import */ var _analytics_config_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./analytics/config.js */ 50094);
/* harmony import */ var _analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./analytics/utils.js */ 67959);
/* harmony import */ var _css_routes_analytics_css__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../css/routes/analytics.css */ 15046);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




















const RevenueForecastSimulator = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | analytics-forecast-simulator */[__webpack_require__.e(916), __webpack_require__.e(588)]).then(__webpack_require__.bind(__webpack_require__, /*! ./analytics/RevenueForecastSimulator.jsx */ 4119)));
function RevenueForecastFallback() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsxs)("section", {
    className: "cartlane-revenue-forecast cartlane-revenue-forecast--fallback",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)("strong", {
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Loading revenue forecast…', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)("p", {
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The simulator is loading independently so the rest of Analytics stays responsive.', 'cartlane')
    })]
  });
}
function Analytics() {
  const [searchParams, setSearchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_2__.useSearchParams)();
  const [selectedEvent, setSelectedEvent] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const days = (0,_analytics_config_js__WEBPACK_IMPORTED_MODULE_16__.normalizeAnalyticsDays)(searchParams.get('days'), 7);
  const selectedSegment = (0,_analytics_config_js__WEBPACK_IMPORTED_MODULE_16__.normalizeCustomerSegment)(searchParams.get('segment'));
  const updateAnalyticsState = updates => {
    const next = new window.URLSearchParams(searchParams);
    const nextDays = updates.days ?? days;
    const nextSegment = updates.segment ?? selectedSegment;
    if (nextDays === 7) next.delete('days');else next.set('days', String(nextDays));
    if (nextSegment) next.set('segment', nextSegment);else next.delete('segment');
    setSearchParams(next, {
      replace: true
    });
  };
  const {
    data: overview,
    isLoading: loadingOverview
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'overview', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getOverview(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const {
    data: chartData,
    isLoading: loadingChart
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'revenue', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getRevenue(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const {
    data: intelligence,
    error: intelligenceError,
    isLoading: loadingIntelligence,
    refetch: refetchIntelligence
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'intelligence', days, selectedSegment],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getRevenueIntelligence(days, selectedSegment),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const {
    data: customerSegments,
    error: customerSegmentsError,
    isLoading: loadingCustomerSegments
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'customer-segments', days, selectedSegment],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getCustomerSegments(days, selectedSegment),
    staleTime: 5 * 60_000,
    gcTime: 15 * 60_000
  });
  const {
    data: events = [],
    isLoading: loadingEvents
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'events', days, selectedSegment],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getEvents(days, selectedSegment),
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });
  const summary = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const orders = Number(overview?.orders || 0);
    const checkout = (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.checkoutCohortPresentation)(overview);
    return [{
      key: 'revenue',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Revenue", "cartlane"),
      value: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatMoney)(overview?.revenue),
      /* translators: %s is the number of completed orders. */
      sub: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("From %s completed orders", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(orders)),
      primary: true
    }, {
      key: 'orders',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Orders", "cartlane"),
      value: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(orders),
      /* translators: %s is the average number of orders per day. */
      sub: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("%s orders per day", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatNumber)(orders / Math.max(1, days), 1))
    }, {
      key: 'aov',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Average order value", "cartlane"),
      value: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatMoney)(overview?.aov),
      sub: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Revenue divided by completed orders", "cartlane")
    }, {
      key: 'conversion',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Checkout conversion", "cartlane"),
      value: checkout.value,
      sub: checkout.sub,
      details: checkout.details,
      notice: checkout.notice,
      incomplete: checkout.incomplete
    }];
  }, [days, overview]);
  const modules = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const checkout = (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.checkoutCohortPresentation)(overview);
    const bumpImpressions = Number(overview?.bump_impressions || 0);
    const bumpAccepted = Number(overview?.bump_accepted || 0);
    const abandoned = Number(overview?.abandoned_carts || 0);
    const recovered = Number(overview?.recovered_carts || 0);
    return [{
      key: 'checkout',
      name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Checkout", "cartlane"),
      caption: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Sessions to completed orders", "cartlane"),
      value: checkout.value,
      metric: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Checkout conversion", "cartlane"),
      progress: checkout.progress,
      /* translators: %s is the number of checkout views. */
      left: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__._x)("%s sessions", "analytics checkout sessions count", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(checkout.sessions)),
      /* translators: %s is the number of orders. */
      right: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("%s orders", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(checkout.orders)),
      notice: checkout.notice,
      incomplete: checkout.incomplete
    }, {
      key: 'bump',
      name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Order bump", "cartlane"),
      caption: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Accepted from impressions", "cartlane"),
      value: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatPercent)(overview?.bump_rate),
      metric: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Bump acceptance", "cartlane"),
      progress: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.ratio)(bumpAccepted, bumpImpressions),
      /* translators: %s is the number of order bump impressions. */
      left: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("%s impressions", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(bumpImpressions)),
      /* translators: %s is the number of accepted order bumps. */
      right: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("%s accepted", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(bumpAccepted))
    }, {
      key: 'recovery',
      name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Recovery", "cartlane"),
      caption: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Recovered abandoned carts", "cartlane"),
      value: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatMoney)(overview?.recovered_revenue),
      metric: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Recovered revenue", "cartlane"),
      progress: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.ratio)(recovered, abandoned),
      /* translators: %s is the number of abandoned carts. */
      left: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("%s abandoned", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(abandoned)),
      /* translators: %s is the number of recovered carts. */
      right: (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("%s recovered", "cartlane"), (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.formatInt)(recovered))
    }];
  }, [overview]);
  const fallbackHealthScore = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const conversion = overview?.conversion_status === 'incomplete' ? 0 : Number(overview?.conversion_rate || 0);
    const bumpRate = Number(overview?.bump_rate || 0);
    const recovered = Number(overview?.recovered_carts || 0);
    const abandoned = Number(overview?.abandoned_carts || 0);
    if (overview?.conversion_status === 'incomplete') {
      return (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.clamp)(Math.round(bumpRate * 1.2 + (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.ratio)(recovered, abandoned) * 24), 0, 100);
    }
    return (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.clamp)(Math.round(conversion * 0.9 + bumpRate * 1.2 + (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.ratio)(recovered, abandoned) * 24), 0, 100);
  }, [overview]);
  const intelligenceScore = Number(intelligence?.overall?.score);
  const healthScore = Number.isFinite(intelligenceScore) ? (0,_analytics_utils_js__WEBPACK_IMPORTED_MODULE_17__.clamp)(intelligenceScore, 0, 100) : fallbackHealthScore;
  const recentEvents = Array.isArray(events) ? events.slice(0, 8) : [];
  const chartRows = Array.isArray(chartData) ? chartData : [];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!selectedEvent || typeof window === 'undefined') {
      return undefined;
    }
    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setSelectedEvent(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedEvent]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-analytics-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsHeader_jsx__WEBPACK_IMPORTED_MODULE_5__.AnalyticsHeader, {
      days: days,
      onDaysChange: nextDays => updateAnalyticsState({
        days: nextDays
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsNav_jsx__WEBPACK_IMPORTED_MODULE_7__.AnalyticsNav, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsSummary_jsx__WEBPACK_IMPORTED_MODULE_9__.AnalyticsSummary, {
      loading: loadingOverview,
      summary: summary
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_RevenueIntelligencePanel_jsx__WEBPACK_IMPORTED_MODULE_11__.RevenueIntelligencePanel, {
      intelligence: intelligence,
      loading: loadingIntelligence,
      error: intelligenceError,
      onRefresh: refetchIntelligence
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
      fallback: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(RevenueForecastFallback, {}),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(RevenueForecastSimulator, {
        days: days
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_OfferPerformancePanel_jsx__WEBPACK_IMPORTED_MODULE_12__.OfferPerformancePanel, {
      days: days
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_StoreTimelinePanel_jsx__WEBPACK_IMPORTED_MODULE_13__.StoreTimelinePanel, {
      days: days
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_CustomerSegmentsPanel_jsx__WEBPACK_IMPORTED_MODULE_14__.CustomerSegmentsPanel, {
      segments: customerSegments,
      loading: loadingCustomerSegments,
      error: customerSegmentsError,
      selectedSegment: selectedSegment,
      onSegmentChange: segment => updateAnalyticsState({
        segment
      }),
      eventsRoute: `/analytics/events?days=${days}${selectedSegment ? `&segment=${selectedSegment}` : ''}`
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsxs)("div", {
      className: "cartlane-analytics-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsxs)("div", {
        className: "cartlane-analytics-main",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsTrendChart_jsx__WEBPACK_IMPORTED_MODULE_10__.AnalyticsTrendChart, {
          days: days,
          chartRows: chartRows,
          loading: loadingChart
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsModules_jsx__WEBPACK_IMPORTED_MODULE_6__.AnalyticsModules, {
          modules: modules
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsEvents_jsx__WEBPACK_IMPORTED_MODULE_15__.RecentEventsPanel, {
          events: recentEvents,
          loading: loadingEvents,
          onSelectEvent: setSelectedEvent
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsSidebar_jsx__WEBPACK_IMPORTED_MODULE_8__.AnalyticsSidebar, {
        overview: overview,
        healthScore: healthScore,
        healthStatus: intelligence?.overall?.status
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_AnalyticsEvents_jsx__WEBPACK_IMPORTED_MODULE_15__.EventDrawer, {
      event: selectedEvent,
      onClose: () => setSelectedEvent(null)
    })]
  });
}

/***/ },

/***/ 10165
/*!*********************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsHeader.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsHeader: () => (/* binding */ AnalyticsHeader)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config.js */ 50094);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function AnalyticsHeader({
  days,
  onDaysChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("header", {
    className: "cartlane-analytics-hero",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h1", {
        className: "cartlane-analytics-title cartlane-type-heading-lg",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Analytics", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "cartlane-analytics-subtitle cartlane-type-meta-md",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Revenue, conversion, bumps, and recovery trends.", "cartlane")
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-analytics-actions",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "cartlane-analytics-period",
        role: "group",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Analytics period", "cartlane"),
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.DAY_OPTIONS.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          onClick: () => onDaysChange(option.v),
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-type-label', days === option.v && 'is-active'),
          children: option.l
        }, option.v))
      })
    })]
  });
}

/***/ },

/***/ 96527
/*!**********************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsModules.jsx ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsModules: () => (/* binding */ AnalyticsModules),
/* harmony export */   FunnelRow: () => (/* binding */ FunnelRow),
/* harmony export */   ModuleCard: () => (/* binding */ ModuleCard)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 47720);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 93979);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 63609);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 80817);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





const MODULE_ICONS = {
  checkout: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
  bump: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
  recovery: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
};
function AnalyticsModules({
  modules
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: "cartlane-analytics-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-analytics-card__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
        className: "cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Module performance", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-type-label",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Live metrics", "cartlane")
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-analytics-module-grid",
      children: modules.map(module => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ModuleCard, {
        module: module
      }, module.key))
    })]
  });
}
function ModuleCard({
  module
}) {
  const Icon = MODULE_ICONS[module.key] || lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("article", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-module', `is-${module.key}`, module.incomplete && 'is-incomplete'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-analytics-module__top",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-analytics-module__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(Icon, {
          className: "h-4 w-4"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          className: "cartlane-type-button",
          children: module.name
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: module.caption
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-module__value cartlane-type-data-lg', !module.incomplete && 'cartlane-type-number'),
      children: module.value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-type-meta-xs",
      children: module.metric
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-analytics-progress",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)(`is-${module.key}`, (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.progressClass)(module.progress))
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-analytics-module__foot",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        children: module.left
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        children: module.right
      })]
    }), module.notice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
      className: "cartlane-analytics-cohort-notice cartlane-type-meta-xs",
      children: module.notice
    }) : null]
  });
}
function FunnelRow({
  label,
  value,
  progress
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-analytics-funnel-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {
        className: (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.progressClass)(progress)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-type-data-sm cartlane-type-number",
      children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatInt)(value || 0)
    })]
  });
}

/***/ },

/***/ 5764
/*!**********************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsSidebar.jsx ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsSidebar: () => (/* binding */ AnalyticsSidebar)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _AnalyticsModules_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AnalyticsModules.jsx */ 96527);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function AnalyticsSidebar({
  overview,
  healthScore,
  healthStatus
}) {
  const checkout = (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.checkoutCohortPresentation)(overview);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("aside", {
    className: "cartlane-analytics-side",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
      className: "cartlane-analytics-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-analytics-card__header",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Conversion path", "cartlane")
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-analytics-funnel",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_AnalyticsModules_jsx__WEBPACK_IMPORTED_MODULE_2__.FunnelRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Checkout", "cartlane"),
          value: checkout.sessions,
          progress: 100
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_AnalyticsModules_jsx__WEBPACK_IMPORTED_MODULE_2__.FunnelRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Orders", "cartlane"),
          value: checkout.orders,
          progress: checkout.progress
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_AnalyticsModules_jsx__WEBPACK_IMPORTED_MODULE_2__.FunnelRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Bump accepts", "cartlane"),
          value: overview?.bump_accepted,
          progress: (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.ratio)(overview?.bump_accepted, overview?.bump_impressions)
        })]
      }), checkout.notice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        className: "cartlane-analytics-cohort-notice cartlane-type-meta-xs",
        children: checkout.notice
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
      className: "cartlane-analytics-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-analytics-card__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Performance health", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Calculated", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-analytics-health",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-analytics-health__score', (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.progressClass)(healthScore)),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
            className: "cartlane-type-data-lg cartlane-type-number",
            children: healthScore
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            children: healthLabel(healthStatus, healthScore)
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("small", {
          className: "cartlane-analytics-health__meta cartlane-type-meta-xs",
          children: checkout.incomplete ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Checkout conversion is excluded until tracking is complete.", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Live conversion, bump, and recovery signals.", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "cartlane-type-body",
          children: checkout.incomplete ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("The health score currently uses only valid measured signals such as order bumps, recovery, and operations.", "cartlane") : (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.healthCopy)(healthScore)
        })]
      })]
    })]
  });
}
function healthLabel(status, score) {
  if (status === 'healthy') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Healthy", "cartlane");
  if (status === 'attention') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Needs attention", "cartlane");
  if (status === 'issue') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Action required", "cartlane");
  if (status === 'collecting') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Collecting data", "cartlane");
  return score >= 70 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Healthy", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Needs focus", "cartlane");
}

/***/ },

/***/ 15880
/*!**********************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsSummary.jsx ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsSummary: () => (/* binding */ AnalyticsSummary)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function AnalyticsSummary({
  loading,
  summary
}) {
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("section", {
      className: "cartlane-analytics-summary",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Analytics summary loading", "cartlane"),
      "aria-busy": "true",
      children: summary.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(AnalyticsSummarySkeleton, {
        item: item
      }, item.label))
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("section", {
    className: "cartlane-analytics-summary",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Analytics summary", "cartlane"),
    children: summary.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("article", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-analytics-metric', `is-${item.key}`, item.primary && 'is-primary', item.incomplete && 'is-incomplete'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
        className: "cartlane-analytics-metric__copy",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-type-label",
          children: item.label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("strong", {
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-type-data-lg', !item.incomplete && 'cartlane-type-number'),
          children: item.value
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("small", {
          className: "cartlane-type-meta-xs",
          children: item.sub
        }), Array.isArray(item.details) && item.details.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-analytics-metric__details cartlane-type-meta-xs",
          children: item.details.map(detail => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
            children: detail
          }, detail))
        }) : null, item.notice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-analytics-cohort-notice cartlane-type-meta-xs",
          children: item.notice
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
        className: "cartlane-analytics-metric__mini",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
          className: "is-low"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
          className: "is-mid"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
          className: "is-high"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
          className: "is-mid"
        })]
      })]
    }, item.label))
  });
}
function AnalyticsSummarySkeleton({
  item
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("article", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-analytics-metric is-loading', `is-${item.key}`, item.primary && 'is-primary'),
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
      className: "cartlane-analytics-metric__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-type-label",
        children: item.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-analytics-metric__skeleton is-value"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-analytics-metric__skeleton is-sub"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
      className: "cartlane-analytics-metric__mini",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
        className: "is-low"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
        className: "is-mid"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
        className: "is-high"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
        className: "is-mid"
      })]
    })]
  });
}

/***/ },

/***/ 29661
/*!*************************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsTrendChart.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsTrendChart: () => (/* binding */ AnalyticsTrendChart)
/* harmony export */ });
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! recharts */ 4763);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! recharts */ 44653);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! recharts */ 69107);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! recharts */ 84124);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! recharts */ 15344);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! recharts */ 77984);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! recharts */ 23495);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! recharts */ 98207);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./config.js */ 50094);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






const REVENUE_STROKE = 'var(--cartlane-ac-brand)';
const REVENUE_FILL = 'var(--cartlane-ac-brand)';
const ORDERS_FILL = 'color-mix(in srgb, var(--cartlane-ac-brand) 34%, var(--cartlane-ac-surface))';
function AnalyticsTrendChart({
  days,
  chartRows,
  loading
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("section", {
    className: "cartlane-analytics-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-card__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("h2", {
        className: "cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Revenue and orders trend", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        className: "cartlane-type-label",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.periodLabel)(days)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-card__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-analytics-chart-toolbar",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
            className: "is-revenue"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Revenue", "cartlane")]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
            className: "is-orders"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Orders", "cartlane")]
        })]
      }), loading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-analytics-loading is-panel",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__.Spinner, {})
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-analytics-chart",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_1__.ResponsiveContainer, {
          width: "100%",
          height: "100%",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(recharts__WEBPACK_IMPORTED_MODULE_7__.ComposedChart, {
            data: chartRows,
            margin: {
              top: 8,
              right: 0,
              left: 0,
              bottom: 0
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("defs", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("linearGradient", {
                id: "cartlaneAnalyticsRevenueFill",
                x1: "0",
                y1: "0",
                x2: "0",
                y2: "1",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("stop", {
                  offset: "5%",
                  stopColor: REVENUE_FILL,
                  stopOpacity: 0.18
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("stop", {
                  offset: "95%",
                  stopColor: REVENUE_FILL,
                  stopOpacity: 0
                })]
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_2__.CartesianGrid, {
              strokeDasharray: "3 3",
              stroke: _config_js__WEBPACK_IMPORTED_MODULE_10__.GRID_STROKE
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_5__.XAxis, {
              dataKey: "label",
              tick: {
                fontSize: 11,
                fill: _config_js__WEBPACK_IMPORTED_MODULE_10__.AXIS_TEXT
              },
              axisLine: false,
              tickLine: false
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_6__.YAxis, {
              yAxisId: "rev",
              orientation: "left",
              tick: {
                fontSize: 11,
                fill: _config_js__WEBPACK_IMPORTED_MODULE_10__.AXIS_TEXT
              },
              axisLine: false,
              tickLine: false,
              width: 54
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_6__.YAxis, {
              yAxisId: "ord",
              orientation: "right",
              tick: {
                fontSize: 11,
                fill: _config_js__WEBPACK_IMPORTED_MODULE_10__.AXIS_TEXT
              },
              axisLine: false,
              tickLine: false,
              width: 24,
              allowDecimals: false
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_0__.Tooltip, {
              content: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(AnalyticsChartTooltip, {}),
              cursor: {
                stroke: 'color-mix(in srgb, var(--cartlane-ac-brand) 28%, transparent)',
                strokeWidth: 1
              }
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_3__.Area, {
              yAxisId: "rev",
              type: "monotone",
              dataKey: "revenue",
              stroke: REVENUE_STROKE,
              strokeWidth: 2,
              fill: "url(#cartlaneAnalyticsRevenueFill)",
              animationDuration: 700,
              animationEasing: "ease-out"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_4__.Bar, {
              yAxisId: "ord",
              dataKey: "orders",
              fill: ORDERS_FILL,
              fillOpacity: 1,
              barSize: 12,
              radius: [5, 5, 0, 0],
              animationDuration: 650,
              animationEasing: "ease-out"
            })]
          })
        })
      })]
    })]
  });
}
function AnalyticsChartTooltip({
  active,
  label,
  payload
}) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }
  const revenue = payload.find(item => item.dataKey === 'revenue')?.value ?? 0;
  const orders = payload.find(item => item.dataKey === 'orders')?.value ?? 0;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: "cartlane-analytics-chart__tooltip",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
      className: "cartlane-analytics-chart__tooltip-heading cartlane-type-button",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
      className: "cartlane-analytics-chart__tooltip-row cartlane-type-meta-sm",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
        className: "is-revenue",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Store revenue", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("em", {
        className: "cartlane-type-number",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(revenue)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
      className: "cartlane-analytics-chart__tooltip-row cartlane-type-meta-sm",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
        className: "is-orders",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Orders", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("em", {
        className: "cartlane-type-number",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(orders)
      })]
    })]
  });
}

/***/ },

/***/ 34936
/*!**************************************************************!*\
  !*** ./src/js/components/analytics/CustomerSegmentTrend.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomerSegmentTrend: () => (/* binding */ CustomerSegmentTrend)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




const DIRECTION_COPY = {
  growing: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Growing', 'cartlane'),
    variant: 'success'
  },
  declining: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Declining', 'cartlane'),
    variant: 'danger'
  },
  stable: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Stable', 'cartlane'),
    variant: 'neutral'
  },
  mixed: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Mixed movement', 'cartlane'),
    variant: 'warning'
  },
  collecting: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Collecting', 'cartlane'),
    variant: 'neutral'
  }
};
function signedPercent(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  const number = Number(value);
  return `${number > 0 ? '+' : ''}${(0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatPercent)(number)}`;
}
function signedPoints(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  const number = Number(value);
  const signed = `${number > 0 ? '+' : ''}${number.toFixed(1)}`;
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.sprintfSafe)(/* translators: %s is a signed conversion-rate change in percentage points. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%s pp', 'cartlane'), signed);
}
function CustomerSegmentTrend({
  trend
}) {
  if (!trend) {
    return null;
  }
  const status = trend?.status || 'collecting';
  const direction = DIRECTION_COPY[trend?.direction] || DIRECTION_COPY.collecting;
  const ready = status === 'ready' || status === 'partial';
  const days = Number(trend?.days || 0);
  if (!ready) {
    const message = status === 'protected' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Previous-period movement is protected until both cohorts reach the privacy floor.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('A full previous period is needed before cohort movement can be compared.', 'cartlane');
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-customer-segments__trend is-muted",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "cartlane-customer-segments__trend-heading",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Cohort movement', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Badge, {
          variant: "neutral",
          children: status === 'protected' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Protected', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Collecting', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "cartlane-type-meta-sm",
        children: message
      })]
    });
  }
  const change = trend?.change || {};
  const periodCopy = (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.sprintfSafe)(/* translators: %s is the selected analytics period in days. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Compared with the previous %s days', 'cartlane'), days);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: `cartlane-customer-segments__trend${status === 'partial' ? ' is-partial' : ''}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-customer-segments__trend-heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Cohort movement', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
          className: "cartlane-type-meta-xs",
          children: periodCopy
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Badge, {
        variant: direction.variant,
        children: direction.label
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("dl", {
      className: "cartlane-customer-segments__trend-metrics",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dt", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Revenue', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dd", {
          children: signedPercent(change?.revenue?.percent)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dt", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Orders', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dd", {
          children: signedPercent(change?.orders?.percent)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dt", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Population', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dd", {
          children: signedPercent(change?.population?.percent)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dt", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Conversion', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dd", {
          children: signedPoints(change?.conversion_points)
        })]
      })]
    }), status === 'partial' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "cartlane-type-meta-xs cartlane-customer-segments__trend-note",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Movement is directional because a bounded query limit was reached.', 'cartlane')
    }) : null]
  });
}

/***/ },

/***/ 86802
/*!***************************************************************!*\
  !*** ./src/js/components/analytics/CustomerSegmentsPanel.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomerSegmentsPanel: () => (/* binding */ CustomerSegmentsPanel)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 80210);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 16749);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 50643);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../UI/tooltip.jsx */ 92857);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _CustomerSegmentTrend_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./CustomerSegmentTrend.jsx */ 34936);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








const STATUS_BADGES = {
  ready: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Ready', 'cartlane'),
    variant: 'success'
  },
  partial: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Partial coverage', 'cartlane'),
    variant: 'warning'
  },
  collecting: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Collecting data', 'cartlane'),
    variant: 'neutral'
  }
};
function segmentStatusCopy(segment) {
  if (segment?.status === 'insufficient') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.sprintfSafe)(/* translators: %s is the minimum aggregate cohort size. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Hidden until at least %s observations are available.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(segment?.evidence?.minimum_population || 5));
  }
  if (segment?.status === 'collecting') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('More commerce activity is required before this segment can be calculated.', 'cartlane');
  }
  return '';
}
function SegmentMetrics({
  segment
}) {
  const metrics = segment?.metrics || {};
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("dl", {
    className: "cartlane-customer-segments__metrics",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dt", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Population', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dd", {
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(segment?.population)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dt", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Orders', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dd", {
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(metrics.orders)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dt", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dd", {
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(metrics.revenue)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dt", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Conversion', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dd", {
        children: metrics.conversion_rate === null || metrics.conversion_rate === undefined ? '—' : (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatPercent)(metrics.conversion_rate)
      })]
    })]
  });
}
function SegmentRow({
  segment
}) {
  const ready = segment?.status === 'ready';
  const affinityLabel = segment?.evidence?.entity_label || '';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("article", {
    className: `cartlane-customer-segments__row${ready ? '' : ' is-muted'}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-customer-segments__row-heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h4", {
          className: "cartlane-type-heading-sm",
          children: segment?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Customer segment', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-type-meta-xs",
          children: segment?.description || ''
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Badge, {
        variant: ready ? 'success' : 'neutral',
        children: ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Available', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Protected', 'cartlane')
      })]
    }), affinityLabel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("p", {
      className: "cartlane-type-body cartlane-customer-segments__affinity",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Leading affinity', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        children: affinityLabel
      })]
    }) : null, ready ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SegmentMetrics, {
      segment: segment
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
      className: "cartlane-type-meta-sm cartlane-customer-segments__suppressed",
      children: segmentStatusCopy(segment)
    })]
  });
}
function signedPercent(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  const number = Number(value);
  return `${number > 0 ? '+' : ''}${(0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatPercent)(number)}`;
}
function SegmentSelection({
  selection,
  eventsRoute,
  onClear
}) {
  const ready = selection?.status === 'ready';
  const metrics = selection?.metrics || {};
  const comparison = selection?.comparison || {};
  const comparisonPartial = comparison?.status === 'partial';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: `cartlane-customer-segments__selection${ready ? '' : ' is-protected'}`,
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-customer-segments__selection-heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Active segment', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h3", {
          className: "cartlane-type-heading-sm",
          children: selection?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Customer segment', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-type-meta-sm",
          children: selection?.description || ''
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
        type: "button",
        className: "cartlane-customer-segments__clear",
        onClick: onClear,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Clear segment', 'cartlane')
      })]
    }), ready ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("dl", {
        className: "cartlane-customer-segments__selection-metrics",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dt", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dd", {
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(metrics.revenue)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.sprintfSafe)(/* translators: %s: formatted revenue share percentage. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s of observed revenue', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatPercent)(comparison.revenue_share))
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dt", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Orders', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dd", {
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(metrics.orders)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.sprintfSafe)(/* translators: %s: formatted order share percentage. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s of observed orders', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatPercent)(comparison.order_share))
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dt", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Conversion difference', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("dd", {
            children: signedPercent(comparison.conversion_delta)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Compared with all observed commerce', 'cartlane')
          })]
        })]
      }), comparisonPartial ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
        className: "cartlane-type-meta-xs cartlane-customer-segments__comparison-note",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Comparison shares are directional because a bounded query limit was reached.', 'cartlane')
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_CustomerSegmentTrend_jsx__WEBPACK_IMPORTED_MODULE_8__.CustomerSegmentTrend, {
        trend: selection?.trend
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_3__.Link, {
        className: "cartlane-customer-segments__events-link",
        to: eventsRoute,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('View matching events', 'cartlane')
      })]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
        className: "cartlane-type-meta-sm cartlane-customer-segments__suppressed",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('This cohort remains protected until the minimum observation threshold is reached.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_CustomerSegmentTrend_jsx__WEBPACK_IMPORTED_MODULE_8__.CustomerSegmentTrend, {
        trend: selection?.trend
      })]
    })]
  });
}
function CustomerSegmentsPanel({
  segments,
  loading = false,
  error = null,
  selectedSegment = '',
  onSegmentChange = () => {},
  eventsRoute = '/analytics/events'
}) {
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("section", {
      className: "cartlane-customer-segments",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Customer segments', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-customer-segments__loading",
        role: "status",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Spinner, {
          size: 16
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Building privacy-safe customer segments…', 'cartlane')
        })]
      })
    });
  }
  if (error || !segments) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
      className: "cartlane-customer-segments",
      "aria-labelledby": "cartlane-customer-segments-title",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("header", {
        className: "cartlane-customer-segments__header",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            className: "cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Customer segments', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h2", {
            id: "cartlane-customer-segments-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Understand who is converting', 'cartlane')
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
        className: "cartlane-type-body cartlane-customer-segments__error",
        role: "alert",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Segment aggregates are temporarily unavailable. Analytics remains usable.', 'cartlane')
      })]
    });
  }
  const items = Array.isArray(segments?.segments) ? segments.segments : [];
  const readySegments = items.filter(segment => segment?.status === 'ready');
  const selection = segments?.selection || null;
  const filterableSegments = readySegments.filter(segment => segment?.key);
  const featured = readySegments.slice().sort((left, right) => {
    const revenueDelta = Number(right?.metrics?.revenue || 0) - Number(left?.metrics?.revenue || 0);
    return revenueDelta || Number(right?.population || 0) - Number(left?.population || 0);
  })[0];
  const status = STATUS_BADGES[segments?.status] || STATUS_BADGES.collecting;
  const minimumPopulation = Number(segments?.minimum_population || 5);
  const availableCount = Number(segments?.coverage?.available_segments || readySegments.length);
  const protectedCount = Number(segments?.coverage?.suppressed_segments || 0) + Number(segments?.coverage?.collecting_segments || 0);
  const headerDescription = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Deterministic commerce cohorts with minimum-population privacy safeguards.', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
    className: "cartlane-customer-segments",
    "aria-labelledby": "cartlane-customer-segments-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("header", {
      className: "cartlane-customer-segments__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-customer-segments__title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-customer-segments__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "h-4 w-4"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-customer-segments__eyebrow",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
              className: "cartlane-type-label",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Customer segments', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_5__.Tooltip, {
              label: headerDescription,
              className: "cartlane-customer-segments__tooltip-wrap",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
                type: "button",
                className: "cartlane-customer-segments__info",
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('More information', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h2", {
            id: "cartlane-customer-segments-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Understand who is converting', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-customer-segments__badges",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Segment status', 'cartlane'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Badge, {
          variant: status.variant,
          children: status.label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Badge, {
          variant: "neutral",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Aggregate only', 'cartlane')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-customer-segments__filters",
      role: "group",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Customer segment filter', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
        type: "button",
        className: !selectedSegment ? 'is-active' : '',
        "aria-pressed": !selectedSegment,
        onClick: () => onSegmentChange(''),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('All customers', 'cartlane')
      }), filterableSegments.map(segment => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
        type: "button",
        className: selectedSegment === segment.key ? 'is-active' : '',
        "aria-pressed": selectedSegment === segment.key,
        onClick: () => onSegmentChange(segment.key),
        children: segment.label
      }, segment.key))]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-customer-segments__summary",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Available', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
          className: "cartlane-type-data-lg cartlane-type-number",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(availableCount)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-meta-xs",
          children: availableCount === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('segment ready', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('segments ready', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Privacy floor', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
          className: "cartlane-type-data-lg cartlane-type-number",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(minimumPopulation)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-meta-xs",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('minimum observations', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Protected', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
          className: "cartlane-type-data-lg cartlane-type-number",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(protectedCount)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-meta-xs",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('small or incomplete cohorts', 'cartlane')
        })]
      })]
    }), selectedSegment && selection ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SegmentSelection, {
      selection: selection,
      eventsRoute: eventsRoute,
      onClear: () => onSegmentChange('')
    }) : featured ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-customer-segments__featured",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Leading observed cohort', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h3", {
          className: "cartlane-type-heading-sm",
          children: featured.label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-type-meta-sm",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.sprintfSafe)(/* translators: 1: cohort population, 2: completed orders. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%1$s observed population · %2$s completed orders', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(featured.population), (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(featured?.metrics?.orders))
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        className: "cartlane-type-data-lg cartlane-type-number",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(featured?.metrics?.revenue)
      })]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
      className: "cartlane-type-body cartlane-customer-segments__collecting",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Keep collecting checkout and completed-order activity. Segment metrics appear after the privacy floor is reached.', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("details", {
      className: "cartlane-customer-segments__details",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("summary", {
        className: "cartlane-focus-ring",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Explore segment performance', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-meta-xs",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.sprintfSafe)(/* translators: %s is the number of segment definitions. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s definitions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatInt)(items.length))
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          className: "cartlane-customer-segments__summary-icon",
          "aria-hidden": "true"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-customer-segments__list",
        children: items.map(segment => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SegmentRow, {
          segment: segment
        }, segment.key))
      })]
    })]
  });
}

/***/ },

/***/ 50396
/*!***************************************************************!*\
  !*** ./src/js/components/analytics/OfferPerformancePanel.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OfferPerformancePanel: () => (/* binding */ OfferPerformancePanel)
/* harmony export */ });
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 50168);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 63626);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 32718);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 77905);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 8623);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 50643);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 55645);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_badge_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../UI/badge.jsx */ 30081);
/* harmony import */ var _UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../UI/tooltip.jsx */ 92857);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! react/jsx-runtime */ 74848);









const MODULE_LABELS = {
  order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Order bump', 'cartlane'),
  smart_offer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Smart offer', 'cartlane'),
  funnel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Funnel', 'cartlane'),
  upsell: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Upsell', 'cartlane'),
  downsell: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Downsell', 'cartlane'),
  pricing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Pricing', 'cartlane'),
  experiment: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Experiment', 'cartlane')
};
const HEALTH_LABELS = {
  strong: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Strong', 'cartlane'),
  healthy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Healthy', 'cartlane'),
  watch: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Watch', 'cartlane'),
  underperforming: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Needs attention', 'cartlane'),
  collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Collecting', 'cartlane'),
  unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Unavailable', 'cartlane'),
  protected: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Protected', 'cartlane')
};
const ACTION_COPY = {
  review_offer_targeting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Review targeting and offer relevance.', 'cartlane'),
  review_offer_conversion: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Verify accepted offers reach attributed orders.', 'cartlane'),
  review_offer_change: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Review recent offer or audience changes.', 'cartlane'),
  review_offer_value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Verify offer value and revenue attribution.', 'cartlane'),
  inspect_offer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Inspect the offer and supporting evidence.', 'cartlane')
};
function hasValue(value) {
  return value !== null && value !== undefined;
}
function Metric({
  label,
  value,
  detail
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
    className: "cartlane-offer-performance__metric",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
      children: value
    }), detail ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("small", {
      children: detail
    }) : null]
  });
}
function TrendBadge({
  comparison
}) {
  const trend = comparison?.trend || 'unavailable';
  const icons = {
    improving: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
    declining: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
    stable: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"],
    new: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
    collecting: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"],
    unavailable: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"]
  };
  const labels = {
    improving: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Improving', 'cartlane'),
    declining: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Declining', 'cartlane'),
    stable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Stable', 'cartlane'),
    new: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('New baseline', 'cartlane'),
    collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Comparison collecting', 'cartlane'),
    unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('No comparison', 'cartlane')
  };
  const Icon = icons[trend] || lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("span", {
    className: `cartlane-offer-performance__trend is-${trend}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Icon, {
      className: "h-3.5 w-3.5",
      "aria-hidden": "true"
    }), labels[trend] || labels.unavailable]
  });
}
function comparisonDetail(offer) {
  const comparison = offer?.comparison;
  if (!comparison || comparison.status !== 'ready') {
    return null;
  }
  if (comparison.primary_metric === 'revenue_per_impression' && hasValue(comparison.deltas?.revenue_per_impression_percent)) {
    const value = comparison.deltas.revenue_per_impression_percent;
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s: formatted revenue-per-impression change. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('%s vs previous period', 'cartlane'), `${value > 0 ? '+' : ''}${(0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatPercent)(value)}`);
  }
  if (comparison.primary_metric === 'acceptance_rate' && hasValue(comparison.deltas?.acceptance_rate_points)) {
    const value = comparison.deltas.acceptance_rate_points;
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s: formatted acceptance-rate point change. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('%s points vs previous period', 'cartlane'), `${value > 0 ? '+' : ''}${value.toFixed(1)}`);
  }
  return null;
}
function OfferRow({
  offer
}) {
  const health = offer.health?.status || offer.status;
  const recommendation = ACTION_COPY[offer.health?.action_key] || '';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("article", {
    className: "cartlane-offer-performance__row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-offer-performance__row-header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-offer-performance__meta",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          children: MODULE_LABELS[offer.module] || offer.module
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          className: `cartlane-offer-performance__health is-${health}`,
          children: HEALTH_LABELS[health] || health
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(TrendBadge, {
          comparison: offer.comparison
        })]
      }), offer.action_url ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_9__.Link, {
        className: "cartlane-offer-performance__action",
        to: offer.action_url,
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s: offer label. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Open %s', 'cartlane'), offer.label),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        })
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-offer-performance__identity",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h3", {
        children: offer.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
        children: offer.status === 'collecting' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s: formatted observed impression count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Low sample: %s observed impressions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(offer.sample_size)) : recommendation || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: 1: confidence label, 2: formatted impression count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('%1$s confidence · %2$s impressions', 'cartlane'), offer.confidence, (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(offer.sample_size))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-offer-performance__metrics",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Acceptance', 'cartlane'),
        value: hasValue(offer.acceptance_rate) ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatPercent)(offer.acceptance_rate) : '—'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Revenue / impression', 'cartlane'),
        value: hasValue(offer.revenue_per_impression) ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatMoney)(offer.revenue_per_impression) : '—',
        detail: comparisonDetail(offer)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Attributed revenue', 'cartlane'),
        value: hasValue(offer.attributed_revenue) ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatMoney)(offer.attributed_revenue) : '—'
      })]
    })]
  });
}
function OfferGroup({
  title,
  description,
  offers,
  emptyCopy,
  icon: Icon
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
    className: "cartlane-offer-performance__group",
    "aria-label": title,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-offer-performance__group-header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
        className: "cartlane-offer-performance__group-icon",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Icon, {
          className: "h-4 w-4",
          "aria-hidden": "true"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h3", {
          children: title
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
          children: description
        })]
      })]
    }), offers.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
      className: "cartlane-offer-performance__list",
      children: offers.map(offer => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(OfferRow, {
        offer: offer
      }, `${offer.module}:${offer.offer_id}`))
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
      className: "cartlane-offer-performance__group-empty",
      children: emptyCopy
    })]
  });
}
function OfferPerformancePanel({
  days
}) {
  const {
    data,
    isLoading,
    error
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_0__.useQuery)({
    queryKey: ['analytics', 'offer-performance', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_10__.api.getOfferPerformance(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const offers = Array.isArray(data?.offers) ? data.offers : [];
  const offerMap = new Map(offers.map(offer => [`${offer.module}:${offer.offer_id}`, offer]));
  const topOffers = (data?.groups?.top || []).map(identity => offerMap.get(identity)).filter(Boolean);
  const attentionOffers = (data?.groups?.attention || []).map(identity => offerMap.get(identity)).filter(Boolean);
  const summary = data?.summary || {};
  const headerDescription = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s: formatted comparison-window day count. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Verified offer efficiency compared with the previous %s days.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(days));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
    className: "cartlane-offer-performance",
    "aria-labelledby": "cartlane-offer-performance-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-offer-performance__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-offer-performance__title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          className: "cartlane-offer-performance__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
            className: "cartlane-offer-performance__eyebrow",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
              className: "cartlane-type-label",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Offer intelligence', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_13__.Tooltip, {
              label: headerDescription,
              className: "cartlane-offer-performance__tooltip-wrap",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("button", {
                type: "button",
                className: "cartlane-offer-performance__info",
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('More information', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h2", {
            id: "cartlane-offer-performance-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Offer performance', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-offer-performance__badges",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Offer performance status', 'cartlane'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_12__.Badge, {
          variant: "neutral",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Contract 1.0', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_12__.Badge, {
          variant: "neutral",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Equal-period comparison', 'cartlane')
        })]
      })]
    }), isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
      className: "cartlane-offer-performance__state",
      "aria-live": "polite",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Loading offer performance…', 'cartlane')
    }) : null, error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
      className: "cartlane-offer-performance__state",
      role: "alert",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Offer performance is temporarily unavailable.', 'cartlane')
    }) : null, !isLoading && !error && offers.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
      className: "cartlane-offer-performance__state",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Collecting attributable offer activity. Metrics appear after supported offers receive traffic.', 'cartlane')
    }) : null, offers.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-offer-performance__summary",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Offer performance summary', 'cartlane'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Comparable offers', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(summary.comparable || 0)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Collecting', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(summary.collecting || 0)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Needs attention', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)((summary.watch || 0) + (summary.underperforming || 0))
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-offer-performance__groups",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(OfferGroup, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Top offers', 'cartlane'),
          description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Highest ranked offers with sufficient current-period evidence.', 'cartlane'),
          offers: topOffers,
          emptyCopy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('No offer has enough evidence for ranking yet.', 'cartlane'),
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(OfferGroup, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Needs attention', 'cartlane'),
          description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Observed efficiency signals that warrant a merchant review.', 'cartlane'),
          offers: attentionOffers,
          emptyCopy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('No sufficiently sampled offer currently needs attention.', 'cartlane'),
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"]
        })]
      }), Array.isArray(data?.coverage?.gaps) && data.coverage.gaps.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
        className: "cartlane-offer-performance__coverage",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Pricing and experiment attribution remain unmeasured until canonical attributable events are available.', 'cartlane')
      }) : null]
    }) : null]
  });
}

/***/ },

/***/ 62533
/*!******************************************************************!*\
  !*** ./src/js/components/analytics/RevenueIntelligencePanel.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RevenueIntelligencePanel: () => (/* binding */ RevenueIntelligencePanel)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 30166);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 16749);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 31571);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 50643);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 51776);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 78954);
/* harmony import */ var _UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../UI/badge.jsx */ 30081);
/* harmony import */ var _UI_button_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../UI/button.jsx */ 70778);
/* harmony import */ var _UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../UI/tooltip.jsx */ 92857);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./revenueIntelligenceCopy.js */ 62244);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! react/jsx-runtime */ 74848);












function statusLabel(status) {
  const labels = {
    healthy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Healthy', 'cartlane'),
    attention: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Needs attention', 'cartlane'),
    issue: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Action required', 'cartlane'),
    collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Collecting data', 'cartlane'),
    unmeasured: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Not measured', 'cartlane')
  };
  return labels[status] || labels.collecting;
}
function confidenceLabel(confidence) {
  const labels = {
    high: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('High confidence', 'cartlane'),
    medium: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Medium confidence', 'cartlane'),
    low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Low confidence', 'cartlane'),
    none: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Baseline only', 'cartlane')
  };
  return labels[confidence] || labels.none;
}
function statusVariant(status) {
  if (status === 'healthy') return 'success';
  if (status === 'issue') return 'danger';
  if (status === 'attention') return 'warning';
  return 'neutral';
}
function dimensionPriority(dimension) {
  const statusOrder = {
    issue: 0,
    attention: 1,
    collecting: 2,
    healthy: 3,
    unmeasured: 4
  };
  return [statusOrder[dimension?.status] ?? 5, -(Number(dimension?.weight) || 0), String(dimension?.key || '')];
}
function compareDimensions(left, right) {
  const leftPriority = dimensionPriority(left);
  const rightPriority = dimensionPriority(right);
  for (let index = 0; index < leftPriority.length; index += 1) {
    if (leftPriority[index] < rightPriority[index]) return -1;
    if (leftPriority[index] > rightPriority[index]) return 1;
  }
  return 0;
}
function safeOpportunityRoute(opportunity) {
  const serverRoute = String(opportunity?.action_route || '');
  if (serverRoute.startsWith('/') && !serverRoute.startsWith('//')) {
    return serverRoute;
  }
  return _revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.ACTION_ROUTES[opportunity?.action_key || opportunity?.action] || '/analytics/events';
}
function segmentEvidenceCopy(evidence) {
  if (!evidence || evidence.status !== 'ready') {
    return '';
  }
  if (evidence.metric === 'checkout_conversion_rate') {
    const delta = Number(evidence.value) - Number(evidence.baseline);
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: 1: segment conversion rate, 2: signed difference from all observed commerce. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%1$s conversion · %2$s vs all observed commerce', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatPercent)(evidence.value), `${delta > 0 ? '+' : ''}${(0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatPercent)(delta)}`);
  }
  if (evidence.metric === 'recovered_revenue') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is recovered revenue for the selected segment. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%s recovered revenue in this segment', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatMoney)(evidence.value));
  }
  if (evidence.metric === 'segment_population') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is the minimum-safe observed segment population. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%s minimum-safe observed population', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(evidence.value));
  }
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is a segment share percentage. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%s of observed commerce activity', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatPercent)(evidence.value));
}
function segmentTrendCopy(trend) {
  if (!trend || !['ready', 'partial'].includes(trend.status)) {
    return '';
  }
  const direction = trend.direction;
  if (direction === 'growing') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Growing versus the previous period', 'cartlane');
  if (direction === 'declining') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Declining versus the previous period', 'cartlane');
  if (direction === 'mixed') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Mixed movement versus the previous period', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Stable versus the previous period', 'cartlane');
}
function SegmentOpportunityEvidence({
  evidence
}) {
  if (!evidence || evidence.status !== 'ready') {
    return null;
  }
  const trendCopy = segmentTrendCopy(evidence.trend);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
    className: "cartlane-revenue-intelligence__segment-evidence",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
      variant: "info",
      children: evidence.segment_label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
      className: "cartlane-type-meta-xs",
      children: segmentEvidenceCopy(evidence)
    }), trendCopy ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
      className: "cartlane-type-meta-xs",
      children: trendCopy
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Link, {
      to: evidence.events_route || '/analytics/events',
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('View cohort events', 'cartlane')
    })]
  });
}
function severityVariant(severity) {
  if (severity === 'critical') return 'danger';
  if (severity === 'warning') return 'warning';
  return 'info';
}
const viewedOpportunityIds = new Set();
function validOpportunityId(id) {
  return /^op_[a-f0-9]{16}$/.test(String(id || ''));
}
function recordOpportunityTelemetry(opportunity, event, days) {
  const id = String(opportunity?.id || '');
  if (!validOpportunityId(id) || typeof window === 'undefined' || !window.cartlaneAdmin?.nonce) {
    return;
  }
  void _api_index_js__WEBPACK_IMPORTED_MODULE_12__.api.recordRevenueOpportunityTelemetry(id, event, days).catch(() => {});
}
function OpportunityTelemetry({
  opportunities,
  days
}) {
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (typeof window === 'undefined' || !window.cartlaneAdmin?.nonce) {
      return;
    }
    opportunities.slice(0, 3).forEach(opportunity => {
      const id = String(opportunity?.id || '');
      if (!validOpportunityId(id) || viewedOpportunityIds.has(id)) {
        return;
      }
      viewedOpportunityIds.add(id);
      recordOpportunityTelemetry(opportunity, 'viewed', days);
    });
  }, [days, opportunities]);
  return null;
}
function OpportunityLifecycleControls({
  opportunity,
  days,
  onRefresh
}) {
  const [reason, setReason] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('planned_later');
  const [durationDays, setDurationDays] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('7');
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  if (opportunity?.severity === 'critical' || !opportunity?.lifecycle?.mutation_supported) {
    return null;
  }
  const dismiss = async () => {
    setBusy(true);
    setError('');
    try {
      await _api_index_js__WEBPACK_IMPORTED_MODULE_12__.api.updateRevenueOpportunityLifecycle(opportunity.id, {
        action: 'dismiss',
        days,
        duration_days: Number(durationDays),
        reason
      });
      await onRefresh?.();
    } catch (requestError) {
      setError(requestError?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('The opportunity could not be dismissed.', 'cartlane'));
    } finally {
      setBusy(false);
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("details", {
    className: "cartlane-revenue-intelligence__manage",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("summary", {
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Manage opportunity', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
        className: "screen-reader-text",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Manage', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-revenue-intelligence__manage-fields",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("label", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Reason', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("select", {
          value: reason,
          onChange: event => setReason(event.target.value),
          disabled: busy,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
            value: "planned_later",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Review later', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
            value: "not_relevant",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Not relevant', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
            value: "already_handled",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Already handled', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
            value: "false_positive",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Incorrect signal', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("label", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Hide for', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("select", {
          value: durationDays,
          onChange: event => setDurationDays(event.target.value),
          disabled: busy,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
            value: "7",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('7 days', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
            value: "14",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('14 days', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("option", {
            value: "30",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('30 days', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)(_UI_button_jsx__WEBPACK_IMPORTED_MODULE_9__.UIButton, {
        variant: "outline",
        size: "sm",
        onClick: dismiss,
        disabled: busy,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }), busy ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Saving…', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Dismiss temporarily', 'cartlane')]
      }), error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
        className: "cartlane-type-meta-xs is-error",
        role: "alert",
        children: error
      }) : null]
    })]
  });
}
function OpportunityHistory({
  contract,
  days,
  onRefresh
}) {
  const items = Array.isArray(contract?.history_preview) ? contract.history_preview : [];
  const [busyId, setBusyId] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  if (!contract?.history_supported || items.length === 0) {
    return null;
  }
  const restore = async item => {
    setBusyId(item.id);
    setError('');
    try {
      await _api_index_js__WEBPACK_IMPORTED_MODULE_12__.api.updateRevenueOpportunityLifecycle(item.id, {
        action: 'restore',
        days,
        duration_days: 7,
        reason: 'planned_later'
      });
      await onRefresh?.();
    } catch (requestError) {
      setError(requestError?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('The opportunity could not be restored.', 'cartlane'));
    } finally {
      setBusyId('');
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("details", {
    className: "cartlane-revenue-intelligence__history",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("summary", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Opportunity history', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Review recent lifecycle changes', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is the number of history entries. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%s recent', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(items.length))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
      className: "cartlane-revenue-intelligence__history-list",
      children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("article", {
        className: "cartlane-revenue-intelligence__history-item",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
            variant: item.state === 'resolved' ? 'success' : item.state === 'dismissed' ? 'neutral' : 'info',
            children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityHistoryStateLabel)(item.state)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h4", {
              className: "cartlane-type-heading-sm",
              children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityTitle)(item.key)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
              className: "cartlane-type-meta-xs",
              children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityHistoryDescription)(item)
            })]
          })]
        }), item.state === 'dismissed' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_button_jsx__WEBPACK_IMPORTED_MODULE_9__.UIButton, {
          variant: "ghost",
          size: "sm",
          onClick: () => restore(item),
          disabled: busyId === item.id,
          children: busyId === item.id ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Restoring…', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Restore', 'cartlane')
        }) : null]
      }, `${item.id}-${item.updated_at}`))
    }), error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
      className: "cartlane-type-meta-xs is-error",
      role: "alert",
      children: error
    }) : null]
  });
}
function trendVariant(direction) {
  if (direction === 'improved') return 'success';
  if (direction === 'declined') return 'danger';
  if (direction === 'stable') return 'neutral';
  return 'info';
}
function trendPoints(series) {
  const points = Array.isArray(series) ? series.slice(-24) : [];
  if (points.length < 2) return '';
  return points.map((point, index) => {
    const x = index / Math.max(1, points.length - 1) * 100;
    const score = Math.max(0, Math.min(100, Number(point?.score) || 0));
    const y = 34 - score / 100 * 30;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(' ');
}
function RevenueHealthTrend({
  history
}) {
  if (!history || history.status === 'unsupported') {
    return null;
  }
  const comparison = history.comparison || {};
  const points = trendPoints(history.series);
  const direction = comparison.direction || 'collecting';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
    className: "cartlane-revenue-intelligence__trend",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-revenue-intelligence__trend-copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
        variant: trendVariant(direction),
        children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.healthTrendStatus)(direction)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.healthTrendLabel)(history)
      })]
    }), points ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("svg", {
      className: "cartlane-revenue-intelligence__trend-chart",
      viewBox: "0 0 100 38",
      preserveAspectRatio: "none",
      role: "img",
      "aria-label": (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.healthTrendAriaLabel)(history),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("polyline", {
        points: points,
        vectorEffect: "non-scaling-stroke"
      })
    }) : null]
  });
}
function RevenueHealthAttribution({
  history
}) {
  const attribution = history?.comparison?.attribution;
  const items = Array.isArray(attribution?.items) ? attribution.items : [];
  if (attribution?.status !== 'ready' || items.length === 0) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("details", {
    className: "cartlane-revenue-intelligence__attribution",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("summary", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Score explanation', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Why this score changed', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is the number of supporting changes. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%s signals', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(items.length))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
      className: "cartlane-revenue-intelligence__attribution-list",
      children: items.map(item => {
        const actionRoute = item.kind === 'configuration' ? item.route : item.events_route;
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("article", {
          className: "cartlane-revenue-intelligence__attribution-item",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
              variant: item.kind === 'configuration' ? 'neutral' : 'info',
              children: item.kind === 'configuration' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Configuration', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Analytics event', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h4", {
                className: "cartlane-type-heading-sm",
                children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.healthAttributionTitle)(item)
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
                className: "cartlane-type-meta-sm",
                children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.healthAttributionDescription)(item)
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Link, {
            to: actionRoute || '/analytics/events',
            children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.healthAttributionActionLabel)(item)
          })]
        }, item.key);
      })
    })]
  });
}
function RevenueIntelligencePanel({
  intelligence,
  loading,
  error,
  onRefresh
}) {
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(RevenueIntelligenceSkeleton, {});
  }
  if (error || !intelligence?.overall) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("section", {
      className: "cartlane-revenue-intelligence is-unavailable",
      "aria-labelledby": "cartlane-revenue-intelligence-title",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Revenue intelligence', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h2", {
          id: "cartlane-revenue-intelligence-title",
          className: "cartlane-type-heading-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Intelligence is temporarily unavailable', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
          className: "cartlane-type-body",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Core analytics remain available. CartLane will retry this derived intelligence on the next refresh.', 'cartlane')
        })]
      })
    });
  }
  const overall = intelligence.overall;
  const hasOverallScore = overall.status !== 'collecting' || Number(overall.weighted_coverage || 0) >= 40;
  const opportunities = Array.isArray(intelligence.opportunities) ? intelligence.opportunities.slice(0, 3) : [];
  const dimensions = Array.isArray(intelligence.dimensions) ? [...intelligence.dimensions].sort(compareDimensions) : [];
  const recentlyResolved = Array.isArray(intelligence.opportunity_contract?.recently_resolved) ? intelligence.opportunity_contract.recently_resolved : [];
  const telemetryDays = Math.max(1, Number(intelligence.days) || 7);
  const headerDescription = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Deterministic signals from checkout, recovery, offer performance, and available CartLane modules.', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("section", {
    className: "cartlane-revenue-intelligence",
    "aria-labelledby": "cartlane-revenue-intelligence-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(OpportunityTelemetry, {
      opportunities: opportunities,
      days: telemetryDays
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("header", {
      className: "cartlane-revenue-intelligence__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-revenue-intelligence__title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-revenue-intelligence__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
            className: "h-4 w-4"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
            className: "cartlane-revenue-intelligence__eyebrow",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
              className: "cartlane-type-label",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Revenue intelligence', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_10__.Tooltip, {
              label: headerDescription,
              className: "cartlane-revenue-intelligence__tooltip-wrap",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
                type: "button",
                className: "cartlane-revenue-intelligence__info",
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('More information', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h2", {
            id: "cartlane-revenue-intelligence-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Know the next revenue move', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-revenue-intelligence__badges",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Intelligence status', 'cartlane'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
          variant: statusVariant(overall.status),
          children: statusLabel(overall.status)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
          variant: "neutral",
          children: confidenceLabel(overall.confidence)
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-revenue-intelligence__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-revenue-intelligence__score",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Revenue health', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
          className: "cartlane-type-data-xl cartlane-type-number",
          children: hasOverallScore ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(overall.score) : '—'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-meta-xs cartlane-revenue-intelligence__coverage",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: 1: measured dimensions, 2: total dimensions, 3: weighted coverage percentage. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%1$s of %2$s measured · %3$s weighted coverage', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(overall.measured_dimensions), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(overall.total_dimensions), `${(0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(overall.weighted_coverage)}%`)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(RevenueHealthTrend, {
          history: intelligence.history
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-revenue-intelligence__opportunities",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          className: "cartlane-revenue-intelligence__section-heading",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
              className: "cartlane-type-label",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Priority queue', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h3", {
              className: "cartlane-type-heading-sm",
              children: opportunities.length > 0 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Highest-impact signals', 'cartlane') : overall.status === 'healthy' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('No urgent opportunities', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('No ranked action yet', 'cartlane')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
            className: "cartlane-type-meta-xs",
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is the number of ranked opportunities. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%s ranked', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(intelligence.opportunity_contract?.count ?? intelligence.opportunities?.length ?? 0))
          })]
        }), opportunities.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
          className: "cartlane-revenue-intelligence__list",
          children: opportunities.map((opportunity, index) => {
            const route = safeOpportunityRoute(opportunity);
            const rank = Number(opportunity.rank) > 0 ? Number(opportunity.rank) : index + 1;
            const lifecycleLabel = (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityLifecycleLabel)(opportunity);
            const cooldownLabel = (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityCooldownLabel)(opportunity);
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("article", {
              className: "cartlane-revenue-intelligence__item",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
                className: "cartlane-revenue-intelligence__item-copy",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
                  className: "cartlane-revenue-intelligence__item-headline",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
                    variant: severityVariant(opportunity.severity),
                    children: opportunity.severity === 'critical' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Critical', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Opportunity', 'cartlane')
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
                    className: "cartlane-revenue-intelligence__item-meta cartlane-type-meta-xs",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                      children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is the ranked position of an opportunity. */
                      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Rank %s', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(rank))
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\xB7"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                      children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityPriorityLabel)(opportunity.priority_tier)
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\xB7"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                      children: confidenceLabel(opportunity.confidence)
                    }), lifecycleLabel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.Fragment, {
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                        "aria-hidden": "true",
                        children: "\xB7"
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                        className: "is-lifecycle",
                        children: lifecycleLabel
                      })]
                    }) : null, cooldownLabel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.Fragment, {
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                        "aria-hidden": "true",
                        children: "\xB7"
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                        className: "is-cooldown",
                        children: cooldownLabel
                      })]
                    }) : null]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Link, {
                    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_11__.cn)((0,_UI_button_jsx__WEBPACK_IMPORTED_MODULE_9__.buttonVariants)({
                      variant: 'secondary',
                      size: 'sm'
                    }), 'cartlane-revenue-intelligence__action'),
                    to: route,
                    onClick: () => recordOpportunityTelemetry(opportunity, 'actioned', telemetryDays),
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
                      className: "h-3.5 w-3.5",
                      "aria-hidden": "true"
                    }), (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.actionLabel)(opportunity.action_key || opportunity.action)]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(OpportunityLifecycleControls, {
                    opportunity: opportunity,
                    days: telemetryDays,
                    onRefresh: onRefresh
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h4", {
                    className: "cartlane-type-heading-sm",
                    children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityTitle)(opportunity.key)
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
                    className: "cartlane-type-meta-sm",
                    children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.opportunityDescription)(opportunity)
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(SegmentOpportunityEvidence, {
                    evidence: opportunity.segment_evidence
                  })]
                })]
              })
            }, opportunity.id || opportunity.key);
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          className: "cartlane-revenue-intelligence__healthy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
            className: "cartlane-type-heading-sm",
            children: overall.status === 'healthy' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Current measured signals are within the healthy range.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('More evidence is required before CartLane recommends an action.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Keep collecting data. CartLane will surface a ranked action when a verified threshold is crossed.', 'cartlane')
          })]
        }), recentlyResolved.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          className: "cartlane-revenue-intelligence__resolved",
          role: "status",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
            variant: "success",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Recently resolved', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
            className: "cartlane-type-meta-xs",
            children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.recentlyResolvedLabel)(recentlyResolved.length)
          })]
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(OpportunityHistory, {
          contract: intelligence.opportunity_contract,
          days: telemetryDays,
          onRefresh: onRefresh
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(RevenueHealthAttribution, {
      history: intelligence.history
    }), dimensions.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("details", {
      className: "cartlane-revenue-intelligence__breakdown",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("summary", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
            className: "cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Health breakdown', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
            className: "cartlane-type-heading-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Explain every dimension score', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-type-meta-xs",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.sprintfSafe)(/* translators: %s is the number of health dimensions. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%s dimensions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(dimensions.length))
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
          className: "cartlane-revenue-intelligence__summary-icon",
          "aria-hidden": "true"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
        className: "cartlane-revenue-intelligence__dimension-grid",
        children: dimensions.map(dimension => {
          const route = _revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.DIMENSION_ROUTES[dimension.key] || '/analytics/events';
          const hasScore = dimension.status !== 'unmeasured' && dimension.confidence !== 'none';
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("article", {
            className: "cartlane-revenue-intelligence__dimension",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
              className: "cartlane-revenue-intelligence__dimension-header",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                  className: "cartlane-type-label",
                  children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.dimensionTitle)(dimension.key)
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("strong", {
                  className: "cartlane-type-data-md cartlane-type-number",
                  children: hasScore ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(dimension.score) : '—'
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
                variant: statusVariant(dimension.status),
                children: statusLabel(dimension.status)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
              className: "cartlane-type-meta-sm",
              children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.dimensionReason)(dimension)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
              className: "cartlane-revenue-intelligence__dimension-footer",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
                className: "cartlane-type-meta-xs",
                children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.dimensionEvidence)(dimension)
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Link, {
                to: route,
                children: (0,_revenueIntelligenceCopy_js__WEBPACK_IMPORTED_MODULE_15__.dimensionActionLabel)(dimension.key)
              })]
            })]
          }, dimension.key);
        })
      })]
    }) : null]
  });
}
function RevenueIntelligenceSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("section", {
    className: "cartlane-revenue-intelligence is-loading",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Revenue intelligence loading', 'cartlane'),
    "aria-busy": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
      className: "cartlane-revenue-intelligence__skeleton is-heading"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
      className: "cartlane-revenue-intelligence__skeleton is-body"
    })]
  });
}

/***/ },

/***/ 57840
/*!************************************************************!*\
  !*** ./src/js/components/analytics/StoreTimelinePanel.jsx ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StoreTimelinePanel: () => (/* binding */ StoreTimelinePanel),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 77905);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 44810);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 70885);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 31571);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 24665);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 50643);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lucide-react */ 99493);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! lucide-react */ 33468);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_badge_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../UI/badge.jsx */ 30081);
/* harmony import */ var _UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../UI/tooltip.jsx */ 92857);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! react/jsx-runtime */ 74848);










const PER_PAGE = 5;
const DIMENSION_LABELS = {
  checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Checkout', 'cartlane'),
  recovery: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Recovery', 'cartlane'),
  order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Order bumps', 'cartlane'),
  smart_offers: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Smart Offers', 'cartlane'),
  funnels: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Funnels', 'cartlane'),
  upsells: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Upsells', 'cartlane'),
  pricing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Pricing', 'cartlane'),
  experiments: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Experiments', 'cartlane'),
  operations: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Operations', 'cartlane'),
  analytics: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue Intelligence', 'cartlane')
};
const CATEGORY_LABELS = {
  all: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('All activity', 'cartlane'),
  system: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('System', 'cartlane'),
  configuration: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Configuration', 'cartlane'),
  experiment: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Experiments', 'cartlane'),
  opportunity: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Opportunities', 'cartlane')
};
const CONFIGURATION_ACTIONS = {
  created: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('created', 'cartlane'),
  updated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('updated', 'cartlane'),
  deleted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('deleted', 'cartlane'),
  archived: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('archived', 'cartlane'),
  duplicated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('duplicated', 'cartlane'),
  completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('completed', 'cartlane')
};
const OPPORTUNITY_TITLES = {
  viewed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue opportunity reviewed', 'cartlane'),
  actioned: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue opportunity action opened', 'cartlane'),
  dismissed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue opportunity dismissed', 'cartlane'),
  restored: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue opportunity restored', 'cartlane'),
  resolved: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue opportunity resolved', 'cartlane'),
  reopened: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue opportunity reopened', 'cartlane')
};
const SYSTEM_TITLES = {
  released: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('CartLane release updated', 'cartlane'),
  migrated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('CartLane data migration completed', 'cartlane')
};
const EXPERIMENT_TITLES = {
  started: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Experiment started', 'cartlane'),
  paused: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Experiment paused', 'cartlane'),
  completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Experiment completed', 'cartlane')
};
const CORRELATION_LABELS = {
  positive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Positive movement observed', 'cartlane'),
  negative: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Negative movement observed', 'cartlane'),
  mixed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Mixed movement observed', 'cartlane'),
  observed_only: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('No directional movement', 'cartlane'),
  insufficient_evidence: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('More evidence needed', 'cartlane')
};
function formatScore(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(1) : '—';
}
function CorrelationEvidence({
  item
}) {
  const correlation = item?.correlation || {};
  if (item?.category !== 'configuration') return null;
  const label = CORRELATION_LABELS[correlation.label] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Observed event only', 'cartlane');
  const before = correlation?.before || {};
  const after = correlation?.after || {};
  const hasComparison = correlation.status === 'ready' && Number.isFinite(Number(before.average)) && Number.isFinite(Number(after.average));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
    className: "cartlane-store-timeline__evidence",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("span", {
      className: `cartlane-store-timeline__correlation is-${correlation.label || 'observed_only'}`,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
        className: "h-3.5 w-3.5",
        "aria-hidden": "true"
      }), label]
    }), hasComparison ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
      className: "cartlane-store-timeline__comparison",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: 1: before score, 2: after score. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Health score %1$s → %2$s', 'cartlane'), formatScore(before.average), formatScore(after.average))
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
      className: "cartlane-store-timeline__comparison",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: 1: before samples, 2: after samples. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Samples %1$s before · %2$s after', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(before.sample_size || 0), (0,_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(after.sample_size || 0))
    }), correlation.events_route ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_2__.Link, {
      className: "cartlane-store-timeline__evidence-link",
      to: correlation.events_route,
      children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('View supporting events', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
        className: "h-3.5 w-3.5",
        "aria-hidden": "true"
      })]
    }) : null]
  });
}
function itemTitle(item) {
  if (item.category === 'configuration') {
    const dimension = DIMENSION_LABELS[item.dimension] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Store configuration', 'cartlane');
    const action = CONFIGURATION_ACTIONS[item.action] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('changed', 'cartlane');
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: 1: store module, 2: configuration action. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('%1$s %2$s', 'cartlane'), dimension, action);
  }
  if (item.category === 'system') {
    return SYSTEM_TITLES[item.action] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('CartLane system activity', 'cartlane');
  }
  if (item.category === 'experiment') {
    return EXPERIMENT_TITLES[item.action] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Experiment activity', 'cartlane');
  }
  return OPPORTUNITY_TITLES[item.action] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Revenue opportunity activity', 'cartlane');
}
function contextLabel(item) {
  const context = item?.context || {};
  if (context.from_version && context.to_version) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: 1: previous version, 2: current version. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Version %1$s → %2$s', 'cartlane'), context.from_version, context.to_version);
  }
  if (context.winner) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: %s: experiment winner. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Winner: Variant %s', 'cartlane'), String(context.winner).toUpperCase());
  }
  return '';
}
function timelineIcon(category) {
  if (category === 'configuration') {
    return lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"];
  }
  if (category === 'opportunity') {
    return lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"];
  }
  return lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"];
}
function TimelineItem({
  item
}) {
  const Icon = timelineIcon(item.category);
  const dimension = DIMENSION_LABELS[item.dimension] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Analytics', 'cartlane');
  const context = contextLabel(item);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("article", {
    className: "cartlane-store-timeline__item",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
      className: "cartlane-store-timeline__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(Icon, {
        className: "h-4 w-4"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-store-timeline__content",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-store-timeline__item-header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h3", {
          children: itemTitle(item)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("time", {
          dateTime: item.occurred_at,
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatDate)(item.occurred_at)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("p", {
        children: [dimension, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          "aria-hidden": "true",
          children: " \xB7 "
        }), context ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-store-timeline__context",
          children: context
        }) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Observed store event', 'cartlane')]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(CorrelationEvidence, {
        item: item
      })]
    }), item.route ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_2__.Link, {
      className: "cartlane-store-timeline__action",
      to: item.route,
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: %s: timeline event dimension label. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Open %s', 'cartlane'), dimension),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      })
    }) : null]
  });
}
function StoreTimelinePanel({
  days
}) {
  const [page, setPage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [category, setCategory] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setPage(1);
  }, [days]);
  const {
    data,
    isLoading,
    error
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'store-timeline', days, page, category],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_11__.api.getStoreTimeline({
      days,
      page,
      per_page: PER_PAGE,
      category
    }),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const items = Array.isArray(data?.items) ? data.items : [];
  const total = Number(data?.pagination?.total || 0);
  const totalPages = Math.max(0, Number(data?.pagination?.total_pages || 0));
  const currentPage = Math.max(1, Number(data?.pagination?.page || page));
  const retention = data?.coverage?.retention || {};
  const retentionDays = Number(retention.configured_days || 0);
  const headerDescription = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Configuration, experiment, system, and revenue-opportunity activity recorded by CartLane.', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("section", {
    className: "cartlane-store-timeline",
    "aria-labelledby": "cartlane-store-timeline-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-store-timeline__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-store-timeline__title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          className: "cartlane-store-timeline__header-icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
            className: "cartlane-store-timeline__eyebrow",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
              className: "cartlane-type-label",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Operational history', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_14__.Tooltip, {
              label: headerDescription,
              className: "cartlane-store-timeline__tooltip-wrap",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
                type: "button",
                className: "cartlane-store-timeline__info",
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('More information', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("h2", {
            id: "cartlane-store-timeline-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Store timeline', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-store-timeline__badges",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Store timeline status', 'cartlane'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_13__.Badge, {
          variant: "neutral",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Contract 1.0', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(_UI_badge_jsx__WEBPACK_IMPORTED_MODULE_13__.Badge, {
          variant: "neutral",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Observed evidence only', 'cartlane')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-store-timeline__toolbar",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
        className: "cartlane-store-timeline__filters",
        role: "group",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Activity type', 'cartlane'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
          className: "cartlane-store-timeline__filter-options",
          children: Object.entries(CATEGORY_LABELS).map(([value, label]) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
            type: "button",
            className: "cartlane-store-timeline__filter",
            "aria-pressed": category === value,
            onClick: () => {
              setCategory(value);
              setPage(1);
            },
            children: label
          }, value))
        })
      }), retentionDays > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
        className: "cartlane-store-timeline__retention",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: %s: analytics retention days. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Retained for %s days', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(retentionDays))
      }) : null]
    }), isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
      className: "cartlane-store-timeline__state",
      "aria-live": "polite",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Loading store timeline…', 'cartlane')
    }) : null, error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
      className: "cartlane-store-timeline__state",
      role: "alert",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Store timeline is temporarily unavailable.', 'cartlane')
    }) : null, !isLoading && !error && items.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
      className: "cartlane-store-timeline__state",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('No supported store changes were recorded in this period.', 'cartlane')
    }) : null, items.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("div", {
      className: "cartlane-store-timeline__list",
      children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(TimelineItem, {
        item: item
      }, item.id))
    }) : null, !isLoading && !error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
      className: "cartlane-store-timeline__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-store-timeline__footer-meta",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: %s is the number of timeline events. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('%s recorded events', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(total))]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          "aria-hidden": "true",
          children: "\xB7"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.sprintf)(/* translators: 1: current page, 2: total pages. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Page %1$s of %2$s', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(currentPage), (0,_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(Math.max(1, totalPages)))
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
        className: "cartlane-store-timeline__footer-actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)("div", {
          className: "cartlane-store-timeline__pagination",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Store timeline pagination', 'cartlane'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
            type: "button",
            onClick: () => setPage(value => Math.max(1, value - 1)),
            disabled: currentPage <= 1 || isLoading,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Previous timeline page', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("button", {
            type: "button",
            onClick: () => setPage(value => value + 1),
            disabled: !data?.pagination?.has_more || isLoading,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Next timeline page', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_2__.Link, {
          to: `/analytics/events?days=${days}&sort=desc`,
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('View all events', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })]
        })]
      })]
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_16__.jsx)("p", {
      className: "cartlane-store-timeline__disclaimer",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)('Timeline correlations compare bounded before and after health snapshots. CartLane does not claim that a change caused a later result.', 'cartlane')
    })]
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (StoreTimelinePanel);

/***/ },

/***/ 62244
/*!****************************************************************!*\
  !*** ./src/js/components/analytics/revenueIntelligenceCopy.js ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ACTION_ROUTES: () => (/* binding */ ACTION_ROUTES),
/* harmony export */   DIMENSION_ROUTES: () => (/* binding */ DIMENSION_ROUTES),
/* harmony export */   actionLabel: () => (/* binding */ actionLabel),
/* harmony export */   dimensionActionLabel: () => (/* binding */ dimensionActionLabel),
/* harmony export */   dimensionEvidence: () => (/* binding */ dimensionEvidence),
/* harmony export */   dimensionReason: () => (/* binding */ dimensionReason),
/* harmony export */   dimensionTitle: () => (/* binding */ dimensionTitle),
/* harmony export */   healthAttributionActionLabel: () => (/* binding */ healthAttributionActionLabel),
/* harmony export */   healthAttributionDescription: () => (/* binding */ healthAttributionDescription),
/* harmony export */   healthAttributionTitle: () => (/* binding */ healthAttributionTitle),
/* harmony export */   healthTrendAriaLabel: () => (/* binding */ healthTrendAriaLabel),
/* harmony export */   healthTrendLabel: () => (/* binding */ healthTrendLabel),
/* harmony export */   healthTrendStatus: () => (/* binding */ healthTrendStatus),
/* harmony export */   opportunityCooldownLabel: () => (/* binding */ opportunityCooldownLabel),
/* harmony export */   opportunityDescription: () => (/* binding */ opportunityDescription),
/* harmony export */   opportunityHistoryDescription: () => (/* binding */ opportunityHistoryDescription),
/* harmony export */   opportunityHistoryStateLabel: () => (/* binding */ opportunityHistoryStateLabel),
/* harmony export */   opportunityLifecycleLabel: () => (/* binding */ opportunityLifecycleLabel),
/* harmony export */   opportunityPriorityLabel: () => (/* binding */ opportunityPriorityLabel),
/* harmony export */   opportunityTitle: () => (/* binding */ opportunityTitle),
/* harmony export */   recentlyResolvedLabel: () => (/* binding */ recentlyResolvedLabel)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ 67959);


const ACTION_ROUTES = {
  configure_recovery: '/abandoned-cart',
  create_order_bump: '/order-bumps',
  review_checkout: '/checkout',
  review_order_bumps: '/order-bumps',
  review_recovery: '/abandoned-cart',
  review_settings: '/settings',
  create_smart_offer: '/recommendations',
  review_smart_offers: '/recommendations',
  create_funnel: '/funnels',
  review_funnels: '/funnels',
  create_upsell: '/upsells',
  review_upsells: '/upsells',
  create_pricing_rule: '/pricing',
  review_pricing: '/pricing',
  create_experiment: '/ab-tests',
  review_experiments: '/ab-tests'
};
function opportunityTitle(key) {
  const titles = {
    recovery_disabled: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Activate abandoned cart recovery', 'cartlane'),
    recovery_email_failures: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Resolve recovery email failures', 'cartlane'),
    order_bump_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add an order bump to active checkout traffic', 'cartlane'),
    checkout_conversion_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Investigate checkout drop-off', 'cartlane'),
    order_bump_acceptance_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Improve order bump relevance', 'cartlane'),
    recovery_rate_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review recovery timing and message sequence', 'cartlane'),
    background_jobs_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Restore CartLane background processing', 'cartlane'),
    smart_offers_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create your first Smart Offer', 'cartlane'),
    smart_offers_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Activate an existing Smart Offer', 'cartlane'),
    funnels_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Build a conversion funnel', 'cartlane'),
    funnels_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Publish an existing funnel', 'cartlane'),
    upsells_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create a post-purchase upsell', 'cartlane'),
    upsells_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Activate an existing upsell', 'cartlane'),
    upsell_payment_failures: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Resolve upsell payment failures', 'cartlane'),
    upsell_acceptance_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Improve post-purchase offer relevance', 'cartlane'),
    pricing_rules_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create a pricing campaign', 'cartlane'),
    pricing_rules_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Activate an existing pricing rule', 'cartlane'),
    experiments_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Start an A/B experiment', 'cartlane'),
    experiments_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Resume an existing experiment', 'cartlane')
  };
  return titles[key] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review this revenue signal', 'cartlane');
}
function opportunityPriorityLabel(tier) {
  const labels = {
    urgent: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Urgent priority', 'cartlane'),
    high: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('High priority', 'cartlane'),
    medium: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Medium priority', 'cartlane'),
    low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Low priority', 'cartlane')
  };
  return labels[tier] || labels.medium;
}
function opportunityLifecycleLabel(opportunity) {
  const state = String(opportunity?.lifecycle?.state || '');
  const labels = {
    viewed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recently viewed', 'cartlane'),
    actioned: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Action started', 'cartlane'),
    reopened: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reopened', 'cartlane')
  };
  return labels[state] || '';
}
function opportunityCooldownLabel(opportunity) {
  const cooldown = opportunity?.cooldown || {};
  if (cooldown.critical_exempt && cooldown.observed) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Critical signal stays prioritized', 'cartlane');
  }
  if (!cooldown.active) {
    return '';
  }
  const hours = Math.max(0, Number(cooldown.remaining_hours) || 0);
  if (hours <= 24) {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of hours before the recommendation returns to normal priority. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review again in %s hours', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(hours));
  }
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of days before the recommendation returns to normal priority. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review again in %s days', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(Math.ceil(hours / 24)));
}
function recentlyResolvedLabel(count) {
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of opportunities resolved since the previous snapshot. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s resolved since the previous snapshot', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(count));
}
function opportunityDescription(opportunity) {
  const affected = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(opportunity?.affected_count);
  const sample = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(opportunity?.sample_size);
  const value = Number(opportunity?.value || 0);
  switch (opportunity?.key) {
    case 'recovery_disabled':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of abandoned carts observed. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery is disabled while %s abandoned carts were observed in this period.', 'cartlane'), affected);
    case 'recovery_email_failures':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of failed recovery emails. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s recovery emails failed and may be blocking otherwise eligible recoveries.', 'cartlane'), affected);
    case 'order_bump_missing':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of checkout sessions without an active order bump. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s checkout sessions were observed without an active order bump campaign.', 'cartlane'), sample);
    case 'checkout_conversion_low':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: checkout conversion rate, 2: checkout sessions without a completed order. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout converted at %1$s; %2$s observed sessions did not complete an order.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatPercent)(value), affected);
    case 'order_bump_acceptance_low':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: order bump acceptance rate, 2: unaccepted impressions. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bump acceptance was %1$s across the measured sample, leaving %2$s impressions unaccepted.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatPercent)(value), affected);
    case 'recovery_rate_low':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: abandoned cart recovery rate, 2: carts not recovered. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery converted at %1$s; %2$s abandoned carts remained unrecovered.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatPercent)(value), affected);
    case 'background_jobs_missing':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of required scheduled jobs that are missing. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s required scheduled jobs are not currently available.', 'cartlane'), affected);
    case 'smart_offers_missing':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No Smart Offer campaign is configured for product, cart, checkout, or post-purchase placement.', 'cartlane');
    case 'smart_offers_inactive':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of configured Smart Offer campaigns. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s Smart Offer campaigns exist, but none are active.', 'cartlane'), sample);
    case 'funnels_missing':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No active CartLane funnel is available to orchestrate the customer journey.', 'cartlane');
    case 'funnels_inactive':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of configured funnels. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s funnels exist, but none are currently active.', 'cartlane'), sample);
    case 'upsells_missing':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No post-purchase upsell is configured after checkout.', 'cartlane');
    case 'upsells_inactive':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of configured upsell offers. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s upsell offers exist, but none are active.', 'cartlane'), sample);
    case 'upsell_payment_failures':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of failed post-purchase payments. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s post-purchase payments failed in the measured sample.', 'cartlane'), affected);
    case 'upsell_acceptance_low':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: post-purchase acceptance rate, 2: unaccepted offer views. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Post-purchase acceptance was %1$s, leaving %2$s measured offer views unaccepted.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatPercent)(value), affected);
    case 'pricing_rules_missing':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No dynamic pricing or BOGO rule is configured.', 'cartlane');
    case 'pricing_rules_inactive':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of configured pricing rules. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s pricing rules exist, but none are active.', 'cartlane'), sample);
    case 'experiments_missing':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No A/B experiment is measuring an offer variation.', 'cartlane');
    case 'experiments_inactive':
      return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of configured experiments. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s experiments exist, but none are running or completed.', 'cartlane'), sample);
    default:
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open the related CartLane module to inspect the supporting evidence.', 'cartlane');
  }
}
function actionLabel(action) {
  const labels = {
    configure_recovery: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configure recovery', 'cartlane'),
    create_order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create order bump', 'cartlane'),
    review_checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review checkout', 'cartlane'),
    review_order_bumps: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review order bumps', 'cartlane'),
    review_recovery: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review recovery', 'cartlane'),
    review_settings: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review settings', 'cartlane'),
    create_smart_offer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create Smart Offer', 'cartlane'),
    review_smart_offers: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review Smart Offers', 'cartlane'),
    create_funnel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create funnel', 'cartlane'),
    review_funnels: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review funnels', 'cartlane'),
    create_upsell: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create upsell', 'cartlane'),
    review_upsells: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review upsells', 'cartlane'),
    create_pricing_rule: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create pricing rule', 'cartlane'),
    review_pricing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review pricing', 'cartlane'),
    create_experiment: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create experiment', 'cartlane'),
    review_experiments: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review experiments', 'cartlane')
  };
  return labels[action] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review signal', 'cartlane');
}
const DIMENSION_ROUTES = {
  checkout: '/checkout',
  recovery: '/abandoned-cart',
  order_bump: '/order-bumps',
  smart_offers: '/recommendations',
  funnels: '/funnels',
  upsells: '/upsells',
  pricing: '/pricing',
  experiments: '/ab-tests',
  operations: '/settings'
};
function dimensionTitle(key) {
  const titles = {
    checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane'),
    recovery: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery', 'cartlane'),
    order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bumps', 'cartlane'),
    smart_offers: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Smart Offers', 'cartlane'),
    funnels: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Funnels', 'cartlane'),
    upsells: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Post-purchase upsells', 'cartlane'),
    pricing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Dynamic pricing', 'cartlane'),
    experiments: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Experiments', 'cartlane'),
    operations: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('System operations', 'cartlane')
  };
  return titles[key] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Revenue signal', 'cartlane');
}
function dimensionReason(dimension) {
  const reasons = {
    checkout_tracking_incomplete: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout conversion is excluded because completed orders could not all be matched to tracked checkout sessions.', 'cartlane'),
    checkout_collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Waiting for enough checkout sessions to evaluate conversion reliably.', 'cartlane'),
    checkout_on_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout conversion meets the current deterministic target.', 'cartlane'),
    checkout_below_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout conversion is below the current deterministic target.', 'cartlane'),
    order_bump_not_configured: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No active order bump is serving the observed checkout traffic.', 'cartlane'),
    order_bump_collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('The active order bump needs more impressions before it can be scored reliably.', 'cartlane'),
    order_bump_on_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bump acceptance meets the current deterministic target.', 'cartlane'),
    order_bump_below_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bump acceptance is below the current deterministic target.', 'cartlane'),
    recovery_disabled: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Abandoned cart recovery is not enabled for the observed store activity.', 'cartlane'),
    recovery_collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery is enabled but needs more abandoned-cart outcomes before reliable scoring.', 'cartlane'),
    recovery_on_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery performance meets the current deterministic target.', 'cartlane'),
    recovery_below_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery performance is below the current deterministic target.', 'cartlane'),
    operations_ready: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Required CartLane scheduled jobs are available.', 'cartlane'),
    operations_jobs_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('One or more required CartLane scheduled jobs are unavailable.', 'cartlane'),
    smart_offers_not_configured: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No Smart Offer campaign is configured.', 'cartlane'),
    smart_offers_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Smart Offer campaigns exist, but none are active.', 'cartlane'),
    smart_offers_active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('At least one Smart Offer campaign is active.', 'cartlane'),
    smart_offers_unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Smart Offers cannot be measured in the current environment.', 'cartlane'),
    funnels_not_configured: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No conversion funnel is configured.', 'cartlane'),
    funnels_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Funnels exist, but none are active.', 'cartlane'),
    funnels_active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('At least one conversion funnel is active.', 'cartlane'),
    funnels_unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Funnels cannot be measured in the current environment.', 'cartlane'),
    upsells_not_configured: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No post-purchase upsell is configured.', 'cartlane'),
    upsells_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Post-purchase upsells exist, but none are active.', 'cartlane'),
    upsells_collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Active upsells need more views before reliable acceptance scoring.', 'cartlane'),
    upsells_on_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Post-purchase acceptance meets the current deterministic target.', 'cartlane'),
    upsells_below_target: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Post-purchase acceptance is below the current deterministic target.', 'cartlane'),
    upsells_unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Post-purchase upsells cannot be measured in the current environment.', 'cartlane'),
    pricing_not_configured: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No dynamic pricing or BOGO rule is configured.', 'cartlane'),
    pricing_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Pricing rules exist, but none are active.', 'cartlane'),
    pricing_active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('At least one pricing rule is active.', 'cartlane'),
    pricing_unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Dynamic pricing cannot be measured in the current environment.', 'cartlane'),
    experiments_not_configured: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No A/B experiment is configured.', 'cartlane'),
    experiments_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Experiments exist, but none are running or completed.', 'cartlane'),
    experiments_active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('At least one experiment is running or has completed.', 'cartlane'),
    experiments_unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Experiments cannot be measured in the current environment.', 'cartlane')
  };
  return reasons[dimension?.reason_code] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('CartLane derived this score from the supporting metric and available sample.', 'cartlane');
}
function dimensionEvidence(dimension) {
  const metric = dimension?.evidence?.metric || dimension?.metric;
  const value = Number(dimension?.evidence?.value ?? dimension?.value ?? 0);
  const sample = Number(dimension?.evidence?.sample_size ?? dimension?.sample_size ?? 0);
  if (dimension?.reason_code === 'checkout_tracking_incomplete') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of verified checkout sessions retained as non-scoring evidence. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s verified checkout sessions retained; conversion not scored', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(sample));
  }
  const percentageMetrics = new Set(['checkout_conversion_rate', 'order_bump_acceptance_rate', 'recovery_rate', 'upsell_acceptance_rate']);
  if (percentageMetrics.has(metric)) {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: measured rate, 2: sample size. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s across %2$s measured events', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatPercent)(value), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(sample));
  }
  if (metric === 'scheduled_jobs_ready') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: ready scheduled jobs, 2: required scheduled jobs. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s of %2$s required jobs ready', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(value), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(sample));
  }
  if (metric?.startsWith('active_')) {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: active configurations, 2: total configurations. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s active of %2$s configured', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(value), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(sample));
  }
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of measured records. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s supporting records', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(sample));
}
function dimensionActionLabel(key) {
  const labels = {
    checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review checkout', 'cartlane'),
    recovery: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review recovery', 'cartlane'),
    order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review order bumps', 'cartlane'),
    smart_offers: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review Smart Offers', 'cartlane'),
    funnels: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review funnels', 'cartlane'),
    upsells: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review upsells', 'cartlane'),
    pricing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review pricing', 'cartlane'),
    experiments: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review experiments', 'cartlane'),
    operations: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review settings', 'cartlane')
  };
  return labels[key] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review signal', 'cartlane');
}
function healthTrendLabel(history) {
  const comparison = history?.comparison;
  const period = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(comparison?.period_days || history?.period_days || 0);
  if (!comparison?.available) {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the selected analytics period in days. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Building %s-day history', 'cartlane'), period);
  }
  const delta = Number(comparison.score_delta || 0);
  const signedDelta = delta > 0 ? `+${(0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(delta)}` : (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(delta);
  if (comparison.direction === 'improved') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: score-point change, 2: comparison period in days. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s points vs %2$s days ago', 'cartlane'), signedDelta, period);
  }
  if (comparison.direction === 'declined') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: score-point change, 2: comparison period in days. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s points vs %2$s days ago', 'cartlane'), signedDelta, period);
  }
  if (comparison.direction === 'collecting') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the selected analytics period in days. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Comparing %s-day evidence', 'cartlane'), period);
  }
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the selected analytics period in days. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Stable vs %s days ago', 'cartlane'), period);
}
function healthTrendStatus(direction) {
  const labels = {
    improved: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Improving', 'cartlane'),
    declined: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Declining', 'cartlane'),
    stable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Stable', 'cartlane'),
    collecting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Collecting', 'cartlane')
  };
  return labels[direction] || labels.collecting;
}
function healthTrendAriaLabel(history) {
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the human-readable revenue health trend summary. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Revenue health trend: %s', 'cartlane'), healthTrendLabel(history));
}
function healthAttributionTitle(item) {
  if (item?.kind === 'configuration') {
    const actions = {
      created: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration created', 'cartlane'),
      updated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration updated', 'cartlane'),
      deleted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration deleted', 'cartlane'),
      archived: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration archived', 'cartlane'),
      duplicated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration duplicated', 'cartlane'),
      completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Experiment completed', 'cartlane')
    };
    return actions[item?.change_type] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration changed', 'cartlane');
  }
  const titles = {
    checkout_view: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout activity changed', 'cartlane'),
    order_placed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('New orders were placed', 'cartlane'),
    order_completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Orders were completed', 'cartlane'),
    bump_impression: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bump impressions changed', 'cartlane'),
    bump_accepted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bumps were accepted', 'cartlane'),
    bump_converted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bumps generated revenue', 'cartlane'),
    cart_abandoned: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Carts were abandoned', 'cartlane'),
    cart_recovered: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Abandoned carts were recovered', 'cartlane'),
    abandon_email_sent: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery emails were sent', 'cartlane'),
    abandon_email_failed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery emails failed', 'cartlane'),
    recommendation_impression: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Smart Offers received impressions', 'cartlane'),
    recommendation_accepted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Smart Offers were accepted', 'cartlane'),
    recommendation_revenue: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Smart Offers generated revenue', 'cartlane'),
    funnel_view: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Funnels received traffic', 'cartlane'),
    funnel_completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Funnels were completed', 'cartlane'),
    upsell_viewed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Upsells received views', 'cartlane'),
    upsell_accepted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Upsells were accepted', 'cartlane'),
    upsell_payment_failed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Upsell payments failed', 'cartlane')
  };
  return titles[item?.event_type] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Supporting analytics activity', 'cartlane');
}
function healthAttributionDescription(item) {
  const date = String(item?.occurred_at || '').slice(0, 10);
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: 1: health dimension name, 2: event date. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s evidence recorded on %2$s.', 'cartlane'), dimensionTitle(item?.dimension), date || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('an unknown date', 'cartlane'));
}
function healthAttributionActionLabel(item) {
  return item?.kind === 'configuration' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open module', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('View supporting events', 'cartlane');
}
function opportunityHistoryStateLabel(state) {
  const labels = {
    open: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open', 'cartlane'),
    viewed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Viewed', 'cartlane'),
    actioned: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Action started', 'cartlane'),
    dismissed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Dismissed', 'cartlane'),
    resolved: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Resolved', 'cartlane'),
    reopened: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reopened', 'cartlane')
  };
  return labels[state] || labels.open;
}
function opportunityHistoryDescription(item) {
  const state = String(item?.state || 'open');
  const timestamp = String(item?.dismissed_until || item?.resolved_at || item?.reopened_at || item?.updated_at || item?.last_seen_at || '').slice(0, 16);
  if (state === 'dismissed') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the date until which an opportunity is hidden. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Hidden until %s.', 'cartlane'), timestamp || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('a later date', 'cartlane'));
  }
  if (state === 'resolved') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the date an opportunity was resolved. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Resolved on %s.', 'cartlane'), timestamp || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('an unknown date', 'cartlane'));
  }
  if (state === 'reopened') {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the date an opportunity reopened. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reopened on %s.', 'cartlane'), timestamp || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('an unknown date', 'cartlane'));
  }
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the most recent opportunity lifecycle timestamp. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Last updated %s.', 'cartlane'), timestamp || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('recently', 'cartlane'));
}

/***/ }

}]);