"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[965],{

/***/ 84711
/*!*****************************************!*\
  !*** ./src/js/components/Dashboard.jsx ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Dashboard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _dashboard_DashboardHeader_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./dashboard/DashboardHeader.jsx */ 76177);
/* harmony import */ var _dashboard_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./dashboard/DashboardCardHeader.jsx */ 43559);
/* harmony import */ var _dashboard_DashboardCommandGrid_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./dashboard/DashboardCommandGrid.jsx */ 84971);
/* harmony import */ var _dashboard_DashboardActivationJourney_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./dashboard/DashboardActivationJourney.jsx */ 82548);
/* harmony import */ var _dashboard_DashboardFirstValueMilestones_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./dashboard/DashboardFirstValueMilestones.jsx */ 40682);
/* harmony import */ var _dashboard_DashboardOrdersCard_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./dashboard/DashboardOrdersCard.jsx */ 48019);
/* harmony import */ var _dashboard_DashboardOutcomePanels_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./dashboard/DashboardOutcomePanels.jsx */ 37721);
/* harmony import */ var _dashboard_DashboardStats_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./dashboard/DashboardStats.jsx */ 25709);
/* harmony import */ var _dashboard_cache_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./dashboard/cache.js */ 91040);
/* harmony import */ var _dashboard_utils_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./dashboard/utils.js */ 92783);
/* harmony import */ var _css_routes_dashboard_css__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../css/routes/dashboard.css */ 85366);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! react/jsx-runtime */ 74848);
















function Dashboard() {
  const [days, setDays] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(7);
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const isPro = Boolean(window.cartlaneAdmin?.isPro);
  const overviewQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['dashboard', 'overview', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.getDashboardOverview(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
    initialData: () => (0,_dashboard_cache_js__WEBPACK_IMPORTED_MODULE_14__.readDashboardOverviewCache)(days),
    initialDataUpdatedAt: 0,
    placeholderData: previous => previous
  });
  const overview = overviewQuery.data || null;
  const effectiveDays = Number.isFinite(Number(overview?.period?.days)) ? Number(overview.period.days) : days;
  const metricCards = (0,_dashboard_utils_js__WEBPACK_IMPORTED_MODULE_15__.getDashboardMetricCards)(overview);
  const hasCriticalError = overviewQuery.isError && !overview;
  const activationJourney = overview?.activation_journey || null;
  const showActivationJourney = Boolean(activationJourney && activationJourney?.state?.status !== 'complete');
  const firstValue = activationJourney?.first_value || null;
  const showFirstValue = Boolean(activationJourney?.state?.status === 'complete' && firstValue?.visible && firstValue?.status !== 'complete');
  const revenueRescue = overview?.revenue_rescue || null;
  const rescueAction = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: action => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.runRevenueRescueAction(action),
    onSuccess: payload => {
      const health = payload?.health || null;
      if (!health) return;
      queryClient.setQueriesData({
        queryKey: ['dashboard', 'overview']
      }, current => current ? {
        ...current,
        revenue_rescue: health
      } : current);
    }
  });
  const rescueAutopilot = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.applyRevenueRescueAutopilot(),
    onSuccess: payload => {
      const health = payload?.health || null;
      if (!health) return;
      queryClient.setQueriesData({
        queryKey: ['dashboard', 'overview']
      }, current => current ? {
        ...current,
        revenue_rescue: health
      } : current);
    }
  });
  const rescueTest = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.runRevenueRescueTest(),
    onSuccess: payload => {
      const health = payload?.health || null;
      if (!health) return;
      queryClient.setQueriesData({
        queryKey: ['dashboard', 'overview']
      }, current => current ? {
        ...current,
        revenue_rescue: health
      } : current);
    }
  });
  const dismissFirstValue = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.updateOnboarding({
      action: 'dismiss_prompt',
      prompt: 'first_value'
    }),
    onSuccess: activation => {
      queryClient.setQueriesData({
        queryKey: ['dashboard', 'overview']
      }, current => current ? {
        ...current,
        activation_journey: activation
      } : current);
    }
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (overviewQuery.data) {
      (0,_dashboard_cache_js__WEBPACK_IMPORTED_MODULE_14__.writeDashboardOverviewCache)(days, overviewQuery.data);
    }
  }, [days, overviewQuery.data]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-dashboard-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardHeader_jsx__WEBPACK_IMPORTED_MODULE_6__.DashboardHeader, {
      days: effectiveDays,
      onDaysChange: setDays,
      overview: overview,
      loading: overviewQuery.isLoading && !overview,
      isPro: isPro
    }), hasCriticalError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(DashboardErrorState, {
      error: overviewQuery.error
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.Fragment, {
      children: [showActivationJourney ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardActivationJourney_jsx__WEBPACK_IMPORTED_MODULE_9__.DashboardActivationJourney, {
        activation: activationJourney
      }) : null, showFirstValue ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardFirstValueMilestones_jsx__WEBPACK_IMPORTED_MODULE_10__.DashboardFirstValueMilestones, {
        firstValue: firstValue,
        onDismiss: () => dismissFirstValue.mutate(),
        dismissing: dismissFirstValue.isPending,
        error: dismissFirstValue.error?.message || ''
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardStats_jsx__WEBPACK_IMPORTED_MODULE_13__.DashboardStats, {
        loading: overviewQuery.isLoading,
        metrics: metricCards,
        revenueSeries: overview?.revenue_series
      }), overview ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
        className: "cartlane-dashboard-main-grid",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardCommandGrid_jsx__WEBPACK_IMPORTED_MODULE_8__.DashboardCommandGrid, {
          revenueSeries: overview.revenue_series,
          days: effectiveDays,
          loadingChart: overviewQuery.isLoading,
          chartError: overviewQuery.error,
          ordersSummary: overview.orders_summary,
          attention: overview.attention_items,
          revenueRescue: revenueRescue,
          onExecuteRecovery: action => rescueAction.mutate(action),
          executingAction: rescueAction.isPending ? rescueAction.variables : '',
          onRunTest: () => rescueTest.mutate(),
          testPending: rescueTest.isPending,
          onAutopilot: () => rescueAutopilot.mutate(),
          autopilotPending: rescueAutopilot.isPending,
          actionError: rescueAction.error?.message || rescueAutopilot.error?.message || rescueTest.error?.message || ''
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardOutcomePanels_jsx__WEBPACK_IMPORTED_MODULE_12__.DashboardRevenuePerformance, {
          overview: overview
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardOrdersCard_jsx__WEBPACK_IMPORTED_MODULE_11__.DashboardOrdersCard, {
          summary: overview.orders_summary
        })]
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(DashboardMainSkeleton, {})]
    })]
  });
}
function DashboardErrorState({
  error
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
    className: "cartlane-dashboard-state cartlane-dashboard-state--error",
    role: "alert",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
      className: "cartlane-dashboard-state__eyebrow cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Dashboard unavailable", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("h2", {
      className: "cartlane-type-heading-md",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("CartLane could not load analytics overview data.", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("p", {
      className: "cartlane-type-body",
      children: (0,_dashboard_utils_js__WEBPACK_IMPORTED_MODULE_15__.errorMessage)(error)
    })]
  });
}
function DashboardMainSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
    className: "cartlane-dashboard-main-grid is-loading",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(DashboardChartSkeleton, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
      className: "cartlane-dashboard-performance-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(DashboardPanelSkeleton, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(DashboardPanelSkeleton, {})]
    })]
  });
}
function DashboardChartSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-card--chart cartlane-dashboard-chart-skeleton",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_dashboard_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_7__.DashboardCardHeader, {
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
        className: "cartlane-dashboard-chart-skeleton__actions"
      }),
      className: "cartlane-dashboard-card__header--chart",
      title: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
        className: "cartlane-dashboard-chart-skeleton__title"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
      className: "cartlane-dashboard-chart",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
        className: "cartlane-dashboard-chart-skeleton__legend"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
        className: "cartlane-dashboard-chart__plot cartlane-dashboard-chart-skeleton__plot"
      })]
    })]
  });
}
function DashboardPanelSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-skeleton-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__header"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__row"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__row"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__row"
    })]
  });
}

/***/ },

/***/ 63459
/*!******************************************************************!*\
  !*** ./src/js/components/activation/FirstValueMilestoneList.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FirstValueMilestoneList: () => (/* binding */ FirstValueMilestoneList)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



const MILESTONE_ICONS = {
  live_side_cart: 'cart',
  live_checkout: 'checkout',
  completed_order: 'orders',
  cartlane_assist: 'revenue'
};
function FirstValueMilestoneList({
  firstValue,
  compact = false,
  currentKey = ''
}) {
  const items = Array.isArray(firstValue?.items) ? firstValue.items : [];
  if (items.length === 0) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("ol", {
    className: `cartlane-first-value-list${compact ? ' is-compact' : ''}`,
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('First value milestones', 'cartlane'),
    children: items.map(item => {
      const complete = item.status === 'complete';
      const current = !complete && item.key === currentKey;
      const optional = !item.required;
      const className = ['cartlane-first-value-list__item', complete ? 'is-complete' : '', current ? 'is-current' : '', optional ? 'is-optional' : ''].filter(Boolean).join(' ');
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("li", {
        className: className,
        "aria-current": current ? 'step' : undefined,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-first-value-list__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
            name: complete ? 'check' : MILESTONE_ICONS[item.key] || 'target',
            size: 15
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
          className: "cartlane-first-value-list__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("strong", {
            className: "cartlane-type-button",
            children: item.label
          }), !compact ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
            className: "cartlane-type-meta-sm",
            children: item.description
          }) : null]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-first-value-list__status cartlane-type-meta-xs",
          children: milestoneStatus(item, current)
        })]
      }, item.key);
    })
  });
}
function milestoneStatus(item, current) {
  if (item.status === 'complete') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Detected', 'cartlane');
  }
  if (current) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Next', 'cartlane');
  }
  if (!item.required) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Optional', 'cartlane');
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Waiting', 'cartlane');
}

/***/ },

/***/ 14323
/*!***************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardActionCenter.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardActionCenter: () => (/* binding */ DashboardActionCenter),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _actionCenter_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./actionCenter.js */ 56123);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






const VISIBLE_ACTION_LIMIT = 4;
function DashboardActionCenter({
  ordersSummary = null,
  attention = null,
  revenueRescue = null,
  onExecuteRecovery,
  executingAction = '',
  onRunTest,
  testPending = false,
  onAutopilot,
  autopilotPending = false,
  actionError = ''
}) {
  const actions = (0,_actionCenter_js__WEBPACK_IMPORTED_MODULE_3__.buildDashboardActions)({
    ordersSummary,
    attention,
    revenueRescue
  });
  const visibleActions = actions.slice(0, VISIBLE_ACTION_LIMIT);
  const recoveryStatus = (0,_actionCenter_js__WEBPACK_IMPORTED_MODULE_3__.buildRecoveryStatus)(revenueRescue);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
    className: "cartlane-dashboard-action-center",
    "aria-labelledby": "cartlane-dashboard-action-center-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("header", {
      className: "cartlane-dashboard-action-center__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h2", {
        id: "cartlane-dashboard-action-center-title",
        className: "cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Action center', 'cartlane')
      }), visibleActions.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "cartlane-dashboard-action-center__count cartlane-type-label",
        children: visibleActions.length === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('1 action', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%s actions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatInt)(visibleActions.length))
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "cartlane-dashboard-action-center__body",
      children: visibleActions.length > 0 ? visibleActions.map(action => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardActionRow, {
        action: action,
        executing: executingAction === action.actionKey,
        onExecute: onExecuteRecovery
      }, action.id)) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardActionEmpty, {})
    }), recoveryStatus ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardRecoveryFooter, {
      status: recoveryStatus,
      onRunTest: onRunTest,
      testPending: testPending,
      onAutopilot: onAutopilot,
      autopilotPending: autopilotPending
    }) : null, actionError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
      className: "cartlane-dashboard-action-center__error cartlane-type-meta-sm",
      role: "alert",
      children: actionError
    }) : null]
  });
}
function DashboardActionRow({
  action,
  executing,
  onExecute
}) {
  const content = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: `cartlane-dashboard-action-row__icon is-${action.severity}`,
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        name: actionIcon(action),
        size: 15
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
      className: "cartlane-dashboard-action-row__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
        className: "cartlane-type-button",
        children: action.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("small", {
        className: "cartlane-type-meta-xs",
        children: action.summary
      })]
    })]
  });
  if (action.mode === 'execute') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-dashboard-action-row",
      "data-testid": "dashboard-action-row",
      children: [content, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.UIButton, {
        size: "sm",
        variant: "secondary",
        disabled: executing,
        "aria-busy": executing || undefined,
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Run %s', 'cartlane'), action.title),
        onClick: () => onExecute?.(action.actionKey),
        children: executing ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Working…', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Run', 'cartlane')
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
    className: "cartlane-dashboard-action-row cartlane-focus-ring",
    "data-testid": "dashboard-action-row",
    to: action.route || '/analytics',
    children: [content, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-action-row__arrow",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        name: "chevron-right",
        size: 14
      })
    })]
  });
}
function DashboardActionEmpty() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "cartlane-dashboard-action-center__empty",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-action-center__empty-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        name: "check",
        size: 16
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
        className: "cartlane-type-button",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('No actions need review', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        className: "cartlane-type-meta-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('CartLane has no verified merchant action for this period.', 'cartlane')
      })]
    })]
  });
}
function DashboardRecoveryFooter({
  status,
  onRunTest,
  testPending,
  onAutopilot,
  autopilotPending
}) {
  const showRunTest = !status.hasTest || status.status !== 'ready';
  const recoveryLabel = status.autopilotActive ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovery active', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovery system', 'cartlane');
  const recoveryMeta = getRecoveryMetaLabel(status);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("footer", {
    className: "cartlane-dashboard-action-center__footer",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-dashboard-action-center__recovery-status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "cartlane-dashboard-action-center__status-check",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
          name: "check",
          size: 13
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
        className: "cartlane-type-button",
        children: recoveryLabel
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-dashboard-action-center__recovery-meta",
      children: [recoveryMeta ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "cartlane-dashboard-action-center__status-chip cartlane-type-label",
        children: recoveryMeta
      }) : null, status.autopilotActive ? null : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.UIButton, {
        size: "sm",
        variant: "ghost",
        disabled: autopilotPending,
        "aria-busy": autopilotPending || undefined,
        onClick: () => onAutopilot?.(),
        children: autopilotPending ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Activating…', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Activate Autopilot', 'cartlane')
      }), showRunTest ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.UIButton, {
        size: "sm",
        variant: "ghost",
        disabled: testPending,
        "aria-busy": testPending || undefined,
        onClick: () => onRunTest?.(),
        children: testPending ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Testing…', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Run recovery test', 'cartlane')
      }) : null]
    })]
  });
}
function getRecoveryMetaLabel(status) {
  const checksLabel = status.hasTest ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%1$s/%2$s checks', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatInt)(status.testPassed), (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatInt)(status.testTotal)) : '';
  if (status.autopilotActive && checksLabel) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Autopilot on · %s', 'cartlane'), checksLabel);
  }
  if (status.autopilotActive) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Autopilot on', 'cartlane');
  }
  return checksLabel;
}
function actionIcon(action) {
  if (action.kind === 'orders') return 'orders';
  if (action.kind === 'recovery') return 'recovery';
  if (action.severity === 'critical') return 'bolt';
  return 'target';
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DashboardActionCenter);

/***/ },

/***/ 82548
/*!********************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardActivationJourney.jsx ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardActivationJourney: () => (/* binding */ DashboardActivationJourney)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





const STEP_ICONS = {
  store_check: 'check',
  essentials: 'settings',
  test_flow: 'cart',
  go_live: 'analytics'
};
function DashboardActivationJourney({
  activation
}) {
  const steps = Array.isArray(activation?.steps) ? activation.steps : [];
  const state = activation?.state || {};
  if (!activation || state.status === 'complete' || steps.length === 0) {
    return null;
  }
  const completed = Number(activation?.progress?.completed || 0);
  const total = Number(activation?.progress?.total || steps.length || 4);
  const nextStep = resolveNextStep(activation, steps);
  const resumeTo = `/onboarding?step=${encodeURIComponent(nextStep.key)}`;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-activation",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-activation__topline",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-activation__eyebrow cartlane-type-label",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Activation journey', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-activation__count cartlane-type-data-sm",
        children: formatCount(completed, total)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-activation__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
          className: "cartlane-type-heading-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Finish setting up CartLane', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "cartlane-type-body",
          children: stepMessage(nextStep.key)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.buttonVariants)({
          variant: 'primary',
          size: 'md'
        })),
        to: resumeTo,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Continue setup', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("ol", {
      className: "cartlane-dashboard-activation__steps",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('CartLane setup milestones', 'cartlane'),
      children: steps.map(step => {
        const current = step.key === nextStep.key;
        const className = step.complete ? 'cartlane-dashboard-activation__step is-complete' : current ? 'cartlane-dashboard-activation__step is-current' : 'cartlane-dashboard-activation__step';
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("li", {
          className: className,
          "aria-current": current ? 'step' : undefined,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            className: "cartlane-dashboard-activation__step-icon",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Icon, {
              name: step.complete ? 'check' : STEP_ICONS[step.key] || 'target',
              size: 14
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
            className: "cartlane-dashboard-activation__step-copy",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
              className: "cartlane-type-button",
              children: step.label
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
              className: "cartlane-type-meta-xs",
              children: step.complete ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Complete', 'cartlane') : current ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Next', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Pending', 'cartlane')
            })]
          })]
        }, step.key);
      })
    })]
  });
}
function resolveNextStep(activation, steps) {
  const nextKey = activation?.next_step?.key;
  return steps.find(step => step.key === nextKey) || steps.find(step => !step.complete) || steps[steps.length - 1];
}
function stepMessage(stepKey) {
  const messages = {
    store_check: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Confirm your WooCommerce foundation before enabling conversion tools.', 'cartlane'),
    essentials: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Enable the core tools that create the first CartLane conversion flow.', 'cartlane'),
    test_flow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Open the storefront and verify the customer journey with real test activity.', 'cartlane'),
    go_live: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Review the setup summary and start measuring store activity.', 'cartlane')
  };
  return messages[stepKey] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Continue the guided setup from your current milestone.', 'cartlane');
}
function formatCount(completed, total) {
  return `${completed} / ${total}`;
}

/***/ },

/***/ 43559
/*!*************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardCardHeader.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardCardHeader: () => (/* binding */ DashboardCardHeader)
/* harmony export */ });
/* harmony import */ var _UI_card_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/card.jsx */ 81376);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../UI/tooltip.jsx */ 92857);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function DashboardCardHeader({
  action,
  className,
  icon,
  meta,
  title,
  tooltip
}) {
  const titleAccessory = tooltip ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_2__.Tooltip, {
    className: "cartlane-dashboard-card-heading__tooltip-wrap",
    contentClassName: "cartlane-dashboard-card-heading__tooltip-content",
    label: tooltip,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('More information', 'cartlane'),
      className: "cartlane-dashboard-card-heading__info",
      type: "button",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "info",
        size: 13
      })
    })
  }) : null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_0__.CardHeader, {
    action: action,
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-dashboard-card-header', className),
    meta: meta,
    icon: icon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
      name: icon,
      size: 16
    }) : null,
    title: title,
    titleAccessory: titleAccessory
  });
}

/***/ },

/***/ 84971
/*!**************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardCommandGrid.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardCommandGrid: () => (/* binding */ DashboardCommandGrid),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _DashboardRevenueChart_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DashboardRevenueChart.jsx */ 35110);
/* harmony import */ var _DashboardActionCenter_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./DashboardActionCenter.jsx */ 14323);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function DashboardCommandGrid({
  revenueSeries,
  days,
  loadingChart,
  chartError,
  ordersSummary,
  attention,
  revenueRescue,
  onExecuteRecovery,
  executingAction,
  onRunTest,
  testPending,
  onAutopilot,
  autopilotPending,
  actionError
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
    className: "cartlane-dashboard-command-grid",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Revenue command center', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-dashboard-command-grid__primary",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_DashboardRevenueChart_jsx__WEBPACK_IMPORTED_MODULE_1__.DashboardRevenueChart, {
        revenueSeries: revenueSeries,
        days: days,
        loadingChart: loadingChart,
        chartError: chartError
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-dashboard-command-grid__secondary",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_DashboardActionCenter_jsx__WEBPACK_IMPORTED_MODULE_2__.DashboardActionCenter, {
        ordersSummary: ordersSummary,
        attention: attention,
        revenueRescue: revenueRescue,
        onExecuteRecovery: onExecuteRecovery,
        executingAction: executingAction,
        onRunTest: onRunTest,
        testPending: testPending,
        onAutopilot: onAutopilot,
        autopilotPending: autopilotPending,
        actionError: actionError
      })
    })]
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DashboardCommandGrid);

/***/ },

/***/ 40682
/*!***********************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardFirstValueMilestones.jsx ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardFirstValueMilestones: () => (/* binding */ DashboardFirstValueMilestones)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _activation_FirstValueMilestoneList_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../activation/FirstValueMilestoneList.jsx */ 63459);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






const MILESTONE_ACTIONS = {
  live_side_cart: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Open Side Cart', 'cartlane'),
    route: '/side-cart'
  },
  live_checkout: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Open Checkout', 'cartlane'),
    route: '/checkout'
  },
  completed_order: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Open analytics', 'cartlane'),
    route: '/analytics'
  }
};
function DashboardFirstValueMilestones({
  firstValue,
  onDismiss,
  dismissing = false,
  error = ''
}) {
  const items = Array.isArray(firstValue?.items) ? firstValue.items : [];
  const requiredItems = items.filter(item => item.required);
  const completedRequired = requiredItems.filter(item => item.status === 'complete').length;
  const allRequiredComplete = requiredItems.length > 0 && completedRequired === requiredItems.length;
  const nextMilestone = resolveNextMilestone(firstValue?.next_milestone, requiredItems);
  const action = MILESTONE_ACTIONS[nextMilestone?.key] || null;
  if (!firstValue?.visible || firstValue?.status === 'complete' || allRequiredComplete || requiredItems.length === 0) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-first-value",
    "aria-labelledby": "cartlane-first-value-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-dashboard-first-value__intro",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "cartlane-dashboard-first-value__heading",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h2", {
          id: "cartlane-first-value-title",
          className: "cartlane-type-button",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('First value journey', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
          className: "cartlane-dashboard-first-value__count cartlane-type-data-sm",
          children: formatCount(completedRequired, requiredItems.length)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        className: "cartlane-dashboard-first-value__message cartlane-type-meta-sm",
        children: nextMilestoneMessage(nextMilestone?.key)
      }), error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        className: "cartlane-dashboard-first-value__error cartlane-type-meta-sm",
        role: "alert",
        children: error
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_activation_FirstValueMilestoneList_jsx__WEBPACK_IMPORTED_MODULE_4__.FirstValueMilestoneList, {
      firstValue: {
        ...firstValue,
        items: requiredItems
      },
      compact: true,
      currentKey: nextMilestone?.key || ''
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-dashboard-first-value__actions",
      children: [action ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.buttonVariants)({
          variant: 'outline',
          size: 'sm'
        })),
        to: action.route,
        children: action.label
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "cartlane-dashboard-first-value__dismiss cartlane-focus-ring",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Dismiss first value journey', 'cartlane'),
        onClick: onDismiss,
        disabled: dismissing,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Icon, {
          name: "x",
          size: 14
        })
      })]
    })]
  });
}
function resolveNextMilestone(nextMilestone, items) {
  if (nextMilestone?.key && items.some(item => item.key === nextMilestone.key)) {
    return nextMilestone;
  }
  return items.find(item => item.status !== 'complete') || null;
}
function formatCount(completed, total) {
  const safeCompleted = Number.isFinite(Number(completed)) ? Number(completed) : 0;
  const safeTotal = Number.isFinite(Number(total)) ? Number(total) : 3;
  return `${safeCompleted} / ${safeTotal}`;
}
function nextMilestoneMessage(key) {
  const messages = {
    live_side_cart: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Waiting for the first real shopper to open the Side Cart.', 'cartlane'),
    live_checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Side Cart activity is verified. Next, watch for a real shopper to reach checkout.', 'cartlane'),
    completed_order: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Storefront activity is verified. Next, watch for the first completed order.', 'cartlane')
  };
  return messages[key] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('CartLane is monitoring the store for the next verified result.', 'cartlane');
}

/***/ },

/***/ 76177
/*!*********************************************************!*\
  !*** ./src/js/components/dashboard/DashboardHeader.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardHeader: () => (/* binding */ DashboardHeader)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./config.jsx */ 61546);
/* harmony import */ var _DashboardSystemStatus_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./DashboardSystemStatus.jsx */ 3911);
/* harmony import */ var _upgrade_context_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../upgrade/context.js */ 31929);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);









function DashboardHeader({
  days,
  onDaysChange,
  overview = null,
  loading = false,
  isPro = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("header", {
    className: "cartlane-dashboard-hero",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "cartlane-dashboard-hero__copy",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("h1", {
        className: "cartlane-dashboard-title cartlane-type-heading-lg",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Revenue Overview', 'cartlane')
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-dashboard-hero__controls",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_DashboardSystemStatus_jsx__WEBPACK_IMPORTED_MODULE_6__.DashboardSystemStatus, {
        health: overview?.system_health
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DashboardPeriodControl, {
        days: days,
        isPro: isPro,
        onDaysChange: onDaysChange
      })]
    })]
  });
}
function DashboardPeriodControl({
  days,
  isPro,
  onDaysChange
}) {
  const noticeId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const [lockedDays, setLockedDays] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const selectPeriod = option => {
    const locked = !isPro && option.value !== 7;
    if (locked) {
      setLockedDays(option.value);
      return;
    }
    setLockedDays(null);
    onDaysChange?.(option.value);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-dashboard-period-control",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "cartlane-segmented-control cartlane-dashboard-window",
      role: "group",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Dashboard period', 'cartlane'),
      children: _config_jsx__WEBPACK_IMPORTED_MODULE_5__.DAY_OPTIONS.map(option => {
        const active = days === option.value;
        const locked = !isPro && option.value !== 7;
        const ariaLabel = locked ? `${option.label}, ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane Pro', 'cartlane')}` : option.label;
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("button", {
          type: "button",
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-segmented-control__item', active && 'is-active', locked && 'is-locked'),
          "aria-label": ariaLabel,
          "aria-pressed": active,
          "aria-disabled": locked ? 'true' : undefined,
          "aria-describedby": lockedDays === option.value ? noticeId : undefined,
          onClick: () => selectPeriod(option),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
            className: "cartlane-segmented-control__label",
            children: option.label
          }), locked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
            className: "cartlane-dashboard-window__lock",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Icon, {
              name: "lock",
              size: 12
            })
          }) : null]
        }, option.value);
      })
    }), lockedDays ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      id: noticeId,
      className: "cartlane-dashboard-period-lock",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: "cartlane-dashboard-period-lock__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Icon, {
          name: "lock",
          size: 12
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: "cartlane-dashboard-period-lock__copy",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Longer ranges unlock in Pro.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Link, {
        to: (0,_upgrade_context_js__WEBPACK_IMPORTED_MODULE_7__.buildUpgradePath)('analytics_extended_history', '/'),
        className: "cartlane-dashboard-period-lock__link cartlane-type-button",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Upgrade', 'cartlane')
      })]
    }) : null]
  });
}

/***/ },

/***/ 9653
/*!******************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardMetricSparkline.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardMetricSparkline: () => (/* binding */ DashboardMetricSparkline),
/* harmony export */   buildRevenueSparkline: () => (/* binding */ buildRevenueSparkline)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



const VIEWBOX_WIDTH = 340;
const VIEWBOX_HEIGHT = 92;
const CHART_PADDING = 8;
function DashboardMetricSparkline({
  series,
  compact = false
}) {
  const presentation = buildRevenueSparkline(series);
  if (presentation.measuredCount === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: `cartlane-dashboard-revenue-sparkline is-empty${compact ? ' is-compact' : ''}`,
      ...(compact ? {
        'aria-hidden': true
      } : {
        role: 'status'
      }),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: compact ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No trend yet', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Measured revenue trend will appear here.', 'cartlane')
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: `cartlane-dashboard-revenue-sparkline${compact ? ' is-compact' : ''}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
      ...(compact ? {
        'aria-hidden': true,
        focusable: 'false'
      } : {
        'aria-label': (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Measured store revenue trend', 'cartlane'),
        role: 'img'
      }),
      viewBox: `0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("line", {
        className: "cartlane-dashboard-revenue-sparkline__baseline",
        x1: "8",
        x2: "332",
        y1: "82",
        y2: "82"
      }), presentation.segments.map(segment => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("g", {
        children: [segment.area ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
          className: "cartlane-dashboard-revenue-sparkline__area",
          d: segment.area
        }) : null, segment.path ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
          className: "cartlane-dashboard-revenue-sparkline__line",
          d: segment.path
        }) : null]
      }, segment.key)), presentation.points.map(point => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("circle", {
        className: "cartlane-dashboard-revenue-sparkline__point",
        cx: point.x,
        cy: point.y,
        r: point.isLast ? 3.5 : 2.25
      }, point.key))]
    }), !compact ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "cartlane-dashboard-revenue-sparkline__meta cartlane-type-meta-xs",
      children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.replaceCount)(/* translators: %s is the number of source-backed revenue buckets. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s measured buckets', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(presentation.measuredCount))
    }) : null]
  });
}
function buildRevenueSparkline(series) {
  const rows = Array.isArray(series?.current?.points) ? series.current.points : [];
  const measuredRows = rows.map((row, index) => ({
    index,
    measured: row?.state === 'measured' && Number.isFinite(Number(row?.store_revenue)),
    value: Number(row?.store_revenue)
  })).filter(row => row.measured);
  if (measuredRows.length === 0) {
    return {
      measuredCount: 0,
      points: [],
      segments: []
    };
  }
  const values = measuredRows.map(row => row.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const valueRange = maxValue - minValue || Math.max(Math.abs(maxValue), 1);
  const indexRange = Math.max(rows.length - 1, 1);
  const drawableWidth = VIEWBOX_WIDTH - CHART_PADDING * 2;
  const drawableHeight = VIEWBOX_HEIGHT - CHART_PADDING * 2;
  const lastMeasuredIndex = measuredRows[measuredRows.length - 1].index;
  const positioned = rows.map((row, index) => {
    if (row?.state !== 'measured' || !Number.isFinite(Number(row?.store_revenue))) {
      return null;
    }
    const value = Number(row.store_revenue);
    const x = CHART_PADDING + index / indexRange * drawableWidth;
    const normalized = maxValue === minValue ? 0.5 : (value - minValue) / valueRange;
    const y = VIEWBOX_HEIGHT - CHART_PADDING - normalized * drawableHeight;
    return {
      index,
      key: `${index}-${value}`,
      value,
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      isLast: index === lastMeasuredIndex
    };
  });
  const groups = [];
  let current = [];
  positioned.forEach(point => {
    if (point) {
      current.push(point);
      return;
    }
    if (current.length > 0) {
      groups.push(current);
      current = [];
    }
  });
  if (current.length > 0) {
    groups.push(current);
  }
  const baseline = VIEWBOX_HEIGHT - CHART_PADDING;
  const segments = groups.map((group, index) => {
    if (group.length === 1) {
      return {
        key: `segment-${index}`,
        path: '',
        area: ''
      };
    }
    const path = group.map((point, pointIndex) => `${pointIndex === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
    const area = `${path} L ${group[group.length - 1].x} ${baseline} L ${group[0].x} ${baseline} Z`;
    return {
      key: `segment-${index}`,
      path,
      area
    };
  });
  return {
    measuredCount: measuredRows.length,
    points: positioned.filter(Boolean),
    segments
  };
}

/***/ },

/***/ 48019
/*!*************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardOrdersCard.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardOrdersCard: () => (/* binding */ DashboardOrdersCard),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var _DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DashboardCardHeader.jsx */ 43559);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function DashboardOrdersCard({
  summary
}) {
  if (!summary || summary.status === 'unavailable') return null;
  const items = Array.isArray(summary.items) ? summary.items.slice(0, 3) : [];
  const routes = summary.routes || {};
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-orders-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__.DashboardCardHeader, {
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        className: "cartlane-dashboard-orders-card__view-all cartlane-focus-ring cartlane-type-label",
        to: routes.view_all || '/orders',
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('View all', 'cartlane')
      }),
      icon: "orders",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recent orders', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-dashboard-orders-card__body",
      children: items.length > 0 ? items.map(order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        className: "cartlane-dashboard-orders-card__row cartlane-focus-ring",
        to: order.route || `/orders?order=${order.id}`,
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Order #%s', 'cartlane'), order.number || order.id),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
          className: "cartlane-dashboard-orders-card__identity",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("strong", {
            className: "cartlane-type-button",
            children: ["#", order.number || order.id]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("small", {
            className: "cartlane-type-meta-xs",
            children: order.customer_name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Guest customer', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: `cartlane-dashboard-orders-card__status ${orderStatusTone(order)} cartlane-type-label`,
          children: order.status_label || order.status || '—'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          className: "cartlane-dashboard-orders-card__total cartlane-type-button",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatMoney)(order.total)
        })]
      }, order.id)) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-dashboard-orders-card__empty cartlane-type-body",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('No recent orders to review.', 'cartlane')
      })
    })]
  });
}
function orderStatusTone(order) {
  const status = String(order?.status || order?.status_label || '').toLowerCase().replace(/[\s_]+/g, '-');
  if (status.includes('completed')) return 'is-success';
  if (status.includes('processing')) return 'is-info';
  if (status.includes('failed') || status.includes('cancelled') || status.includes('refunded')) return 'is-danger';
  if (status.includes('on-hold') || status.includes('pending')) return 'is-warning';
  return 'is-neutral';
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DashboardOrdersCard);

/***/ },

/***/ 37721
/*!****************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardOutcomePanels.jsx ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardRevenuePerformance: () => (/* binding */ DashboardRevenuePerformance)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var _DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DashboardCardHeader.jsx */ 43559);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function DashboardRevenuePerformance({
  overview
}) {
  const results = Array.isArray(overview?.cartlane_results) ? overview.cartlane_results : [];
  const orderBumps = results.find(item => item?.key === 'order_bumps');
  const recovery = results.find(item => item?.key === 'cart_recovery');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
    className: "cartlane-dashboard-performance-grid",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Revenue performance', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardOrderBumpCard, {
      result: orderBumps
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardRecoveryCard, {
      result: recovery
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardCheckoutCard, {
      overview: overview
    })]
  });
}
function DashboardOrderBumpCard({
  result
}) {
  const metrics = result?.metrics || {};
  const conversionRate = percentMetric(metrics.paid_conversion_rate);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PerformanceCard, {
    className: "is-order-bump",
    icon: "gift",
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Order bumps', 'cartlane'),
    tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Checkout offer visibility, acceptance, paid conversions, and attributed bump revenue for the selected range.', 'cartlane'),
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified added revenue', 'cartlane'),
    value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatMoney)(metrics.verified_added_revenue),
    progressLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Paid conversion rate', 'cartlane'),
    progressValue: conversionRate,
    tone: "bump",
    route: "/order-bumps",
    routeLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('View offers', 'cartlane'),
    evidence: [[(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Impressions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.impressions)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Acceptances', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.acceptances)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Paid conversions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.paid_conversions)]]
  });
}
function DashboardRecoveryCard({
  result
}) {
  const metrics = result?.metrics || {};
  const recoveryRate = percentMetric(metrics.recovery_rate);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PerformanceCard, {
    className: "is-recovery",
    icon: "recovery",
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Cart recovery', 'cartlane'),
    tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Captured carts, abandonment, recovery rate, email delivery, and recovered revenue for the selected range.', 'cartlane'),
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovered revenue', 'cartlane'),
    value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatMoney)(metrics.recovered_revenue),
    progressLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovery rate', 'cartlane'),
    progressValue: recoveryRate,
    tone: "recovery",
    route: "/abandoned-cart",
    routeLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovery workspace', 'cartlane'),
    evidence: [[(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Abandoned carts', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.abandoned_carts)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovered carts', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.recovered_carts)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Delivery failures', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.delivery_failures)]]
  });
}
function DashboardCheckoutCard({
  overview
}) {
  const metric = overview?.primary_metrics?.checkout_conversion || {};
  const journey = overview?.checkout_journey || {};
  const conversion = verifiedPercentMetric(metric);
  const sessions = finiteMetric(journey.tracked_checkout_sessions);
  const orders = finiteMetric(journey.matched_completed_orders);
  const metricStatus = String(metric?.status || metric?.data_state || 'unavailable');
  const hasVerifiedValue = !metricStatus || ['ready', 'actual_zero'].includes(metricStatus);
  const value = hasVerifiedValue ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatMetricValue)(metric) : '—';
  const context = hasVerifiedValue && sessions !== null && orders !== null ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%1$s orders · %2$s sessions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(orders), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(sessions)) : checkoutDataStateCopy(metric);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PerformanceCard, {
    className: "is-checkout",
    icon: "checkout",
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Checkout', 'cartlane'),
    tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified checkout sessions matched to completed orders for the selected range.', 'cartlane'),
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Conversion', 'cartlane'),
    value: value,
    progressLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified conversion', 'cartlane'),
    progressValue: conversion,
    hideProgressValue: true,
    tone: "checkout",
    route: "/analytics",
    routeLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('View analytics', 'cartlane'),
    context: context,
    evidence: [[(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Completed orders', 'cartlane'), orders === null ? '—' : (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(orders)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Tracked sessions', 'cartlane'), sessions === null ? '—' : (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(sessions)]]
  });
}
function checkoutDataStateCopy(metric) {
  const status = String(metric?.status || metric?.data_state || 'unavailable');
  if (status === 'insufficient_data') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Not enough verified checkout data yet', 'cartlane');
  }
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.metricStateLabel)(metric);
}
function PerformanceCard({
  className,
  icon,
  title,
  tooltip,
  label,
  value,
  progressLabel,
  progressValue,
  hideProgressValue = false,
  tone,
  route,
  routeLabel,
  evidence,
  context = ''
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: `cartlane-dashboard-card cartlane-dashboard-outcome-card ${className}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__.DashboardCardHeader, {
      icon: icon,
      title: title,
      tooltip: tooltip,
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        className: "cartlane-dashboard-outcome-card__link cartlane-focus-ring cartlane-type-label",
        to: route,
        children: routeLabel
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-outcome-card__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-dashboard-outcome-card__headline",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-type-label",
          children: label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          className: "cartlane-type-data-lg cartlane-type-number",
          children: value
        }), context ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("small", {
          className: "cartlane-type-meta-xs",
          children: context
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeProgress, {
        label: progressLabel,
        value: progressValue,
        tone: tone,
        hideValue: hideProgressValue
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeMetricGrid, {
        items: evidence
      })]
    })]
  });
}
function OutcomeProgress({
  label,
  value,
  tone,
  hideValue = false
}) {
  const normalized = value === null ? 0 : Math.min(100, Math.max(0, value));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-dashboard-outcome-card__progress",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-outcome-card__progress-label",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-type-meta-sm",
        children: label
      }), hideValue ? null : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
        className: "cartlane-type-button cartlane-type-number",
        children: value === null ? '—' : (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatPercent)(value)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("progress", {
      "aria-label": label,
      "aria-valuetext": value === null ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Unavailable', 'cartlane') : (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatPercent)(value),
      className: `cartlane-dashboard-progress is-${tone}${value === null ? ' is-unavailable' : ''}`,
      max: "100",
      value: normalized
    })]
  });
}
function OutcomeMetricGrid({
  items
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("dl", {
    className: "cartlane-dashboard-outcome-card__metrics",
    children: items.map(([label, value]) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("dt", {
        className: "cartlane-type-meta-xs",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("dd", {
        className: "cartlane-type-data-sm cartlane-type-number",
        children: value
      })]
    }, label))
  });
}
function verifiedPercentMetric(metric) {
  if (!metric || !['ready', 'actual_zero'].includes(metric.status)) return null;
  return finiteMetric(metric.value);
}
function percentMetric(value) {
  return finiteMetric(value);
}
function finiteMetric(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

/***/ },

/***/ 35110
/*!***************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardRevenueChart.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardRevenueChart: () => (/* binding */ DashboardRevenueChart),
/* harmony export */   aggregateChartRows: () => (/* binding */ aggregateChartRows),
/* harmony export */   normalizeChartRows: () => (/* binding */ normalizeChartRows),
/* harmony export */   prepareDashboardTrend: () => (/* binding */ prepareDashboardTrend)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var _LoadingPanel_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./LoadingPanel.jsx */ 40030);
/* harmony import */ var _DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./DashboardCardHeader.jsx */ 43559);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








const DashboardRevenueChartPlot = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() */[__webpack_require__.e(514), __webpack_require__.e(796), __webpack_require__.e(632)]).then(() => (__webpack_require__(/*! ./DashboardRevenueChartPlot.jsx */ 21251))).then(module => ({
  default: module.DashboardRevenueChartPlot
})));
const SPARSE_DAILY_THRESHOLD = 0.6;
const WEEKLY_GROUP_SIZE = 7;
function DashboardRevenueChart({
  revenueSeries,
  days,
  loadingChart,
  chartError
}) {
  const presentation = prepareDashboardTrend(revenueSeries, days);
  const hasMeasuredData = presentation.rows.some(hasMeasuredMetric);
  const unavailable = !loadingChart && !chartError && revenueSeries?.status === 'unavailable';
  const empty = !loadingChart && !chartError && revenueSeries?.status === 'empty';
  const partial = revenueSeries?.status === 'partial_coverage' || presentation.rows.some(row => row.current_state !== 'measured');
  let chartContent;
  if (loadingChart) {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_LoadingPanel_jsx__WEBPACK_IMPORTED_MODULE_5__.LoadingPanel, {
      compact: true
    });
  } else if (chartError) {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardInlineError, {
      message: (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.errorMessage)(chartError)
    });
  } else if (unavailable) {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardChartUnavailable, {});
  } else if (hasMeasuredData) {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
      fallback: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_LoadingPanel_jsx__WEBPACK_IMPORTED_MODULE_5__.LoadingPanel, {
        compact: true
      }),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardRevenueChartPlot, {
        chartSeries: presentation.rows
      })
    });
  } else if (empty) {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardChartEmpty, {});
  } else {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardChartUnavailable, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-card--chart",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_6__.DashboardCardHeader, {
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-dashboard-chart__header-actions",
        children: [presentation.adaptive ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-dashboard-card__badge is-adaptive cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Weekly view', 'cartlane')
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-dashboard-card__badge cartlane-type-label",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.periodLabel)(days)
        })]
      }),
      className: "cartlane-dashboard-card__header--chart",
      icon: "revenue",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Revenue and orders trend', 'cartlane'),
      tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Revenue is shown as a line and orders as bars. Missing measurements are never treated as zero.', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-dashboard-chart', !loadingChart && !chartError && !hasMeasuredData && 'is-empty'),
      children: [chartContent, partial && hasMeasuredData ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("details", {
        className: "cartlane-dashboard-chart__coverage-details",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("summary", {
          className: "cartlane-type-meta-xs",
          children: coverageSummary(revenueSeries, presentation)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          className: "cartlane-dashboard-chart__coverage-note cartlane-type-meta-sm",
          role: "status",
          children: coverageMessage(revenueSeries, presentation)
        })]
      }) : null]
    })]
  });
}
function DashboardChartUnavailable() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-dashboard-chart__empty",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-dashboard-chart__empty-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "info",
        size: 20
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-type-heading-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Trend series unavailable', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
      className: "cartlane-type-body",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('This range does not have a verified revenue and order trend series.', 'cartlane')
    })]
  });
}
function DashboardChartEmpty() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-dashboard-chart__empty",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-dashboard-chart__empty-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "revenue",
        size: 20
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-type-heading-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('No tracked revenue or orders in this range', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
      className: "cartlane-type-body",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('The trend will appear after CartLane records a completed order event.', 'cartlane')
    })]
  });
}
function DashboardInlineError({
  message
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-dashboard-inline-error",
    role: "alert",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-type-button",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Store trend unavailable', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
      className: "cartlane-type-body",
      children: message
    })]
  });
}
function hasMeasuredMetric(row) {
  return row.store_revenue !== null || row.orders !== null;
}
function coverageCounts(series) {
  const measured = Number(series?.coverage?.current?.measured_buckets ?? series?.summary?.current?.measured_buckets ?? 0);
  const missing = Number(series?.coverage?.current?.missing_buckets ?? series?.summary?.current?.missing_buckets ?? 0);
  return {
    measured,
    total: Math.max(0, measured + missing)
  };
}
function coverageSummary(series, presentation) {
  const {
    measured,
    total
  } = coverageCounts(series);
  if (presentation.adaptive) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Verified days grouped weekly', 'cartlane');
  if (total <= 0) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Coverage details', 'cartlane');
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.replaceCount)(/* translators: 1: verified days, 2: total days in the selected range. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s of %2$s days verified', 'cartlane'), [(0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatInt)(measured), (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatInt)(total)]);
}
function coverageMessage(series, presentation) {
  const {
    measured,
    total
  } = coverageCounts(series);
  if (presentation.adaptive) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Sparse daily data is grouped weekly. Only verified days are included; missing days are shown as gaps, not zero.', 'cartlane');
  }
  if (total <= 0) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Missing days are shown as gaps, not zero.', 'cartlane');
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.replaceCount)(/* translators: 1: verified days, 2: total days in the selected range. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Revenue data is available for %1$s of the last %2$s days. Missing days are shown as gaps, not zero.', 'cartlane'), [(0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatInt)(measured), (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatInt)(total)]);
}
function prepareDashboardTrend(series, days) {
  const rows = normalizeChartRows(series);
  const granularity = String(series?.granularity || defaultGranularity(days));
  const measuredRows = rows.filter(hasMeasuredMetric).length;
  const coverageRatio = rows.length > 0 ? measuredRows / rows.length : 0;
  const adaptive = Number(days) === 30 && granularity === 'day' && rows.length >= 21 && measuredRows > 0 && coverageRatio < SPARSE_DAILY_THRESHOLD;
  return {
    adaptive,
    granularity: adaptive ? '7_day' : granularity,
    rows: adaptive ? aggregateChartRows(rows, WEEKLY_GROUP_SIZE) : rows
  };
}
function normalizeChartRows(series) {
  const current = Array.isArray(series?.current?.points) ? series.current.points : [];
  const previous = Array.isArray(series?.previous?.points) ? series.previous.points : [];
  const count = Math.max(current.length, previous.length);
  return Array.from({
    length: count
  }, (_, index) => {
    const currentPoint = current[index] || {};
    const previousPoint = previous[index] || {};
    const currentMeasured = currentPoint?.state === 'measured';
    const previousMeasured = previousPoint?.state === 'measured';
    return {
      index,
      label: String(currentPoint?.label || previousPoint?.label || ''),
      previous_label: String(previousPoint?.label || ''),
      store_revenue: currentMeasured && Number.isFinite(Number(currentPoint?.store_revenue)) ? Number(currentPoint.store_revenue) : null,
      previous_store_revenue: previousMeasured && Number.isFinite(Number(previousPoint?.store_revenue)) ? Number(previousPoint.store_revenue) : null,
      orders: currentMeasured && Number.isFinite(Number(currentPoint?.orders)) ? Number(currentPoint.orders) : null,
      previous_orders: previousMeasured && Number.isFinite(Number(previousPoint?.orders)) ? Number(previousPoint.orders) : null,
      current_state: currentMeasured ? 'measured' : 'missing',
      previous_state: previousMeasured ? 'measured' : 'missing',
      source_bucket_count: 1,
      measured_bucket_count: currentMeasured ? 1 : 0,
      missing_bucket_count: currentMeasured ? 0 : 1
    };
  });
}
function aggregateChartRows(rows, groupSize = WEEKLY_GROUP_SIZE) {
  const groups = [];
  for (let offset = 0; offset < rows.length; offset += groupSize) {
    const group = rows.slice(offset, offset + groupSize);
    const currentMeasured = group.filter(row => row.current_state === 'measured');
    const previousMeasured = group.filter(row => row.previous_state === 'measured');
    const first = group[0] || {};
    const last = group[group.length - 1] || first;
    groups.push({
      index: groups.length,
      label: rangeLabel(first.label, last.label),
      previous_label: rangeLabel(first.previous_label, last.previous_label),
      store_revenue: summedMetric(currentMeasured, 'store_revenue'),
      previous_store_revenue: summedMetric(previousMeasured, 'previous_store_revenue'),
      orders: summedMetric(currentMeasured, 'orders'),
      previous_orders: summedMetric(previousMeasured, 'previous_orders'),
      current_state: aggregateState(currentMeasured.length, group.length),
      previous_state: aggregateState(previousMeasured.length, group.length),
      source_bucket_count: group.length,
      measured_bucket_count: currentMeasured.length,
      missing_bucket_count: Math.max(0, group.length - currentMeasured.length)
    });
  }
  return groups;
}
function summedMetric(rows, key) {
  const values = rows.map(row => Number(row?.[key])).filter(value => Number.isFinite(value));
  return values.length > 0 ? values.reduce((total, value) => total + value, 0) : null;
}
function aggregateState(measured, total) {
  if (measured === 0) {
    return 'missing';
  }
  return measured === total ? 'measured' : 'partial';
}
function rangeLabel(from, to) {
  if (!from) {
    return String(to || '');
  }
  return !to || from === to ? String(from) : `${from}–${to}`;
}
function defaultGranularity(days) {
  if (Number(days) <= 30) {
    return 'day';
  }
  return Number(days) <= 90 ? '7_day' : '30_day';
}

/***/ },

/***/ 25709
/*!********************************************************!*\
  !*** ./src/js/components/dashboard/DashboardStats.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardStats: () => (/* binding */ DashboardStats)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_card_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/card.jsx */ 81376);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config.jsx */ 61546);
/* harmony import */ var _DashboardMetricSparkline_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./DashboardMetricSparkline.jsx */ 9653);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function DashboardStats({
  loading,
  metrics = [],
  revenueSeries = null
}) {
  const aov = metrics.find(item => item.key === 'aov') || null;
  const primaryMetrics = metrics.filter(item => item.key !== 'aov');
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DashboardStatsSkeleton, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_1__.MetricGrid, {
    className: "cartlane-dashboard-overview",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Dashboard metrics', 'cartlane'),
    children: primaryMetrics.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DashboardMetricCard, {
      metric: item,
      revenueSeries: item.key === 'store_revenue' ? revenueSeries : null,
      supportingMetric: item.key === 'store_revenue' ? aov : null
    }, item.key))
  });
}
function DashboardStatsSkeleton() {
  const primaryStats = _config_jsx__WEBPACK_IMPORTED_MODULE_4__.DASHBOARD_STATS.filter(item => item.key !== 'aov');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_1__.MetricGrid, {
    className: "cartlane-dashboard-overview is-loading",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Dashboard metrics loading', 'cartlane'),
    "aria-busy": "true",
    children: primaryStats.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DashboardMetricSkeleton, {
      icon: item.icon,
      label: item.label
    }, item.key))
  });
}
function DashboardMetricCard({
  metric,
  supportingMetric = null,
  revenueSeries = null
}) {
  const isRevenue = metric.key === 'store_revenue';
  const labelId = `cartlane-dashboard-metric-${metric.key}`;
  const valueId = `${labelId}-value`;
  const descriptionId = `${labelId}-description`;
  const cardClassName = `cartlane-dashboard-metric-card is-${metric.key}${metric.isDataState ? ' is-data-state' : ''}${metric.href ? ' is-linked' : ''}`;
  const context = isRevenue && supportingMetric ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
    id: descriptionId,
    className: "cartlane-dashboard-metric-card__supporting cartlane-type-meta-xs",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      children: supportingMetric.label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
      className: "cartlane-type-data-sm cartlane-type-number",
      children: supportingMetric.value
    })]
  }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
    id: descriptionId,
    className: "cartlane-dashboard-metric-card__description cartlane-type-meta-xs",
    children: metric.scopeLabel || metric.description
  });
  const header = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h2", {
      id: labelId,
      className: "cartlane-dashboard-stat__label cartlane-type-label",
      children: metric.label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-ui-metric-card__icon cartlane-dashboard-stat__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        name: metric.icon,
        size: 15
      })
    })]
  });
  const footer = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [context, metric.trend ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DashboardMetricTrend, {
      trend: metric.trend,
      compact: true
    }) : null]
  });
  const commonProps = {
    'aria-describedby': `${valueId} ${descriptionId}`,
    'aria-labelledby': labelId,
    className: cardClassName,
    footer,
    header
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_1__.MetricCard, {
    as: metric.href ? react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link : 'article',
    ...commonProps,
    ...(metric.href ? {
      to: metric.href
    } : {}),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      id: valueId,
      className: "cartlane-ui-metric-card__value cartlane-dashboard-metric-card__value cartlane-type-data-lg",
      children: metric.value
    }), isRevenue ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_DashboardMetricSparkline_jsx__WEBPACK_IMPORTED_MODULE_5__.DashboardMetricSparkline, {
      series: revenueSeries,
      compact: true
    }) : null]
  });
}
function DashboardMetricTrend({
  trend,
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
    className: `cartlane-dashboard-stat__trend is-${trend.tone}${compact ? ' is-compact' : ''} cartlane-type-meta-xs`,
    "aria-label": trend.ariaLabel,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
      name: trend.icon,
      size: 13
    }), trend.label]
  });
}
function DashboardMetricSkeleton({
  icon,
  label
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_card_jsx__WEBPACK_IMPORTED_MODULE_1__.MetricCard, {
    className: "cartlane-dashboard-metric-card is-loading",
    "aria-hidden": "true",
    header: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-dashboard-stat__label cartlane-type-label",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-ui-metric-card__icon cartlane-dashboard-stat__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Icon, {
          name: icon,
          size: 15
        })
      })]
    }),
    footer: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-dashboard-stat__skeleton is-footer-label"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-dashboard-stat__skeleton is-footer-trend"
      })]
    }),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-dashboard-stat__skeleton is-value"
    })
  });
}

/***/ },

/***/ 3911
/*!***************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardSystemStatus.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardSystemStatus: () => (/* binding */ DashboardSystemStatus)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




const STATUS_ORDER = {
  issue: 0,
  unavailable: 1,
  healthy: 2
};
function DashboardSystemStatus({
  health
}) {
  const [open, setOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const triggerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const panelId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const status = normalizeHealthStatus(health?.status);
  const checks = normalizeHealthChecks(health?.checks);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!open) return undefined;
    function handlePointerDown(event) {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);
  if (status === 'healthy') {
    return null;
  }
  const presentation = healthPresentation(status);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: `cartlane-dashboard-health is-${status}`,
    ref: containerRef,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("button", {
      ref: triggerRef,
      type: "button",
      className: "cartlane-dashboard-health-trigger",
      "aria-expanded": open,
      "aria-controls": panelId,
      onClick: () => setOpen(current => !current),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-dashboard-health-trigger__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: presentation.icon,
          size: 14
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-type-meta-sm cartlane-type-meta-strong",
        children: presentation.label
      })]
    }), open ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
      id: panelId,
      className: "cartlane-dashboard-health-panel",
      role: "region",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('System status', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "cartlane-dashboard-health-panel__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
            className: "cartlane-type-heading-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('System status', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
            className: "cartlane-type-meta-xs",
            children: presentation.description
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: `cartlane-dashboard-health-panel__state is-${status} cartlane-type-label`,
          children: presentation.shortLabel
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "cartlane-dashboard-health-panel__checks",
        children: checks.length > 0 ? checks.map(check => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          className: "cartlane-dashboard-health-panel__check",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
            className: "cartlane-type-meta-sm cartlane-type-meta-strong",
            children: healthCheckLabel(check.key)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
            className: `is-${check.status} cartlane-type-label`,
            children: healthCheckStatusLabel(check.status, check.reason_code)
          })]
        }, check.key)) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
          className: "cartlane-dashboard-health-panel__empty cartlane-type-meta-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('No system checks are available.', 'cartlane')
        })
      })]
    }) : null]
  });
}
function normalizeHealthStatus(status) {
  return ['healthy', 'issue', 'unavailable'].includes(status) ? status : 'unavailable';
}
function normalizeHealthChecks(checks) {
  if (!Array.isArray(checks)) return [];
  return checks.map(check => ({
    ...check,
    status: normalizeHealthStatus(check?.status)
  })).sort((left, right) => STATUS_ORDER[left.status] - STATUS_ORDER[right.status]);
}
function healthPresentation(status) {
  if (status === 'issue') {
    return {
      icon: 'bolt',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('System needs attention', 'cartlane'),
      shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Attention', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review the checks that need attention.', 'cartlane')
    };
  }
  return {
    icon: 'info',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Status unavailable', 'cartlane'),
    shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Unavailable', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Some system checks could not be verified.', 'cartlane')
  };
}
function healthCheckLabel(key) {
  return {
    abandoned_cart_processing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recovery processing', 'cartlane'),
    analytics_cleanup: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Analytics cleanup', 'cartlane'),
    abandoned_cart_cleanup: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Cart cleanup', 'cartlane'),
    recovery_email_delivery: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recovery email delivery', 'cartlane')
  }[key] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('System check', 'cartlane');
}
function healthCheckStatusLabel(status, reasonCode) {
  if (status === 'healthy') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Healthy', 'cartlane');
  if (status === 'issue') {
    return reasonCode === 'recovery_email_failures_detected' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Failures detected', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Needs attention', 'cartlane');
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Unavailable', 'cartlane');
}

/***/ },

/***/ 40030
/*!******************************************************!*\
  !*** ./src/js/components/dashboard/LoadingPanel.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoadingPanel: () => (/* binding */ LoadingPanel)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ 74848);


function LoadingPanel({
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
    className: compact ? 'cartlane-dashboard-loading is-compact' : 'cartlane-dashboard-loading',
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Spinner, {})
  });
}

/***/ },

/***/ 56123
/*!*****************************************************!*\
  !*** ./src/js/components/dashboard/actionCenter.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   buildDashboardActions: () => (/* binding */ buildDashboardActions),
/* harmony export */   buildRecoveryStatus: () => (/* binding */ buildRecoveryStatus)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ 92783);


const SEVERITY_ORDER = {
  critical: 0,
  warning: 1,
  info: 2
};
function buildDashboardActions({
  ordersSummary = null,
  attention = null,
  revenueRescue = null
} = {}) {
  const candidates = [];
  const needsActionCount = positiveCount(ordersSummary?.needs_action_count);
  if (needsActionCount > 0) {
    candidates.push(buildOrdersAction(needsActionCount, ordersSummary?.routes));
  }
  const attentionItems = Array.isArray(attention?.items) ? [...attention.items] : [];
  attentionItems.sort(compareAttentionItems).forEach(item => candidates.push(buildAttentionAction(item)));
  const rescueActions = Array.isArray(revenueRescue?.actions) ? revenueRescue.actions : [];
  rescueActions.forEach(action => {
    const candidate = buildRescueAction(action);
    if (candidate) candidates.push(candidate);
  });
  const recoverableCount = positiveCount(revenueRescue?.outcomes?.recoverable_opportunities);
  if (recoverableCount > 0) {
    candidates.push({
      id: 'recovery-opportunities',
      kind: 'recovery',
      severity: 'info',
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recover abandoned carts', 'cartlane'),
      summary: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s recoverable opportunities are waiting.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(recoverableCount)),
      route: '/abandoned-cart',
      mode: 'route',
      actionKey: '',
      dedupeKey: 'recovery'
    });
  }
  return dedupeDashboardActions(candidates);
}
function buildRecoveryStatus(revenueRescue) {
  if (!revenueRescue || typeof revenueRescue !== 'object') return null;
  const steps = Array.isArray(revenueRescue?.last_test?.steps) ? revenueRescue.last_test.steps : [];
  return {
    status: String(revenueRescue?.status || 'not_verified'),
    autopilotActive: Boolean(revenueRescue?.autopilot?.active),
    recoverableCount: positiveCount(revenueRescue?.outcomes?.recoverable_opportunities),
    testPassed: steps.filter(step => step?.passed).length,
    testTotal: steps.length,
    hasTest: steps.length > 0
  };
}
function buildOrdersAction(count, routes = {}) {
  const title = count === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('1 order needs action', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s orders need action', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(count));
  return {
    id: 'orders-needs-action',
    kind: 'orders',
    severity: 'warning',
    title,
    summary: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review payment and fulfillment states that need merchant attention.', 'cartlane'),
    route: routes?.needs_action || '/orders?view=needs-action',
    mode: 'route',
    actionKey: '',
    dedupeKey: 'orders'
  };
}
function buildAttentionAction(item = {}) {
  const reasonCode = String(item?.reason_code || '');
  return {
    id: String(item?.id || `attention-${reasonCode || 'item'}`),
    kind: 'attention',
    severity: normalizeSeverity(item?.severity),
    title: (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.attentionReasonTitle)(reasonCode),
    summary: attentionSummary(item),
    route: item?.route || '/analytics',
    mode: 'route',
    actionKey: '',
    dedupeKey: attentionDedupeKey(reasonCode)
  };
}
function buildRescueAction(action = {}) {
  const copy = rescueActionCopy(action?.key);
  if (!copy) return null;
  return {
    id: `recovery-${String(action.key)}`,
    kind: 'recovery',
    severity: action?.severity === 'critical' ? 'critical' : 'info',
    title: copy.title,
    summary: copy.summary,
    route: action?.route || copy.route,
    mode: action?.type === 'execute' ? 'execute' : 'route',
    actionKey: action?.type === 'execute' ? String(action.key) : '',
    dedupeKey: 'recovery'
  };
}
function rescueActionCopy(key) {
  const copies = {
    enable_recovery: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Turn on cart recovery', 'cartlane'),
      summary: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Enable recovery so abandoned checkouts can enter the recovery flow.', 'cartlane'),
      route: '/abandoned-cart'
    },
    repair_scheduler: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Repair recovery scheduling', 'cartlane'),
      summary: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Restore the background scanner used to move abandoned carts into recovery.', 'cartlane'),
      route: '/abandoned-cart'
    },
    send_test_email: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Verify recovery email delivery', 'cartlane'),
      summary: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Confirm recovery messages can leave this store.', 'cartlane'),
      route: '/abandoned-cart'
    },
    open_recovery_settings: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review recovery setup', 'cartlane'),
      summary: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('A recovery dependency needs manual review.', 'cartlane'),
      route: '/abandoned-cart'
    },
    enable_payment_rescue: {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Turn on Payment Rescue', 'cartlane'),
      summary: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Protect eligible failed and pending payments with safe default reminders.', 'cartlane'),
      route: '/abandoned-cart'
    }
  };
  return copies[String(key || '')] || null;
}
function attentionSummary(item = {}) {
  const sampleSize = positiveCount(item?.sample_size);
  const affectedCount = positiveCount(item?.affected_count);
  const reasonCode = String(item?.reason_code || '');
  if (String(item?.metric || '').includes('rate') && sampleSize > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s across %2$s measured samples.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatPercent)(item.value), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(sampleSize));
  }
  if (reasonCode.includes('failures') && affectedCount > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s recorded failures need review.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(affectedCount));
  }
  if (reasonCode.endsWith('_inactive') && (affectedCount > 0 || sampleSize > 0)) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s configured items need review.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(affectedCount || sampleSize));
  }
  if (affectedCount > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s source-backed records are affected.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(affectedCount));
  }
  if (sampleSize > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Based on %s measured samples.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(sampleSize));
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review the verified recommendation details.', 'cartlane');
}
function attentionDedupeKey(reasonCode) {
  const code = String(reasonCode || '');
  if (code.startsWith('recovery_') || code === 'background_jobs_missing') return 'recovery';
  if (code.startsWith('order_bump_')) return 'order-bumps';
  if (code.startsWith('checkout_')) return 'checkout';
  if (code.startsWith('smart_offers_')) return 'smart-offers';
  if (code.startsWith('funnels_')) return 'funnels';
  if (code.startsWith('upsell_') || code.startsWith('upsells_')) return 'upsells';
  if (code.startsWith('pricing_')) return 'pricing';
  if (code.startsWith('experiments_')) return 'experiments';
  return code ? `attention-${code}` : 'attention';
}
function dedupeDashboardActions(candidates) {
  const seen = new Set();
  return candidates.filter(item => {
    if (!item) return false;
    const key = String(item.dedupeKey || item.id || '');
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function compareAttentionItems(left, right) {
  const leftSeverity = SEVERITY_ORDER[normalizeSeverity(left?.severity)] ?? 3;
  const rightSeverity = SEVERITY_ORDER[normalizeSeverity(right?.severity)] ?? 3;
  if (leftSeverity !== rightSeverity) return leftSeverity - rightSeverity;
  const leftPriority = Number.isFinite(Number(left?.priority)) ? Number(left.priority) : 0;
  const rightPriority = Number.isFinite(Number(right?.priority)) ? Number(right.priority) : 0;
  return rightPriority - leftPriority;
}
function normalizeSeverity(value) {
  return ['critical', 'warning', 'info'].includes(value) ? value : 'info';
}
function positiveCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

/***/ },

/***/ 91040
/*!**********************************************!*\
  !*** ./src/js/components/dashboard/cache.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   readDashboardOverviewCache: () => (/* binding */ readDashboardOverviewCache),
/* harmony export */   writeDashboardOverviewCache: () => (/* binding */ writeDashboardOverviewCache)
/* harmony export */ });
const DASHBOARD_OVERVIEW_CACHE_PREFIX = 'cartlane-dashboard-overview-v1';
const DASHBOARD_OVERVIEW_CACHE_TTL_MS = 15 * 60 * 1000;
function readDashboardOverviewCache(days) {
  const storage = dashboardStorage();
  if (!storage) return undefined;
  try {
    const raw = storage.getItem(dashboardOverviewCacheKey(days));
    if (!raw) return undefined;
    const cached = JSON.parse(raw);
    if (!isFreshDashboardCache(cached)) {
      storage.removeItem(dashboardOverviewCacheKey(days));
      return undefined;
    }
    return cached.data;
  } catch {
    return undefined;
  }
}
function writeDashboardOverviewCache(days, data) {
  const storage = dashboardStorage();
  if (!storage || !isCacheableDashboardOverview(data)) return;
  try {
    storage.setItem(dashboardOverviewCacheKey(days), JSON.stringify({
      saved_at: Date.now(),
      data
    }));
  } catch {
    // Storage can be unavailable or full; dashboard data should still render.
  }
}
function dashboardOverviewCacheKey(days) {
  const siteKey = encodeURIComponent(String(window.cartlaneAdmin?.apiUrl || 'default'));
  return `${DASHBOARD_OVERVIEW_CACHE_PREFIX}:${siteKey}:${Number(days) || 7}`;
}
function dashboardStorage() {
  if (typeof window === 'undefined') return null;
  return window.localStorage || null;
}
function isFreshDashboardCache(cached) {
  if (!cached || typeof cached !== 'object') return false;
  if (!Number.isFinite(cached.saved_at)) return false;
  if (!isCacheableDashboardOverview(cached.data)) return false;
  return Date.now() - cached.saved_at <= DASHBOARD_OVERVIEW_CACHE_TTL_MS;
}
function isCacheableDashboardOverview(data) {
  return Boolean(data && typeof data === 'object' && data.period && typeof data.period === 'object' && Number.isFinite(Number(data.period.days)));
}

/***/ },

/***/ 61546
/*!************************************************!*\
  !*** ./src/js/components/dashboard/config.jsx ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CHART_AXIS_TEXT: () => (/* binding */ CHART_AXIS_TEXT),
/* harmony export */   CHART_GRID_STROKE: () => (/* binding */ CHART_GRID_STROKE),
/* harmony export */   DASHBOARD_STATS: () => (/* binding */ DASHBOARD_STATS),
/* harmony export */   DAY_OPTIONS: () => (/* binding */ DAY_OPTIONS),
/* harmony export */   THEME_PRIMARY_200: () => (/* binding */ THEME_PRIMARY_200),
/* harmony export */   THEME_PRIMARY_500: () => (/* binding */ THEME_PRIMARY_500),
/* harmony export */   THEME_PRIMARY_600: () => (/* binding */ THEME_PRIMARY_600)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

const THEME_PRIMARY_200 = 'rgb(var(--cartlane-primary-200-rgb))';
const THEME_PRIMARY_500 = 'rgb(var(--cartlane-primary-500-rgb))';
const THEME_PRIMARY_600 = 'rgb(var(--cartlane-primary-600-rgb))';
const CHART_GRID_STROKE = 'var(--cartlane-color-chart-grid)';
const CHART_AXIS_TEXT = 'var(--cartlane-color-chart-axis)';
const DASHBOARD_STATS = [{
  key: 'store_revenue',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Store revenue", "cartlane"),
  icon: 'revenue'
}, {
  key: 'orders',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Orders", "cartlane"),
  icon: 'orders'
}, {
  key: 'checkout_conversion',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Checkout conversion", "cartlane"),
  icon: 'checkout'
}, {
  key: 'tracked_revenue_impact',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Attributed revenue", "cartlane"),
  icon: 'target'
}, {
  key: 'aov',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Avg. order value", "cartlane"),
  icon: 'aov'
}];
const DAY_OPTIONS = [{
  value: 7,
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("7 days", "cartlane")
}, {
  value: 30,
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("30 days", "cartlane")
}, {
  value: 90,
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("90 days", "cartlane")
}, {
  value: 365,
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("1 year", "cartlane")
}];

/***/ },

/***/ 92783
/*!**********************************************!*\
  !*** ./src/js/components/dashboard/utils.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   attentionReasonTitle: () => (/* binding */ attentionReasonTitle),
/* harmony export */   errorMessage: () => (/* binding */ errorMessage),
/* harmony export */   eventLabel: () => (/* binding */ eventLabel),
/* harmony export */   formatDate: () => (/* binding */ formatDate),
/* harmony export */   formatInt: () => (/* binding */ formatInt),
/* harmony export */   formatMetricValue: () => (/* binding */ formatMetricValue),
/* harmony export */   formatMoney: () => (/* binding */ formatMoney),
/* harmony export */   formatNumber: () => (/* binding */ formatNumber),
/* harmony export */   formatPercent: () => (/* binding */ formatPercent),
/* harmony export */   formatPeriodRange: () => (/* binding */ formatPeriodRange),
/* harmony export */   formatRevenueAxis: () => (/* binding */ formatRevenueAxis),
/* harmony export */   formatRevenueTooltip: () => (/* binding */ formatRevenueTooltip),
/* harmony export */   formatShortDate: () => (/* binding */ formatShortDate),
/* harmony export */   getDashboardMetricCards: () => (/* binding */ getDashboardMetricCards),
/* harmony export */   getDashboardStats: () => (/* binding */ getDashboardStats),
/* harmony export */   getDashboardTrendHighlights: () => (/* binding */ getDashboardTrendHighlights),
/* harmony export */   getMetricSeries: () => (/* binding */ getMetricSeries),
/* harmony export */   getRevenueHighlights: () => (/* binding */ getRevenueHighlights),
/* harmony export */   metricStateLabel: () => (/* binding */ metricStateLabel),
/* harmony export */   metricTrend: () => (/* binding */ metricTrend),
/* harmony export */   periodLabel: () => (/* binding */ periodLabel),
/* harmony export */   replaceCount: () => (/* binding */ replaceCount),
/* harmony export */   subtitleCopy: () => (/* binding */ subtitleCopy)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.jsx */ 61546);


const cfg = typeof window !== 'undefined' ? window.cartlaneAdmin || {} : {};
const currencySymbol = decodeHtmlEntities(cfg.currency?.symbol || '$');
const numberFormatter = new Intl.NumberFormat();
const compactNumberFormatter = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 1,
  notation: 'compact'
});
function getDashboardStats(overview) {
  return {
    store_revenue: formatMoney(overview?.store_revenue ?? overview?.revenue),
    orders: formatInt(overview?.orders),
    aov: formatMoney(overview?.aov),
    checkout_views: formatInt(overview?.checkout_views),
    bump_rate: formatPercent(overview?.bump_rate),
    conversion_rate: overview?.conversion_status === 'incomplete' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Tracking incomplete', 'cartlane') : formatPercent(overview?.conversion_rate),
    recovered_carts: formatInt(overview?.recovered_carts)
  };
}
function getDashboardMetricCards(overview) {
  const primary = overview?.primary_metrics || {};
  const supporting = overview?.supporting_metrics || {};
  const checkoutSummary = dashboardCheckoutSummary(overview?.checkout_journey);
  return [metricCard(primary.store_revenue, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Store revenue", "cartlane"), 'revenue', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Completed order revenue", "cartlane")), metricCard(primary.orders, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Orders", "cartlane"), 'orders', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Completed orders", "cartlane")), metricCard(primary.checkout_conversion, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Checkout conversion", "cartlane"), 'checkout', checkoutSummary || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Verified checkout sessions", "cartlane"), null, '/analytics'), metricCard(primary.tracked_revenue_impact, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Attributed revenue", "cartlane"), 'target', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Verified bump and recovery revenue included in store revenue", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Bumps + recovery", "cartlane")), metricCard(supporting.aov, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Avg. order value", "cartlane"), 'aov', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Revenue per eligible order", "cartlane"))];
}
function metricCard(metric, fallbackLabel, icon, description = '', scopeLabel = null, href = '') {
  const safe = metric && typeof metric === 'object' ? metric : {};
  return {
    key: safe.key || fallbackLabel.toLowerCase().replace(/\s+/g, '_'),
    icon,
    label: fallbackLabel,
    description,
    value: formatMetricValue(safe),
    isDataState: Boolean(safe.status && !['ready', 'actual_zero'].includes(safe.status)),
    stateLabel: metricStateLabel(safe),
    scopeLabel,
    href,
    trend: metricTrend(safe, fallbackLabel)
  };
}
function dashboardCheckoutSummary(journey) {
  const sessions = finiteMetric(journey?.tracked_checkout_sessions);
  const orders = finiteMetric(journey?.matched_completed_orders);
  if (sessions === null || orders === null) {
    return '';
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: 1: verified order count, 2: tracked checkout session count. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s orders · %2$s sessions', 'cartlane'), formatInt(orders), formatInt(sessions));
}
function finiteMetric(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
function formatMetricValue(metric) {
  if (!metric || typeof metric !== 'object') return '—';
  if (metric.status && !['ready', 'actual_zero'].includes(metric.status)) {
    return metricStateLabel(metric);
  }
  if (metric.value === null || metric.value === undefined) {
    return '—';
  }
  if (metric.value_type === 'currency') return formatMoney(metric.value);
  if (metric.value_type === 'percent') return formatPercent(metric.value);
  if (metric.value_type === 'integer') return formatInt(metric.value);
  return formatNumber(metric.value);
}
function metricStateLabel(metric) {
  const status = String(metric?.status || metric?.data_state || 'unavailable');
  const labels = {
    ready: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Ready", "cartlane"),
    actual_zero: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Measured zero", "cartlane"),
    no_previous_activity: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("New activity", "cartlane"),
    insufficient_data: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Collecting data", "cartlane"),
    tracking_incomplete: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Tracking incomplete", "cartlane"),
    not_applicable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Not applicable", "cartlane"),
    unavailable: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Unavailable", "cartlane"),
    partial_coverage: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Partial coverage", "cartlane")
  };
  return labels[status] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Unavailable", "cartlane");
}
function metricTrend(metric, label) {
  if (!metric || typeof metric !== 'object') return null;
  if (metric.comparison_status === 'no_previous_activity') {
    return {
      ariaLabel: replaceCount(/* translators: %s is the metric label. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%s has new activity this period with no previous activity to compare.", "cartlane"), label),
      icon: metric.direction === 'down' ? 'trend-down' : 'trend-up',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("New activity this period", "cartlane"),
      tone: metric.sentiment || 'neutral'
    };
  }
  if (metric.comparison_status && metric.comparison_status !== 'ready') return null;
  const changeType = metric.change_type === 'percentage_points' ? 'points' : 'percent';
  const value = changeType === 'points' ? metric.point_change : metric.percent_change;
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return null;
  const direction = ['up', 'down', 'unchanged'].includes(metric.direction) ? metric.direction : 'unchanged';
  const icon = direction === 'up' ? 'trend-up' : direction === 'down' ? 'trend-down' : 'trend-flat';
  const useAbsoluteComparison = changeType === 'percent' && shouldUseAbsoluteTrendLabel(metric, value);
  const numeric = useAbsoluteComparison ? absoluteTrendLabel(metric) : changeType === 'points' ? replaceCount((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%s pts", "cartlane"), formatSignedNumber(value)) : replaceCount((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%s%", "cartlane"), formatSignedNumber(value));
  const aria = useAbsoluteComparison ? replaceCount(/* translators: 1: metric label, 2: current metric value, 3: previous metric value. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%1$s changed from %3$s to %2$s compared with the previous equal period.", "cartlane"), [label, formatMetricValue(metric), formatMetricValue({
    ...metric,
    value: metric.previous_value
  })]) : changeType === 'points' ? replaceCount(/* translators: 1: metric label, 2: numeric percentage-point change. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%1$s changed by %2$s percentage points compared with the previous equal period.", "cartlane"), [label, formatSignedNumber(value)]) : replaceCount(/* translators: 1: metric label, 2: numeric percent change. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%1$s changed by %2$s percent compared with the previous equal period.", "cartlane"), [label, formatSignedNumber(value)]);
  return {
    ariaLabel: aria,
    icon,
    label: numeric,
    tone: metric.sentiment || 'neutral'
  };
}
function attentionReasonTitle(reasonCode) {
  const labels = {
    recovery_disabled: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recovery is disabled while abandoned carts exist", "cartlane"),
    recovery_email_failures: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recovery emails have delivery failures", "cartlane"),
    background_jobs_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Background jobs need attention", "cartlane"),
    order_bump_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Checkout traffic has no active order bump", "cartlane"),
    checkout_conversion_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Checkout conversion is below target", "cartlane"),
    order_bump_acceptance_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Order bump acceptance is below target", "cartlane"),
    recovery_rate_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Cart recovery rate is below target", "cartlane"),
    smart_offers_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Smart Offers need setup", "cartlane"),
    smart_offers_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Smart Offers are inactive", "cartlane"),
    funnels_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Funnels need setup", "cartlane"),
    funnels_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Funnels are inactive", "cartlane"),
    upsells_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Upsells need setup", "cartlane"),
    upsells_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Upsells are inactive", "cartlane"),
    upsell_payment_failures: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Upsell payments need attention", "cartlane"),
    upsell_acceptance_low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Upsell acceptance is below target", "cartlane"),
    pricing_rules_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Pricing rules need setup", "cartlane"),
    pricing_rules_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Pricing rules are inactive", "cartlane"),
    experiments_missing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("A/B tests need setup", "cartlane"),
    experiments_inactive: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("A/B tests are inactive", "cartlane")
  };
  return labels[String(reasonCode || '')] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Revenue Intelligence item needs review", "cartlane");
}
function getMetricSeries(rows, metricKey) {
  if (!Array.isArray(rows) || rows.length === 0) return [];
  return rows.map(row => {
    const revenue = Number(row?.store_revenue ?? row?.revenue ?? 0);
    const orders = Number(row?.orders ?? 0);
    const checkoutViews = Number(row?.checkout_sessions ?? row?.checkout_views ?? 0);
    const bumpImpressions = Number(row?.bump_impressions ?? 0);
    const bumpAccepted = Number(row?.bump_accepted ?? 0);
    const recoveredCarts = Number(row?.recovered_carts ?? 0);
    switch (metricKey) {
      case 'store_revenue':
      case 'revenue':
        return revenue;
      case 'orders':
        return orders;
      case 'aov':
        return orders > 0 ? revenue / orders : 0;
      case 'checkout_views':
        return checkoutViews;
      case 'bump_rate':
        return bumpImpressions > 0 ? bumpAccepted / bumpImpressions * 100 : 0;
      case 'conversion_rate':
        return checkoutViews > 0 ? orders / checkoutViews * 100 : 0;
      case 'recovered_carts':
        return recoveredCarts;
      default:
        return 0;
    }
  });
}
function getDashboardTrendHighlights(series, chartRows = null, days = 7, granularity = null) {
  const rows = Array.isArray(chartRows) ? chartRows.filter(row => row?.store_revenue !== null || row?.orders !== null) : Array.isArray(series?.current?.points) ? series.current.points.filter(row => row?.state === 'measured') : [];
  const summary = series?.summary?.current || {};
  const measuredBuckets = rows.length;
  const totalRevenue = safeSeriesTotal(summary?.store_revenue, rows, 'store_revenue');
  const totalOrders = safeSeriesTotal(summary?.orders, rows, 'orders');
  const peak = peakMeasuredValue(rows, 'store_revenue');
  const normalizedGranularity = String(granularity || series?.granularity || 'day');
  const completeDailyCoverage = normalizedGranularity === 'day' && series?.coverage?.current?.status === 'complete';
  const averageLabel = completeDailyCoverage ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Average / day', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Average / displayed bucket', 'cartlane');
  const averageMeta = measuredBuckets > 0 ? replaceCount(/* translators: %s is the number of chart buckets with verified values. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s verified chart buckets', 'cartlane'), formatInt(measuredBuckets)) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No verified chart buckets', 'cartlane');
  return [{
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Peak verified revenue', 'cartlane'),
    value: formatMoney(peak.value),
    meta: peak.label
  }, {
    label: averageLabel,
    value: formatMoney(totalRevenue / Math.max(measuredBuckets, 1)),
    meta: averageMeta
  }, {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Orders in range', 'cartlane'),
    value: formatInt(totalOrders),
    meta: periodLabel(days)
  }];
}
function getRevenueHighlights(series) {
  const [peak, average, orders] = getDashboardTrendHighlights(series, null, Number(series?.current?.points?.length || 7), series?.granularity);
  return {
    peakDay: peak.meta,
    peakRevenue: peak.value,
    averageLabel: average.label,
    averageMeta: average.meta,
    averageRevenue: average.value,
    totalOrders: orders.value
  };
}
function peakMeasuredValue(rows, key) {
  if (rows.length === 0) {
    return {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No peak yet', 'cartlane'),
      value: 0
    };
  }
  return rows.reduce((best, row) => {
    const value = Number(row?.[key]);
    if (!Number.isFinite(value) || value < best.value) return best;
    return {
      label: String(row?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Measured bucket', 'cartlane')),
      value
    };
  }, {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No peak yet', 'cartlane'),
    value: -Infinity
  });
}
function safeSeriesTotal(summaryValue, rows, key) {
  const summaryNumber = Number(summaryValue);
  if (summaryValue !== null && summaryValue !== undefined && summaryValue !== '' && Number.isFinite(summaryNumber)) {
    return summaryNumber;
  }
  return rows.reduce((total, row) => {
    const value = Number(row?.[key]);
    return total + (Number.isFinite(value) ? value : 0);
  }, 0);
}
function formatMoney(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return `${currencySymbol}${number.toFixed(2)}`;
}
function formatPercent(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  return `${Number.isFinite(number) ? number.toFixed(1).replace(/\.0$/, '') : '—'}%`;
}
function formatInt(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  return Number.isFinite(number) ? numberFormatter.format(number) : '—';
}
function formatNumber(value) {
  if (value === null || value === undefined || value === '') return '—';
  const number = Number(value);
  return Number.isFinite(number) ? numberFormatter.format(number) : '—';
}
function formatDate(value) {
  if (!value) return '—';
  const date = new Date(String(value).replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}
function eventLabel(value) {
  return String(value || 'event').split('_').join(' ');
}
function errorMessage(error) {
  return error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("CartLane could not load this dashboard data. Refresh the page or check REST API access.", "cartlane");
}
function formatRevenueAxis(value) {
  const number = Number(value ?? 0);
  if (!Number.isFinite(number)) return `${currencySymbol}0`;
  const normalized = Math.abs(number) >= 1000 ? compactNumberFormatter.format(number) : numberFormatter.format(number);
  return `${currencySymbol}${normalized}`;
}
function formatRevenueTooltip(value) {
  return `${currencySymbol}${Number(value ?? 0).toFixed(2)}`;
}
function periodLabel(days) {
  const option = _config_jsx__WEBPACK_IMPORTED_MODULE_1__.DAY_OPTIONS.find(item => item.value === days);
  return option?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("7 days", "cartlane");
}
function subtitleCopy() {
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Revenue, conversion, and verified CartLane outcomes.", "cartlane");
}
function formatPeriodRange(period) {
  const current = period?.current || {};
  const previous = period?.previous || {};
  const currentLabel = formatShortDate(current.from) && formatShortDate(current.to) ? replaceCount(/* translators: 1: current period start, 2: current period end. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Current: %1$s - %2$s", "cartlane"), [formatShortDate(current.from), formatShortDate(current.to)]) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Current period unavailable", "cartlane");
  const previousLabel = formatShortDate(previous.from) && formatShortDate(previous.to) ? replaceCount(/* translators: 1: previous period start, 2: previous period end. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Previous: %1$s - %2$s", "cartlane"), [formatShortDate(previous.from), formatShortDate(previous.to)]) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Previous period unavailable", "cartlane");
  return `${currentLabel} · ${previousLabel}`;
}
function formatShortDate(value) {
  if (!value) return '';
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric'
  });
}
function formatSignedNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '0';
  const formatted = Math.abs(number).toFixed(1).replace(/\.0$/, '');
  if (number > 0) return `+${formatted}`;
  if (number < 0) return `-${formatted}`;
  return '0';
}
function shouldUseAbsoluteTrendLabel(metric, percentChange) {
  const previous = Number(metric.previous_value);
  const current = Number(metric.value);
  if (!Number.isFinite(previous) || !Number.isFinite(current)) return false;
  if (previous === 0) return false;
  return Math.abs(Number(percentChange)) >= 1000 || Math.abs(previous) < 1;
}
function absoluteTrendLabel(metric) {
  return replaceCount(/* translators: 1: current metric value, 2: previous metric value. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%1$s vs %2$s", "cartlane"), [formatMetricValue(metric), formatMetricValue({
    ...metric,
    value: metric.previous_value
  })]);
}
function replaceCount(template, value) {
  if (Array.isArray(value)) {
    return value.reduce((result, item, index) => {
      const token = new RegExp(`%${index + 1}\\$s`, 'g');
      return result.replace(token, String(item));
    }, String(template || ''));
  }
  return String(template || '').replace('%s', String(value));
}
function decodeHtmlEntities(value) {
  if (typeof document === 'undefined') return String(value ?? '');
  const element = document.createElement('textarea');
  element.innerHTML = String(value ?? '');
  return element.value.replace(/\u00a0/g, ' ').trim();
}

/***/ },

/***/ 85366
/*!**************************************!*\
  !*** ./src/css/routes/dashboard.css ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);