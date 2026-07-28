"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[783],{

/***/ 8180
/*!**********************************************!*\
  !*** ./src/js/components/CheckoutEditor.jsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CheckoutEditor)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../app/adminActions.jsx */ 64768);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/proAccess.js */ 289);
/* harmony import */ var _checkout_CheckoutPanels_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./checkout/CheckoutPanels.jsx */ 73137);
/* harmony import */ var _checkout_CheckoutPreview_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./checkout/CheckoutPreview.jsx */ 77246);
/* harmony import */ var _checkout_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./checkout/CheckoutShared.jsx */ 73571);
/* harmony import */ var _checkout_utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./checkout/utils.js */ 39083);
/* harmony import */ var _css_routes_checkout_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../css/routes/checkout.css */ 46480);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react/jsx-runtime */ 74848);













function CheckoutEditor() {
  const {
    registerSaveHandler,
    setDirtyState
  } = (0,_app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_5__.useAdminPageActions)();
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [settings, setSettings] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [original, setOriginal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const {
    data: settingsData,
    isLoading
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['settings'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!settingsData) return;
    setSettings(settingsData);
    setOriginal(JSON.stringify(settingsData));
  }, [settingsData]);
  const {
    mutateAsync: save
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.saveSettings,
    onSuccess() {
      setOriginal(JSON.stringify(settings));
      qc.invalidateQueries(['settings']);
    }
  });
  const set = (key, value) => setSettings(current => ({
    ...current,
    [key]: value
  }));
  const hasChanges = settings && JSON.stringify(settings) !== original;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setDirtyState(Boolean(hasChanges));
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);
  const saveCurrentPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async () => {
    if (!hasChanges) return;
    await save(settings);
  }, [hasChanges, save, settings]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);
  const {
    isPro
  } = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_8__.useProAccess)('checkout');
  const countdownMinutes = Number.parseInt(settings?.cartlane_checkout_countdown_mins, 10) || 15;
  const checkoutColorPreset = (0,_checkout_utils_js__WEBPACK_IMPORTED_MODULE_12__.getCheckoutColorPreset)(settings, isPro);
  const checkoutPreviewClassName = (0,_checkout_utils_js__WEBPACK_IMPORTED_MODULE_12__.getCheckoutPreviewClassName)(checkoutColorPreset);
  if (isLoading || !settings) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
      className: "cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
        className: "cartlane-checkout-loading",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Spinner, {})
      })
    });
  }
  const optimized = settings.cartlane_checkout_optimized === 'yes';
  const countdownEnabled = settings.cartlane_checkout_countdown === 'yes';
  const trustBadgesEnabled = settings.cartlane_checkout_trust_badges === 'yes';
  const multistepEnabled = settings.cartlane_checkout_multistep === 'yes';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("header", {
      className: "cartlane-checkout-hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("h1", {
          className: "cartlane-checkout-title cartlane-type-heading-lg",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Checkout Editor', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("p", {
          className: "cartlane-checkout-subtitle cartlane-type-meta-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Tune urgency, trust cues, and checkout styling from one compact production surface.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_checkout_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.StatusPill, {
        enabled: optimized
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("section", {
      className: "cartlane-checkout-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
        className: "cartlane-checkout-panel-stack",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_checkout_CheckoutPanels_jsx__WEBPACK_IMPORTED_MODULE_9__.CheckoutModulesPanel, {
          countdownEnabled: countdownEnabled,
          countdownMinutes: countdownMinutes,
          multistepEnabled: multistepEnabled,
          optimized: optimized,
          setSetting: set,
          trustBadgesEnabled: trustBadgesEnabled
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_checkout_CheckoutPanels_jsx__WEBPACK_IMPORTED_MODULE_9__.CheckoutStylePanel, {
          checkoutColorPreset: checkoutColorPreset,
          isPro: isPro,
          setSetting: set
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_checkout_CheckoutPreview_jsx__WEBPACK_IMPORTED_MODULE_10__.CheckoutPreview, {
        checkoutPreviewClassName: checkoutPreviewClassName,
        countdownEnabled: countdownEnabled,
        countdownMinutes: countdownMinutes,
        multistepEnabled: multistepEnabled,
        trustBadgesEnabled: trustBadgesEnabled
      })]
    })]
  });
}

/***/ },

/***/ 83239
/*!*****************************************************!*\
  !*** ./src/js/components/UI/PreviewDeviceFrame.jsx ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PreviewDeviceFrame: () => (/* binding */ PreviewDeviceFrame)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function PreviewDeviceFrame({
  ariaLabel,
  children,
  className,
  label = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Live preview', 'cartlane')
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("aside", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-preview-device-frame', className),
    "aria-label": ariaLabel,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-preview-device-frame__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-preview-device-frame__device",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        className: "cartlane-preview-device-frame__notch",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        className: "cartlane-preview-device-frame__screen",
        children: children
      })]
    })]
  });
}

/***/ },

/***/ 73137
/*!*******************************************************!*\
  !*** ./src/js/components/checkout/CheckoutPanels.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutModulesPanel: () => (/* binding */ CheckoutModulesPanel),
/* harmony export */   CheckoutStylePanel: () => (/* binding */ CheckoutStylePanel)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 33044);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 73138);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 55832);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 80692);
/* harmony import */ var _app_routes_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../app/routes.js */ 99424);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./config.js */ 65362);
/* harmony import */ var _CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./CheckoutShared.jsx */ 73571);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function CheckoutModulesPanel({
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  optimized,
  setSetting,
  trustBadgesEnabled
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.CheckoutPanel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Core modules', 'cartlane'),
    badge: optimized ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Active', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Paused', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.ToggleRow, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Enable checkout optimization', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Activates checkout enhancements and customer-facing refinements.', 'cartlane'),
      checked: optimized,
      onChange: value => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.ToggleRow, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Show trust badges', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Displays secure checkout signals near payment and submit actions.', 'cartlane'),
      checked: trustBadgesEnabled,
      onChange: value => setSetting('cartlane_checkout_trust_badges', value ? 'yes' : 'no')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.ToggleRow, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Enable countdown timer', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Adds a concise urgency cue above the checkout totals.', 'cartlane'),
      checked: countdownEnabled,
      onChange: value => setSetting('cartlane_checkout_countdown', value ? 'yes' : 'no')
    }), countdownEnabled && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.ControlBlock, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Timer duration', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.UnitField, {
        value: countdownMinutes,
        suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('minutes', 'cartlane'),
        min: "1",
        onChange: value => setSetting('cartlane_checkout_countdown_mins', Number.parseInt(value, 10) || 15)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("p", {
        className: "cartlane-checkout-note cartlane-type-meta-xs",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Short windows between 10-20 minutes usually feel urgent without looking noisy.', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.ToggleRow, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Use multi-step checkout preview', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Shows contact, shipping, and payment as a guided sequence.', 'cartlane'),
      checked: multistepEnabled,
      onChange: value => setSetting('cartlane_checkout_multistep', value ? 'yes' : 'no')
    })]
  });
}
function CheckoutStylePanel({
  checkoutColorPreset,
  isPro,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.CheckoutPanel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Checkout style', 'cartlane'),
    badge: checkoutColorPreset.label,
    badgeClassName: checkoutColorPreset.className,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.ControlBlock, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Color preset', 'cartlane'),
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-checkout-preset-grid",
        children: _config_js__WEBPACK_IMPORTED_MODULE_10__.CHECKOUT_COLOR_PRESETS.map((preset, index) => {
          const selected = checkoutColorPreset.value === preset.value;
          const locked = Boolean(preset.pro && !isPro);
          const wide = _config_js__WEBPACK_IMPORTED_MODULE_10__.CHECKOUT_COLOR_PRESETS.length % 2 === 1 && index === _config_js__WEBPACK_IMPORTED_MODULE_10__.CHECKOUT_COLOR_PRESETS.length - 1;
          let statusIndicator = null;
          if (locked) {
            statusIndicator = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
              className: "cartlane-checkout-preset__lock cartlane-type-label",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
                className: "h-3 w-3",
                "aria-hidden": "true"
              }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Pro', 'cartlane')]
            });
          } else if (selected) {
            statusIndicator = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
              className: "cartlane-checkout-preset__check h-4 w-4",
              "aria-hidden": "true"
            });
          }
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("button", {
            type: "button",
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_9__.cn)('cartlane-checkout-preset', preset.className, selected && 'is-active', locked && 'is-locked', wide && 'is-wide'),
            "aria-pressed": selected,
            onClick: () => {
              if (locked) {
                (0,_app_routes_js__WEBPACK_IMPORTED_MODULE_7__.setWindowAppRoute)('/upgrade');
                return;
              }
              setSetting('cartlane_checkout_color_preset', preset.value);
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
              className: "cartlane-checkout-preset__swatch",
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
              className: "cartlane-checkout-preset__copy",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
                className: "cartlane-checkout-preset__label cartlane-type-button",
                children: preset.label
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
                className: "cartlane-checkout-preset__description cartlane-type-meta-xs",
                children: preset.description
              })]
            }), statusIndicator]
          }, preset.value);
        })
      })
    })
  });
}

/***/ },

/***/ 77246
/*!********************************************************!*\
  !*** ./src/js/components/checkout/CheckoutPreview.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutPreview: () => (/* binding */ CheckoutPreview)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 93979);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 51750);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 80692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/PreviewDeviceFrame.jsx */ 83239);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function CheckoutPreview({
  checkoutPreviewClassName,
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  trustBadgesEnabled
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_6__.PreviewDeviceFrame, {
    className: "cartlane-checkout-preview-wrap",
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Checkout live preview', 'cartlane'),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: checkoutPreviewClassName,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-checkout-preview__topbar",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
          className: "cartlane-checkout-preview__brand",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Checkout', 'cartlane')]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "cartlane-checkout-preview__total cartlane-type-number",
          children: "$62.00"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-checkout-preview__steps",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(StepPreview, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Contact', 'cartlane'),
          index: 1,
          active: true
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(StepPreview, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Ship', 'cartlane'),
          index: 2,
          active: multistepEnabled
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(StepPreview, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Pay', 'cartlane'),
          index: 3,
          active: multistepEnabled
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-checkout-preview__body",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-checkout-preview__form",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {})]
        }), countdownEnabled && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-checkout-preview__timer",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Complete order in', 'cartlane'), " ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: "cartlane-type-number",
            children: countdownMinutes
          }), " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('minutes', 'cartlane')]
        }), trustBadgesEnabled && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-checkout-preview__trust",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Secure checkout / SSL / Easy returns', 'cartlane')]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-checkout-preview__offer",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-checkout-preview__offer-head",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Offer', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
              className: "cartlane-type-number",
              children: "$22.00"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('One-Time Checkout Offer', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("small", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Accent follows the selected checkout color preset.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
            type: "button",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Add to my order', 'cartlane')]
          })]
        })]
      })]
    })
  });
}
function StepPreview({
  title,
  index,
  active
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-checkout-preview__step', active && 'is-active'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-type-number",
      children: index
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      children: title
    })]
  });
}

/***/ },

/***/ 73571
/*!*******************************************************!*\
  !*** ./src/js/components/checkout/CheckoutShared.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutPanel: () => (/* binding */ CheckoutPanel),
/* harmony export */   ControlBlock: () => (/* binding */ ControlBlock),
/* harmony export */   StatusPill: () => (/* binding */ StatusPill),
/* harmony export */   ToggleRow: () => (/* binding */ ToggleRow),
/* harmony export */   UnitField: () => (/* binding */ UnitField)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function CheckoutPanel({
  title,
  badge,
  badgeClassName,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("section", {
    className: "cartlane-checkout-panel",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-checkout-panel__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("h2", {
        className: "cartlane-checkout-panel__title cartlane-type-heading-sm",
        children: title
      }), badge && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-checkout-panel__badge cartlane-type-label', badgeClassName),
        children: badge
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-checkout-panel__body",
      children: children
    })]
  });
}
function ControlBlock({
  label,
  icon: Icon,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: "cartlane-checkout-control",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-checkout-control__label cartlane-type-label",
      children: [Icon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Icon, {
        className: "h-3.5 w-3.5",
        "aria-hidden": "true"
      }), label]
    }), children]
  });
}
function ToggleRow({
  icon: Icon,
  label,
  description,
  checked,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("label", {
    className: "cartlane-checkout-toggle",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "cartlane-checkout-toggle__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Icon, {
        className: "h-4 w-4"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
      className: "cartlane-checkout-toggle__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-checkout-toggle__title cartlane-type-button",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-checkout-toggle__description cartlane-type-meta-xs",
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("input", {
      type: "checkbox",
      className: "sr-only",
      checked: checked,
      onChange: event => onChange(event.target.checked)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-checkout-switch', checked && 'is-checked'),
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {})
    })]
  });
}
function UnitField({
  value,
  suffix,
  min,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-checkout-unit-field', suffix && 'has-suffix'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("input", {
      className: "cartlane-checkout-unit-field__input cartlane-type-body",
      type: "number",
      min: min,
      value: value,
      onChange: event => onChange(event.target.value)
    }), suffix && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "cartlane-checkout-unit-field__addon cartlane-type-code",
      children: suffix
    })]
  });
}
function StatusPill({
  enabled
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-checkout-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      "aria-hidden": "true"
    }), enabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Optimization active', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Optimization paused', 'cartlane')]
  });
}

/***/ },

/***/ 65362
/*!**********************************************!*\
  !*** ./src/js/components/checkout/config.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CHECKOUT_COLOR_PRESETS: () => (/* binding */ CHECKOUT_COLOR_PRESETS),
/* harmony export */   FREE_CHECKOUT_COLOR_PRESETS: () => (/* binding */ FREE_CHECKOUT_COLOR_PRESETS)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

const FREE_CHECKOUT_COLOR_PRESETS = ['sky', 'emerald'];
const CHECKOUT_COLOR_PRESETS = [{
  value: 'sky',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Sky', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Clean blue accent for neutral checkout flows.', 'cartlane'),
  className: 'is-sky'
}, {
  value: 'emerald',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Emerald', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Trust-focused green accent for conversion flows.', 'cartlane'),
  className: 'is-emerald'
}, {
  value: 'violet',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Violet', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Premium accent for branded checkout experiences.', 'cartlane'),
  className: 'is-violet',
  pro: true
}, {
  value: 'amber',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Amber', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Warm urgency accent for offer-heavy stores.', 'cartlane'),
  className: 'is-amber',
  pro: true
}, {
  value: 'rose',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Rose', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Bold sale accent for high-energy promotions.', 'cartlane'),
  className: 'is-rose',
  pro: true
}, {
  value: 'graphite',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Graphite', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Minimal dark accent for premium checkout flows.', 'cartlane'),
  className: 'is-graphite',
  pro: true
}];

/***/ },

/***/ 39083
/*!*********************************************!*\
  !*** ./src/js/components/checkout/utils.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getCheckoutColorPreset: () => (/* binding */ getCheckoutColorPreset),
/* harmony export */   getCheckoutPreviewClassName: () => (/* binding */ getCheckoutPreviewClassName)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.js */ 65362);


function getCheckoutColorPreset(settings, isPro) {
  const savedCheckoutColorPreset = settings?.cartlane_checkout_color_preset || 'sky';
  const safeCheckoutColorPreset = isPro || _config_js__WEBPACK_IMPORTED_MODULE_1__.FREE_CHECKOUT_COLOR_PRESETS.includes(savedCheckoutColorPreset) ? savedCheckoutColorPreset : 'sky';
  return _config_js__WEBPACK_IMPORTED_MODULE_1__.CHECKOUT_COLOR_PRESETS.find(preset => preset.value === safeCheckoutColorPreset) || _config_js__WEBPACK_IMPORTED_MODULE_1__.CHECKOUT_COLOR_PRESETS[0];
}
function getCheckoutPreviewClassName(checkoutColorPreset) {
  return (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-checkout-preview', checkoutColorPreset.className);
}

/***/ },

/***/ 46480
/*!*************************************!*\
  !*** ./src/css/routes/checkout.css ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);