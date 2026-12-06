"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[632],{

/***/ 21251
/*!*******************************************************************!*\
  !*** ./src/js/components/dashboard/DashboardRevenueChartPlot.jsx ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardRevenueChartPlot: () => (/* binding */ DashboardRevenueChartPlot)
/* harmony export */ });
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! recharts */ 4763);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! recharts */ 44653);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! recharts */ 69107);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! recharts */ 84124);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! recharts */ 15344);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! recharts */ 77984);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! recharts */ 23495);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! recharts */ 98207);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./config.jsx */ 61546);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function DashboardRevenueChartPlot({
  chartSeries
}) {
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const barSize = chartSeries.length > 12 ? 10 : 18;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
      className: "cartlane-dashboard-chart__toolbar",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Chart legend', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("span", {
        className: "cartlane-dashboard-chart__legend-item is-revenue cartlane-type-meta-sm",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("i", {
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Revenue', 'cartlane')]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("span", {
        className: "cartlane-dashboard-chart__legend-item is-orders cartlane-type-meta-sm",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("i", {
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Orders', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
      className: "cartlane-dashboard-chart__plot",
      role: "img",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Revenue line and order bars for the selected period. Missing measurements are not treated as zero.', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_1__.ResponsiveContainer, {
        width: "100%",
        height: 194,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(recharts__WEBPACK_IMPORTED_MODULE_7__.ComposedChart, {
          data: chartSeries,
          margin: {
            top: 12,
            right: 2,
            left: 0,
            bottom: 0
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("defs", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("linearGradient", {
              id: "cartlaneDashboardRevenueFill",
              x1: "0",
              y1: "0",
              x2: "0",
              y2: "1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("stop", {
                offset: "5%",
                stopColor: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.THEME_PRIMARY_500,
                stopOpacity: 0.18
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("stop", {
                offset: "60%",
                stopColor: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.THEME_PRIMARY_500,
                stopOpacity: 0.06
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("stop", {
                offset: "95%",
                stopColor: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.THEME_PRIMARY_500,
                stopOpacity: 0
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_2__.CartesianGrid, {
            vertical: false,
            strokeDasharray: "3 6",
            stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.CHART_GRID_STROKE
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_5__.XAxis, {
            dataKey: "label",
            tick: {
              fontSize: 11,
              fill: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.CHART_AXIS_TEXT
            },
            axisLine: false,
            tickLine: false,
            minTickGap: 18,
            tickMargin: 8
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_6__.YAxis, {
            yAxisId: "revenue",
            orientation: "left",
            tick: {
              fontSize: 11,
              fill: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.CHART_AXIS_TEXT
            },
            axisLine: false,
            tickLine: false,
            width: 54,
            tickFormatter: _utils_js__WEBPACK_IMPORTED_MODULE_10__.formatRevenueAxis
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_6__.YAxis, {
            yAxisId: "orders",
            orientation: "right",
            tick: {
              fontSize: 11,
              fill: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.CHART_AXIS_TEXT
            },
            axisLine: false,
            tickLine: false,
            width: 30,
            allowDecimals: false,
            tickFormatter: _utils_js__WEBPACK_IMPORTED_MODULE_10__.formatInt
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_0__.Tooltip, {
            content: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(DashboardChartTooltip, {}),
            cursor: {
              stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.THEME_PRIMARY_200,
              strokeWidth: 1
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_4__.Bar, {
            yAxisId: "orders",
            dataKey: "orders",
            barSize: barSize,
            fill: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.THEME_PRIMARY_200,
            radius: [6, 6, 0, 0],
            isAnimationActive: !reducedMotion,
            animationDuration: 180,
            animationEasing: "ease-out"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_3__.Area, {
            yAxisId: "revenue",
            type: "linear",
            dataKey: "store_revenue",
            stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.THEME_PRIMARY_600,
            strokeWidth: 2.5,
            fill: "url(#cartlaneDashboardRevenueFill)",
            dot: {
              r: 2.5,
              strokeWidth: 2,
              fill: _config_jsx__WEBPACK_IMPORTED_MODULE_9__.THEME_PRIMARY_500
            },
            activeDot: {
              r: 4,
              strokeWidth: 2
            },
            connectNulls: false,
            isAnimationActive: !reducedMotion,
            animationDuration: 180,
            animationEasing: "ease-out"
          })]
        })
      })
    })]
  });
}
function DashboardChartTooltip({
  active,
  payload
}) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }
  const row = payload[0]?.payload || {};
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
    className: "cartlane-dashboard-chart__tooltip",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("strong", {
      className: "cartlane-dashboard-chart__tooltip-heading cartlane-type-button",
      children: row.label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(TooltipRow, {
      className: "is-revenue",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Revenue', 'cartlane'),
      value: formatMeasuredRevenue(row.store_revenue)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(TooltipRow, {
      className: "is-orders",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Orders', 'cartlane'),
      value: formatMeasuredOrders(row.orders)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-dashboard-chart__tooltip-coverage cartlane-type-meta-xs",
      children: coverageLabel(row)
    })]
  });
}
function TooltipRow({
  className,
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("span", {
    className: "cartlane-dashboard-chart__tooltip-row cartlane-type-meta-sm",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("i", {
      className: className,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("em", {
      className: "cartlane-type-number",
      children: value
    })]
  });
}
function coverageLabel(row) {
  const measured = Number(row?.measured_bucket_count ?? 0);
  const total = Number(row?.source_bucket_count ?? 0);
  if (row?.current_state === 'missing' || measured === 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('No verified measurement', 'cartlane');
  }
  if (row?.current_state === 'partial' && total > 0) {
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.replaceCount)(/* translators: 1: verified days, 2: days represented by the chart bucket. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('%1$s of %2$s days verified', 'cartlane'), [(0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.formatInt)(measured), (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.formatInt)(total)]);
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Verified measurement', 'cartlane');
}
function formatMeasuredRevenue(value) {
  return value === null || value === undefined ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('No verified measurement', 'cartlane') : (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.formatRevenueTooltip)(value);
}
function formatMeasuredOrders(value) {
  return value === null || value === undefined ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('No verified measurement', 'cartlane') : (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.formatInt)(value);
}

/***/ }

}]);