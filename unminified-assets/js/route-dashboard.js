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
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _dashboard_DashboardHeader_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./dashboard/DashboardHeader.jsx */ 76177);
/* harmony import */ var _dashboard_DashboardRevenueChart_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./dashboard/DashboardRevenueChart.jsx */ 35110);
/* harmony import */ var _dashboard_DashboardSideStack_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./dashboard/DashboardSideStack.jsx */ 31423);
/* harmony import */ var _dashboard_DashboardOutcomePanels_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./dashboard/DashboardOutcomePanels.jsx */ 37721);
/* harmony import */ var _dashboard_DashboardStats_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./dashboard/DashboardStats.jsx */ 25709);
/* harmony import */ var _dashboard_utils_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./dashboard/utils.js */ 92783);
/* harmony import */ var _css_routes_dashboard_css__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../css/routes/dashboard.css */ 85366);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react/jsx-runtime */ 74848);












function Dashboard() {
  const [days, setDays] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(7);
  const overviewQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['dashboard', 'overview', days],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_2__.api.getDashboardOverview(days),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
    placeholderData: previous => previous
  });
  const overview = overviewQuery.data || null;
  const effectiveDays = Number.isFinite(Number(overview?.period?.days)) ? Number(overview.period.days) : days;
  const metricCards = (0,_dashboard_utils_js__WEBPACK_IMPORTED_MODULE_9__.getDashboardMetricCards)(overview);
  const hasCriticalError = overviewQuery.isError && !overview;
  const updating = overviewQuery.isFetching && !overviewQuery.isLoading;
  const showRevenueSeries = overview?.revenue_series?.status && overview.revenue_series.status !== 'unavailable';
  const showRecentOutcomes = overview?.recent_outcomes?.status && overview.recent_outcomes.status !== 'unavailable';
  const showSetupChecklist = overview?.setup_state?.status === 'incomplete';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-dashboard-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardHeader_jsx__WEBPACK_IMPORTED_MODULE_4__.DashboardHeader, {
      days: effectiveDays,
      onDaysChange: setDays,
      overview: overview,
      updating: updating,
      loading: overviewQuery.isLoading && !overview
    }), hasCriticalError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardErrorState, {
      error: overviewQuery.error
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.Fragment, {
      children: [updating ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardUpdatingNotice, {}) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardStats_jsx__WEBPACK_IMPORTED_MODULE_8__.DashboardStats, {
        loading: overviewQuery.isLoading,
        metrics: metricCards,
        revenueSeries: overview?.revenue_series
      }), overview ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("section", {
        className: "cartlane-dashboard-main-grid",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
          className: showSetupChecklist ? 'cartlane-dashboard-priority-grid has-side-stack' : 'cartlane-dashboard-priority-grid',
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardSideStack_jsx__WEBPACK_IMPORTED_MODULE_6__.DashboardAttention, {
            attention: overview.attention_items
          }), showSetupChecklist ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardSideStack_jsx__WEBPACK_IMPORTED_MODULE_6__.DashboardSideStack, {
            overview: overview
          }) : null]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
          className: "cartlane-dashboard-primary-stack",
          children: [showRevenueSeries ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardRevenueChart_jsx__WEBPACK_IMPORTED_MODULE_5__.DashboardRevenueChart, {
            revenueSeries: overview.revenue_series,
            days: effectiveDays,
            loadingChart: overviewQuery.isLoading,
            chartError: overviewQuery.error
          }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardOutcomePanels_jsx__WEBPACK_IMPORTED_MODULE_7__.DashboardPerformancePanels, {
            overview: overview
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardOutcomePanels_jsx__WEBPACK_IMPORTED_MODULE_7__.DashboardCheckoutJourney, {
            journey: overview.checkout_journey
          }), showRecentOutcomes ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_dashboard_DashboardSideStack_jsx__WEBPACK_IMPORTED_MODULE_6__.DashboardRecentOutcomes, {
            outcomes: overview.recent_outcomes
          }) : null]
        })]
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardMainSkeleton, {})]
    })]
  });
}
function DashboardErrorState({
  error
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("section", {
    className: "cartlane-dashboard-state cartlane-dashboard-state--error",
    role: "alert",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-dashboard-state__eyebrow cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("Dashboard unavailable", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("h2", {
      className: "cartlane-type-heading-md",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("CartLane could not load analytics overview data.", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("p", {
      className: "cartlane-type-body",
      children: (0,_dashboard_utils_js__WEBPACK_IMPORTED_MODULE_9__.errorMessage)(error)
    })]
  });
}
function DashboardUpdatingNotice() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
    className: "cartlane-dashboard-notice",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("strong", {
      className: "cartlane-type-button",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("Refreshing dashboard data.", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-type-body",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("The displayed period labels remain server-provided while the latest overview refreshes.", "cartlane")
    })]
  });
}
function DashboardMainSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("section", {
    className: "cartlane-dashboard-main-grid is-loading",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
      className: "cartlane-dashboard-priority-grid",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("article", {
        className: "cartlane-dashboard-card cartlane-dashboard-skeleton-card is-attention",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
          className: "cartlane-dashboard-skeleton-card__header"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
          className: "cartlane-dashboard-skeleton-card__center"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
          className: "cartlane-dashboard-skeleton-card__line is-wide"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
          className: "cartlane-dashboard-skeleton-card__line"
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
      className: "cartlane-dashboard-primary-stack",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardPanelSkeleton, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
        className: "cartlane-dashboard-performance-grid",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardPanelSkeleton, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardPanelSkeleton, {})]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardPanelSkeleton, {})]
    })]
  });
}
function DashboardPanelSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-skeleton-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__header"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__row"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__row"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-dashboard-skeleton-card__row"
    })]
  });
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
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/tooltip.jsx */ 92857);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function DashboardCardHeader({
  action,
  className,
  icon,
  meta,
  title,
  tooltip
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-dashboard-card__header', className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-card-heading",
      children: [icon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-card-heading__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
          name: icon,
          size: 16
        })
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-dashboard-card-heading__content",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-dashboard-card-heading__title-row",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
            className: "cartlane-dashboard-card__title cartlane-type-heading-sm",
            children: title
          }), tooltip ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_tooltip_jsx__WEBPACK_IMPORTED_MODULE_1__.Tooltip, {
            className: "cartlane-dashboard-card-heading__tooltip-wrap",
            contentClassName: "cartlane-dashboard-card-heading__tooltip-content",
            label: tooltip,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("More information", "cartlane"),
              className: "cartlane-dashboard-card-heading__info",
              type: "button",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
                name: "info",
                size: 13
              })
            })
          }) : null]
        }), meta ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "cartlane-dashboard-card__meta cartlane-type-meta-sm",
          children: meta
        }) : null]
      })]
    }), action ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-dashboard-card__header-action",
      children: action
    }) : null]
  });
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
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config.jsx */ 61546);
/* harmony import */ var _DashboardSystemStatus_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DashboardSystemStatus.jsx */ 3911);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function DashboardHeader({
  days,
  onDaysChange,
  overview = null,
  updating = false,
  loading = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("header", {
    className: "cartlane-dashboard-hero",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h1", {
        className: "cartlane-dashboard-title cartlane-type-heading-lg",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Store performance", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        className: "cartlane-dashboard-subtitle cartlane-type-meta-md",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.subtitleCopy)(days)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("p", {
        className: "cartlane-dashboard-period cartlane-type-meta-xs",
        children: [(0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatPeriodRange)(overview?.period), updating ? ` · ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Updating", "cartlane")}` : '']
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-dashboard-hero__controls",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_DashboardSystemStatus_jsx__WEBPACK_IMPORTED_MODULE_3__.DashboardSystemStatus, {
        health: overview?.system_health,
        loading: loading
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "cartlane-dashboard-window",
        role: "group",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Dashboard period", "cartlane"),
        children: _config_jsx__WEBPACK_IMPORTED_MODULE_2__.DAY_OPTIONS.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
          type: "button",
          onClick: () => onDaysChange(option.value),
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-dashboard-window__button cartlane-type-label', days === option.value && 'is-active'),
          "aria-pressed": days === option.value,
          children: option.label
        }, option.value))
      })]
    })]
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
  series
}) {
  const presentation = buildRevenueSparkline(series);
  if (presentation.measuredCount === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-dashboard-revenue-sparkline is-empty",
      role: "status",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Measured revenue trend will appear here.', 'cartlane')
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: "cartlane-dashboard-revenue-sparkline",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("svg", {
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Measured store revenue trend', 'cartlane'),
      role: "img",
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
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "cartlane-dashboard-revenue-sparkline__meta cartlane-type-meta-xs",
      children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.replaceCount)(/* translators: %s is the number of source-backed revenue buckets. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s measured buckets', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(presentation.measuredCount))
    })]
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

/***/ 37721
/*!****************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardOutcomePanels.jsx ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardCheckoutJourney: () => (/* binding */ DashboardCheckoutJourney),
/* harmony export */   DashboardPerformancePanels: () => (/* binding */ DashboardPerformancePanels)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var _DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DashboardCardHeader.jsx */ 43559);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function DashboardPerformancePanels({
  overview
}) {
  const results = Array.isArray(overview?.cartlane_results) ? overview.cartlane_results : [];
  const orderBumps = results.find(item => item?.key === 'order_bumps');
  const recovery = results.find(item => item?.key === 'cart_recovery');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
    className: "cartlane-dashboard-performance-grid",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Conversion performance', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardOrderBumpCard, {
      result: orderBumps
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardRecoveryCard, {
      result: recovery
    })]
  });
}
function DashboardCheckoutJourney({
  journey
}) {
  const trackedSessions = numericMetric(journey?.tracked_checkout_sessions);
  const matchedOrders = numericMetric(journey?.matched_completed_orders);
  const sessionsWithoutOrder = numericMetric(journey?.tracked_sessions_without_order);
  const conversionRate = percentMetric(journey?.verified_checkout_conversion);
  const conversionAvailable = conversionRate !== null;
  const journeyStatus = String(journey?.status || 'unavailable');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-journey",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__.DashboardCardHeader, {
      icon: "checkout",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Checkout journey', 'cartlane'),
      tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified checkout cohort summary for the selected period. Unmatched sessions are not labeled as lost customers.', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-journey__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-dashboard-journey__headline",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            className: "cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified conversion', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
            className: "cartlane-type-data-xl cartlane-type-number",
            children: conversionAvailable ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatPercent)(conversionRate) : '—'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Matched completed orders from tracked checkout sessions.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: `cartlane-dashboard-journey__state is-${journeyStatus} cartlane-type-label`,
          children: journeyStatusLabel(journeyStatus)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardProgress, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified checkout conversion', 'cartlane'),
        value: conversionRate,
        tone: "checkout"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("ol", {
        className: "cartlane-dashboard-journey__steps",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(JourneyStep, {
          icon: "checkout",
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Tracked sessions', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(trackedSessions)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(JourneyStep, {
          icon: "orders",
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Matched orders', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(matchedOrders)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(JourneyStep, {
          icon: "info",
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Sessions without order', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(sessionsWithoutOrder)
        })]
      })]
    })]
  });
}
function DashboardOrderBumpCard({
  result
}) {
  const metrics = result?.metrics || {};
  const conversionRate = percentMetric(metrics.paid_conversion_rate);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-outcome-card is-order-bump",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__.DashboardCardHeader, {
      icon: "gift",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Order bump performance', 'cartlane'),
      tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Checkout offer visibility, acceptance, paid conversions, and attributed bump revenue for the selected range.', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-outcome-card__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeHeadline, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified added revenue', 'cartlane'),
        value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatMoney)(metrics.verified_added_revenue),
        meta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Revenue from paid, attributed bump conversions.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeProgress, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Paid conversion rate', 'cartlane'),
        value: conversionRate,
        tone: "bump"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeMetricGrid, {
        items: [[(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Impressions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.impressions)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Acceptances', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.acceptances)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Paid conversions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.paid_conversions)]]
      })]
    })]
  });
}
function DashboardRecoveryCard({
  result
}) {
  const metrics = result?.metrics || {};
  const recoveryRate = percentMetric(metrics.recovery_rate);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-outcome-card is-recovery",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_3__.DashboardCardHeader, {
      icon: "recovery",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Cart recovery performance', 'cartlane'),
      tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Captured carts, abandonment, recovery rate, email delivery, and recovered revenue for the selected range.', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-outcome-card__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeHeadline, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovered revenue', 'cartlane'),
        value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatMoney)(metrics.recovered_revenue),
        meta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Verified revenue from recovered carts in this range.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeProgress, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovery rate', 'cartlane'),
        value: recoveryRate,
        tone: "recovery"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OutcomeMetricGrid, {
        items: [[(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Abandoned carts', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.abandoned_carts)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovered carts', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.recovered_carts)], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Delivery failures', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatInt)(metrics.delivery_failures)]]
      })]
    })]
  });
}
function OutcomeHeadline({
  label,
  value,
  meta
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-dashboard-outcome-card__headline",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: "cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
      className: "cartlane-type-data-lg cartlane-type-number",
      children: value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      className: "cartlane-type-meta-xs",
      children: meta
    })]
  });
}
function OutcomeProgress({
  label,
  value,
  tone
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-dashboard-outcome-card__progress",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-outcome-card__progress-label",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-type-meta-sm",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
        className: "cartlane-type-button cartlane-type-number",
        children: value === null ? '—' : (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatPercent)(value)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardProgress, {
      ariaLabel: label,
      value: value,
      tone: tone
    })]
  });
}
function DashboardProgress({
  ariaLabel,
  value,
  tone
}) {
  const normalized = value === null ? 0 : Math.min(100, Math.max(0, value));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("progress", {
    "aria-label": ariaLabel,
    "aria-valuetext": value === null ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Unavailable', 'cartlane') : (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatPercent)(value),
    className: `cartlane-dashboard-progress is-${tone}${value === null ? ' is-unavailable' : ''}`,
    max: "100",
    value: normalized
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
function JourneyStep({
  icon,
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("li", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: "cartlane-dashboard-journey__step-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
        name: icon,
        size: 15
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
      className: "cartlane-dashboard-journey__step-copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
        className: "cartlane-type-data-md cartlane-type-number",
        children: value
      })]
    })]
  });
}
function journeyStatusLabel(status) {
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.metricStateLabel)({
    status: status || 'unavailable'
  });
}
function numericMetric(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
function percentMetric(value) {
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
/* harmony export */   normalizeChartRows: () => (/* binding */ normalizeChartRows)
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








const DashboardRevenueChartPlot = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() */[__webpack_require__.e(514), __webpack_require__.e(796), __webpack_require__.e(632)]).then(__webpack_require__.bind(__webpack_require__, /*! ./DashboardRevenueChartPlot.jsx */ 21251)).then(module => ({
  default: module.DashboardRevenueChartPlot
})));
const TREND_MODES = [{
  key: 'revenue',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Revenue', 'cartlane')
}, {
  key: 'orders',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Orders', 'cartlane')
}];
function DashboardRevenueChart({
  revenueSeries,
  days,
  loadingChart,
  chartError
}) {
  const [mode, setMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('revenue');
  const preparedChartSeries = normalizeChartRows(revenueSeries);
  const hasMeasuredData = preparedChartSeries.some(row => hasMeasuredMetric(row, mode));
  const unavailable = !loadingChart && !chartError && revenueSeries?.status === 'unavailable';
  const empty = !loadingChart && !chartError && revenueSeries?.status === 'empty';
  const partial = revenueSeries?.status === 'partial_coverage';
  const presentation = trendPresentation(mode);
  const highlights = (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.getDashboardTrendHighlights)(revenueSeries, mode);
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
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardChartUnavailable, {
      mode: mode
    });
  } else if (hasMeasuredData) {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
      fallback: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_LoadingPanel_jsx__WEBPACK_IMPORTED_MODULE_5__.LoadingPanel, {
        compact: true
      }),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardRevenueChartPlot, {
        chartSeries: preparedChartSeries,
        mode: mode
      })
    });
  } else if (empty) {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardChartEmpty, {
      mode: mode
    });
  } else {
    chartContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(DashboardChartUnavailable, {
      mode: mode
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-card--chart",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_6__.DashboardCardHeader, {
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-dashboard-chart__header-actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(TrendModeControl, {
          mode: mode,
          onChange: setMode
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-dashboard-card__badge cartlane-type-label",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.periodLabel)(days)
        })]
      }),
      className: "cartlane-dashboard-card__header--chart",
      icon: mode === 'orders' ? 'orders' : 'revenue',
      meta: presentation.meta,
      title: presentation.title,
      tooltip: presentation.tooltip
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-dashboard-chart', !loadingChart && !chartError && !hasMeasuredData && 'is-empty'),
      children: [chartContent, partial && hasMeasuredData ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        className: "cartlane-dashboard-chart__coverage-note cartlane-type-meta-sm",
        role: "status",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Some time buckets have no verified measurement and are shown as gaps.', 'cartlane')
      }) : null]
    }), !loadingChart && !chartError && hasMeasuredData ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-dashboard-chart__highlights",
      "aria-label": presentation.summaryLabel,
      children: highlights.map((highlight, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ChartHighlight, {
        label: highlight.label,
        value: highlight.value,
        meta: highlight.meta,
        tone: index === 0 ? 'primary' : 'default'
      }, highlight.label))
    }) : null]
  });
}
function TrendModeControl({
  mode,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
    className: "cartlane-dashboard-chart-mode",
    role: "group",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Trend metric', 'cartlane'),
    children: TREND_MODES.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
      type: "button",
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-dashboard-chart-mode__button cartlane-type-label', mode === option.key && 'is-active'),
      "aria-pressed": mode === option.key,
      onClick: () => onChange(option.key),
      children: option.label
    }, option.key))
  });
}
function DashboardChartUnavailable({
  mode
}) {
  const label = mode === 'orders' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Order series unavailable', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Revenue series unavailable', 'cartlane');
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
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
      className: "cartlane-type-body",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('This range does not have a verified trend series.', 'cartlane')
    })]
  });
}
function ChartHighlight({
  label,
  value,
  meta,
  tone = 'default'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-dashboard-chart__highlight', tone === 'primary' && 'is-primary'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-type-heading-sm cartlane-type-number",
      children: value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("small", {
      className: "cartlane-type-meta-xs",
      children: meta
    })]
  });
}
function DashboardChartEmpty({
  mode
}) {
  const title = mode === 'orders' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('No tracked orders in this range', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('No tracked order revenue in this range', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-dashboard-chart__empty",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-dashboard-chart__empty-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: mode === 'orders' ? 'orders' : 'revenue',
        size: 20
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-type-heading-sm",
      children: title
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
function trendPresentation(mode) {
  if (mode === 'orders') {
    return {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Order volume trend', 'cartlane'),
      meta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Source-backed completed order volume for the current and previous equal periods.', 'cartlane'),
      tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('This chart compares tracked completed order counts. Missing buckets remain gaps and are not assumed to be zero.', 'cartlane'),
      summaryLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Order trend summary', 'cartlane')
    };
  }
  return {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Store revenue trend', 'cartlane'),
    meta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Source-backed completed order revenue for the current and previous equal periods.', 'cartlane'),
    tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('This chart compares tracked gross order revenue captured by CartLane. Missing buckets remain gaps and are not assumed to be zero.', 'cartlane'),
    summaryLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Revenue trend summary', 'cartlane')
  };
}
function hasMeasuredMetric(row, mode) {
  if (mode === 'orders') {
    return row.orders !== null || row.previous_orders !== null;
  }
  return row.store_revenue !== null || row.previous_store_revenue !== null;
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
      previous_state: previousMeasured ? 'measured' : 'missing'
    };
  });
}

/***/ },

/***/ 31423
/*!************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardSideStack.jsx ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardAttention: () => (/* binding */ DashboardAttention),
/* harmony export */   DashboardRecentOutcomes: () => (/* binding */ DashboardRecentOutcomes),
/* harmony export */   DashboardSideStack: () => (/* binding */ DashboardSideStack)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var _DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./DashboardCardHeader.jsx */ 43559);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function DashboardSideStack({
  overview
}) {
  if (overview?.setup_state?.status !== 'incomplete') {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("aside", {
    className: "cartlane-dashboard-side-stack",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardSetupChecklist, {
      setup: overview.setup_state
    })
  });
}
function DashboardAttention({
  attention
}) {
  const items = Array.isArray(attention?.items) ? attention.items : [];
  let countLabel = null;
  if (items.length === 1) {
    countLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('1 action', 'cartlane');
  } else if (items.length > 1) {
    countLabel = (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.replaceCount)(/* translators: %s is the number of verified dashboard actions. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%s actions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.formatInt)(items.length));
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-events cartlane-dashboard-attention",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_4__.DashboardCardHeader, {
      action: countLabel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "cartlane-dashboard-card__badge cartlane-type-label",
        children: countLabel
      }) : null,
      icon: "target",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Needs your attention', 'cartlane'),
      tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Evidence-backed Revenue Intelligence actions for this dashboard period.', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "cartlane-dashboard-events__body",
      children: items.length > 0 ? items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardAttentionRow, {
        item: item
      }, item.id || item.reason_code)) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardEmptyState, {
        icon: "check",
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('No verified issues detected', 'cartlane'),
        body: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane did not find actionable Revenue Intelligence items for this period.', 'cartlane')
      })
    })]
  });
}
function DashboardRecentOutcomes({
  outcomes
}) {
  const items = Array.isArray(outcomes?.items) ? outcomes.items : [];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-events",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_4__.DashboardCardHeader, {
      icon: "analytics",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recent outcomes', 'cartlane'),
      tooltip: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Merchant-readable outcomes are shown only when source-event enrichment is verified.', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "cartlane-dashboard-events__body",
      children: items.length > 0 ? items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardOutcomeRow, {
        item: item
      }, item.id)) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardEmptyState, {
        icon: "info",
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Outcome enrichment unavailable', 'cartlane'),
        body: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recent outcomes will appear after CartLane can retain verified source event identity for this dashboard contract.', 'cartlane')
      })
    })]
  });
}
function DashboardSetupChecklist({
  setup
}) {
  if (setup?.status !== 'incomplete') {
    return null;
  }
  const setupItems = setupItemsFromState(setup);
  const completeCount = setupItems.filter(item => item.done).length;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("article", {
    className: "cartlane-dashboard-card cartlane-dashboard-checklist",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_DashboardCardHeader_jsx__WEBPACK_IMPORTED_MODULE_4__.DashboardCardHeader, {
      icon: "check",
      meta: replaceChecklistCount(/* translators: 1: completed setup check count, 2: total setup check count. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%1$s of %2$s core checks are complete.', 'cartlane'), completeCount, setupItems.length),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Setup checklist', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "cartlane-dashboard-checklist__items",
      children: setupItems.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(DashboardChecklistItem, {
        item: item
      }, item.label))
    })]
  });
}
function DashboardChecklistItem({
  item
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
    className: item.done ? 'cartlane-dashboard-checklist__item is-complete' : 'cartlane-dashboard-checklist__item',
    to: item.to,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-checklist__status",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: item.done ? 'check' : item.icon,
        size: 14
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-checklist__label cartlane-type-button",
      children: item.label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-checklist__meta cartlane-type-meta-xs",
      children: item.done ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Done', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review', 'cartlane')
    })]
  });
}
function DashboardAttentionRow({
  item
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
    className: `cartlane-dashboard-event-row is-${item.severity || 'info'}`,
    to: item.route || '/analytics',
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-event-row__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: itemIcon(item),
        size: 15
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
      className: "cartlane-dashboard-event-row__main",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
        className: "cartlane-type-button",
        children: attentionTitle(item)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("small", {
        className: "cartlane-type-meta-xs",
        children: attentionSummary(item)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-event-row__action cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review', 'cartlane')
    })]
  });
}
function DashboardOutcomeRow({
  item
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "cartlane-dashboard-event-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-event-row__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "analytics",
        size: 15
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
      className: "cartlane-dashboard-event-row__main",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
        className: "cartlane-type-button",
        children: item?.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Verified outcome', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("small", {
        className: "cartlane-type-meta-xs",
        children: item?.source || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Source-backed', 'cartlane')
      })]
    })]
  });
}
function DashboardEmptyState({
  icon,
  title,
  body
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "cartlane-dashboard-events__empty-state",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-dashboard-events__empty-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: icon,
        size: 18
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
      className: "cartlane-type-heading-sm",
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
      className: "cartlane-type-body",
      children: body
    })]
  });
}
function replaceChecklistCount(template, ...values) {
  let sequentialIndex = 0;
  return String(template || '').replace(/%(?:(\d+)\$)?s/g, (token, position) => {
    const valueIndex = position ? Number(position) - 1 : sequentialIndex++;
    return String(values[valueIndex] ?? token);
  });
}
function setupItemsFromState(setup) {
  const items = Array.isArray(setup?.items) ? setup.items : [];
  const labels = {
    side_cart: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Side cart enabled', 'cartlane'), 'cart', '/side-cart'],
    checkout: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Checkout tools enabled', 'cartlane'), 'checkout', '/checkout'],
    cart_recovery: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recovery workflow enabled', 'cartlane'), 'recovery', '/abandoned-cart'],
    order_bumps: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Order bump published', 'cartlane'), 'gift', '/order-bumps']
  };
  return items.map(item => {
    const [label, icon, to] = labels[item.key] || [item.key, 'settings', '/settings'];
    return {
      done: item.status === 'complete',
      icon,
      label,
      to
    };
  });
}
function itemIcon(item) {
  if (item.severity === 'critical') return 'bolt';
  if (item.action === 'review_checkout') return 'checkout';
  if (String(item.action || '').includes('bump')) return 'gift';
  if (String(item.action || '').includes('recovery')) return 'recovery';
  return 'target';
}
function attentionTitle(item) {
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.attentionReasonTitle)(item.reason_code);
}
function attentionSummary(item) {
  const sampleSize = positiveCount(item?.sample_size);
  const affectedCount = positiveCount(item?.affected_count);
  const reasonCode = String(item?.reason_code || '');
  if (String(item?.metric || '').includes('rate') && sampleSize > 0) {
    return replaceChecklistCount(/* translators: 1: measured rate, 2: measured sample count. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%1$s across %2$s measured samples.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.formatPercent)(item.value), (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.formatInt)(sampleSize));
  }
  if (reasonCode.includes('failures') && affectedCount > 0) {
    return replaceChecklistCount(/* translators: %s is the number of recorded failures. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%s recorded failures need review.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.formatInt)(affectedCount));
  }
  if (reasonCode.endsWith('_inactive') && (affectedCount > 0 || sampleSize > 0)) {
    return replaceChecklistCount(/* translators: %s is the number of configured items relevant to this recommendation. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%s configured items need review.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.formatInt)(affectedCount || sampleSize));
  }
  if (affectedCount > 0) {
    return replaceChecklistCount(/* translators: %s is the number of source-backed records affected in the selected period. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%s source-backed records are affected.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.formatInt)(affectedCount));
  }
  if (sampleSize > 0) {
    return replaceChecklistCount(/* translators: %s is the number of measured samples supporting a recommendation. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Based on %s measured samples.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.formatInt)(sampleSize));
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review the verified recommendation details.', 'cartlane');
}
function positiveCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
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
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config.jsx */ 61546);
/* harmony import */ var _DashboardMetricSparkline_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DashboardMetricSparkline.jsx */ 9653);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function DashboardStats({
  loading,
  metrics = [],
  revenueSeries = null
}) {
  const storeRevenue = metrics.find(item => item.key === 'store_revenue') || null;
  const aov = metrics.find(item => item.key === 'aov') || null;
  const supportingMetrics = metrics.filter(item => !['store_revenue', 'aov'].includes(item.key));
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardStatsSkeleton, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
    className: "cartlane-dashboard-overview",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Dashboard metrics', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardRevenueHero, {
      metric: storeRevenue,
      supportingMetric: aov,
      revenueSeries: revenueSeries
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-dashboard-metric-rail",
      children: supportingMetrics.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardMetricCard, {
        metric: item
      }, item.key))
    })]
  });
}
function DashboardStatsSkeleton() {
  const supportingStats = _config_jsx__WEBPACK_IMPORTED_MODULE_2__.DASHBOARD_STATS.filter(item => !['store_revenue', 'aov'].includes(item.key));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
    className: "cartlane-dashboard-overview is-loading",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Dashboard metrics loading', 'cartlane'),
    "aria-busy": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
      className: "cartlane-dashboard-revenue-hero is-loading",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-dashboard-stat__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-dashboard-stat__label cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Store revenue', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-dashboard-stat__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
            name: "revenue",
            size: 16
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__skeleton is-value"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__skeleton is-sparkline"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__skeleton is-supporting"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-dashboard-metric-rail",
      children: supportingStats.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardMetricSkeleton, {
        icon: item.icon,
        label: item.label
      }, item.key))
    })]
  });
}
function DashboardRevenueHero({
  metric,
  supportingMetric,
  revenueSeries
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: "cartlane-dashboard-revenue-hero",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-stat__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-dashboard-stat__label cartlane-type-label",
          children: metric?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Store revenue', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "cartlane-dashboard-revenue-hero__context cartlane-type-meta-xs",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Measured completed order revenue', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
          name: metric?.icon || 'revenue',
          size: 16
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-revenue-hero__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-dashboard-revenue-hero__value-stack",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
          className: "cartlane-dashboard-stat__value is-accent cartlane-type-data-xl",
          children: metric?.value || '—'
        }), metric?.trend ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardMetricTrend, {
          trend: metric.trend
        }) : null, metric?.scopeLabel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "cartlane-dashboard-stat__scope cartlane-type-meta-xs",
          children: metric.scopeLabel
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_DashboardMetricSparkline_jsx__WEBPACK_IMPORTED_MODULE_3__.DashboardMetricSparkline, {
        series: revenueSeries
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-revenue-hero__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-type-label",
          children: supportingMetric?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Avg. order value', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          className: "cartlane-type-data-sm cartlane-type-number",
          children: supportingMetric?.value || '—'
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Data state', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          className: "cartlane-type-button",
          children: metric?.stateLabel || '—'
        })]
      })]
    })]
  });
}
function DashboardMetricCard({
  metric
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: `cartlane-dashboard-metric-card is-${metric.key}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-dashboard-metric-card__topline",
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-stat__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__label cartlane-type-label",
        children: metric.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
          name: metric.icon,
          size: 16
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "cartlane-dashboard-metric-card__value cartlane-type-data-lg",
      children: metric.value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-metric-card__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__state cartlane-type-meta-xs",
        children: metric.stateLabel
      }), metric.trend ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DashboardMetricTrend, {
        trend: metric.trend,
        compact: true
      }) : null]
    }), metric.scopeLabel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      className: "cartlane-dashboard-stat__scope cartlane-type-meta-xs",
      children: metric.scopeLabel
    }) : null]
  });
}
function DashboardMetricTrend({
  trend,
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
    className: `cartlane-dashboard-stat__trend is-${trend.tone}${compact ? ' is-compact' : ''} cartlane-type-meta-xs`,
    "aria-label": trend.ariaLabel,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
      name: trend.icon,
      size: 13
    }), trend.label]
  });
}
function DashboardMetricSkeleton({
  icon,
  label
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: "cartlane-dashboard-metric-card is-loading",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-dashboard-stat__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__label cartlane-type-label",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-dashboard-stat__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
          name: icon,
          size: 16
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: "cartlane-dashboard-stat__skeleton is-value"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: "cartlane-dashboard-stat__skeleton is-meta"
    })]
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
  health,
  loading = false
}) {
  const [open, setOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const triggerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const panelId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const status = normalizeHealthStatus(health?.status);
  const presentation = healthPresentation(status);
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
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-dashboard-health-trigger is-loading",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-dashboard-health-trigger__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "settings",
          size: 14
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-type-label",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Checking systems', 'cartlane')
      })]
    });
  }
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
        className: "cartlane-type-label",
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
            className: "cartlane-type-meta-sm",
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
  if (status === 'healthy') {
    return {
      icon: 'check',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Systems healthy', 'cartlane'),
      shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Healthy', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('All monitored CartLane services are operational.', 'cartlane')
    };
  }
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
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Tracked impact", "cartlane"),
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
  return [metricCard(primary.store_revenue, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Store revenue", "cartlane"), 'revenue'), metricCard(primary.orders, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Orders", "cartlane"), 'orders'), metricCard(primary.checkout_conversion, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Checkout conversion", "cartlane"), 'checkout'), metricCard(primary.tracked_revenue_impact, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Tracked impact", "cartlane"), 'target', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Included in store revenue; verified sources only.", "cartlane")), metricCard(supporting.aov, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Avg. order value", "cartlane"), 'aov')];
}
function metricCard(metric, fallbackLabel, icon, scopeLabel = null) {
  const safe = metric && typeof metric === 'object' ? metric : {};
  return {
    key: safe.key || fallbackLabel.toLowerCase().replace(/\s+/g, '_'),
    icon,
    label: fallbackLabel,
    value: formatMetricValue(safe),
    stateLabel: metricStateLabel(safe),
    scopeLabel,
    trend: metricTrend(safe, fallbackLabel)
  };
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
function getDashboardTrendHighlights(series, mode = 'revenue') {
  const rows = Array.isArray(series?.current?.points) ? series.current.points.filter(row => row?.state === 'measured') : [];
  const summary = series?.summary?.current || {};
  const measuredBuckets = Number(summary?.measured_buckets ?? rows.length);
  const completeDailyCoverage = series?.granularity === 'day' && series?.coverage?.current?.status === 'complete';
  const averageLabel = completeDailyCoverage ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Average / day', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Average / measured bucket', 'cartlane');
  const averageMeta = completeDailyCoverage ? periodLabel(Number(series?.current?.points?.length || 0)) : measuredBuckets > 0 ? replaceCount(/* translators: %s is the number of source-backed chart buckets. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s measured buckets', 'cartlane'), formatInt(measuredBuckets)) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No measured buckets', 'cartlane');
  if (mode === 'orders') {
    const totalOrders = safeSeriesTotal(summary?.orders, rows, 'orders');
    const totalRevenue = safeSeriesTotal(summary?.store_revenue, rows, 'store_revenue');
    const peak = peakMeasuredValue(rows, 'orders');
    return [{
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Peak measured orders', 'cartlane'),
      value: formatInt(peak.value),
      meta: peak.label
    }, {
      label: averageLabel,
      value: formatDecimal(totalOrders / Math.max(measuredBuckets, 1)),
      meta: averageMeta
    }, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Revenue in range', 'cartlane'),
      value: formatMoney(totalRevenue),
      meta: periodLabel(Number(series?.current?.points?.length || 0))
    }];
  }
  const totalRevenue = safeSeriesTotal(summary?.store_revenue, rows, 'store_revenue');
  const peak = peakMeasuredValue(rows, 'store_revenue');
  return [{
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Peak measured revenue', 'cartlane'),
    value: formatMoney(peak.value),
    meta: peak.label
  }, {
    label: averageLabel,
    value: formatMoney(totalRevenue / Math.max(measuredBuckets, 1)),
    meta: averageMeta
  }, {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Orders in range', 'cartlane'),
    value: formatInt(summary?.orders ?? 0),
    meta: periodLabel(Number(series?.current?.points?.length || 0))
  }];
}
function getRevenueHighlights(series) {
  const [peak, average, orders] = getDashboardTrendHighlights(series, 'revenue');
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
  if (Number.isFinite(summaryNumber)) return summaryNumber;
  return rows.reduce((total, row) => {
    const value = Number(row?.[key]);
    return total + (Number.isFinite(value) ? value : 0);
  }, 0);
}
function formatDecimal(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 1
  }).format(number);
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
function subtitleCopy(days) {
  if (days === 365) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Revenue, conversion, and verified CartLane outcomes for the last 1 year.", "cartlane");
  }
  return replaceCount(/* translators: %s is the selected dashboard date range in days. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Revenue, conversion, and verified CartLane outcomes for the last %s days.", "cartlane"), days);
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