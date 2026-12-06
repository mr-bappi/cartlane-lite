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
/* harmony import */ var _app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../app/adminActions.jsx */ 64768);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../lib/proAccess.js */ 289);
/* harmony import */ var _checkout_CheckoutFieldsPanel_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./checkout/CheckoutFieldsPanel.jsx */ 82817);
/* harmony import */ var _checkout_CheckoutPanels_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./checkout/CheckoutPanels.jsx */ 73137);
/* harmony import */ var _checkout_CheckoutPreview_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./checkout/CheckoutPreview.jsx */ 77246);
/* harmony import */ var _checkout_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./checkout/CheckoutShared.jsx */ 73571);
/* harmony import */ var _store_experience_StoreExperienceShell_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./store-experience/StoreExperienceShell.jsx */ 54347);
/* harmony import */ var _checkout_utils_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./checkout/utils.js */ 39083);
/* harmony import */ var _css_routes_checkout_css__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../css/routes/checkout.css */ 46480);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! react/jsx-runtime */ 74848);














function CheckoutEditor() {
  const {
    registerSaveHandler,
    setDirtyState
  } = (0,_app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_4__.useAdminPageActions)();
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [settings, setSettings] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [original, setOriginal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [activeSection, setActiveSection] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('setup');
  const [previewViewport, setPreviewViewport] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('desktop');
  const [previewState, setPreviewState] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('default');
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
    const normalized = (0,_checkout_utils_js__WEBPACK_IMPORTED_MODULE_13__.normalizeCheckoutSettings)(settingsData);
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
  } = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_7__.useProAccess)('checkout');
  if (isLoading || !settings) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
      className: "cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_store_experience_StoreExperienceShell_jsx__WEBPACK_IMPORTED_MODULE_12__.StoreExperienceLoading, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout', 'cartlane')
      })
    });
  }
  const countdownMinutes = Number.parseInt(settings.cartlane_checkout_countdown_mins, 10) || 15;
  const stockThreshold = Number.parseInt(settings.cartlane_checkout_stock_threshold, 10) || 5;
  const checkoutColorPreset = (0,_checkout_utils_js__WEBPACK_IMPORTED_MODULE_13__.getCheckoutColorPreset)(settings, isPro);
  const checkoutPreviewClassName = (0,_checkout_utils_js__WEBPACK_IMPORTED_MODULE_13__.getCheckoutPreviewClassName)(checkoutColorPreset);
  const optimized = settings.cartlane_checkout_optimized === 'yes';
  const countdownEnabled = settings.cartlane_checkout_countdown === 'yes';
  const trustBadgesEnabled = settings.cartlane_checkout_trust_badges === 'yes';
  const multistepEnabled = settings.cartlane_checkout_multistep === 'yes';
  const stockScarcityEnabled = settings.cartlane_checkout_stock_scarcity !== 'no';
  const visibleFields = (0,_checkout_CheckoutFieldsPanel_jsx__WEBPACK_IMPORTED_MODULE_8__.getVisibleCheckoutFields)(settings.cartlane_field_settings);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-checkout-page",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(_store_experience_StoreExperienceShell_jsx__WEBPACK_IMPORTED_MODULE_12__.StoreExperienceShell, {
      ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout store experience editor', 'cartlane'),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout', 'cartlane'),
      status: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_checkout_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_11__.StatusPill, {
        enabled: optimized,
        compact: true
      }),
      tabs: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_checkout_CheckoutPanels_jsx__WEBPACK_IMPORTED_MODULE_9__.CheckoutEditorTabs, {
        activeSection: activeSection,
        onChange: setActiveSection
      }),
      previewState: previewState,
      previewStateOptions: [{
        value: 'default',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Default checkout', 'cartlane')
      }, {
        value: 'validation',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Validation', 'cartlane')
      }, {
        value: 'offer',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout offer', 'cartlane')
      }, {
        value: 'low-stock',
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Low stock', 'cartlane')
      }],
      onPreviewStateChange: setPreviewState,
      previewViewport: previewViewport,
      onPreviewViewportChange: setPreviewViewport,
      previewTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Checkout storefront', 'cartlane'),
      preview: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_checkout_CheckoutPreview_jsx__WEBPACK_IMPORTED_MODULE_10__.CheckoutPreview, {
        checkoutPreviewClassName: checkoutPreviewClassName,
        countdownEnabled: countdownEnabled,
        countdownMinutes: countdownMinutes,
        multistepEnabled: multistepEnabled,
        optimized: optimized,
        previewState: previewState,
        selectedTrustItems: settings.cartlane_checkout_trust_items,
        stockScarcityEnabled: stockScarcityEnabled,
        stockThreshold: stockThreshold,
        trustBadgesEnabled: trustBadgesEnabled,
        visibleFields: visibleFields
      }),
      children: ['setup' === activeSection && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
        id: "cartlane-checkout-panel-setup",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_checkout_CheckoutPanels_jsx__WEBPACK_IMPORTED_MODULE_9__.CheckoutSetupSection, {
          checkoutColorPreset: checkoutColorPreset,
          isPro: isPro,
          multistepEnabled: multistepEnabled,
          optimized: optimized,
          setSetting: set
        })
      }), 'fields' === activeSection && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
        id: "cartlane-checkout-panel-fields",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_checkout_CheckoutFieldsPanel_jsx__WEBPACK_IMPORTED_MODULE_8__.CheckoutFieldsPanel, {
          fieldSettings: settings.cartlane_field_settings,
          onChange: value => set('cartlane_field_settings', value)
        })
      }), 'signals' === activeSection && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
        id: "cartlane-checkout-panel-signals",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_checkout_CheckoutPanels_jsx__WEBPACK_IMPORTED_MODULE_9__.CheckoutSignalsSection, {
          countdownEnabled: countdownEnabled,
          countdownMinutes: countdownMinutes,
          selectedTrustItems: settings.cartlane_checkout_trust_items,
          setSetting: set,
          onPreviewStateChange: setPreviewState,
          stockScarcityEnabled: stockScarcityEnabled,
          stockThreshold: stockThreshold,
          trustBadgesEnabled: trustBadgesEnabled
        })
      })]
    })
  });
}

/***/ },

/***/ 82817
/*!************************************************************!*\
  !*** ./src/js/components/checkout/CheckoutFieldsPanel.jsx ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutFieldsPanel: () => (/* binding */ CheckoutFieldsPanel),
/* harmony export */   getVisibleCheckoutFields: () => (/* binding */ getVisibleCheckoutFields),
/* harmony export */   normalizeFieldSettings: () => (/* binding */ normalizeFieldSettings)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 74075);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 16749);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 19250);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 65262);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 52543);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./CheckoutShared.jsx */ 73571);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







const CHECKOUT_FIELDS = [{
  key: 'billing_first_name',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('First name', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Contact', 'cartlane'),
  required: true,
  priority: 10
}, {
  key: 'billing_last_name',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Last name', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Contact', 'cartlane'),
  required: true,
  priority: 20
}, {
  key: 'billing_email',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Email address', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Contact', 'cartlane'),
  required: true,
  priority: 30
}, {
  key: 'billing_phone',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Phone', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Contact', 'cartlane'),
  required: false,
  priority: 40
}, {
  key: 'billing_company',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Company', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Address', 'cartlane'),
  required: false,
  priority: 50
}, {
  key: 'billing_country',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Country / region', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Address', 'cartlane'),
  required: true,
  priority: 60
}, {
  key: 'billing_address_1',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Street address', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Address', 'cartlane'),
  required: true,
  priority: 70
}, {
  key: 'billing_address_2',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Apartment, suite, etc.', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Address', 'cartlane'),
  required: false,
  priority: 80
}, {
  key: 'billing_city',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Town / city', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Address', 'cartlane'),
  required: true,
  priority: 90
}, {
  key: 'billing_state',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('State / county', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Address', 'cartlane'),
  required: true,
  priority: 100
}, {
  key: 'billing_postcode',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Postcode / ZIP', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Address', 'cartlane'),
  required: true,
  priority: 110
}, {
  key: 'order_order_comments',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Order notes', 'cartlane'),
  group: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Order', 'cartlane'),
  required: false,
  priority: 120
}];
function CheckoutFieldsPanel({
  fieldSettings,
  onChange
}) {
  const [expandedField, setExpandedField] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const normalized = normalizeFieldSettings(fieldSettings);
  const orderedFields = [...CHECKOUT_FIELDS].sort((left, right) => getPriority(normalized, left) - getPriority(normalized, right));
  const updateSection = (section, fieldKey, value) => {
    const next = normalizeFieldSettings(normalized);
    next[section] = {
      ...(next[section] || {})
    };
    if (value === undefined || value === null || value === '') {
      delete next[section][fieldKey];
    } else {
      next[section][fieldKey] = value;
    }
    if (Object.keys(next[section]).length === 0) {
      delete next[section];
    }
    onChange(next);
  };
  const moveField = (fieldKey, direction) => {
    const index = orderedFields.findIndex(field => field.key === fieldKey);
    const swapIndex = index + direction;
    if (index < 0 || swapIndex < 0 || swapIndex >= orderedFields.length) return;
    const current = orderedFields[index];
    const swap = orderedFields[swapIndex];
    const next = normalizeFieldSettings(normalized);
    next.priority = {
      ...(next.priority || {})
    };
    const currentPriority = getPriority(next, current);
    const swapPriority = getPriority(next, swap);
    next.priority[current.key] = swapPriority;
    next.priority[swap.key] = currentPriority;
    onChange(next);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_10__.CheckoutPanel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Fields', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Choose the fields shoppers complete.', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
      className: "cartlane-checkout-fields",
      role: "list",
      children: orderedFields.map((field, index) => {
        const hidden = Boolean(normalized.hidden?.[field.key]);
        const required = normalized.required?.[field.key] ?? field.required;
        const customLabel = normalized.labels?.[field.key] || '';
        const label = customLabel || field.label;
        const expanded = expandedField === field.key;
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_9__.cn)('cartlane-checkout-field-row', hidden && 'is-hidden'),
          role: "listitem",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
            className: "cartlane-checkout-field-row__main",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
              className: "cartlane-checkout-field-row__copy",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("strong", {
                children: label
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
              className: "cartlane-checkout-field-row__actions",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("button", {
                type: "button",
                className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_9__.cn)('cartlane-checkout-field-row__icon-button', required && 'is-active'),
                "aria-label": required ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Make %s optional', 'cartlane'), label) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Make %s required', 'cartlane'), label),
                "aria-pressed": required,
                onClick: () => updateSection('required', field.key, !required),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("button", {
                type: "button",
                className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_9__.cn)('cartlane-checkout-field-row__icon-button', !hidden && 'is-active'),
                "aria-label": hidden ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Show %s', 'cartlane'), label) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Hide %s', 'cartlane'), label),
                "aria-pressed": !hidden,
                onClick: () => updateSection('hidden', field.key, !hidden),
                children: hidden ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("button", {
                type: "button",
                className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_9__.cn)('cartlane-checkout-field-row__icon-button', expanded && 'is-active'),
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Edit %s label', 'cartlane'), label),
                "aria-expanded": expanded,
                onClick: () => setExpandedField(expanded ? null : field.key),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                })
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
            className: "cartlane-checkout-field-row__order",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("button", {
              type: "button",
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Move %s up', 'cartlane'), label),
              disabled: index === 0,
              onClick: () => moveField(field.key, -1),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
                className: "h-3.5 w-3.5",
                "aria-hidden": "true"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("button", {
              type: "button",
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Move %s down', 'cartlane'), label),
              disabled: index === orderedFields.length - 1,
              onClick: () => moveField(field.key, 1),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
                className: "h-3.5 w-3.5",
                "aria-hidden": "true"
              })
            })]
          }), expanded ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
            className: "cartlane-checkout-field-row__editor",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Input, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Custom label', 'cartlane'),
              value: customLabel,
              placeholder: field.label,
              maxLength: 120,
              onChange: value => updateSection('labels', field.key, value.trim() ? value : undefined),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Leave blank to use the WooCommerce field label.', 'cartlane')
            })
          }) : null]
        }, field.key);
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("p", {
      className: "cartlane-checkout-fields__note cartlane-type-meta-xs",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Classic WooCommerce checkout only.', 'cartlane')
    })]
  });
}
function normalizeFieldSettings(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return {
    ...(source.hidden ? {
      hidden: {
        ...source.hidden
      }
    } : {}),
    ...(source.required ? {
      required: {
        ...source.required
      }
    } : {}),
    ...(source.labels ? {
      labels: {
        ...source.labels
      }
    } : {}),
    ...(source.priority ? {
      priority: {
        ...source.priority
      }
    } : {})
  };
}
function getVisibleCheckoutFields(fieldSettings) {
  const normalized = normalizeFieldSettings(fieldSettings);
  return [...CHECKOUT_FIELDS].sort((left, right) => getPriority(normalized, left) - getPriority(normalized, right)).filter(field => !normalized.hidden?.[field.key]).map(field => ({
    ...field,
    label: normalized.labels?.[field.key] || field.label,
    required: normalized.required?.[field.key] ?? field.required
  }));
}
function getPriority(fieldSettings, field) {
  const value = Number(fieldSettings.priority?.[field.key]);
  return Number.isFinite(value) ? value : field.priority;
}

/***/ },

/***/ 73137
/*!*******************************************************!*\
  !*** ./src/js/components/checkout/CheckoutPanels.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutEditorTabs: () => (/* binding */ CheckoutEditorTabs),
/* harmony export */   CheckoutFlowSection: () => (/* binding */ CheckoutFlowSection),
/* harmony export */   CheckoutModulesPanel: () => (/* binding */ CheckoutModulesPanel),
/* harmony export */   CheckoutSetupSection: () => (/* binding */ CheckoutSetupSection),
/* harmony export */   CheckoutSignalsSection: () => (/* binding */ CheckoutSignalsSection),
/* harmony export */   CheckoutStylePanel: () => (/* binding */ CheckoutStylePanel)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 33044);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 93979);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 68852);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 93614);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 73138);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 55832);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lucide-react */ 47348);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! lucide-react */ 80692);
/* harmony import */ var _app_routes_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../app/routes.js */ 99424);
/* harmony import */ var _upgrade_context_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../upgrade/context.js */ 31929);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./config.js */ 65362);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../store-experience/StoreInspectorControls.jsx */ 66000);
/* harmony import */ var _CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./CheckoutShared.jsx */ 73571);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! react/jsx-runtime */ 74848);











const CHECKOUT_EDITOR_TABS = [{
  value: 'setup',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Setup', 'cartlane')
}, {
  value: 'fields',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Fields', 'cartlane')
}, {
  value: 'signals',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Signals', 'cartlane')
}];
function CheckoutEditorTabs({
  activeSection,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_17__.SegmentedControl, {
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Checkout editor sections', 'cartlane'),
    className: "cartlane-checkout-tabs",
    onChange: onChange,
    options: CHECKOUT_EDITOR_TABS,
    size: "sm",
    value: activeSection,
    variant: "nav"
  });
}
function CheckoutSetupSection({
  checkoutColorPreset,
  isPro,
  multistepEnabled,
  optimized,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.CheckoutPanel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Setup', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Control checkout behavior and appearance.', 'cartlane'),
    badge: checkoutColorPreset.label,
    badgeClassName: checkoutColorPreset.className,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Experience', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.ToggleRow, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Checkout optimization', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Enable CartLane checkout enhancements.', 'cartlane'),
        checked: optimized,
        onChange: value => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.ToggleRow, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Step preview', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Show contact, shipping, and payment stages.', 'cartlane'),
        checked: multistepEnabled,
        onChange: value => setSetting('cartlane_checkout_multistep', value ? 'yes' : 'no')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(CheckoutAccentControls, {
      checkoutColorPreset: checkoutColorPreset,
      isPro: isPro,
      setSetting: setSetting
    })]
  });
}
function CheckoutFlowSection({
  multistepEnabled,
  optimized,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.CheckoutPanel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Flow', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Keep the checkout path focused and guided.', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.ToggleRow, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Checkout optimization', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Enable CartLane checkout enhancements.', 'cartlane'),
      checked: optimized,
      onChange: value => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.ToggleRow, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Step preview', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Show contact, shipping, and payment stages.', 'cartlane'),
      checked: multistepEnabled,
      onChange: value => setSetting('cartlane_checkout_multistep', value ? 'yes' : 'no')
    })]
  });
}
function CheckoutSignalsSection({
  countdownEnabled,
  countdownMinutes,
  selectedTrustItems,
  setSetting,
  onPreviewStateChange,
  stockScarcityEnabled,
  stockThreshold,
  trustBadgesEnabled
}) {
  const trustIcons = {
    secure: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"],
    ssl: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"],
    payment: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
    returns: lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"]
  };
  const selected = Array.isArray(selectedTrustItems) ? selectedTrustItems : [];
  const trustOptions = _config_js__WEBPACK_IMPORTED_MODULE_16__.CHECKOUT_TRUST_ITEMS.map(item => ({
    ...item,
    icon: trustIcons[item.value] || lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"]
  }));
  const setTrustItem = (value, enabled) => {
    const next = enabled ? Array.from(new Set([...selected, value])) : selected.filter(item => item !== value);
    setSetting('cartlane_checkout_trust_items', next);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.CheckoutPanel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Signals', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Use only truthful reassurance, urgency, and inventory cues.', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.ToggleRow, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Trust signals', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Show selected reassurance cues near order submission.', 'cartlane'),
      checked: trustBadgesEnabled,
      onChange: value => setSetting('cartlane_checkout_trust_badges', value ? 'yes' : 'no')
    }), trustBadgesEnabled ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreControlGroup, {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Trust items', 'cartlane'),
      helper: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Select only claims your store can support.', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreMultiChoiceGroup, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Checkout trust items', 'cartlane'),
        values: selected,
        options: trustOptions,
        onChange: setTrustItem
      })
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreSettingRow, {
      className: "cartlane-checkout-signal-row",
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_11__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Countdown timer', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Use a restrained reminder tied to a real deadline.', 'cartlane'),
      control: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreSwitch, {
        checked: countdownEnabled,
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Countdown timer', 'cartlane'),
        onChange: value => setSetting('cartlane_checkout_countdown', value ? 'yes' : 'no')
      }),
      children: countdownEnabled ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
        className: "cartlane-checkout-inline-control",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
          className: "cartlane-checkout-inline-control__label cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Duration', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.UnitField, {
          value: countdownMinutes,
          suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('minutes', 'cartlane'),
          min: "1",
          max: "180",
          ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Timer duration', 'cartlane'),
          onChange: value => setSetting('cartlane_checkout_countdown_mins', Number.parseInt(value, 10) || 15)
        })]
      }) : null
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreSettingRow, {
      className: "cartlane-checkout-signal-row",
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"],
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Low-stock cue', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Show only when WooCommerce tracks a genuinely low quantity.', 'cartlane'),
      control: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreSwitch, {
        checked: stockScarcityEnabled,
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Low-stock cue', 'cartlane'),
        onChange: value => {
          setSetting('cartlane_checkout_stock_scarcity', value ? 'yes' : 'no');
          if (value) onPreviewStateChange?.('low-stock');
        }
      }),
      children: stockScarcityEnabled ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
        className: "cartlane-checkout-inline-control",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
          className: "cartlane-checkout-inline-control__label cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Threshold', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.UnitField, {
          value: stockThreshold,
          suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('items', 'cartlane'),
          min: "1",
          max: "50",
          ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Low-stock threshold', 'cartlane'),
          onChange: value => {
            setSetting('cartlane_checkout_stock_threshold', Math.min(50, Math.max(1, Number.parseInt(value, 10) || 5)));
            onPreviewStateChange?.('low-stock');
          }
        })]
      }) : null
    })]
  });
}
function CheckoutModulesPanel({
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  optimized,
  selectedTrustItems = [],
  setSetting,
  stockScarcityEnabled = true,
  stockThreshold = 5,
  trustBadgesEnabled
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(CheckoutFlowSection, {
      multistepEnabled: multistepEnabled,
      optimized: optimized,
      setSetting: setSetting
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(CheckoutSignalsSection, {
      countdownEnabled: countdownEnabled,
      countdownMinutes: countdownMinutes,
      selectedTrustItems: selectedTrustItems,
      setSetting: setSetting,
      stockScarcityEnabled: stockScarcityEnabled,
      stockThreshold: stockThreshold,
      trustBadgesEnabled: trustBadgesEnabled
    })]
  });
}
function CheckoutStylePanel({
  checkoutColorPreset,
  isPro,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_CheckoutShared_jsx__WEBPACK_IMPORTED_MODULE_19__.CheckoutPanel, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Style', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Choose the accent used by checkout cues and actions.', 'cartlane'),
    badge: checkoutColorPreset.label,
    badgeClassName: checkoutColorPreset.className,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(CheckoutAccentControls, {
      checkoutColorPreset: checkoutColorPreset,
      isPro: isPro,
      setSetting: setSetting
    })
  });
}
function CheckoutAccentControls({
  checkoutColorPreset,
  isPro,
  setSetting
}) {
  const [lockedPreset, setLockedPreset] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const proHintRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!lockedPreset) {
      return undefined;
    }
    const handlePointerDown = event => {
      if (proHintRef.current?.contains(event.target)) {
        return;
      }
      if (event.target.closest?.('.cartlane-checkout-preset.is-locked')) {
        return;
      }
      setLockedPreset(null);
    };
    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setLockedPreset(null);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [lockedPreset]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_18__.StoreControlGroup, {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Accent preset', 'cartlane'),
    icon: lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"],
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
      className: "cartlane-checkout-preset-grid",
      children: _config_js__WEBPACK_IMPORTED_MODULE_16__.CHECKOUT_COLOR_PRESETS.map(preset => {
        const selected = checkoutColorPreset.value === preset.value;
        const locked = Boolean(preset.pro && !isPro);
        let statusIndicator = null;
        if (locked) {
          statusIndicator = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("span", {
            className: "cartlane-checkout-preset__lock cartlane-type-label",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
              className: "h-3 w-3",
              "aria-hidden": "true"
            }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Pro', 'cartlane')]
          });
        } else if (selected) {
          statusIndicator = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "cartlane-checkout-preset__check h-4 w-4",
            "aria-hidden": "true"
          });
        }
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("button", {
          type: "button",
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_15__.cn)('cartlane-checkout-preset', preset.className, selected && 'is-active', locked && 'is-locked'),
          "aria-label": locked ? `${preset.label}. ${preset.description} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Pro preset', 'cartlane')}` : `${preset.label}. ${preset.description}`,
          "aria-pressed": selected,
          "aria-describedby": locked && lockedPreset?.value === preset.value ? 'cartlane-checkout-pro-preset-hint' : undefined,
          onClick: () => {
            if (locked) {
              setLockedPreset(preset);
              return;
            }
            setLockedPreset(null);
            setSetting('cartlane_checkout_color_preset', preset.value);
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
            className: "cartlane-checkout-preset__swatch",
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
            className: "cartlane-checkout-preset__copy",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
              className: "cartlane-checkout-preset__label cartlane-type-button",
              children: preset.label
            })
          }), statusIndicator]
        }, preset.value);
      })
    }), lockedPreset ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
      id: "cartlane-checkout-pro-preset-hint",
      ref: proHintRef,
      className: "cartlane-checkout-pro-hint",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
        className: "cartlane-checkout-pro-hint__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
          className: "h-3 w-3"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
        className: "cartlane-checkout-pro-hint__message",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('%s is available in CartLane Pro.', 'cartlane'), lockedPreset.label)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("button", {
        type: "button",
        className: "cartlane-checkout-pro-hint__action cartlane-type-button",
        onClick: () => (0,_app_routes_js__WEBPACK_IMPORTED_MODULE_12__.setWindowAppRoute)((0,_upgrade_context_js__WEBPACK_IMPORTED_MODULE_13__.buildUpgradePath)('checkout', '/checkout')),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('View Pro', 'cartlane')
      })]
    }) : null]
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 68852);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 73138);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 60257);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 33016);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 86090);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 51750);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 30363);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 80692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./config.js */ 65362);
/* harmony import */ var _UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../UI/PreviewDeviceFrame.jsx */ 83239);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






const TRUST_PREVIEW_ICONS = {
  secure: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
  ssl: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
  payment: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"],
  returns: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
};
const TRUST_PREVIEW_LABELS = {
  secure: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Secure Checkout', 'cartlane'),
  ssl: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('SSL Encrypted', 'cartlane'),
  payment: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Protected Payment', 'cartlane'),
  returns: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Returns Policy', 'cartlane')
};
function CheckoutPreview({
  checkoutPreviewClassName,
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  optimized = true,
  previewState = 'default',
  selectedTrustItems = [],
  stockScarcityEnabled,
  stockThreshold = 5,
  trustBadgesEnabled,
  visibleFields = []
}) {
  const showValidation = previewState === 'validation';
  const enhancementsEnabled = optimized !== false;
  const showOffer = previewState === 'offer';
  const showLowStock = enhancementsEnabled && previewState === 'low-stock' && stockScarcityEnabled;
  const trustItems = _config_js__WEBPACK_IMPORTED_MODULE_11__.CHECKOUT_TRUST_ITEMS.filter(item => selectedTrustItems.includes(item.value));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_UI_PreviewDeviceFrame_jsx__WEBPACK_IMPORTED_MODULE_12__.PreviewDeviceFrame, {
    className: "cartlane-checkout-preview-wrap",
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Checkout live preview', 'cartlane'),
    baseLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Live', 'cartlane'),
    label: null,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-checkout-storefront-preview",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(CheckoutStorefrontBackdrop, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_10__.cn)(checkoutPreviewClassName, !enhancementsEnabled && 'is-optimization-off'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
          className: "cartlane-checkout-preview__topbar",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("span", {
            className: "cartlane-checkout-preview__brand",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Checkout', 'cartlane')]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
            className: "cartlane-checkout-preview__total cartlane-type-number",
            children: "$62.00"
          })]
        }), enhancementsEnabled ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
          className: "cartlane-checkout-preview__steps",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(StepPreview, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Contact', 'cartlane'),
            index: 1,
            active: true
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(StepPreview, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Ship', 'cartlane'),
            index: 2,
            active: multistepEnabled
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(StepPreview, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Pay', 'cartlane'),
            index: 3,
            active: multistepEnabled
          })]
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
          className: "cartlane-checkout-preview__body",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("div", {
            className: "cartlane-checkout-preview__form",
            children: (enhancementsEnabled && visibleFields.length ? visibleFields.slice(0, 5) : fallbackFields()).map((field, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
              className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_10__.cn)('cartlane-checkout-preview__field', showValidation && index === 1 && 'has-error'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("span", {
                className: "cartlane-checkout-preview__field-label",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
                  children: field.label
                }), field.required ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
                  "aria-hidden": "true",
                  children: "*"
                }) : null]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
                className: "cartlane-checkout-preview__field-control",
                "aria-hidden": "true"
              }), showValidation && index === 1 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("small", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('This field is required.', 'cartlane')
              }) : null]
            }, field.key || field.label))
          }), enhancementsEnabled && countdownEnabled ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            className: "cartlane-checkout-preview__timer",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], {
              className: "h-3.5 w-3.5",
              "aria-hidden": "true"
            }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Complete order in', 'cartlane'), " ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
              className: "cartlane-type-number",
              children: countdownMinutes
            }), " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('minutes', 'cartlane')]
          }) : null, enhancementsEnabled && trustBadgesEnabled && trustItems.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("div", {
            className: "cartlane-checkout-preview__trust-badges",
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Checkout trust signals preview', 'cartlane'),
            children: trustItems.map(item => {
              const TrustIcon = TRUST_PREVIEW_ICONS[item.value] || lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"];
              return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("span", {
                className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_10__.cn)('cartlane-checkout-preview__trust-badge', `is-${item.value}`),
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(TrustIcon, {
                  className: "h-3.5 w-3.5",
                  "aria-hidden": "true"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
                  children: TRUST_PREVIEW_LABELS[item.value] || item.label
                })]
              }, item.value);
            })
          }) : null, showLowStock ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            className: "cartlane-checkout-preview__stock",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
              className: "h-3.5 w-3.5",
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("span", {
              children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Basketball jacket', 'cartlane'), " \xB7 ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Only', 'cartlane'), " ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
                className: "cartlane-type-number",
                children: Math.min(3, stockThreshold)
              }), " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('left', 'cartlane')]
            })]
          }) : null, showOffer ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
            className: "cartlane-checkout-preview__offer",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
              className: "cartlane-checkout-preview__offer-head",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Offer', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
                className: "cartlane-type-number",
                children: "$22.00"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("p", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('One-Time Checkout Offer', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("small", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Checkout offers remain managed in Order Bumps.', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("button", {
              type: "button",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
              }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Add to my order', 'cartlane')]
            })]
          }) : null]
        })]
      })]
    })
  });
}
function CheckoutStorefrontBackdrop() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
    className: "cartlane-checkout-storefront-preview__summary",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-checkout-storefront-preview__summary-head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
        className: "h-4 w-4"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {})]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-checkout-storefront-preview__summary-item",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("i", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {})]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-checkout-storefront-preview__summary-item",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("i", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {})]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      className: "cartlane-checkout-storefront-preview__summary-lines",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {})]
    })]
  });
}
function fallbackFields() {
  return [{
    key: 'billing_email',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Email address', 'cartlane'),
    required: true
  }, {
    key: 'billing_first_name',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('First name', 'cartlane'),
    required: true
  }, {
    key: 'billing_address_1',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Street address', 'cartlane'),
    required: true
  }];
}
function StepPreview({
  title,
  index,
  active
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_10__.cn)('cartlane-checkout-preview__step', active && 'is-active'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("span", {
      className: "cartlane-type-number",
      children: index
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("strong", {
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
/* harmony import */ var _store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../store-experience/StoreInspectorControls.jsx */ 66000);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function CheckoutPanel({
  title,
  description,
  badge,
  badgeClassName,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreInspectorPanel, {
    title: title,
    description: description,
    badge: badge,
    badgeClassName: badgeClassName,
    children: children
  });
}
function ControlBlock({
  label,
  icon,
  helper,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreControlGroup, {
    label: label,
    icon: icon,
    helper: helper,
    children: children
  });
}
function ToggleRow({
  icon,
  label,
  description,
  checked,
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
function UnitField({
  value,
  suffix,
  prefix,
  min,
  max,
  ariaLabel,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_store_experience_StoreInspectorControls_jsx__WEBPACK_IMPORTED_MODULE_2__.StoreUnitField, {
    value: value,
    suffix: suffix,
    prefix: prefix,
    min: min,
    max: max,
    ariaLabel: ariaLabel,
    onChange: onChange
  });
}
function StatusPill({
  enabled,
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-checkout-status cartlane-type-label', enabled ? 'is-enabled' : 'is-disabled', compact && 'is-compact'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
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
/* harmony export */   CHECKOUT_TRUST_ITEMS: () => (/* binding */ CHECKOUT_TRUST_ITEMS),
/* harmony export */   DEFAULT_CHECKOUT_TRUST_ITEMS: () => (/* binding */ DEFAULT_CHECKOUT_TRUST_ITEMS),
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
const DEFAULT_CHECKOUT_TRUST_ITEMS = ['secure', 'ssl', 'payment'];
const CHECKOUT_TRUST_ITEMS = [{
  value: 'secure',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Secure checkout', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reassure shoppers that checkout is protected.', 'cartlane')
}, {
  value: 'ssl',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('SSL encrypted', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Show a concise encrypted-connection cue.', 'cartlane')
}, {
  value: 'payment',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Protected payment', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reinforce confidence around payment submission.', 'cartlane')
}, {
  value: 'returns',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Returns policy', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Only enable this when your store has a clear returns policy.', 'cartlane')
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
/* harmony export */   getCheckoutPreviewClassName: () => (/* binding */ getCheckoutPreviewClassName),
/* harmony export */   normalizeCheckoutSettings: () => (/* binding */ normalizeCheckoutSettings)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.js */ 65362);


function normalizeCheckoutSettings(settings = {}) {
  const allowedTrustItems = new Set(_config_js__WEBPACK_IMPORTED_MODULE_1__.CHECKOUT_TRUST_ITEMS.map(item => item.value));
  const savedTrustItems = Array.isArray(settings.cartlane_checkout_trust_items) ? settings.cartlane_checkout_trust_items.filter(item => allowedTrustItems.has(item)) : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_CHECKOUT_TRUST_ITEMS;
  return {
    ...settings,
    cartlane_checkout_stock_scarcity: settings.cartlane_checkout_stock_scarcity === 'no' ? 'no' : 'yes',
    cartlane_checkout_stock_threshold: Math.min(50, Math.max(1, Number.parseInt(settings.cartlane_checkout_stock_threshold, 10) || 5)),
    cartlane_checkout_trust_items: savedTrustItems.length > 0 ? savedTrustItems : _config_js__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_CHECKOUT_TRUST_ITEMS,
    cartlane_field_settings: settings.cartlane_field_settings && typeof settings.cartlane_field_settings === 'object' ? settings.cartlane_field_settings : {}
  };
}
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