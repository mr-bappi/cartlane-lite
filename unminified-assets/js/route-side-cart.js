"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[149],{

/***/ 86835
/*!**********************************************!*\
  !*** ./src/js/components/SideCartEditor.jsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SideCartEditor)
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
/* harmony import */ var _side_cart_config_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./side-cart/config.js */ 44278);
/* harmony import */ var _side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./side-cart/SideCartPanels.jsx */ 61438);
/* harmony import */ var _side_cart_SideCartPreview_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./side-cart/SideCartPreview.jsx */ 66611);
/* harmony import */ var _side_cart_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./side-cart/SideCartShared.jsx */ 95692);
/* harmony import */ var _side_cart_utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./side-cart/utils.js */ 9631);
/* harmony import */ var _css_routes_side_cart_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../css/routes/side-cart.css */ 98006);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react/jsx-runtime */ 74848);













const currencySymbol = (0,_side_cart_utils_js__WEBPACK_IMPORTED_MODULE_12__.getSideCartCurrencySymbol)();
function SideCartEditor() {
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
    const normalized = (0,_side_cart_utils_js__WEBPACK_IMPORTED_MODULE_12__.normalizeSideCartSettings)(settingsData);
    setSettings(normalized);
    setOriginal(JSON.stringify(normalized));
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
  const hasChanges = settings && JSON.stringify(settings) !== original;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setDirtyState(Boolean(hasChanges));
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);
  const set = (key, value) => setSettings(current => ({
    ...current,
    [key]: value
  }));
  const saveCurrentPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async () => {
    if (!hasChanges) return;
    await save(settings);
  }, [hasChanges, save, settings]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);
  const layout = settings?.cartlane_side_cart_layout || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_8__.DEFAULT_PRESETS.cartlane_side_cart_layout;
  const theme = settings?.cartlane_side_cart_theme || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_8__.DEFAULT_PRESETS.cartlane_side_cart_theme;
  const radius = settings?.cartlane_side_cart_radius || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_8__.DEFAULT_PRESETS.cartlane_side_cart_radius;
  const accent = settings?.cartlane_side_cart_accent || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_8__.DEFAULT_PRESETS.cartlane_side_cart_accent;
  const freeShippingGoal = Number(settings?.cartlane_side_cart_free_shipping || 0);
  const previewClassName = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_side_cart_utils_js__WEBPACK_IMPORTED_MODULE_12__.getSideCartPreviewClassName)({
    accent,
    layout,
    radius,
    theme
  }), [accent, layout, radius, theme]);
  if (isLoading || !settings) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
      className: "cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
        className: "cartlane-sidecart-loading",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Spinner, {})
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("header", {
      className: "cartlane-sidecart-hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("h1", {
          className: "cartlane-sidecart-title cartlane-type-heading-lg",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Side Cart Editor", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("p", {
          className: "cartlane-sidecart-subtitle cartlane-type-meta-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Drawer behavior, cart content, and storefront preview.", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_11__.StatusPill, {
        enabled: settings.cartlane_side_cart_enabled === 'yes'
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("section", {
      className: "cartlane-sidecart-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
        className: "cartlane-sidecart-panel-stack",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_9__.SideCartBehaviorPanel, {
          currencySymbol: currencySymbol,
          freeShippingGoal: freeShippingGoal,
          settings: settings,
          setSetting: set
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_9__.SideCartVisualPanel, {
          accent: accent,
          layout: layout,
          radius: radius,
          setSetting: set,
          theme: theme
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPreview_jsx__WEBPACK_IMPORTED_MODULE_10__.SideCartPreview, {
        currencySymbol: currencySymbol,
        freeShippingGoal: freeShippingGoal,
        previewClassName: previewClassName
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

/***/ 61438
/*!********************************************************!*\
  !*** ./src/js/components/side-cart/SideCartPanels.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SideCartBehaviorPanel: () => (/* binding */ SideCartBehaviorPanel),
/* harmony export */   SideCartVisualPanel: () => (/* binding */ SideCartVisualPanel)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config.js */ 44278);
/* harmony import */ var _SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SideCartShared.jsx */ 95692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function SideCartBehaviorPanel({
  currencySymbol,
  freeShippingGoal,
  settings,
  setSetting
}) {
  const enabled = settings.cartlane_side_cart_enabled === 'yes';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.Panel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Behavior", "cartlane"),
    badge: enabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Enabled", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Disabled", "cartlane"),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ToggleRow, {
      checked: enabled,
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Enable side cart", "cartlane"),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Replace cart redirects with a focused drawer experience.", "cartlane"),
      onChange: checked => setSetting('cartlane_side_cart_enabled', checked ? 'yes' : 'no')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Visibility", "cartlane"),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-sidecart-option-grid",
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.VISIBILITY_OPTIONS.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.OptionCard, {
          active: settings.cartlane_side_cart_visibility === option.value,
          description: option.description,
          icon: option.icon,
          label: option.label,
          onClick: () => setSetting('cartlane_side_cart_visibility', option.value)
        }, option.value))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        className: "cartlane-sidecart-note cartlane-type-meta-xs",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Cart, checkout, and account pages stay excluded to avoid duplicate cart experiences.", "cartlane")
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Free Shipping Reward", "cartlane"),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.UnitInput, {
        value: settings.cartlane_side_cart_free_shipping || '',
        prefix: currencySymbol,
        placeholder: "50",
        type: "number",
        onChange: value => setSetting('cartlane_side_cart_free_shipping', value)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        className: "cartlane-sidecart-note cartlane-type-meta-xs",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Match this amount with your WooCommerce Free Shipping minimum. CartLane does not change shipping methods.", "cartlane")
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Auto open mode", "cartlane"),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-sidecart-option-grid",
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.AUTO_OPEN_OPTIONS.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.OptionCard, {
          active: settings.cartlane_side_cart_open_mode === option.value,
          description: option.description,
          icon: option.icon,
          label: option.label,
          onClick: () => setSetting('cartlane_side_cart_open_mode', option.value)
        }, option.value))
      })
    })]
  });
}
function SideCartVisualPanel({
  accent,
  layout,
  radius,
  setSetting,
  theme
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.Panel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Appearance", "cartlane"),
    badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Live", "cartlane"),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Layout style", "cartlane"),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-sidecart-option-grid is-layouts",
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_LAYOUTS.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.OptionCard, {
          active: layout === preset.value,
          description: preset.description,
          icon: preset.icon,
          label: preset.label,
          onClick: () => setSetting('cartlane_side_cart_layout', preset.value)
        }, preset.value))
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Surface", "cartlane"),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-sidecart-option-grid",
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_THEMES.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.OptionCard, {
          active: theme === preset.value,
          description: preset.description,
          icon: preset.icon,
          label: preset.label,
          onClick: () => setSetting('cartlane_side_cart_theme', preset.value)
        }, preset.value))
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Corner radius", "cartlane"),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-sidecart-option-grid is-three",
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_RADIUS.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.OptionCard, {
          active: radius === preset.value,
          compact: true,
          icon: preset.icon,
          label: preset.label,
          onClick: () => setSetting('cartlane_side_cart_radius', preset.value)
        }, preset.value))
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_3__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Checkout button accent", "cartlane"),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-sidecart-accent-grid",
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_ACCENTS.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("button", {
          type: "button",
          onClick: () => setSetting('cartlane_side_cart_accent', preset.value),
          "aria-pressed": accent === preset.value,
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-sidecart-accent-option cartlane-type-button', preset.className, accent === preset.value && 'is-active'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            "aria-hidden": "true"
          }), preset.label]
        }, preset.value))
      })
    })]
  });
}

/***/ },

/***/ 66611
/*!*********************************************************!*\
  !*** ./src/js/components/side-cart/SideCartPreview.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SideCartPreview: () => (/* binding */ SideCartPreview)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 57596);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 69237);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/PreviewDeviceFrame.jsx */ 83239);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function SideCartPreview({
  currencySymbol,
  freeShippingGoal,
  previewClassName
}) {
  const remaining = Math.max(freeShippingGoal - 57.5, 0).toFixed(0);
  const isQualified = freeShippingGoal > 0 && Number(remaining) === 0;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_3__.PreviewDeviceFrame, {
    className: "cartlane-sidecart-preview-wrap",
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Side cart live preview", "cartlane"),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: previewClassName,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-sidecart-preview__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-sidecart-preview__title",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Your Cart", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            className: "cartlane-sidecart-preview__count cartlane-type-number",
            children: "4"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
          type: "button",
          className: "cartlane-sidecart-preview__close",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Close cart preview", "cartlane"),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })
        })]
      }), freeShippingGoal > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-sidecart-preview__reward",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
          className: "cartlane-sidecart-preview__reward-icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "h-4 w-4"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-sidecart-preview__reward-copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Shipping reward", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
            children: isQualified ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("You qualify for free shipping", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Add more to qualify for free shipping", "cartlane")
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-sidecart-preview__reward-pill cartlane-type-number",
          children: isQualified ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Qualified", "cartlane") : `${currencySymbol}${remaining} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("left", "cartlane")}`
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
          className: "cartlane-sidecart-preview__bar",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {})
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-sidecart-preview__items",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PreviewItem, {
          imageClass: "is-dark",
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Basketball jacket", "cartlane"),
          price: `${currencySymbol}39.00`
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PreviewItem, {
          imageClass: "is-pink",
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("College Hoodie", "cartlane"),
          price: `${currencySymbol}49.00`
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PreviewItem, {
          imageClass: "is-cream",
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Jean Jacket", "cartlane"),
          price: `${currencySymbol}22.00`,
          meta: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Color: Beige", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Size: Large", "cartlane")]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-sidecart-preview__coupon",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Have a coupon?", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Apply code", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-sidecart-preview__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-sidecart-preview__subtotal",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Subtotal", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
            className: "cartlane-type-number",
            children: `${currencySymbol}110.00`
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-sidecart-preview__summary-row",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Shipping", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Calculated at checkout", "cartlane")
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("button", {
          type: "button",
          className: "cartlane-sidecart-preview__checkout",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Proceed to Checkout", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
            className: "cartlane-type-number",
            children: `${currencySymbol}110.00`
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-sidecart-preview__cart-link",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("View full cart", "cartlane")
        })]
      })]
    })
  });
}
function PreviewItem({
  imageClass,
  meta = [],
  title,
  price
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-sidecart-preview__item",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: `cartlane-sidecart-preview__item-image ${imageClass}`,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-sidecart-preview__item-main",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-sidecart-preview__item-name",
        children: title
      }), meta.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-sidecart-preview__item-meta",
        children: meta.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          children: item
        }, item))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
        className: "cartlane-sidecart-preview__qty",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          children: "\u2212"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          className: "cartlane-type-number",
          children: "1"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          children: "+"
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
      className: "cartlane-sidecart-preview__item-price cartlane-type-number",
      children: price
    })]
  });
}

/***/ },

/***/ 95692
/*!********************************************************!*\
  !*** ./src/js/components/side-cart/SideCartShared.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ControlGroup: () => (/* binding */ ControlGroup),
/* harmony export */   OptionCard: () => (/* binding */ OptionCard),
/* harmony export */   Panel: () => (/* binding */ Panel),
/* harmony export */   StatusPill: () => (/* binding */ StatusPill),
/* harmony export */   ToggleRow: () => (/* binding */ ToggleRow),
/* harmony export */   UnitInput: () => (/* binding */ UnitInput)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function Panel({
  title,
  badge,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
    className: "cartlane-sidecart-panel",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-sidecart-panel__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
        className: "cartlane-sidecart-panel__title cartlane-type-heading-sm",
        children: title
      }), badge && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-sidecart-panel__badge cartlane-type-label",
        children: badge
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-sidecart-panel__body",
      children: children
    })]
  });
}
function ControlGroup({
  label,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: "cartlane-sidecart-control",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-sidecart-control__label cartlane-type-label",
      children: label
    }), children]
  });
}
function OptionCard({
  active,
  compact = false,
  description,
  icon: Icon,
  label,
  onClick
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("button", {
    type: "button",
    onClick: onClick,
    "aria-pressed": active,
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-sidecart-option', compact && 'is-compact', active && 'is-active'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      className: "cartlane-sidecart-option__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Icon, {
        className: "h-4 w-4"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
      className: "cartlane-sidecart-option__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-sidecart-option__label cartlane-type-button",
        children: label
      }), description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-sidecart-option__description cartlane-type-meta-xs",
        children: description
      })]
    }), active && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
      className: "cartlane-sidecart-option__check h-4 w-4",
      "aria-hidden": "true"
    })]
  });
}
function ToggleRow({
  checked,
  label,
  description,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("label", {
    className: "cartlane-sidecart-toggle",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-sidecart-toggle__title cartlane-type-button",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-sidecart-toggle__description cartlane-type-meta-xs",
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
      className: "sr-only",
      type: "checkbox",
      checked: checked,
      onChange: event => onChange(event.target.checked)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-sidecart-switch', checked && 'is-checked'),
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {})
    })]
  });
}
function UnitInput({
  value,
  onChange,
  prefix,
  type = 'text',
  placeholder
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: "cartlane-sidecart-unit-field",
    children: [prefix && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      className: "cartlane-sidecart-unit-field__addon cartlane-type-code",
      children: prefix
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
      className: "cartlane-sidecart-unit-field__input cartlane-type-body",
      type: type,
      value: value,
      placeholder: placeholder,
      onChange: event => onChange(event.target.value)
    })]
  });
}
function StatusPill({
  enabled
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-sidecart-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      "aria-hidden": "true"
    }), enabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Enabled", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Disabled", "cartlane")]
  });
}

/***/ },

/***/ 44278
/*!***********************************************!*\
  !*** ./src/js/components/side-cart/config.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AUTO_OPEN_OPTIONS: () => (/* binding */ AUTO_OPEN_OPTIONS),
/* harmony export */   DEFAULT_PRESETS: () => (/* binding */ DEFAULT_PRESETS),
/* harmony export */   PREVIEW_ACCENTS: () => (/* binding */ PREVIEW_ACCENTS),
/* harmony export */   PREVIEW_LAYOUTS: () => (/* binding */ PREVIEW_LAYOUTS),
/* harmony export */   PREVIEW_RADIUS: () => (/* binding */ PREVIEW_RADIUS),
/* harmony export */   PREVIEW_THEMES: () => (/* binding */ PREVIEW_THEMES),
/* harmony export */   VISIBILITY_OPTIONS: () => (/* binding */ VISIBILITY_OPTIONS)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 58945);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 33044);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 18060);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 93224);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 42631);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 32047);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 23189);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 10098);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lucide-react */ 91293);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! lucide-react */ 25634);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! lucide-react */ 42535);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);


const PREVIEW_THEMES = [{
  value: 'light',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Light", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Clean storefront surface for most themes.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_11__["default"]
}, {
  value: 'graphite',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Graphite", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Dark high-contrast drawer surface.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]
}];
const PREVIEW_LAYOUTS = [{
  value: 'premium',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Premium drawer", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Product cards, reward progress, coupon disclosure, and checkout dock.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"]
}, {
  value: 'minimal',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Minimal rows", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("A flatter drawer with quieter item rows and reduced elevation.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
}, {
  value: 'compact',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Compact list", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Denser spacing for stores where carts often contain more items.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"]
}];
const PREVIEW_RADIUS = [{
  value: 'soft',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Soft", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"]
}, {
  value: 'balanced',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Balanced", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"]
}, {
  value: 'expressive',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Expressive", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"]
}];
const PREVIEW_ACCENTS = [{
  value: 'emerald',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Emerald", "cartlane"),
  className: 'is-emerald'
}, {
  value: 'black',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Black", "cartlane"),
  className: 'is-black'
}, {
  value: 'sky',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Sky", "cartlane"),
  className: 'is-sky'
}];
const VISIBILITY_OPTIONS = [{
  value: 'store_pages',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Store pages only", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Show on shop, product, and archive pages.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"]
}, {
  value: 'all_public',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("All public pages", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Show on landing pages, posts, and public pages.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"]
}];
const AUTO_OPEN_OPTIONS = [{
  value: 'smart',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Smart", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("First add opens cart. Later adds respect manual close.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"]
}, {
  value: 'always',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Always open", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_12__.__)("Every successful add-to-cart opens the drawer.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"]
}];
const DEFAULT_PRESETS = {
  cartlane_side_cart_layout: 'premium',
  cartlane_side_cart_theme: 'light',
  cartlane_side_cart_radius: 'balanced',
  cartlane_side_cart_accent: 'emerald',
  cartlane_side_cart_open_mode: 'always',
  cartlane_side_cart_visibility: 'store_pages'
};

/***/ },

/***/ 9631
/*!**********************************************!*\
  !*** ./src/js/components/side-cart/utils.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getSideCartCurrencySymbol: () => (/* binding */ getSideCartCurrencySymbol),
/* harmony export */   getSideCartPreviewClassName: () => (/* binding */ getSideCartPreviewClassName),
/* harmony export */   normalizeSideCartSettings: () => (/* binding */ normalizeSideCartSettings)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.js */ 44278);


function getSideCartCurrencySymbol() {
  return (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.decodeHtmlEntities)(window.cartlaneAdmin?.currency?.symbol || '$');
}
function normalizeSideCartSettings(settings = {}) {
  const layout = _config_js__WEBPACK_IMPORTED_MODULE_1__.PREVIEW_LAYOUTS.some(item => item.value === settings.cartlane_side_cart_layout) ? settings.cartlane_side_cart_layout : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_layout;
  const theme = _config_js__WEBPACK_IMPORTED_MODULE_1__.PREVIEW_THEMES.some(item => item.value === settings.cartlane_side_cart_theme) ? settings.cartlane_side_cart_theme : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_theme;
  const radius = _config_js__WEBPACK_IMPORTED_MODULE_1__.PREVIEW_RADIUS.some(item => item.value === settings.cartlane_side_cart_radius) ? settings.cartlane_side_cart_radius : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_radius;
  const accent = _config_js__WEBPACK_IMPORTED_MODULE_1__.PREVIEW_ACCENTS.some(item => item.value === settings.cartlane_side_cart_accent) ? settings.cartlane_side_cart_accent : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_accent;
  const openMode = settings.cartlane_side_cart_open_mode === 'smart' ? 'smart' : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_open_mode;
  const visibility = _config_js__WEBPACK_IMPORTED_MODULE_1__.VISIBILITY_OPTIONS.some(item => item.value === settings.cartlane_side_cart_visibility) ? settings.cartlane_side_cart_visibility : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_visibility;
  return {
    ...settings,
    cartlane_side_cart_layout: layout,
    cartlane_side_cart_theme: theme,
    cartlane_side_cart_radius: radius,
    cartlane_side_cart_accent: accent,
    cartlane_side_cart_open_mode: openMode,
    cartlane_side_cart_visibility: visibility
  };
}
function getSideCartPreviewClassName({
  accent,
  layout,
  radius,
  theme
}) {
  return (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-sidecart-preview__drawer', `is-${theme}`, `is-layout-${layout}`, `is-${radius}`, _config_js__WEBPACK_IMPORTED_MODULE_1__.PREVIEW_ACCENTS.find(item => item.value === accent)?.className || 'is-emerald');
}

/***/ },

/***/ 98006
/*!**************************************!*\
  !*** ./src/css/routes/side-cart.css ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);