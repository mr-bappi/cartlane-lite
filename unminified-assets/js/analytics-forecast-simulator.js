"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[588],{

/***/ 41649
/*!**************************************************************************!*\
  !*** ./src/js/components/analytics/RevenueForecastAssumptionControl.jsx ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RevenueForecastAssumptionControl)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./revenueForecastConfig.js */ 99713);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function compactPresetLabel(value) {
  const numeric = Number(value || 0);
  return `${numeric > 0 ? '+' : ''}${(0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatNumber)(numeric, Number.isInteger(numeric) ? 0 : 1)}`;
}
function RevenueForecastAssumptionControl({
  lever,
  control,
  value,
  isLoading,
  validation,
  notice,
  onChange,
  onBlur
}) {
  const helpId = 'cartlane-revenue-forecast-adjustment-help';
  const rangeLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: 1: minimum allowed adjustment, 2: maximum allowed adjustment, 3: adjustment unit. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s to %2$s %3$s', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatNumber)(control.min, 0), (0,_utils_js__WEBPACK_IMPORTED_MODULE_2__.formatNumber)(control.max, 0), lever.suffix);
  const feedback = validation.valid ? notice : validation.message;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-revenue-forecast__assumption",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-revenue-forecast__field-heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("label", {
        htmlFor: "cartlane-revenue-forecast-adjustment",
        children: lever.adjustmentLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        children: rangeLabel
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-revenue-forecast__assumption-row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
        id: "cartlane-revenue-forecast-adjustment",
        type: "number",
        value: value,
        onChange: onChange,
        onBlur: onBlur,
        min: control.min,
        max: control.max,
        step: control.step,
        suffix: lever.suffix,
        disabled: isLoading,
        "aria-invalid": !validation.valid,
        "aria-describedby": feedback ? helpId : undefined
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-revenue-forecast__presets",
        role: "group",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Quick assumptions', 'cartlane'),
        children: lever.presets.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
          variant: "ghost",
          size: "sm",
          className: "cartlane-revenue-forecast__preset",
          "aria-label": (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_3__.formatForecastAdjustment)(lever, preset),
          "aria-pressed": Number(value) === preset,
          onClick: () => onChange(String(preset)),
          disabled: isLoading,
          children: compactPresetLabel(preset)
        }, preset))
      })]
    }), feedback ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      id: helpId,
      className: `cartlane-revenue-forecast__adjustment-feedback${validation.valid ? '' : ' is-error'}`,
      role: validation.valid ? undefined : 'alert',
      "aria-live": validation.valid ? 'polite' : undefined,
      children: feedback
    }) : null]
  });
}

/***/ },

/***/ 4119
/*!******************************************************************!*\
  !*** ./src/js/components/analytics/RevenueForecastSimulator.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RevenueForecastSimulator)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 77905);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 16127);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 50643);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 47348);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _RevenueForecastAssumptionControl_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./RevenueForecastAssumptionControl.jsx */ 41649);
/* harmony import */ var _RevenueForecastStates_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./RevenueForecastStates.jsx */ 29015);
/* harmony import */ var _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./revenueForecastConfig.js */ 99713);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! react/jsx-runtime */ 74848);











const DEFAULT_FORECAST_CONTROL = Object.freeze({
  min: -30,
  max: 30,
  step: 0.1
});
function RevenueForecastSimulator({
  days = _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.DEFAULT_FORECAST_PERIOD
}) {
  const [period, setPeriod] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.normalizeForecastPeriod)(days));
  const [activeLever, setActiveLever] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.REVENUE_FORECAST_LEVERS[0].key);
  const [draftValue, setDraftValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('0');
  const [appliedValue, setAppliedValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [adjustmentNotice, setAdjustmentNotice] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setPeriod((0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.normalizeForecastPeriod)(days));
  }, [days]);
  const lever = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.REVENUE_FORECAST_LEVERS.find(item => item.key === activeLever) || _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.REVENUE_FORECAST_LEVERS[0], [activeLever]);
  const adjustments = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.buildForecastAdjustments)(lever, appliedValue), [appliedValue, lever]);
  const {
    data,
    error,
    isFetching,
    isLoading,
    refetch
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['analytics', 'revenue-forecast', period, activeLever, appliedValue],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_7__.api.getRevenueForecast({
      days: period,
      ...adjustments,
      combine: false
    }),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000
  });
  const scenario = data?.scenarios?.[activeLever];
  const control = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => data?.controls?.[lever.controlKey] || DEFAULT_FORECAST_CONTROL, [data?.controls, lever.controlKey]);
  const collecting = scenario?.status === 'collecting';
  const adjustmentValidation = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.forecastAdjustmentValidation)(draftValue, control, lever), [control, draftValue, lever]);
  const dirty = adjustmentValidation.valid && Number(adjustmentValidation.numeric) !== Number(appliedValue || 0);
  const handleLeverChange = value => {
    setActiveLever(value);
    setDraftValue('0');
    setAppliedValue(0);
    setAdjustmentNotice('');
  };
  const handleDraftChange = value => {
    setDraftValue(value);
    setAdjustmentNotice('');
  };
  const normalizeDraftValue = () => {
    if (adjustmentValidation.valid) return;
    const nextValue = (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.clampForecastAdjustment)(draftValue, control);
    setDraftValue(String(nextValue));
    setAdjustmentNotice((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: %s is the normalized forecast assumption. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Adjusted to %s, the nearest allowed value.', 'cartlane'), (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.formatForecastAdjustment)(lever, nextValue)));
  };
  const headerDescription = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Test one store-specific assumption at a time against observed CartLane evidence.', 'cartlane');
  const applyScenario = () => {
    if (!adjustmentValidation.valid) return;
    const nextValue = (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.clampForecastAdjustment)(adjustmentValidation.numeric, control);
    setDraftValue(String(nextValue));
    setAppliedValue(nextValue);
    setAdjustmentNotice('');
  };
  const resetScenario = () => {
    setDraftValue('0');
    setAppliedValue(0);
    setAdjustmentNotice('');
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("section", {
    className: "cartlane-revenue-forecast",
    "aria-labelledby": "cartlane-revenue-forecast-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-revenue-forecast__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
        className: "cartlane-revenue-forecast__title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
          className: "cartlane-revenue-forecast__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            className: "cartlane-revenue-forecast__eyebrow",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
              className: "cartlane-type-label",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Scenario planning', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Tooltip, {
              label: headerDescription,
              className: "cartlane-revenue-forecast__tooltip-wrap",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("button", {
                type: "button",
                className: "cartlane-revenue-forecast__info",
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('More information', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              })
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("h2", {
            id: "cartlane-revenue-forecast-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Revenue forecast', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("div", {
        className: "cartlane-revenue-forecast__badges",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Forecast status', 'cartlane'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Badge, {
          variant: "info",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Independent estimate', 'cartlane')
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-revenue-forecast__policy",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Forecast guardrails', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('One lever at a time', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Observed store data', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Not guaranteed', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-revenue-forecast__workspace",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
        className: "cartlane-revenue-forecast__controls",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Select, {
          id: "cartlane-revenue-forecast-lever",
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Forecast lever', 'cartlane'),
          value: activeLever,
          onChange: handleLeverChange,
          options: _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.REVENUE_FORECAST_LEVERS.map(item => ({
            value: item.key,
            label: item.label
          }))
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Select, {
          id: "cartlane-revenue-forecast-period",
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Evidence period', 'cartlane'),
          value: String(period),
          onChange: value => setPeriod((0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.normalizeForecastPeriod)(value)),
          options: _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.FORECAST_PERIOD_OPTIONS
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_RevenueForecastAssumptionControl_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
          lever: lever,
          control: control,
          value: draftValue,
          isLoading: isLoading,
          validation: adjustmentValidation,
          notice: adjustmentNotice,
          onChange: handleDraftChange,
          onBlur: normalizeDraftValue
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
          className: "cartlane-revenue-forecast__actions",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
            variant: collecting || !adjustmentValidation.valid ? 'outline' : 'primary',
            onClick: applyScenario,
            loading: isFetching,
            disabled: isLoading || collecting || !dirty || !adjustmentValidation.valid,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Apply scenario', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
            variant: "outline",
            onClick: resetScenario,
            disabled: isLoading || Number(draftValue || 0) === 0,
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Reset', 'cartlane')]
          })]
        }), collecting && dirty && adjustmentValidation.valid ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("p", {
          className: "cartlane-revenue-forecast__prepared",
          "aria-live": "polite",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: %s is the merchant's prepared scenario assumption. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Prepared: %s', 'cartlane'), (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.formatForecastAdjustment)(lever, draftValue))
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
        className: "cartlane-revenue-forecast__results",
        "aria-live": "polite",
        children: [isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_RevenueForecastStates_jsx__WEBPACK_IMPORTED_MODULE_11__.ForecastLoading, {}) : null, !isLoading && error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("div", {
          className: "cartlane-revenue-forecast__state is-error",
          role: "alert",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Revenue forecast is temporarily unavailable.', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("p", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('The rest of Analytics remains available. Retry when the store connection is stable.', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
              variant: "outline",
              size: "sm",
              onClick: () => refetch(),
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Retry', 'cartlane')
            })]
          })
        }) : null, !isLoading && !error && !scenario ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("div", {
          className: "cartlane-revenue-forecast__state",
          "aria-live": "polite",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Forecast evidence is not available yet.', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("p", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Keep collecting checkout, order, bump, recovery, and validated Pro offer activity, then retry this simulator.', 'cartlane')
            })]
          })
        }) : null, !isLoading && !error && collecting ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_RevenueForecastStates_jsx__WEBPACK_IMPORTED_MODULE_11__.ForecastCollecting, {
          lever: lever,
          scenario: scenario,
          days: period,
          onPeriodChange: setPeriod
        }) : null, !isLoading && !error && scenario && !collecting ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            className: "cartlane-revenue-forecast__summary",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
                children: lever.baselineLabel
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
                children: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.formatForecastMetric)(lever, scenario.baseline_value)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Assumption', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
                children: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.formatForecastAdjustment)(lever, scenario.adjustment)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
                children: lever.targetLabel
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
                children: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.formatForecastMetric)(lever, scenario.target_value)
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            className: "cartlane-revenue-forecast__evidence",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Badge, {
              className: "cartlane-revenue-forecast__confidence",
              variant: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.forecastConfidenceVariant)(scenario.confidence),
              children: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.forecastConfidenceLabel)(scenario.confidence)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
              children: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.forecastEvidenceLabel)(lever, scenario.evidence)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: %s is the selected forecast evidence period in days. */
              (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Observed over %s days', 'cartlane'), period)
            })]
          }), scenario.estimate ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_RevenueForecastStates_jsx__WEBPACK_IMPORTED_MODULE_11__.ForecastRange, {
            estimate: scenario.estimate
          }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("details", {
            className: "cartlane-revenue-forecast__method",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("summary", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('How this estimate is calculated', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("p", {
              children: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.forecastMethodLabel)(scenario.estimate?.method_code)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            className: "cartlane-revenue-forecast__links",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_2__.Link, {
              to: scenario.evidence?.action_url || lever.moduleRoute,
              children: [lever.moduleLabel, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
                className: "h-3.5 w-3.5",
                "aria-hidden": "true"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_2__.Link, {
              to: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_12__.forecastEventsRoute)(lever, period, scenario.evidence),
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('View supporting events', 'cartlane')
            })]
          })]
        }) : null]
      })]
    })]
  });
}

/***/ },

/***/ 29015
/*!***************************************************************!*\
  !*** ./src/js/components/analytics/RevenueForecastStates.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ForecastCollecting: () => (/* binding */ ForecastCollecting),
/* harmony export */   ForecastLoading: () => (/* binding */ ForecastLoading),
/* harmony export */   ForecastRange: () => (/* binding */ ForecastRange)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 77905);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 16127);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./revenueForecastConfig.js */ 99713);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function ForecastLoading() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-revenue-forecast__state",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-revenue-forecast__state-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
        className: "h-5 w-5"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Loading forecast evidence…', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Preparing the selected store baseline.', 'cartlane')
      })]
    })]
  });
}
function ForecastCollecting({
  lever,
  scenario,
  days,
  onPeriodChange
}) {
  const nextPeriod = (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_6__.nextForecastPeriod)(days);
  const requirements = (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_6__.forecastEvidenceRequirements)(lever, scenario?.evidence);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-revenue-forecast__state is-collecting",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-revenue-forecast__state-heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Evidence needed', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
        children: lever.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: evidence count, 2: forecast period in days. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s observed in the last %2$s days.', 'cartlane'), (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_6__.forecastEvidenceLabel)(lever, scenario?.evidence), days)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
      className: "cartlane-revenue-forecast__requirements",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Evidence requirements', 'cartlane'),
      children: requirements.map(requirement => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
        className: requirement.met ? 'is-met' : 'is-missing',
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            children: requirement.label
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
            children: requirement.value
          })]
        }), typeof requirement.required === 'number' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("progress", {
          max: requirement.required,
          value: Math.min(requirement.current, requirement.required),
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: evidence label, 2: current count, 3: required count. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s: %2$s of %3$s', 'cartlane'), requirement.label, requirement.current, requirement.required)
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "cartlane-revenue-forecast__requirement-status",
          children: requirement.met ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Ready', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Needed', 'cartlane')
        })]
      }, requirement.key))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-revenue-forecast__state-actions",
      children: [nextPeriod ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Button, {
        size: "sm",
        onClick: () => onPeriodChange(nextPeriod),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is the next evidence period in days. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Check %s days', 'cartlane'), nextPeriod)
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        className: "cartlane-revenue-forecast__state-link",
        to: scenario?.evidence?.action_url || lever.moduleRoute,
        children: [lever.moduleLabel, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        })]
      })]
    })]
  });
}
function ForecastRange({
  estimate
}) {
  const levels = [['low', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Conservative', 'cartlane')], ['base', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Expected', 'cartlane')], ['high', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Upper range', 'cartlane')]];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
    className: "cartlane-revenue-forecast__range",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Forecast range', 'cartlane'),
    children: levels.map(([key, label]) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("article", {
      className: `cartlane-revenue-forecast__range-card is-${key}`,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
        children: (0,_revenueForecastConfig_js__WEBPACK_IMPORTED_MODULE_6__.formatSignedForecastMoney)(estimate?.change?.[key])
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("small", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is projected store revenue for the selected period. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Projected revenue %s', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.formatMoney)(estimate?.projected_revenue?.[key]))
      })]
    }, key))
  });
}

/***/ },

/***/ 99713
/*!**************************************************************!*\
  !*** ./src/js/components/analytics/revenueForecastConfig.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_FORECAST_PERIOD: () => (/* binding */ DEFAULT_FORECAST_PERIOD),
/* harmony export */   FORECAST_PERIOD_OPTIONS: () => (/* binding */ FORECAST_PERIOD_OPTIONS),
/* harmony export */   REVENUE_FORECAST_LEVERS: () => (/* binding */ REVENUE_FORECAST_LEVERS),
/* harmony export */   SUPPORTED_FORECAST_PERIODS: () => (/* binding */ SUPPORTED_FORECAST_PERIODS),
/* harmony export */   buildForecastAdjustments: () => (/* binding */ buildForecastAdjustments),
/* harmony export */   clampForecastAdjustment: () => (/* binding */ clampForecastAdjustment),
/* harmony export */   forecastAdjustmentValidation: () => (/* binding */ forecastAdjustmentValidation),
/* harmony export */   forecastConfidenceLabel: () => (/* binding */ forecastConfidenceLabel),
/* harmony export */   forecastConfidenceVariant: () => (/* binding */ forecastConfidenceVariant),
/* harmony export */   forecastEventsRoute: () => (/* binding */ forecastEventsRoute),
/* harmony export */   forecastEvidenceLabel: () => (/* binding */ forecastEvidenceLabel),
/* harmony export */   forecastEvidenceRequirements: () => (/* binding */ forecastEvidenceRequirements),
/* harmony export */   forecastMethodLabel: () => (/* binding */ forecastMethodLabel),
/* harmony export */   formatForecastAdjustment: () => (/* binding */ formatForecastAdjustment),
/* harmony export */   formatForecastMetric: () => (/* binding */ formatForecastMetric),
/* harmony export */   formatSignedForecastMoney: () => (/* binding */ formatSignedForecastMoney),
/* harmony export */   nextForecastPeriod: () => (/* binding */ nextForecastPeriod),
/* harmony export */   normalizeForecastPeriod: () => (/* binding */ normalizeForecastPeriod)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ 67959);


const DEFAULT_FORECAST_PERIOD = 30;
const SUPPORTED_FORECAST_PERIODS = [7, 30, 90];
const REVENUE_FORECAST_LEVERS = [{
  key: 'checkout_conversion',
  controlKey: 'checkout_conversion_points',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout conversion', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Model a change in completed orders from the same observed checkout traffic.', 'cartlane'),
  suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('points', 'cartlane'),
  adjustmentLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Conversion-rate change', 'cartlane'),
  adjustmentExample: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Example: +2 points changes a 25% conversion rate to 27%.', 'cartlane'),
  presets: [1, 2, 5],
  moduleLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open Checkout', 'cartlane'),
  moduleRoute: '/checkout',
  eventsModule: 'checkout',
  baselineLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Current conversion', 'cartlane'),
  targetLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Target conversion', 'cartlane')
}, {
  key: 'order_bump_acceptance',
  controlKey: 'order_bump_acceptance_points',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order bump acceptance', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Model additional accepted bumps from the same observed impression volume.', 'cartlane'),
  suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('points', 'cartlane'),
  adjustmentLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Acceptance-rate change', 'cartlane'),
  adjustmentExample: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Example: +5 points changes a 10% acceptance rate to 15%.', 'cartlane'),
  presets: [1, 3, 5],
  moduleLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open Order Bumps', 'cartlane'),
  moduleRoute: '/order-bumps',
  eventsModule: 'order_bump',
  baselineLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Current acceptance', 'cartlane'),
  targetLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Target acceptance', 'cartlane')
}, {
  key: 'recovery_rate',
  controlKey: 'recovery_rate_points',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery rate', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Model additional recovered carts from the same observed abandoned-cart volume.', 'cartlane'),
  suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('points', 'cartlane'),
  adjustmentLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery-rate change', 'cartlane'),
  adjustmentExample: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Example: +3 points changes a 7% recovery rate to 10%.', 'cartlane'),
  presets: [1, 3, 5],
  moduleLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open Recovery', 'cartlane'),
  moduleRoute: '/abandoned-cart',
  eventsModule: 'recovery',
  baselineLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Current recovery', 'cartlane'),
  targetLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Target recovery', 'cartlane')
}, {
  key: 'average_order_value',
  controlKey: 'aov_percent',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Average order value', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Model a percentage change in order value against observed store revenue.', 'cartlane'),
  suffix: '%',
  adjustmentLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('AOV change', 'cartlane'),
  adjustmentExample: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Example: +5% changes an average order value of 50 to 52.50.', 'cartlane'),
  presets: [5, 10, 20],
  moduleLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('View revenue events', 'cartlane'),
  moduleRoute: '/analytics/events?revenue=with',
  eventsModule: '',
  baselineLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Current AOV', 'cartlane'),
  targetLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Target AOV', 'cartlane')
}, {
  key: 'offer_coverage',
  controlKey: 'offer_coverage_percent',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Offer coverage', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Model broader eligible traffic coverage from validated Pro offer evidence.', 'cartlane'),
  suffix: '%',
  adjustmentLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Coverage change', 'cartlane'),
  adjustmentExample: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Example: +10% expands eligible offer coverage from 60% to 66%.', 'cartlane'),
  presets: [5, 10, 20],
  moduleLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open offer module', 'cartlane'),
  moduleRoute: '/recommendations',
  eventsModule: 'recommendation',
  baselineLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Current coverage', 'cartlane'),
  targetLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Target coverage', 'cartlane')
}];
const FORECAST_PERIOD_OPTIONS = SUPPORTED_FORECAST_PERIODS.map(days => ({
  value: String(days),
  /* translators: %s is a forecast evidence period in days. */
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s days', 'cartlane'), days)
}));
function normalizeForecastPeriod(days) {
  const numeric = Number(days);
  return SUPPORTED_FORECAST_PERIODS.includes(numeric) ? numeric : DEFAULT_FORECAST_PERIOD;
}
function nextForecastPeriod(days) {
  const normalized = normalizeForecastPeriod(days);
  const index = SUPPORTED_FORECAST_PERIODS.indexOf(normalized);
  return index >= 0 && index < SUPPORTED_FORECAST_PERIODS.length - 1 ? SUPPORTED_FORECAST_PERIODS[index + 1] : null;
}
function forecastEvidenceRequirements(lever, evidence = {}) {
  const sampleSize = Number(evidence.sample_size || 0);
  const valueBasis = Number(evidence.value_basis || 0);
  const requirements = {
    checkout_conversion: [{
      key: 'sessions',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout sessions', 'cartlane'),
      current: sampleSize,
      required: 100
    }, {
      key: 'orders',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Completed orders', 'cartlane'),
      current: Number(evidence.orders || 0),
      required: 10
    }, {
      key: 'value',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Observed AOV', 'cartlane'),
      met: valueBasis > 0
    }],
    order_bump_acceptance: [{
      key: 'impressions',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Bump impressions', 'cartlane'),
      current: sampleSize,
      required: 100
    }, {
      key: 'accepts',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Accepted bumps', 'cartlane'),
      current: Number(evidence.accepts || 0),
      required: 5
    }, {
      key: 'value',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Attributed revenue', 'cartlane'),
      met: valueBasis > 0
    }],
    recovery_rate: [{
      key: 'carts',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Abandoned carts', 'cartlane'),
      current: sampleSize,
      required: 20
    }, {
      key: 'recoveries',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovered carts', 'cartlane'),
      current: Number(evidence.recoveries || 0),
      required: 3
    }, {
      key: 'value',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovered revenue', 'cartlane'),
      met: valueBasis > 0
    }],
    average_order_value: [{
      key: 'orders',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Completed orders', 'cartlane'),
      current: sampleSize,
      required: 10
    }, {
      key: 'value',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Observed revenue', 'cartlane'),
      met: valueBasis > 0
    }],
    offer_coverage: [{
      key: 'impressions',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Validated impressions', 'cartlane'),
      current: sampleSize,
      required: 100
    }, {
      key: 'eligible',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Eligible observations', 'cartlane'),
      current: Number(evidence.eligible_population || 0),
      required: 100
    }, {
      key: 'accepts',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Accepted offers', 'cartlane'),
      current: Number(evidence.accepts || 0),
      required: 5
    }, {
      key: 'value',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Attributed value', 'cartlane'),
      met: valueBasis > 0
    }]
  };
  return (requirements[lever.key] || []).map(item => {
    if (typeof item.required === 'number') {
      return {
        ...item,
        current: Math.max(0, item.current),
        met: item.current >= item.required,
        value: `${(0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(Math.max(0, item.current))} / ${(0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(item.required)}`
      };
    }
    return {
      ...item,
      value: item.met ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Available', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Required', 'cartlane')
    };
  });
}
function forecastAdjustmentValidation(value, control, lever) {
  const raw = String(value ?? '').trim();
  const numeric = Number(raw);
  const minimum = Number(control?.min ?? -100);
  const maximum = Number(control?.max ?? 100);
  const validNumber = raw !== '' && Number.isFinite(numeric);
  const inRange = validNumber && numeric >= minimum && numeric <= maximum;
  if (!validNumber) {
    return {
      valid: false,
      numeric: 0,
      message: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Enter a numeric scenario change.', 'cartlane')
    };
  }
  if (!inRange) {
    return {
      valid: false,
      numeric,
      message: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: 1: minimum allowed adjustment, 2: maximum allowed adjustment, 3: adjustment unit. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Enter a value from %1$s to %2$s %3$s.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatNumber)(minimum, 1), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatNumber)(maximum, 1), lever?.suffix || '')
    };
  }
  return {
    valid: true,
    numeric,
    message: lever?.adjustmentExample || ''
  };
}
function clampForecastAdjustment(value, control) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : 0;
  const minimum = Number(control?.min ?? -100);
  const maximum = Number(control?.max ?? 100);
  return Math.round(Math.min(maximum, Math.max(minimum, safe)) * 10) / 10;
}
function buildForecastAdjustments(lever, value) {
  return {
    checkout_conversion_points: lever.controlKey === 'checkout_conversion_points' ? value : 0,
    order_bump_acceptance_points: lever.controlKey === 'order_bump_acceptance_points' ? value : 0,
    recovery_rate_points: lever.controlKey === 'recovery_rate_points' ? value : 0,
    aov_percent: lever.controlKey === 'aov_percent' ? value : 0,
    offer_coverage_percent: lever.controlKey === 'offer_coverage_percent' ? value : 0,
    combine: false
  };
}
function forecastConfidenceLabel(confidence) {
  const labels = {
    high: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('High confidence', 'cartlane'),
    medium: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Medium confidence', 'cartlane'),
    low: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Low confidence', 'cartlane'),
    none: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('More evidence needed', 'cartlane')
  };
  return labels[confidence] || labels.none;
}
function forecastConfidenceVariant(confidence) {
  if (confidence === 'high') return 'success';
  if (confidence === 'medium') return 'info';
  if (confidence === 'low') return 'warning';
  return 'neutral';
}
function formatForecastMetric(lever, value) {
  return lever.key === 'average_order_value' ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(value) : (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatPercent)(value);
}
function formatSignedForecastMoney(value) {
  const numeric = Number(value || 0);
  if (numeric > 0) return `+${(0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(numeric)}`;
  if (numeric < 0) return `−${(0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(Math.abs(numeric))}`;
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(0);
}
function formatForecastAdjustment(lever, value) {
  const numeric = Number(value || 0);
  const prefix = numeric > 0 ? '+' : '';
  return ['average_order_value', 'offer_coverage'].includes(lever.key) ? `${prefix}${(0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatNumber)(numeric, 1)}%` : `${prefix}${(0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatNumber)(numeric, 1)} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('points', 'cartlane')}`;
}
function forecastEvidenceLabel(lever, evidence) {
  const sampleSize = (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatInt)(evidence?.sample_size || 0);
  const labels = {
    checkout_conversion: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s is a checkout session count. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s checkout sessions', 'cartlane'), sampleSize),
    order_bump_acceptance: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s is an order bump impression count. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s bump impressions', 'cartlane'), sampleSize),
    recovery_rate: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s is an abandoned-cart count. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s abandoned carts', 'cartlane'), sampleSize),
    average_order_value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s is a completed-order count. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s completed orders', 'cartlane'), sampleSize),
    offer_coverage: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s is a validated offer-impression count. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%s validated offer impressions', 'cartlane'), sampleSize)
  };
  return labels[lever.key] || sampleSize;
}
function forecastMethodLabel(methodCode) {
  const labels = {
    checkout_sessions_x_conversion_delta_x_aov: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout sessions × conversion movement × observed AOV', 'cartlane'),
    bump_impressions_x_acceptance_delta_x_revenue_per_accept: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Bump impressions × acceptance movement × observed revenue per accept', 'cartlane'),
    abandoned_carts_x_recovery_delta_x_recovered_value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Abandoned carts × recovery movement × observed recovered value', 'cartlane'),
    observed_revenue_x_aov_percent_delta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Observed store revenue × AOV percentage movement', 'cartlane'),
    eligible_population_x_coverage_delta_x_conversion_rate_x_value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Eligible traffic × coverage movement × observed conversion × value', 'cartlane')
  };
  return labels[methodCode] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Observed store evidence with a confidence-aware range', 'cartlane');
}
function forecastEventsRoute(lever, days, evidence = {}) {
  const params = new window.URLSearchParams({
    days: String(days)
  });
  let eventsModule = lever.eventsModule;
  if (lever.key === 'offer_coverage') {
    eventsModule = ['upsell', 'downsell'].includes(evidence?.source_key) ? 'upsell' : 'recommendation';
  }
  if (eventsModule) params.set('module', eventsModule);
  if (lever.key === 'average_order_value') params.set('revenue', 'with');
  return `/analytics/events?${params.toString()}`;
}

/***/ }

}]);