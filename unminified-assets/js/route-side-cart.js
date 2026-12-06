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
/* harmony import */ var _app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../app/adminActions.jsx */ 64768);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _side_cart_config_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./side-cart/config.js */ 44278);
/* harmony import */ var _side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./side-cart/SideCartPanels.jsx */ 61438);
/* harmony import */ var _side_cart_SideCartPreview_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./side-cart/SideCartPreview.jsx */ 66611);
/* harmony import */ var _side_cart_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./side-cart/SideCartShared.jsx */ 95692);
/* harmony import */ var _store_experience_StoreExperienceShell_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./store-experience/StoreExperienceShell.jsx */ 54347);
/* harmony import */ var _side_cart_utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./side-cart/utils.js */ 9631);
/* harmony import */ var _css_routes_side_cart_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../css/routes/side-cart.css */ 98006);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react/jsx-runtime */ 74848);













const currencySymbol = (0,_side_cart_utils_js__WEBPACK_IMPORTED_MODULE_12__.getSideCartCurrencySymbol)();
function SideCartEditor() {
  const {
    registerSaveHandler,
    setDirtyState
  } = (0,_app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_4__.useAdminPageActions)();
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [settings, setSettings] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [original, setOriginal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [activeSection, setActiveSection] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('behavior');
  const [previewViewport, setPreviewViewport] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('desktop');
  const [previewState, setPreviewState] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('cart');
  const {
    data: settingsData,
    isLoading
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['settings'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.getSettings,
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
    mutationFn: _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.saveSettings,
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
  const layout = settings?.cartlane_side_cart_layout || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_PRESETS.cartlane_side_cart_layout;
  const theme = settings?.cartlane_side_cart_theme || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_PRESETS.cartlane_side_cart_theme;
  const radius = settings?.cartlane_side_cart_radius || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_PRESETS.cartlane_side_cart_radius;
  const accent = settings?.cartlane_side_cart_accent || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_PRESETS.cartlane_side_cart_accent;
  const position = settings?.cartlane_side_cart_position || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_PRESETS.cartlane_side_cart_position;
  const width = settings?.cartlane_side_cart_width || _side_cart_config_js__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_PRESETS.cartlane_side_cart_width;
  const freeShippingGoal = Number(settings?.cartlane_side_cart_free_shipping || 0);
  const previewClassName = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_side_cart_utils_js__WEBPACK_IMPORTED_MODULE_12__.getSideCartPreviewClassName)({
    accent,
    layout,
    position,
    radius,
    theme,
    width
  }), [accent, layout, position, radius, theme, width]);
  if (isLoading || !settings) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
      className: "cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_store_experience_StoreExperienceShell_jsx__WEBPACK_IMPORTED_MODULE_11__.StoreExperienceLoading, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Side Cart", "cartlane")
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-sidecart-page",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_store_experience_StoreExperienceShell_jsx__WEBPACK_IMPORTED_MODULE_11__.StoreExperienceShell, {
      ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Side cart store experience editor', 'cartlane'),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Side Cart", "cartlane"),
      status: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_10__.StatusPill, {
        enabled: settings.cartlane_side_cart_enabled === 'yes'
      }),
      tabs: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_8__.SideCartEditorTabs, {
        activeSection: activeSection,
        onChange: setActiveSection
      }),
      previewState: previewState,
      previewStateOptions: [{
        value: 'cart',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Cart with items', 'cartlane')
      }, {
        value: 'empty',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Empty cart', 'cartlane')
      }, {
        value: 'reward',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Reward unlocked', 'cartlane')
      }, {
        value: 'recommendation',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Recommendation', 'cartlane')
      }],
      onPreviewStateChange: setPreviewState,
      previewViewport: previewViewport,
      onPreviewViewportChange: setPreviewViewport,
      previewTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Side cart storefront', 'cartlane'),
      preview: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPreview_jsx__WEBPACK_IMPORTED_MODULE_9__.SideCartPreview, {
        currencySymbol: currencySymbol,
        freeShippingGoal: freeShippingGoal,
        previewClassName: previewClassName,
        previewState: previewState,
        showCoupon: settings.cartlane_side_cart_show_coupon === 'yes',
        showReward: settings.cartlane_side_cart_show_reward === 'yes',
        showViewCart: settings.cartlane_side_cart_show_view_cart === 'yes'
      }),
      children: ['behavior' === activeSection && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
        id: "cartlane-sidecart-panel-behavior",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_8__.SideCartBehaviorSection, {
          settings: settings,
          setSetting: set
        })
      }), 'design' === activeSection && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
        id: "cartlane-sidecart-panel-design",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_8__.SideCartDesignSection, {
          accent: accent,
          layout: layout,
          position: position,
          radius: radius,
          setSetting: set,
          theme: theme,
          width: width
        })
      }), 'reward' === activeSection && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
        id: "cartlane-sidecart-panel-reward",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_side_cart_SideCartPanels_jsx__WEBPACK_IMPORTED_MODULE_8__.SideCartRewardSection, {
          currencySymbol: currencySymbol,
          settings: settings,
          setSetting: set
        })
      })]
    })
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
/* harmony export */   SideCartBehaviorSection: () => (/* binding */ SideCartBehaviorSection),
/* harmony export */   SideCartDesignSection: () => (/* binding */ SideCartDesignSection),
/* harmony export */   SideCartEditorTabs: () => (/* binding */ SideCartEditorTabs),
/* harmony export */   SideCartRewardSection: () => (/* binding */ SideCartRewardSection)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config.js */ 44278);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../store-experience/StoreInspectorControls.jsx */ 66000);
/* harmony import */ var _SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./SideCartShared.jsx */ 95692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







const EDITOR_TABS = [{
  value: 'behavior',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Behavior', 'cartlane')
}, {
  value: 'design',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Design', 'cartlane')
}, {
  value: 'reward',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reward', 'cartlane')
}];
function SideCartEditorTabs({
  activeSection,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.SegmentedControl, {
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart settings sections', 'cartlane'),
    className: "cartlane-sidecart-tabs",
    onChange: onChange,
    options: EDITOR_TABS,
    size: "sm",
    value: activeSection,
    variant: "nav"
  });
}
function SideCartBehaviorSection({
  settings,
  setSetting
}) {
  const enabled = settings.cartlane_side_cart_enabled === 'yes';
  const visibility = settings.cartlane_side_cart_visibility;
  const openMode = settings.cartlane_side_cart_open_mode;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.Panel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Behavior', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Control when the drawer appears and where it is available.', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ToggleRow, {
      checked: enabled,
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Enable side cart', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Open the cart drawer without leaving the current page.', 'cartlane'),
      onChange: checked => setSetting('cartlane_side_cart_enabled', checked ? 'yes' : 'no')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Visibility', 'cartlane'),
      helper: (0,_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.selectedOptionDescription)(_config_js__WEBPACK_IMPORTED_MODULE_2__.VISIBILITY_OPTIONS, visibility),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart visibility', 'cartlane'),
        columns: 2,
        value: visibility,
        options: _config_js__WEBPACK_IMPORTED_MODULE_2__.VISIBILITY_OPTIONS,
        onChange: value => setSetting('cartlane_side_cart_visibility', value)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Auto open', 'cartlane'),
      helper: (0,_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.selectedOptionDescription)(_config_js__WEBPACK_IMPORTED_MODULE_2__.AUTO_OPEN_OPTIONS, openMode),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart auto-open behavior', 'cartlane'),
        columns: 3,
        compact: true,
        value: openMode,
        options: _config_js__WEBPACK_IMPORTED_MODULE_2__.AUTO_OPEN_OPTIONS,
        onChange: value => setSetting('cartlane_side_cart_open_mode', value)
      })
    })]
  });
}
function SideCartDesignSection({
  accent,
  layout,
  position,
  radius,
  setSetting,
  theme,
  width
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.Panel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Design', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Tune the drawer presentation without leaving the live preview.', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Layout', 'cartlane'),
      helper: (0,_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.selectedOptionDescription)(_config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_LAYOUTS, layout),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart layout', 'cartlane'),
        columns: 3,
        compact: true,
        value: layout,
        options: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_LAYOUTS,
        onChange: value => setSetting('cartlane_side_cart_layout', value)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Drawer side', 'cartlane'),
      helper: (0,_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.selectedOptionDescription)(_config_js__WEBPACK_IMPORTED_MODULE_2__.POSITION_OPTIONS, position),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart drawer side', 'cartlane'),
        columns: 2,
        value: position,
        options: _config_js__WEBPACK_IMPORTED_MODULE_2__.POSITION_OPTIONS,
        onChange: value => setSetting('cartlane_side_cart_position', value)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Width', 'cartlane'),
      helper: (0,_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.selectedOptionDescription)(_config_js__WEBPACK_IMPORTED_MODULE_2__.WIDTH_OPTIONS, width),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart width', 'cartlane'),
        columns: 3,
        compact: true,
        value: width,
        options: _config_js__WEBPACK_IMPORTED_MODULE_2__.WIDTH_OPTIONS,
        onChange: value => setSetting('cartlane_side_cart_width', value)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Surface', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart surface', 'cartlane'),
        columns: 2,
        value: theme,
        options: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_THEMES,
        onChange: value => setSetting('cartlane_side_cart_theme', value)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Corner radius', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart corner radius', 'cartlane'),
        columns: 3,
        compact: true,
        value: radius,
        options: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_RADIUS,
        onChange: value => setSetting('cartlane_side_cart_radius', value)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout accent', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "cartlane-sidecart-accent-grid is-compact",
        children: _config_js__WEBPACK_IMPORTED_MODULE_2__.PREVIEW_ACCENTS.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
          type: "button",
          onClick: () => setSetting('cartlane_side_cart_accent', preset.value),
          "aria-pressed": accent === preset.value,
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-sidecart-accent-option cartlane-type-button', preset.className, accent === preset.value && 'is-active'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            "aria-hidden": "true"
          }), preset.label]
        }, preset.value))
      })
    })]
  });
}
function SideCartRewardSection({
  currencySymbol,
  settings,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.Panel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reward', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Keep conversion helpers useful without overcrowding the drawer.', 'cartlane'),
    children: [_config_js__WEBPACK_IMPORTED_MODULE_2__.STOREFRONT_TOGGLES.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.ToggleRow, {
      checked: settings[option.key] !== 'no',
      description: option.description,
      icon: option.icon,
      label: option.label,
      onChange: checked => setSetting(option.key, checked ? 'yes' : 'no')
    }, option.key)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_4__.StoreSettingRow, {
      className: "cartlane-sidecart-free-shipping-row",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Free shipping goal', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Leave empty to hide the reward progress bar.', 'cartlane'),
      control: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SideCartShared_jsx__WEBPACK_IMPORTED_MODULE_5__.UnitInput, {
        value: settings.cartlane_side_cart_free_shipping || '',
        prefix: currencySymbol,
        placeholder: "50",
        type: "number",
        min: "0",
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Free shipping goal amount', 'cartlane'),
        onChange: value => setSetting('cartlane_side_cart_free_shipping', value)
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 62698);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 80339);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 57596);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 69237);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/PreviewDeviceFrame.jsx */ 83239);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function SideCartPreview({
  currencySymbol,
  freeShippingGoal,
  previewClassName,
  previewState = 'cart',
  showCoupon = true,
  showReward = true,
  showViewCart = true
}) {
  const empty = previewState === 'empty';
  const recommendation = previewState === 'recommendation';
  const rewardUnlocked = previewState === 'reward';
  const previewTotal = rewardUnlocked && freeShippingGoal > 0 ? Math.max(freeShippingGoal + 8, 110) : 110;
  const remaining = rewardUnlocked ? 0 : Math.max(freeShippingGoal - 57.5, 0);
  const isQualified = freeShippingGoal > 0 && remaining === 0;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_6__.PreviewDeviceFrame, {
    className: "cartlane-sidecart-preview-wrap",
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Side cart live preview', 'cartlane'),
    baseLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Live', 'cartlane'),
    label: null,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-sidecart-storefront-preview",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(StorefrontBackdrop, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: previewClassName,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-sidecart-preview__header",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-sidecart-preview__title",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Your Cart', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "cartlane-sidecart-preview__count cartlane-type-number",
              children: empty ? 0 : 4
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "cartlane-sidecart-preview__close",
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Close cart preview', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          })]
        }), !empty && showReward && freeShippingGoal > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-sidecart-preview__reward",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "cartlane-sidecart-preview__reward-icon",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
              className: "h-4 w-4"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-sidecart-preview__reward-copy",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Shipping reward', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
              children: isQualified ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('You qualify for free shipping', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Add more to qualify for free shipping', 'cartlane')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: "cartlane-sidecart-preview__reward-pill cartlane-type-number",
            children: isQualified ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Qualified', 'cartlane') : `${currencySymbol}${remaining.toFixed(0)} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('left', 'cartlane')}`
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "cartlane-sidecart-preview__bar",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: isQualified ? 'is-complete' : undefined
            })
          })]
        }) : null, empty ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-sidecart-preview__empty",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
              className: "h-6 w-6"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Your cart is empty', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("small", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Products shoppers add will appear here.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Browse products', 'cartlane')
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-sidecart-preview__items",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewItem, {
              imageClass: "is-dark",
              title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Basketball jacket', 'cartlane'),
              price: `${currencySymbol}39.00`
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewItem, {
              imageClass: "is-pink",
              title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('College Hoodie', 'cartlane'),
              price: `${currencySymbol}49.00`
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PreviewItem, {
              imageClass: "is-cream",
              title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Jean Jacket', 'cartlane'),
              price: `${currencySymbol}22.00`,
              meta: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Color: Beige', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Size: Large', 'cartlane')]
            })]
          }), recommendation ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(RecommendationPreview, {
            currencySymbol: currencySymbol
          }) : null, showCoupon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-sidecart-preview__coupon",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Have a coupon?', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Apply code', 'cartlane')
            })]
          }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-sidecart-preview__footer",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "cartlane-sidecart-preview__subtotal",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Subtotal', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                className: "cartlane-type-number",
                children: `${currencySymbol}${previewTotal.toFixed(2)}`
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "cartlane-sidecart-preview__summary-row",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Shipping', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                children: isQualified ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Free', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Calculated at checkout', 'cartlane')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
              type: "button",
              className: "cartlane-sidecart-preview__checkout",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Proceed to Checkout', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                className: "cartlane-type-number",
                children: `${currencySymbol}${previewTotal.toFixed(2)}`
              })]
            }), showViewCart ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "cartlane-sidecart-preview__cart-link",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('View full cart', 'cartlane')
            }) : null]
          })]
        })]
      })]
    })
  });
}
function StorefrontBackdrop() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-sidecart-storefront-preview__page",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-sidecart-storefront-preview__nav",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {})]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-sidecart-storefront-preview__hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {})]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-sidecart-storefront-preview__products",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {})]
    })]
  });
}
function RecommendationPreview({
  currencySymbol
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-sidecart-preview__recommendation",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-sidecart-preview__recommendation-head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
          className: "h-3.5 w-3.5"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Recommended for you', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("small", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Smart Offers can populate this placement.', 'cartlane')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-sidecart-preview__recommendation-item",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-sidecart-preview__recommendation-image",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Everyday cap', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("small", {
          className: "cartlane-type-number",
          children: `${currencySymbol}18.00`
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Add recommended product', 'cartlane'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        })
      })]
    })]
  });
}
function PreviewItem({
  imageClass,
  meta = [],
  title,
  price
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-sidecart-preview__item",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: `cartlane-sidecart-preview__item-image ${imageClass}`,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-sidecart-preview__item-main",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-sidecart-preview__item-name",
        children: title
      }), meta.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-sidecart-preview__item-meta",
        children: meta.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: item
        }, item))
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
        className: "cartlane-sidecart-preview__qty",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: "\u2212"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          className: "cartlane-type-number",
          children: "1"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: "+"
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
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
/* harmony export */   Panel: () => (/* binding */ Panel),
/* harmony export */   StatusPill: () => (/* binding */ StatusPill),
/* harmony export */   ToggleRow: () => (/* binding */ ToggleRow),
/* harmony export */   UnitInput: () => (/* binding */ UnitInput)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../store-experience/StoreInspectorControls.jsx */ 66000);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function Panel({
  title,
  description,
  badge,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreInspectorPanel, {
    title: title,
    description: description,
    badge: badge,
    children: children
  });
}
function ControlGroup({
  label,
  helper,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreControlGroup, {
    label: label,
    helper: helper,
    children: children
  });
}
function ToggleRow({
  checked,
  description,
  icon,
  label,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreSettingRow, {
    icon: icon,
    label: label,
    description: description,
    control: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreSwitch, {
      checked: checked,
      ariaLabel: label,
      onChange: onChange
    })
  });
}
function UnitInput({
  ariaLabel,
  value,
  onChange,
  prefix,
  suffix,
  type = 'text',
  placeholder,
  min,
  max
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreUnitField, {
    ariaLabel: ariaLabel,
    value: value,
    onChange: onChange,
    prefix: prefix,
    suffix: suffix,
    type: type,
    placeholder: placeholder,
    min: min,
    max: max
  });
}
function StatusPill({
  enabled
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-sidecart-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      "aria-hidden": "true"
    }), enabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Enabled', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Disabled', 'cartlane')]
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
/* harmony export */   POSITION_OPTIONS: () => (/* binding */ POSITION_OPTIONS),
/* harmony export */   PREVIEW_ACCENTS: () => (/* binding */ PREVIEW_ACCENTS),
/* harmony export */   PREVIEW_LAYOUTS: () => (/* binding */ PREVIEW_LAYOUTS),
/* harmony export */   PREVIEW_RADIUS: () => (/* binding */ PREVIEW_RADIUS),
/* harmony export */   PREVIEW_THEMES: () => (/* binding */ PREVIEW_THEMES),
/* harmony export */   STOREFRONT_TOGGLES: () => (/* binding */ STOREFRONT_TOGGLES),
/* harmony export */   VISIBILITY_OPTIONS: () => (/* binding */ VISIBILITY_OPTIONS),
/* harmony export */   WIDTH_OPTIONS: () => (/* binding */ WIDTH_OPTIONS)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 58945);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 78156);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 33044);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 18060);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 67720);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 93224);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 12709);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 42631);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lucide-react */ 93277);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! lucide-react */ 32047);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! lucide-react */ 9294);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! lucide-react */ 23189);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! lucide-react */ 10098);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! lucide-react */ 91293);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! lucide-react */ 25634);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! lucide-react */ 42535);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! lucide-react */ 73815);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! lucide-react */ 57596);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);


const PREVIEW_THEMES = [{
  value: 'light',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Light", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Clean surface.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_16__["default"]
}, {
  value: 'graphite',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Graphite", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Dark surface.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"]
}];
const PREVIEW_LAYOUTS = [{
  value: 'premium',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Premium", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Cards, reward bar, and checkout dock.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
}, {
  value: 'minimal',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Minimal", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Flatter rows with less elevation.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]
}, {
  value: 'compact',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Compact", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Denser rows for larger carts.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"]
}];
const PREVIEW_RADIUS = [{
  value: 'soft',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Soft", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_13__["default"]
}, {
  value: 'balanced',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Balanced", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_12__["default"]
}, {
  value: 'expressive',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Expressive", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_14__["default"]
}];
const PREVIEW_ACCENTS = [{
  value: 'emerald',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Emerald", "cartlane"),
  className: 'is-emerald'
}, {
  value: 'black',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Black", "cartlane"),
  className: 'is-black'
}, {
  value: 'sky',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Sky", "cartlane"),
  className: 'is-sky'
}];
const VISIBILITY_OPTIONS = [{
  value: 'store_pages',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Store pages", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Shop, product, and archive pages.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_15__["default"]
}, {
  value: 'all_public',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("All pages", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Landing pages, posts, and public pages.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"]
}];
const AUTO_OPEN_OPTIONS = [{
  value: 'smart',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Smart open", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("First add opens; later adds respect close.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"]
}, {
  value: 'always',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Always open", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Open after every add-to-cart.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"]
}, {
  value: 'manual',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Manual only", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Never interrupt shoppers after add-to-cart.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"]
}];
const POSITION_OPTIONS = [{
  value: 'right',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Right side", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Standard drawer entry.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"]
}, {
  value: 'left',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Left side", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Mirror the drawer.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"]
}];
const WIDTH_OPTIONS = [{
  value: 'narrow',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Narrow", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("380px drawer.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"]
}, {
  value: 'standard',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Standard", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("430px drawer.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]
}, {
  value: 'wide',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Wide", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("500px drawer.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"]
}];
const STOREFRONT_TOGGLES = [{
  key: 'cartlane_side_cart_show_reward',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Shipping reward", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Show free-shipping progress when a goal is set.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_18__["default"]
}, {
  key: 'cartlane_side_cart_show_coupon',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Coupon row", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Let shoppers open the coupon field inside the drawer.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_17__["default"]
}, {
  key: 'cartlane_side_cart_show_view_cart',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("View cart link", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_19__.__)("Keep the secondary cart-page link under checkout.", "cartlane"),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_11__["default"]
}];
const DEFAULT_PRESETS = {
  cartlane_side_cart_layout: 'premium',
  cartlane_side_cart_theme: 'light',
  cartlane_side_cart_radius: 'balanced',
  cartlane_side_cart_accent: 'emerald',
  cartlane_side_cart_open_mode: 'always',
  cartlane_side_cart_visibility: 'store_pages',
  cartlane_side_cart_position: 'right',
  cartlane_side_cart_width: 'standard',
  cartlane_side_cart_show_reward: 'yes',
  cartlane_side_cart_show_coupon: 'yes',
  cartlane_side_cart_show_view_cart: 'yes'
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
  const openMode = ['smart', 'always', 'manual'].includes(settings.cartlane_side_cart_open_mode) ? settings.cartlane_side_cart_open_mode : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_open_mode;
  const visibility = _config_js__WEBPACK_IMPORTED_MODULE_1__.VISIBILITY_OPTIONS.some(item => item.value === settings.cartlane_side_cart_visibility) ? settings.cartlane_side_cart_visibility : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_visibility;
  const position = _config_js__WEBPACK_IMPORTED_MODULE_1__.POSITION_OPTIONS.some(item => item.value === settings.cartlane_side_cart_position) ? settings.cartlane_side_cart_position : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_position;
  const width = _config_js__WEBPACK_IMPORTED_MODULE_1__.WIDTH_OPTIONS.some(item => item.value === settings.cartlane_side_cart_width) ? settings.cartlane_side_cart_width : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PRESETS.cartlane_side_cart_width;
  return {
    ...settings,
    cartlane_side_cart_layout: layout,
    cartlane_side_cart_theme: theme,
    cartlane_side_cart_radius: radius,
    cartlane_side_cart_accent: accent,
    cartlane_side_cart_open_mode: openMode,
    cartlane_side_cart_visibility: visibility,
    cartlane_side_cart_position: position,
    cartlane_side_cart_width: width,
    cartlane_side_cart_show_reward: settings.cartlane_side_cart_show_reward === 'no' ? 'no' : 'yes',
    cartlane_side_cart_show_coupon: settings.cartlane_side_cart_show_coupon === 'no' ? 'no' : 'yes',
    cartlane_side_cart_show_view_cart: settings.cartlane_side_cart_show_view_cart === 'no' ? 'no' : 'yes'
  };
}
function getSideCartPreviewClassName({
  accent,
  layout,
  position,
  radius,
  theme,
  width
}) {
  return (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-sidecart-preview__drawer', `is-${theme}`, `is-layout-${layout}`, `is-width-${width}`, `is-position-${position}`, `is-${radius}`, _config_js__WEBPACK_IMPORTED_MODULE_1__.PREVIEW_ACCENTS.find(item => item.value === accent)?.className || 'is-emerald');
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