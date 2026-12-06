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
/* harmony import */ var _app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../app/proExtensions.jsx */ 52171);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../lib/proAccess.js */ 289);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _analytics_core_AccessGate_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./analytics/core/AccessGate.jsx */ 45533);
/* harmony import */ var _analytics_core_Header_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./analytics/core/Header.jsx */ 63297);
/* harmony import */ var _analytics_core_Nav_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./analytics/core/Nav.jsx */ 35619);
/* harmony import */ var _analytics_core_Overview_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./analytics/core/Overview.jsx */ 56299);
/* harmony import */ var _analytics_events_Events_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./analytics/events/Events.jsx */ 26271);
/* harmony import */ var _activation_ActivationPrompt_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./activation/ActivationPrompt.jsx */ 86890);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _analytics_core_config_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./analytics/core/config.js */ 93992);
/* harmony import */ var _analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./analytics/shared/utils.js */ 86523);
/* harmony import */ var _css_routes_analytics_css__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../css/routes/analytics.css */ 15046);
/* harmony import */ var _css_routes_analytics_overview_css__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../css/routes/analytics/overview.css */ 84858);
/* harmony import */ var _css_routes_analytics_events_css__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../css/routes/analytics/events.css */ 188);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




















function ExtensionFallback() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)("div", {
    className: "cartlane-analytics-loading is-panel",
    "aria-live": "polite",
    children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Loading CartLane Pro analytics…', 'cartlane')
  });
}
function sectionGate(section, {
  compact = false,
  className = ''
} = {}) {
  const content = {
    revenue: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Unlock revenue intelligence', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Prioritize verified opportunities and model evidence-backed revenue scenarios.', 'cartlane'),
      items: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Ranked opportunities', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Health dimension evidence', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue forecasting', 'cartlane')],
      feature: 'analytics_intelligence',
      returnTo: '/analytics?section=revenue'
    },
    offers: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Unlock offer intelligence', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Compare offer performance and revenue attribution across CartLane growth modules.', 'cartlane'),
      items: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Offer-level attribution', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Performance comparison', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Needs-attention ranking', 'cartlane')],
      feature: 'analytics_offer_intelligence',
      returnTo: '/analytics?section=offers'
    },
    customers: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Unlock customer segments', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Compare privacy-safe cohorts and use segment evidence across Analytics.', 'cartlane'),
      items: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Complete segment definitions', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Cross-period movement', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Segment event filtering', 'cartlane')],
      feature: 'analytics_segments',
      returnTo: '/analytics?section=customers'
    },
    activity: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Unlock complete store activity', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Review retained operational history, categories, and correlated configuration evidence.', 'cartlane'),
      items: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Complete timeline', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Category filtering', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Correlation evidence', 'cartlane')],
      feature: 'analytics_timeline',
      returnTo: '/analytics?section=activity'
    }
  }[section];
  return content ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_core_AccessGate_jsx__WEBPACK_IMPORTED_MODULE_7__.AnalyticsAccessGate, {
    ...content,
    compact: compact,
    className: className
  }) : null;
}
function Analytics() {
  const [searchParams, setSearchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_2__.useSearchParams)();
  const [selectedEvent, setSelectedEvent] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const {
    isPro
  } = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_5__.useProAccess)('analytics_intelligence');
  const ProAnalyticsWorkspace = (0,_app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_4__.useProAdminComponent)('extensions', 'analyticsWorkspace');
  const ProAnalyticsEventDrawer = (0,_app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_4__.useProAdminComponent)('extensions', 'analyticsEventDrawer');
  const days = (0,_analytics_core_config_js__WEBPACK_IMPORTED_MODULE_14__.normalizeAnalyticsDays)(searchParams.get('days'), 7, isPro);
  const section = (0,_analytics_core_config_js__WEBPACK_IMPORTED_MODULE_14__.normalizeAnalyticsSection)(searchParams.get('section'));
  const selectedSegment = isPro ? String(searchParams.get('segment') || '').replace(/[^a-z0-9_]/g, '') : '';
  const isOverview = section === 'overview';
  const needsOverviewPreview = !isPro && ['offers', 'customers'].includes(section);
  const needsRevenueData = section === 'revenue';
  const needsTimelinePreview = !isPro && section === 'activity';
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
    enabled: isOverview || needsOverviewPreview,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const {
    data: revenueComparison,
    isLoading: loadingRevenueComparison
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'overview-comparison', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getOverviewComparison(days),
    enabled: needsRevenueData,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const {
    data: chartData,
    isLoading: loadingChart
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'revenue', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getRevenue(days),
    enabled: isOverview || needsRevenueData,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const {
    data: events = [],
    isLoading: loadingEvents
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'events', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getEvents(days),
    enabled: isOverview,
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });
  const {
    data: timeline,
    isLoading: loadingTimeline
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'timeline', 'free-preview', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getTimelinePreview(days),
    enabled: needsTimelinePreview,
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const summary = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const orders = Number(overview?.orders || 0);
    const checkout = (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.checkoutCohortPresentation)(overview);
    return [{
      key: 'revenue',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue', 'cartlane'),
      value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatMoney)(overview?.revenue),
      sub: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('From %s completed orders', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(orders)),
      primary: true
    }, {
      key: 'orders',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Orders', 'cartlane'),
      value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(orders),
      sub: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s orders per day', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatNumber)(orders / Math.max(1, days), 1))
    }, {
      key: 'aov',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Average order value', 'cartlane'),
      value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatMoney)(overview?.aov),
      sub: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue divided by completed orders', 'cartlane')
    }, {
      key: 'conversion',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout conversion', 'cartlane'),
      value: checkout.value,
      sub: checkout.sub,
      details: checkout.details,
      notice: checkout.notice,
      incomplete: checkout.incomplete
    }];
  }, [days, overview]);
  const modules = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const checkout = (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.checkoutCohortPresentation)(overview);
    const bumpImpressions = Number(overview?.bump_impressions || 0);
    const bumpAccepted = Number(overview?.bump_accepted || 0);
    const abandoned = Number(overview?.abandoned_carts || 0);
    const recovered = Number(overview?.recovered_carts || 0);
    return [{
      key: 'checkout',
      name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout', 'cartlane'),
      caption: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Sessions to completed orders', 'cartlane'),
      value: checkout.value,
      metric: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout conversion', 'cartlane'),
      progress: checkout.progress,
      left: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__._x)('%s sessions', 'analytics checkout sessions count', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(checkout.sessions)),
      right: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s orders', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(checkout.orders)),
      notice: checkout.notice,
      incomplete: checkout.incomplete
    }, {
      key: 'bump',
      name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Order bump', 'cartlane'),
      caption: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Accepted from impressions', 'cartlane'),
      value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatPercent)(overview?.bump_rate),
      metric: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Bump acceptance', 'cartlane'),
      progress: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.ratio)(bumpAccepted, bumpImpressions),
      left: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s impressions', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(bumpImpressions)),
      right: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s accepted', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(bumpAccepted))
    }, {
      key: 'recovery',
      name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Recovery', 'cartlane'),
      caption: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Recovered abandoned carts', 'cartlane'),
      value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatMoney)(overview?.recovered_revenue),
      metric: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Recovered revenue', 'cartlane'),
      progress: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.ratio)(recovered, abandoned),
      left: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s abandoned', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(abandoned)),
      right: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s recovered', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_15__.formatInt)(recovered))
    }];
  }, [overview]);
  const proWorkspace = isPro && ProAnalyticsWorkspace ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
    fallback: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(ExtensionFallback, {}),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(ProAnalyticsWorkspace, {
      section: section,
      days: days,
      selectedSegment: selectedSegment,
      onSegmentChange: segment => updateAnalyticsState({
        segment
      })
    })
  }) : null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_13__.PageShell, {
    className: "cartlane-analytics-page",
    spacing: "connected",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_13__.PageIntro, {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_core_Header_jsx__WEBPACK_IMPORTED_MODULE_8__.AnalyticsHeader, {
        days: days,
        isPro: isPro,
        onDaysChange: nextDays => updateAnalyticsState({
          days: nextDays
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_core_Nav_jsx__WEBPACK_IMPORTED_MODULE_9__.AnalyticsNav, {}), isOverview ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_activation_ActivationPrompt_jsx__WEBPACK_IMPORTED_MODULE_12__.ActivationPrompt, {
      actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Test storefront flow", "cartlane"),
      actionTo: "/onboarding?step=test_flow",
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("CartLane is ready to collect data. Complete a storefront test to verify the first tracked journey.", "cartlane"),
      icon: "analytics",
      promptKey: "analytics",
      stepKey: "test_flow",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Verify analytics collection", "cartlane")
    }) : null, isOverview ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_core_Overview_jsx__WEBPACK_IMPORTED_MODULE_10__.AnalyticsOverview, {
      actionCenter: proWorkspace || sectionGate('revenue', {
        compact: true,
        className: 'is-overview-rail'
      }),
      chartRows: Array.isArray(chartData) ? chartData : [],
      days: days,
      loadingChart: loadingChart,
      loadingEvents: loadingEvents,
      loadingOverview: loadingOverview,
      modules: modules,
      onSelectEvent: setSelectedEvent,
      recentEvents: Array.isArray(events) ? events.slice(0, 4) : [],
      summary: summary,
      eventsRoute: `/analytics/events?days=${days}`
    }) : section === 'revenue' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_core_Overview_jsx__WEBPACK_IMPORTED_MODULE_10__.AnalyticsRevenueWorkspace, {
      chartRows: Array.isArray(chartData) ? chartData : [],
      comparison: revenueComparison,
      days: days,
      intelligence: proWorkspace || sectionGate('revenue', {
        compact: true
      }),
      loadingChart: loadingChart,
      loadingOverview: loadingRevenueComparison,
      overview: revenueComparison?.current
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)("section", {
      className: `cartlane-analytics-view is-${section}`,
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Analytics workspace', 'cartlane'),
      children: proWorkspace || /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_core_Overview_jsx__WEBPACK_IMPORTED_MODULE_10__.AnalyticsFreeSectionPreview, {
          section: section,
          overview: overview,
          chartRows: Array.isArray(chartData) ? chartData : [],
          timeline: timeline,
          days: days,
          loadingOverview: loadingOverview,
          loadingChart: loadingChart,
          loadingTimeline: loadingTimeline
        }), sectionGate(section, {
          compact: true
        })]
      })
    }), isPro && ProAnalyticsEventDrawer ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
      fallback: null,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(ProAnalyticsEventDrawer, {
        event: selectedEvent,
        onClose: () => setSelectedEvent(null),
        onSelectEvent: setSelectedEvent
      })
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_19__.jsx)(_analytics_events_Events_jsx__WEBPACK_IMPORTED_MODULE_11__.EventDrawer, {
      event: selectedEvent,
      onClose: () => setSelectedEvent(null)
    })]
  });
}

/***/ },

/***/ 86890
/*!***********************************************************!*\
  !*** ./src/js/components/activation/ActivationPrompt.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ActivationPrompt: () => (/* binding */ ActivationPrompt)
/* harmony export */ });
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function ActivationPrompt({
  actionLabel,
  actionTo,
  description,
  icon = 'target',
  onAction,
  promptKey,
  show = true,
  stepKey = '',
  title
}) {
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQueryClient)();
  const onboardingQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_0__.useQuery)({
    queryKey: ['onboarding'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.getOnboarding,
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });
  const dismissMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useMutation)({
    mutationFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.updateOnboarding({
      action: 'dismiss_prompt',
      prompt: promptKey
    }),
    onSuccess: data => queryClient.setQueryData(['onboarding'], data)
  });
  const onboarding = onboardingQuery.data || null;
  const dismissed = Array.isArray(onboarding?.state?.dismissed_prompts) && onboarding.state.dismissed_prompts.includes(promptKey);
  const stepComplete = stepKey ? Boolean(onboarding?.steps?.find(step => step.key === stepKey)?.complete) : false;
  const visible = show && onboarding && onboarding.state?.status !== 'complete' && !dismissed && !stepComplete;
  if (!visible) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("aside", {
    className: "cartlane-activation-prompt mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] px-4 py-3.5 shadow-sm",
    "aria-label": title,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "flex size-9 shrink-0 items-center justify-center rounded-xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] text-[color:var(--cartlane-color-primary)]",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
        name: icon,
        size: 17
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "min-w-0 flex-1",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        className: "cartlane-type-button block text-[color:var(--cartlane-color-text)]",
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
        className: "cartlane-type-meta-sm mt-0.5 text-[color:var(--cartlane-color-text-muted)]",
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "flex shrink-0 items-center gap-2",
      children: [actionTo ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_3__.Link, {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.buttonVariants)({
          variant: 'outline',
          size: 'sm'
        })),
        to: actionTo,
        children: actionLabel
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
        type: "button",
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.buttonVariants)({
          variant: 'outline',
          size: 'sm'
        })),
        onClick: onAction,
        children: actionLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
        type: "button",
        className: "cartlane-focus-ring flex size-8 items-center justify-center rounded-lg text-[color:var(--cartlane-color-text-muted)] transition-colors hover:bg-[color:var(--cartlane-color-surface-subtle)] hover:text-[color:var(--cartlane-color-text)]",
        onClick: () => dismissMutation.mutate(),
        disabled: dismissMutation.isPending,
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Dismiss setup suggestion', 'cartlane'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
          name: "x",
          size: 15
        })
      })]
    })]
  });
}

/***/ },

/***/ 78683
/*!******************************************************!*\
  !*** ./src/js/components/analytics/core/Modules.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsModules: () => (/* binding */ AnalyticsModules),
/* harmony export */   ModuleMetric: () => (/* binding */ ModuleMetric)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../shared/utils.js */ 86523);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





const MODULE_ICONS = {
  checkout: 'checkout',
  bump: 'gift',
  recovery: 'recovery'
};
function AnalyticsModules({
  modules
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
    className: "cartlane-ui-card cartlane-analytics-modules",
    "aria-labelledby": "cartlaneAnalyticsModulesTitle",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.CardHeader, {
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        name: "analytics",
        size: 16
      }),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Conversion performance', 'cartlane'),
      titleId: "cartlaneAnalyticsModulesTitle",
      meta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Current period', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-analytics-module-grid",
      children: modules.map(module => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ModuleMetric, {
        module: module
      }, module.key))
    })]
  });
}
function ModuleMetric({
  module
}) {
  const iconName = MODULE_ICONS[module.key] || 'analytics';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-analytics-module', `is-${module.key}`, module.incomplete && 'is-incomplete'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-analytics-module__identity",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-analytics-module__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
          name: iconName,
          size: 15
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          className: "cartlane-type-button",
          children: module.name
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-type-meta-xs",
          children: module.caption
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-analytics-module__value cartlane-type-data-lg', !module.incomplete && 'cartlane-type-number'),
      children: module.value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: "cartlane-analytics-module__metric cartlane-type-meta-xs",
      children: module.metric
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-analytics-progress",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)(`is-${module.key}`, (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_3__.progressClass)(module.progress))
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-analytics-module__foot cartlane-type-meta-xs",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        children: module.left
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        children: module.right
      })]
    }), module.notice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      className: "cartlane-analytics-cohort-notice cartlane-type-meta-xs",
      children: module.notice
    }) : null]
  });
}

/***/ },

/***/ 56299
/*!*******************************************************!*\
  !*** ./src/js/components/analytics/core/Overview.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsFreeSectionPreview: () => (/* binding */ AnalyticsFreeSectionPreview),
/* harmony export */   AnalyticsOverview: () => (/* binding */ AnalyticsOverview),
/* harmony export */   AnalyticsRevenueWorkspace: () => (/* reexport safe */ _RevenueOverview_jsx__WEBPACK_IMPORTED_MODULE_8__.AnalyticsRevenueWorkspace)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _events_Events_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../events/Events.jsx */ 26271);
/* harmony import */ var _Modules_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Modules.jsx */ 78683);
/* harmony import */ var _Summary_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Summary.jsx */ 65164);
/* harmony import */ var _shared_TrendChart_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../shared/TrendChart.jsx */ 79091);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../shared/utils.js */ 86523);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);
/* harmony import */ var _RevenueOverview_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./RevenueOverview.jsx */ 90421);








function AnalyticsOverview({
  actionCenter,
  chartRows,
  days,
  eventsRoute,
  loadingChart,
  loadingEvents,
  loadingOverview,
  modules,
  onSelectEvent,
  recentEvents,
  summary
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: "cartlane-analytics-view is-overview",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Analytics overview', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_Summary_jsx__WEBPACK_IMPORTED_MODULE_4__.AnalyticsSummary, {
      loading: loadingOverview,
      summary: summary
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_shared_TrendChart_jsx__WEBPACK_IMPORTED_MODULE_5__.AnalyticsTrendChart, {
      days: days,
      chartRows: chartRows,
      loading: loadingChart
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_Modules_jsx__WEBPACK_IMPORTED_MODULE_3__.AnalyticsModules, {
      modules: modules
    }), actionCenter ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-analytics-action-slot",
      children: actionCenter
    }) : null, loadingEvents || recentEvents.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_events_Events_jsx__WEBPACK_IMPORTED_MODULE_2__.RecentEventsPanel, {
      events: recentEvents,
      loading: loadingEvents,
      onSelectEvent: onSelectEvent,
      eventsRoute: eventsRoute
    }) : null]
  });
}

function AnalyticsFreeSectionPreview({
  section,
  overview,
  chartRows,
  timeline,
  days,
  loadingOverview,
  loadingChart,
  loadingTimeline
}) {
  if (section === 'offers') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "cartlane-analytics-free-preview",
      "aria-labelledby": "cartlaneAnalyticsFreeOffersTitle",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewHeader, {
        icon: "gift",
        id: "cartlaneAnalyticsFreeOffersTitle",
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Offer snapshot', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewMetricGrid, {
        loading: loadingOverview,
        metrics: [{
          key: 'impressions',
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Bump impressions', 'cartlane'),
          value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatInt)(overview?.bump_impressions)
        }, {
          key: 'accepted',
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Bump accepts', 'cartlane'),
          value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatInt)(overview?.bump_accepted)
        }, {
          key: 'acceptance',
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Acceptance rate', 'cartlane'),
          value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatPercent)(overview?.bump_rate)
        }]
      })]
    });
  }
  if (section === 'customers') {
    const checkout = (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_6__.checkoutCohortPresentation)(overview);
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "cartlane-analytics-free-preview",
      "aria-labelledby": "cartlaneAnalyticsFreeCustomersTitle",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewHeader, {
        icon: "users",
        id: "cartlaneAnalyticsFreeCustomersTitle",
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Customer activity snapshot', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewMetricGrid, {
        loading: loadingOverview,
        metrics: [{
          key: 'sessions',
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout sessions', 'cartlane'),
          value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatInt)(checkout.sessions)
        }, {
          key: 'orders',
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Verified orders', 'cartlane'),
          value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatInt)(checkout.orders)
        }, {
          key: 'conversion',
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout conversion', 'cartlane'),
          value: checkout.value
        }]
      }), checkout.notice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        className: "cartlane-analytics-free-preview__notice cartlane-type-meta-sm",
        children: checkout.notice
      }) : null]
    });
  }
  if (section === 'activity') {
    const items = Array.isArray(timeline?.items) ? timeline.items : [];
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "cartlane-analytics-free-preview",
      "aria-labelledby": "cartlaneAnalyticsFreeActivityTitle",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewHeader, {
        icon: "clock",
        id: "cartlaneAnalyticsFreeActivityTitle",
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recent store activity', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ActivityPreview, {
        items: items,
        loading: loadingTimeline
      })]
    });
  }
  return null;
}
function PreviewHeader({
  icon,
  id,
  title
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.CardHeader, {
    className: "cartlane-analytics-free-preview__header",
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
      name: icon,
      size: 16
    }),
    title: title,
    titleId: id,
    meta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Included in Free', 'cartlane')
  });
}
function PreviewMetricGrid({
  metrics,
  loading
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
    className: "cartlane-analytics-free-preview__metrics",
    children: metrics.map(metric => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("article", {
      className: "cartlane-analytics-free-preview__metric",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-type-label",
        children: metric.label
      }), loading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-analytics-free-preview__skeleton",
        "aria-hidden": "true"
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
        className: "cartlane-type-data-lg cartlane-type-number",
        children: metric.value
      })]
    }, metric.key))
  });
}
function ActivityPreview({
  items,
  loading
}) {
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-analytics-free-preview__activity",
      "aria-busy": "true",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Loading recent store activity', 'cartlane'),
      children: [0, 1, 2].map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-analytics-free-preview__activity-skeleton",
        "aria-hidden": "true"
      }, item))
    });
  }
  if (!items.length) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-analytics-free-preview__empty",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No recent operational changes', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('New configuration and system activity will appear here when recorded.', 'cartlane')
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ol", {
    className: "cartlane-analytics-free-preview__activity",
    children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-analytics-free-preview__activity-marker",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: activityLabel(item)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: activitySource(item)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("time", {
        dateTime: item.occurred_at,
        children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatDate)(item.occurred_at)
      })]
    }, item.id || `${item.event_type}-${item.occurred_at}`))
  });
}
function activityLabel(item) {
  const labels = {
    created: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration created', 'cartlane'),
    updated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration updated', 'cartlane'),
    deleted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration deleted', 'cartlane'),
    archived: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration archived', 'cartlane'),
    duplicated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration duplicated', 'cartlane'),
    completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configuration completed', 'cartlane'),
    released: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('CartLane release completed', 'cartlane'),
    migrated: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('CartLane migration completed', 'cartlane')
  };
  return labels[item?.action] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Store activity recorded', 'cartlane');
}
function activitySource(item) {
  const sources = {
    checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane'),
    recovery: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery', 'cartlane'),
    order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bumps', 'cartlane'),
    smart_offers: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Smart offers', 'cartlane'),
    funnels: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Funnels', 'cartlane'),
    upsells: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Upsells', 'cartlane'),
    pricing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Pricing', 'cartlane'),
    operations: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('System', 'cartlane')
  };
  return sources[item?.dimension] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('CartLane', 'cartlane');
}

/***/ },

/***/ 90421
/*!**************************************************************!*\
  !*** ./src/js/components/analytics/core/RevenueOverview.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsRevenueWorkspace: () => (/* binding */ AnalyticsRevenueWorkspace)
/* harmony export */ });
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! recharts */ 4763);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! recharts */ 44653);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! recharts */ 69107);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! recharts */ 15344);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! recharts */ 77984);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! recharts */ 88224);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _Summary_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Summary.jsx */ 65164);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./config.js */ 93992);
/* harmony import */ var _shared_TrendChart_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../shared/TrendChart.jsx */ 79091);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../shared/utils.js */ 86523);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








const REVENUE_BAR_FILL = 'var(--cartlane-color-primary)';
function finiteRevenueNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}
function revenueSourceShare(amount, total) {
  if (total <= 0 || amount <= 0) return 0;
  return Math.min(100, Math.max(0, amount / total * 100));
}
function sourceSegments(sources) {
  let offset = 0;
  return sources.map(source => {
    const width = Math.max(0, Math.min(100 - offset, source.share));
    const segment = {
      ...source,
      offset,
      width
    };
    offset += width;
    return segment;
  });
}
function comparisonMetric(comparison, key) {
  const metric = comparison?.metrics?.[key];
  if (!metric || typeof metric !== 'object') return null;
  return metric;
}
function AnalyticsRevenueWorkspace({
  chartRows,
  comparison,
  days,
  intelligence,
  loadingChart,
  loadingOverview,
  overview
}) {
  const revenue = finiteRevenueNumber(overview?.revenue ?? overview?.store_revenue);
  const orders = finiteRevenueNumber(overview?.orders);
  const aov = finiteRevenueNumber(overview?.aov);
  const attributed = finiteRevenueNumber(overview?.tracked_cartlane_revenue);
  const bumpRevenue = finiteRevenueNumber(overview?.bump_revenue);
  const recoveredRevenue = finiteRevenueNumber(overview?.recovered_revenue);
  const otherRevenue = Math.max(0, revenue - bumpRevenue - recoveredRevenue);
  const summary = [{
    key: 'revenue',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue', 'cartlane'),
    value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(revenue),
    sub: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('From %s completed orders', 'cartlane'), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(orders)),
    comparison: comparisonMetric(comparison, 'store_revenue'),
    primary: true
  }, {
    key: 'aov',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Average order value', 'cartlane'),
    value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(aov),
    sub: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue divided by completed orders', 'cartlane'),
    comparison: comparisonMetric(comparison, 'aov')
  }, {
    key: 'tracked',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('CartLane-attributed revenue', 'cartlane'),
    value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(attributed),
    sub: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Order bump and recovery revenue', 'cartlane'),
    comparison: comparisonMetric(comparison, 'tracked_revenue_impact')
  }, {
    key: 'orders',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Orders', 'cartlane'),
    value: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(orders),
    sub: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.sprintfSafe)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s orders per day', 'cartlane'), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatNumber)(orders / Math.max(1, days), 1)),
    comparison: comparisonMetric(comparison, 'orders')
  }];
  const sources = [{
    key: 'order-bumps',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Order bumps', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Paid add-ons at checkout.', 'cartlane'),
    amount: bumpRevenue,
    share: revenueSourceShare(bumpRevenue, revenue),
    icon: 'gift'
  }, {
    key: 'recovery',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Cart recovery', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Recovered abandoned carts.', 'cartlane'),
    amount: recoveredRevenue,
    share: revenueSourceShare(recoveredRevenue, revenue),
    icon: 'recovery'
  }, {
    key: 'other',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Other completed-order revenue', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Not attributed to order bumps or recovery.', 'cartlane'),
    amount: otherRevenue,
    share: revenueSourceShare(otherRevenue, revenue),
    icon: 'orders'
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("section", {
    className: "cartlane-analytics-view is-revenue",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue analytics', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_Summary_jsx__WEBPACK_IMPORTED_MODULE_8__.AnalyticsSummary, {
      loading: loadingOverview,
      summary: summary
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-revenue-overview-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(RevenueCompositionCard, {
        days: days,
        revenue: revenue,
        sources: sources
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(RevenueTrendCard, {
        chartRows: chartRows,
        comparison: comparisonMetric(comparison, 'store_revenue'),
        days: days,
        loading: loadingChart,
        revenue: revenue
      })]
    }), intelligence ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      className: "cartlane-analytics-revenue-intelligence-slot",
      children: intelligence
    }) : null]
  });
}
function RevenueCompositionCard({
  days,
  revenue,
  sources
}) {
  const segments = sourceSegments(sources);
  const summary = (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.sprintfSafe)(/* translators: 1: order-bump revenue share, 2: cart-recovery revenue share, 3: other completed-order revenue share. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue composition: %1$s order bumps, %2$s recovery, and %3$s other completed-order revenue.', 'cartlane'), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatPercent)(sources[0]?.share), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatPercent)(sources[1]?.share), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatPercent)(sources[2]?.share));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.SectionCard, {
    className: "cartlane-analytics-revenue-composition",
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
      name: "target",
      size: 16
    }),
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue composition', 'cartlane'),
    meta: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.periodLabel)(days),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-revenue-composition__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("svg", {
        className: "cartlane-analytics-revenue-composition__bar",
        viewBox: "0 0 100 6",
        preserveAspectRatio: "none",
        role: "img",
        "aria-label": summary,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("rect", {
          className: "cartlane-analytics-revenue-composition__track",
          x: "0",
          y: "0",
          width: "100",
          height: "6",
          rx: "3"
        }), segments.map(segment => segment.width > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("rect", {
          className: `cartlane-analytics-revenue-composition__segment is-${segment.key}`,
          x: segment.offset,
          y: "0",
          width: segment.width,
          height: "6"
        }, segment.key) : null)]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-analytics-revenue-composition__list",
        children: [sources.map(source => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("article", {
          className: "cartlane-analytics-revenue-composition__row",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
            className: `cartlane-analytics-revenue-composition__dot is-${source.key}`,
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
            className: "cartlane-analytics-revenue-composition__copy",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
              className: "cartlane-type-heading-sm",
              children: source.label
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
              className: "cartlane-type-meta-xs",
              children: source.description
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
            className: "cartlane-analytics-revenue-composition__metric",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
              className: "cartlane-type-data-sm cartlane-type-number",
              children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(source.amount)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
              className: "cartlane-type-meta-xs",
              children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatPercent)(source.share)
            })]
          })]
        }, source.key)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
          className: "cartlane-analytics-revenue-composition__total",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Total', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
            className: "cartlane-type-data-sm cartlane-type-number",
            children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(revenue)
          })]
        })]
      })]
    })
  });
}
function RevenueTrendCard({
  chartRows,
  comparison,
  days,
  loading,
  revenue
}) {
  const rows = (0,_shared_TrendChart_jsx__WEBPACK_IMPORTED_MODULE_10__.normalizeTrendRows)(chartRows);
  const measuredRows = rows.filter(row => row.state !== 'missing' && row.revenue !== null);
  const summary = measuredRows.length ? (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.sprintfSafe)(/* translators: 1: number of measured daily buckets, 2: total verified revenue. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue trend contains %1$s measured daily buckets totaling %2$s.', 'cartlane'), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(measuredRows.length), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(revenue)) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('No verified revenue measurements are available for this period.', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.SectionCard, {
    className: "cartlane-analytics-revenue-trend",
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
      name: "revenue",
      size: 16
    }),
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue trend', 'cartlane'),
    meta: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.periodLabel)(days),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-revenue-trend__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-analytics-revenue-trend__summary",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
          className: "cartlane-type-data-md cartlane-type-number",
          children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(revenue)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(RevenueComparison, {
          comparison: comparison
        })]
      }), loading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-analytics-revenue-trend__loading",
        role: "status",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
          className: "sr-only",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Loading revenue trend…', 'cartlane')
        })
      }) : measuredRows.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("p", {
          id: "cartlaneRevenueTrendSummary",
          className: "sr-only",
          children: summary
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
          className: "cartlane-analytics-revenue-trend__chart",
          role: "img",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue trend', 'cartlane'),
          "aria-describedby": "cartlaneRevenueTrendSummary",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_1__.ResponsiveContainer, {
            width: "100%",
            height: "100%",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(recharts__WEBPACK_IMPORTED_MODULE_5__.BarChart, {
              data: rows,
              margin: {
                top: 6,
                right: 0,
                left: 0,
                bottom: 0
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_2__.CartesianGrid, {
                vertical: false,
                strokeDasharray: "3 3",
                stroke: _config_js__WEBPACK_IMPORTED_MODULE_9__.GRID_STROKE
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_4__.XAxis, {
                dataKey: "label",
                axisLine: false,
                tickLine: false,
                tick: {
                  fontSize: 11,
                  fill: _config_js__WEBPACK_IMPORTED_MODULE_9__.AXIS_TEXT
                }
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_0__.Tooltip, {
                content: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(RevenueTrendTooltip, {}),
                cursor: {
                  fill: 'var(--cartlane-color-surface-subtle)'
                }
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_3__.Bar, {
                dataKey: "revenue",
                fill: REVENUE_BAR_FILL,
                barSize: 14,
                radius: [5, 5, 0, 0],
                isAnimationActive: false
              })]
            })
          })
        })]
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("p", {
        className: "cartlane-analytics-revenue-trend__empty cartlane-type-meta-sm",
        role: "status",
        children: summary
      })]
    })
  });
}
function RevenueComparison({
  comparison
}) {
  if (!comparison || comparison.status !== 'ready' || !Number.isFinite(Number(comparison.percent_change))) {
    return null;
  }
  const percent = Number(comparison.percent_change);
  const direction = percent > 0 ? 'up' : percent < 0 ? 'down' : 'flat';
  const signed = `${percent > 0 ? '+' : ''}${(0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatPercent)(percent)}`;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
    className: `cartlane-analytics-revenue-comparison is-${comparison.sentiment || 'neutral'}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
      name: `trend-${direction}`,
      size: 12
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
      children: signed
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('vs previous period', 'cartlane')
    })]
  });
}
function RevenueTrendTooltip({
  active,
  label,
  payload
}) {
  if (!active || !Array.isArray(payload) || !payload.length) return null;
  const value = payload.find(item => item.dataKey === 'revenue')?.value;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: "cartlane-analytics-chart__tooltip",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
      className: "cartlane-analytics-chart__tooltip-heading",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-chart__tooltip-row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
        className: "is-revenue",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Revenue', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("em", {
        children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(value)
      })]
    })]
  });
}

/***/ },

/***/ 65164
/*!******************************************************!*\
  !*** ./src/js/components/analytics/core/Summary.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsSummary: () => (/* binding */ AnalyticsSummary)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../shared/utils.js */ 86523);
/* harmony import */ var _UI_card_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../UI/card.jsx */ 81376);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






const SUMMARY_ICONS = {
  revenue: 'revenue',
  orders: 'orders',
  aov: 'aov',
  conversion: 'checkout',
  tracked: 'target'
};
function AnalyticsSummary({
  loading,
  summary
}) {
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_3__.MetricGrid, {
      className: "cartlane-analytics-summary",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Analytics summary loading', 'cartlane'),
      "aria-busy": "true",
      children: summary.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AnalyticsSummarySkeleton, {
        item: item
      }, item.label))
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_3__.MetricGrid, {
    className: "cartlane-analytics-summary",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Analytics summary', 'cartlane'),
    children: summary.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AnalyticsSummaryCard, {
      item: item
    }, item.label))
  });
}
function AnalyticsSummaryCard({
  item
}) {
  const labelId = `cartlane-analytics-metric-${item.key}`;
  const valueId = `${labelId}-value`;
  const descriptionId = `${labelId}-description`;
  const footer = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    id: descriptionId,
    className: "cartlane-analytics-metric__footer-copy",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("small", {
      className: "cartlane-analytics-metric__support cartlane-type-meta-xs",
      children: item.sub
    }), Array.isArray(item.details) && item.details.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-analytics-metric__details cartlane-type-meta-xs",
      children: item.details.map(detail => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: detail
      }, detail))
    }) : null, item.notice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-analytics-cohort-notice cartlane-type-meta-xs",
      children: item.notice
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AnalyticsMetricComparison, {
      comparison: item.comparison
    })]
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_3__.MetricCard, {
    "aria-describedby": `${valueId} ${descriptionId}`,
    "aria-labelledby": labelId,
    density: "compact",
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-analytics-metric', `is-${item.key}`, item.incomplete && 'is-incomplete'),
    footer: footer,
    header: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h2", {
        id: labelId,
        className: "cartlane-type-label",
        children: item.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "cartlane-ui-metric-card__icon cartlane-analytics-metric__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Icon, {
          name: SUMMARY_ICONS[item.key] || 'analytics',
          size: 15
        })
      })]
    }),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
      id: valueId,
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-ui-metric-card__value cartlane-analytics-metric__value cartlane-type-data-lg', !item.incomplete && 'cartlane-type-number'),
      children: item.value
    })
  });
}
function AnalyticsSummarySkeleton({
  item
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_3__.MetricCard, {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-analytics-metric is-loading', `is-${item.key}`),
    density: "compact",
    "aria-hidden": "true",
    header: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "cartlane-type-label",
        children: item.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "cartlane-ui-metric-card__icon cartlane-analytics-metric__icon"
      })]
    }),
    footer: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-analytics-metric__skeleton is-sub"
    }),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-analytics-metric__skeleton is-value"
    })
  });
}
function AnalyticsMetricComparison({
  comparison
}) {
  if (!comparison || comparison.status !== 'ready' || !Number.isFinite(Number(comparison.percent_change))) {
    return null;
  }
  const percent = Number(comparison.percent_change);
  const direction = percent > 0 ? 'up' : percent < 0 ? 'down' : 'flat';
  const signedPercent = `${percent > 0 ? '+' : ''}${(0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatPercent)(percent)}`;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
    className: `cartlane-analytics-metric__comparison is-${comparison.sentiment || 'neutral'} cartlane-type-meta-xs`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Icon, {
      name: `trend-${direction}`,
      size: 12
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
      children: signedPercent
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('vs previous period', 'cartlane')
    })]
  });
}

/***/ },

/***/ 79091
/*!***********************************************************!*\
  !*** ./src/js/components/analytics/shared/TrendChart.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsTrendChart: () => (/* binding */ AnalyticsTrendChart),
/* harmony export */   normalizeTrendRows: () => (/* binding */ normalizeTrendRows)
/* harmony export */ });
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! recharts */ 4763);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! recharts */ 44653);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! recharts */ 69107);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! recharts */ 84124);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! recharts */ 15344);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! recharts */ 77984);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! recharts */ 23495);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! recharts */ 98207);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _core_config_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../core/config.js */ 93992);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./utils.js */ 86523);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






const REVENUE_STROKE = 'var(--cartlane-ac-brand)';
const REVENUE_FILL = 'var(--cartlane-ac-brand)';
const ORDERS_FILL = 'color-mix(in srgb, var(--cartlane-ac-brand) 34%, var(--cartlane-ac-surface))';
function AnalyticsTrendChart({
  days,
  chartRows,
  loading
}) {
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const normalizedRows = normalizeTrendRows(chartRows);
  const summary = chartSummary(normalizedRows);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("section", {
    className: "cartlane-ui-card cartlane-analytics-trend-card",
    "aria-labelledby": "cartlaneAnalyticsTrendTitle",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__.CardHeader, {
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__.Icon, {
        name: "revenue",
        size: 16
      }),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Revenue and orders trend", "cartlane"),
      titleId: "cartlaneAnalyticsTrendTitle",
      meta: (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.periodLabel)(days)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-trend-card__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-analytics-chart-toolbar",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Chart legend", "cartlane"),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
            className: "is-revenue",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Revenue", "cartlane")]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
            className: "is-orders",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Orders", "cartlane")]
        })]
      }), loading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-analytics-loading is-panel",
        role: "status",
        "aria-live": "polite",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__.Spinner, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
          className: "sr-only",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)("Loading revenue and orders trend…", "cartlane")
        })]
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("p", {
          id: "cartlaneAnalyticsTrendSummary",
          className: "sr-only",
          children: summary
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
          className: "cartlane-analytics-chart",
          role: "img",
          "aria-labelledby": "cartlaneAnalyticsTrendTitle",
          "aria-describedby": "cartlaneAnalyticsTrendSummary",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_1__.ResponsiveContainer, {
            width: "100%",
            height: "100%",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(recharts__WEBPACK_IMPORTED_MODULE_7__.ComposedChart, {
              data: normalizedRows,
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
                stroke: _core_config_js__WEBPACK_IMPORTED_MODULE_10__.GRID_STROKE
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_5__.XAxis, {
                dataKey: "label",
                tick: {
                  fontSize: 11,
                  fill: _core_config_js__WEBPACK_IMPORTED_MODULE_10__.AXIS_TEXT
                },
                axisLine: false,
                tickLine: false
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_6__.YAxis, {
                yAxisId: "rev",
                orientation: "left",
                tick: {
                  fontSize: 11,
                  fill: _core_config_js__WEBPACK_IMPORTED_MODULE_10__.AXIS_TEXT
                },
                axisLine: false,
                tickLine: false,
                width: 54
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_6__.YAxis, {
                yAxisId: "ord",
                orientation: "right",
                tick: {
                  fontSize: 11,
                  fill: _core_config_js__WEBPACK_IMPORTED_MODULE_10__.AXIS_TEXT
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
                connectNulls: false,
                isAnimationActive: !reducedMotion,
                animationDuration: 180,
                animationEasing: "ease-out"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_4__.Bar, {
                yAxisId: "ord",
                dataKey: "orders",
                fill: ORDERS_FILL,
                fillOpacity: 1,
                barSize: 12,
                radius: [5, 5, 0, 0],
                isAnimationActive: !reducedMotion,
                animationDuration: 180,
                animationEasing: "ease-out"
              })]
            })
          })
        })]
      })]
    })]
  });
}
function chartSummary(rows) {
  const measurements = Array.isArray(rows) ? rows : [];
  const measuredRows = measurements.filter(row => row?.state !== 'missing');
  if (!measuredRows.length) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No verified revenue or order measurements are available for this period.', 'cartlane');
  }
  const totals = measuredRows.reduce((result, row) => ({
    revenue: result.revenue + finiteNumber(row?.revenue),
    orders: result.orders + finiteNumber(row?.orders)
  }), {
    revenue: 0,
    orders: 0
  });
  const peak = measuredRows.reduce((current, row) => finiteNumber(row?.revenue) > finiteNumber(current?.revenue) ? row : current, measuredRows[0]);
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.sprintfSafe)(/* translators: 1: measurement count, 2: total revenue, 3: total orders, 4: peak revenue, 5: peak date label. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Trend contains %1$s daily measurements. Total revenue is %2$s from %3$s orders. Highest revenue was %4$s on %5$s.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(measuredRows.length), (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(totals.revenue), (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(totals.orders), (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(peak?.revenue), String(peak?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('the selected period', 'cartlane')));
}
function normalizeTrendRows(rows) {
  return (Array.isArray(rows) ? rows : []).map(row => {
    const isMissing = row?.state === 'missing' || row?.revenue === null || row?.store_revenue === null;
    if (isMissing) {
      return {
        ...row,
        revenue: null,
        store_revenue: null,
        orders: null,
        state: 'missing'
      };
    }
    return {
      ...row,
      revenue: finiteNumber(row?.revenue ?? row?.store_revenue),
      store_revenue: finiteNumber(row?.store_revenue ?? row?.revenue),
      orders: finiteNumber(row?.orders),
      state: row?.state || 'measured'
    };
  });
}
function finiteNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}
function AnalyticsChartTooltip({
  active,
  label,
  payload
}) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }
  const revenueItem = payload.find(item => item.dataKey === 'revenue');
  const ordersItem = payload.find(item => item.dataKey === 'orders');
  const isMissing = revenueItem?.payload?.state === 'missing';
  const revenue = isMissing ? null : revenueItem?.value ?? 0;
  const orders = isMissing ? null : ordersItem?.value ?? 0;
  const missingLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No verified measurement', 'cartlane');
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
        children: isMissing ? missingLabel : (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatMoney)(revenue)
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
        children: isMissing ? missingLabel : (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(orders)
      })]
    })]
  });
}

/***/ },

/***/ 188
/*!*********************************************!*\
  !*** ./src/css/routes/analytics/events.css ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ 84858
/*!***********************************************!*\
  !*** ./src/css/routes/analytics/overview.css ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);