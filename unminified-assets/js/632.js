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
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! recharts */ 86279);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! recharts */ 84124);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! recharts */ 15344);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! recharts */ 77984);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! recharts */ 23495);
/* harmony import */ var recharts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! recharts */ 98207);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./config.jsx */ 61546);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./utils.js */ 92783);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function DashboardRevenueChartPlot({
  chartSeries,
  mode = 'revenue'
}) {
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const ordersMode = mode === 'orders';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-dashboard-chart__toolbar",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Chart legend', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
        className: "cartlane-dashboard-chart__legend-item is-revenue cartlane-type-meta-sm",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
          "aria-hidden": "true"
        }), ordersMode ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Current orders', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Current revenue', 'cartlane')]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
        className: "cartlane-dashboard-chart__legend-item is-previous cartlane-type-meta-sm",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
          "aria-hidden": "true"
        }), ordersMode ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Previous-period orders', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Previous-period revenue', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      className: "cartlane-dashboard-chart__plot",
      role: "img",
      "aria-label": ordersMode ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Order volume chart comparing the current period with the previous equal period. Missing measurements are shown as gaps.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Store revenue chart comparing the current period with the previous equal period. Missing measurements are shown as gaps.', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_1__.ResponsiveContainer, {
        width: "100%",
        height: 260,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(recharts__WEBPACK_IMPORTED_MODULE_8__.ComposedChart, {
          data: chartSeries,
          margin: {
            top: 10,
            right: 8,
            left: 0,
            bottom: 0
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("defs", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("linearGradient", {
              id: "cartlaneDashboardRevenueFill",
              x1: "0",
              y1: "0",
              x2: "0",
              y2: "1",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("stop", {
                offset: "5%",
                stopColor: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_500,
                stopOpacity: 0.2
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("stop", {
                offset: "60%",
                stopColor: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_500,
                stopOpacity: 0.08
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("stop", {
                offset: "95%",
                stopColor: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_500,
                stopOpacity: 0
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_2__.CartesianGrid, {
            vertical: false,
            strokeDasharray: "3 6",
            stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.CHART_GRID_STROKE
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_6__.XAxis, {
            dataKey: "label",
            tick: {
              fontSize: 11,
              fill: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.CHART_AXIS_TEXT
            },
            axisLine: false,
            tickLine: false,
            minTickGap: 18,
            tickMargin: 8
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_7__.YAxis, {
            yAxisId: "metric",
            orientation: "left",
            tick: {
              fontSize: 11,
              fill: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.CHART_AXIS_TEXT
            },
            axisLine: false,
            tickLine: false,
            width: 54,
            allowDecimals: !ordersMode,
            tickFormatter: ordersMode ? _utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt : _utils_js__WEBPACK_IMPORTED_MODULE_11__.formatRevenueAxis
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_0__.Tooltip, {
            content: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(DashboardChartTooltip, {
              mode: mode
            }),
            cursor: {
              stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_200,
              strokeWidth: 1
            }
          }), ordersMode ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.Fragment, {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_5__.Bar, {
              yAxisId: "metric",
              dataKey: "orders",
              barSize: 12,
              fill: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_500,
              radius: [6, 6, 0, 0],
              isAnimationActive: !reducedMotion,
              animationDuration: 180,
              animationEasing: "ease-out"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_3__.Line, {
              yAxisId: "metric",
              type: "linear",
              dataKey: "previous_orders",
              stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_200,
              strokeWidth: 2,
              strokeDasharray: "5 5",
              dot: false,
              activeDot: {
                r: 3,
                strokeWidth: 2
              },
              connectNulls: false,
              isAnimationActive: !reducedMotion,
              animationDuration: 180,
              animationEasing: "ease-out"
            })]
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.Fragment, {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_3__.Line, {
              yAxisId: "metric",
              type: "linear",
              dataKey: "previous_store_revenue",
              stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_200,
              strokeWidth: 2,
              strokeDasharray: "5 5",
              dot: false,
              activeDot: {
                r: 3,
                strokeWidth: 2
              },
              connectNulls: false,
              isAnimationActive: !reducedMotion,
              animationDuration: 180,
              animationEasing: "ease-out"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(recharts__WEBPACK_IMPORTED_MODULE_4__.Area, {
              yAxisId: "metric",
              type: "linear",
              dataKey: "store_revenue",
              stroke: _config_jsx__WEBPACK_IMPORTED_MODULE_10__.THEME_PRIMARY_600,
              strokeWidth: 2.5,
              fill: "url(#cartlaneDashboardRevenueFill)",
              dot: false,
              activeDot: {
                r: 4,
                strokeWidth: 2
              },
              connectNulls: false,
              isAnimationActive: !reducedMotion,
              animationDuration: 180,
              animationEasing: "ease-out"
            })]
          })]
        })
      })
    })]
  });
}
function DashboardChartTooltip({
  active,
  payload,
  mode
}) {
  if (!active || !Array.isArray(payload) || payload.length === 0) {
    return null;
  }
  const row = payload[0]?.payload || {};
  const ordersMode = mode === 'orders';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: "cartlane-dashboard-chart__tooltip",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
      className: "cartlane-dashboard-chart__tooltip-heading cartlane-type-button",
      children: row.label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(TooltipRow, {
      className: "is-revenue",
      label: ordersMode ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Current orders', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Current revenue', 'cartlane'),
      value: ordersMode ? formatMeasuredOrders(row.orders) : formatMeasuredRevenue(row.store_revenue)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(TooltipRow, {
      className: "is-previous",
      label: previousLabel(row.previous_label, ordersMode),
      value: ordersMode ? formatMeasuredOrders(row.previous_orders) : formatMeasuredRevenue(row.previous_store_revenue)
    })]
  });
}
function previousLabel(label, ordersMode) {
  const prefix = ordersMode ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Previous orders', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Previous revenue', 'cartlane');
  return label ? `${prefix} · ${label}` : prefix;
}
function TooltipRow({
  className,
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
    className: "cartlane-dashboard-chart__tooltip-row cartlane-type-meta-sm",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("i", {
      className: className,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("em", {
      className: "cartlane-type-number",
      children: value
    })]
  });
}
function formatMeasuredRevenue(value) {
  return value === null || value === undefined ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No verified measurement', 'cartlane') : (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatRevenueTooltip)(value);
}
function formatMeasuredOrders(value) {
  return value === null || value === undefined ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No verified measurement', 'cartlane') : (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.formatInt)(value);
}

/***/ }

}]);