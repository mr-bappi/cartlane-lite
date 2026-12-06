"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[617],{

/***/ 11630
/*!************************************************!*\
  !*** ./src/js/components/OrderBumpManager.jsx ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OrderBumpManager)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ 47767);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _order_bumps_OrderBumpsListPage_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./order-bumps/OrderBumpsListPage.jsx */ 24470);
/* harmony import */ var _order_bumps_OrderBumpEditor_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./order-bumps/OrderBumpEditor.jsx */ 32569);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _css_routes_order_bumps_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../css/routes/order-bumps.css */ 22866);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);










function OrderBumpManager() {
  const navigate = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_2__.useNavigate)();
  const location = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_2__.useLocation)();
  const params = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_2__.useParams)();
  const [editing, setEditing] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [toast, setToast] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const routeBumpId = Number.parseInt(params.id || '', 10);
  const hasRouteBump = Number.isFinite(routeBumpId) && routeBumpId > 0;
  const searchParams = new window.URLSearchParams(location.search || '');
  const returnToFunnelId = searchParams.get('from') === 'funnel' ? Number.parseInt(searchParams.get('funnel') || '', 10) : 0;
  const hasFunnelReturn = Number.isFinite(returnToFunnelId) && returnToFunnelId > 0;
  const returnSearch = hasFunnelReturn ? `?from=funnel&funnel=${returnToFunnelId}` : '';
  const {
    data: routeBump,
    isLoading: routeBumpLoading,
    isError: routeBumpError,
    error: routeBumpErrorDetails
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['bump', routeBumpId],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getBump(routeBumpId),
    enabled: hasRouteBump,
    staleTime: 45_000,
    gcTime: 10 * 60_000
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!toast?.message || toast.type === 'error') return undefined;
    const timerId = window.setTimeout(() => {
      setToast(null);
    }, _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.TOAST_AUTO_DISMISS_MS);
    return () => window.clearTimeout(timerId);
  }, [toast?.message, toast?.type]);
  const notify = nextToast => {
    setToast(nextToast);
  };
  const openEditor = bump => {
    setEditing(bump);
    if (bump?.id) {
      navigate(`/order-bumps/${bump.id}${returnSearch}`);
    }
  };
  const closeEditor = () => {
    setEditing(null);
    navigate(`/order-bumps${returnSearch}`);
  };
  const activeBump = hasRouteBump ? routeBump : editing;
  let pageContent;
  if (hasRouteBump && routeBumpLoading) {
    pageContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-order-bumps-loading",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Spinner, {})
      })
    });
  } else if (hasRouteBump && routeBumpError) {
    pageContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Alert, {
        type: "error",
        children: routeBumpErrorDetails?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Order bump failed to load.", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
        type: "button",
        variant: "secondary",
        onClick: closeEditor,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Back to order bumps", "cartlane")
      })]
    });
  } else if (activeBump !== null && activeBump !== undefined) {
    pageContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_order_bumps_OrderBumpEditor_jsx__WEBPACK_IMPORTED_MODULE_6__.OrderBumpEditor, {
      bump: activeBump,
      onBack: closeEditor,
      onNotify: notify
    });
  } else {
    pageContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_order_bumps_OrderBumpsListPage_jsx__WEBPACK_IMPORTED_MODULE_5__.OrderBumpsListPage, {
      onEdit: openEditor,
      onNotify: notify,
      onReturnToFunnel: hasFunnelReturn ? () => navigate(`/funnels/${returnToFunnelId}`) : undefined,
      returnToFunnelId: hasFunnelReturn ? returnToFunnelId : 0
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.ToastStack, {
      toasts: [{
        id: 'order-bumps-action-feedback',
        type: toast?.type || 'info',
        message: toast?.message || '',
        onDismiss: () => setToast(null)
      }]
    }), pageContent]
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

/***/ 32569
/*!***********************************************************!*\
  !*** ./src/js/components/order-bumps/OrderBumpEditor.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderBumpEditor: () => (/* binding */ OrderBumpEditor)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 45503);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 8252);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 17640);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 16749);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 31571);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lucide-react */ 150);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! lucide-react */ 69237);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/useDebouncedValue.js */ 27205);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../lib/proAccess.js */ 289);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./config.js */ 66606);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./utils.js */ 93975);
/* harmony import */ var _OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./OrderBumpsShared.jsx */ 79360);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! react/jsx-runtime */ 74848);













const ORDER_BUMP_EDITOR_TABS = [{
  value: 'setup',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Setup', 'cartlane')
}, {
  value: 'content',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Content', 'cartlane')
}, {
  value: 'advanced',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)('Advanced', 'cartlane')
}];
function OrderBumpEditor({
  bump,
  onBack,
  onNotify
}) {
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQueryClient)();
  const isNew = !bump.id;
  const {
    capabilities
  } = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_16__.useProAccess)('order_bumps');
  const canUseHighlightTemplate = Boolean(capabilities.highlight_template);
  const canUseCountdownTimer = Boolean(capabilities.countdown_timer);
  const canUseCustomDisplayOrder = Boolean(capabilities.custom_display_order);
  const [form, setForm] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    title: bump.title || '',
    product_id: bump.product_id || '',
    condition_type: bump.condition_type || 'all',
    template: (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.getSafeBumpTemplate)(bump.template || 'classic', capabilities),
    status: bump.status !== undefined ? bump.status : 1,
    display_settings: (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.normalizeFreeDisplaySettings)({
      ..._config_js__WEBPACK_IMPORTED_MODULE_17__.DEFAULT_DISPLAY_SETTINGS,
      ...(bump.display_settings || {})
    }, capabilities)
  });
  const [productSearch, setProductSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [productResults, setProductResults] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [productPage, setProductPage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [productHasMore, setProductHasMore] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [productSearchActive, setProductSearchActive] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [productLoading, setProductLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [selectedProduct, setSelectedProduct] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(bump.product_id ? {
    id: bump.product_id,
    name: bump.product_name,
    price_value: bump.product_price_value,
    price_formatted: bump.product_price_formatted,
    image: bump.product_image
  } : null);
  const [productError, setProductError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [activeSection, setActiveSection] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('setup');
  const debouncedProductSearch = (0,_lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_15__.useDebouncedValue)(productSearch.trim(), 260);
  const productSearchRequestRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(0);
  const activeTemplate = (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.getSafeBumpTemplate)(form.template, capabilities);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect)(() => {
    if (typeof window === 'undefined') return undefined;
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.scrollAdminContentToTop)();
    const timers = [window.setTimeout(_utils_js__WEBPACK_IMPORTED_MODULE_18__.scrollAdminContentToTop, 0), window.setTimeout(_utils_js__WEBPACK_IMPORTED_MODULE_18__.scrollAdminContentToTop, 80)];
    window.requestAnimationFrame(() => {
      (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.scrollAdminContentToTop)();
    });
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [bump.id]);
  const {
    mutate: save,
    isPending: saving
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useMutation)({
    mutationFn: () => {
      const payload = (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.normalizeFreeBumpPayload)(form, capabilities);
      return isNew ? _api_index_js__WEBPACK_IMPORTED_MODULE_12__.api.createBump(payload) : _api_index_js__WEBPACK_IMPORTED_MODULE_12__.api.updateBump(bump.id, payload);
    },
    onSuccess() {
      qc.invalidateQueries({
        queryKey: ['bumps']
      });
      onNotify?.({
        type: 'success',
        message: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Order bump saved successfully.", "cartlane")
      });
      onBack();
    },
    onError(err) {
      onNotify?.({
        type: 'error',
        message: err?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Failed to save order bump.", "cartlane")
      });
    }
  });
  const setField = (key, value) => setForm(current => ({
    ...current,
    [key]: value
  }));
  const setDisplay = (key, value) => setForm(current => ({
    ...current,
    display_settings: {
      ...current.display_settings,
      [key]: value
    }
  }));
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const query = debouncedProductSearch;
    if (!productSearchActive || query && query === selectedProduct?.name) {
      productSearchRequestRef.current += 1;
      setProductLoading(false);
      setProductResults([]);
      setProductHasMore(false);
      setProductError('');
      return undefined;
    }
    const requestId = productSearchRequestRef.current + 1;
    productSearchRequestRef.current = requestId;
    let cancelled = false;
    setProductLoading(true);
    _api_index_js__WEBPACK_IMPORTED_MODULE_12__.api.searchProductPage({
      q: query,
      page: productPage
    }).then(response => {
      if (cancelled || productSearchRequestRef.current !== requestId) {
        return;
      }
      setProductResults(current => productPage === 1 ? response.items || [] : Array.from(new Map([...current, ...(response.items || [])].map(product => [product.id, product])).values()));
      setProductHasMore(Boolean(response.hasMore));
      setProductLoading(false);
      setProductError('');
    }).catch(err => {
      if (cancelled || productSearchRequestRef.current !== requestId) {
        return;
      }
      setProductLoading(false);
      setProductError(err?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Failed to search products.", "cartlane"));
    });
    return () => {
      cancelled = true;
    };
  }, [debouncedProductSearch, selectedProduct?.name, productPage, productSearchActive]);
  function selectProduct(product) {
    setSelectedProduct(product);
    setField('product_id', product.id);
    setProductSearch(product.name);
    setProductResults([]);
    setProductHasMore(false);
    setProductSearchActive(false);
    setProductError('');
  }
  const ctaText = form.display_settings.cta_text || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Yes! Add to my order", "cartlane");
  const previewTemplate = activeTemplate;
  const displayOrder = (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.normalizeDisplayOrder)(form.display_settings.display_order);
  const previewBadgeText = form.display_settings.badge_text || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Special Offer", "cartlane");
  const previewHeadline = form.display_settings.headline || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Wait! Special One-Time Offer", "cartlane");
  const previewDescription = form.display_settings.description || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Add this to your order now!", "cartlane");
  const timerMode = form.display_settings.timer_mode || (form.display_settings.timer_enabled ? 'custom' : 'off');
  const timerEnabled = timerMode !== 'off';
  const timerMinutes = Math.max(1, Math.min(120, Number.parseInt(form.display_settings.timer_minutes, 10) || 10));
  const timerExpiryBehavior = form.display_settings.timer_expiry_behavior || 'hide';
  const previewProductName = selectedProduct?.name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Selected product will appear here", "cartlane");
  const previewProductPrice = selectedProduct?.price_formatted ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.toPlainPrice)(selectedProduct.price_formatted) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Choose a product to preview price", "cartlane");
  const previewStyles = {
    classic: {
      wrapper: 'is-classic',
      badge: 'is-classic',
      productImage: 'is-classic',
      cta: 'is-classic'
    },
    highlight: {
      wrapper: 'is-highlight',
      accentBar: true,
      badge: 'is-highlight',
      productImage: 'is-highlight',
      cta: 'is-highlight'
    },
    minimal: {
      wrapper: 'is-minimal',
      badge: 'is-minimal',
      cta: 'is-minimal'
    }
  };
  const previewClasses = previewStyles[previewTemplate] || previewStyles.classic;
  const moveDisplayItem = (key, direction) => {
    const currentIndex = displayOrder.indexOf(key);
    const nextIndex = currentIndex + direction;
    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= displayOrder.length) {
      return;
    }
    const nextOrder = [...displayOrder];
    [nextOrder[currentIndex], nextOrder[nextIndex]] = [nextOrder[nextIndex], nextOrder[currentIndex]];
    setDisplay('display_order', nextOrder);
  };
  const previewContent = {
    headline: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("p", {
      className: "cartlane-order-bumps-preview__headline",
      children: previewHeadline
    }, "headline"),
    product_summary: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("p", {
      className: "cartlane-order-bumps-preview__summary",
      children: [previewProductName, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
        "aria-hidden": "true",
        children: "-"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("strong", {
        className: "cartlane-type-number",
        children: previewProductPrice
      })]
    }, "product_summary"),
    description: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("p", {
      className: "cartlane-order-bumps-preview__description",
      children: previewDescription
    }, "description"),
    timer: timerEnabled ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
      className: "cartlane-order-bumps-preview__timer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], {
        className: "h-3.5 w-3.5",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
        children: timerMode === 'global' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Uses checkout timer", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.sprintf)(/* translators: %d is the number of minutes in the order bump offer timer. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("%d min offer timer", "cartlane"), timerMinutes)
      })]
    }, "timer") : null,
    cta_button: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("button", {
      type: "button",
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_13__.cn)('cartlane-order-bumps-preview__cta cartlane-type-button', previewClasses.cta),
      children: ctaText
    }, "cta_button")
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("header", {
      className: "cartlane-order-bumps-hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("h1", {
          className: "cartlane-order-bumps-title cartlane-type-heading-lg",
          children: isNew ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("New checkout offer.", "cartlane") : form.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Edit checkout offer.", "cartlane")
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
        className: "cartlane-order-bumps-hero-actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.Button, {
          type: "button",
          variant: "secondary",
          size: "lg",
          onClick: onBack,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Back", "cartlane")]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.Button, {
          type: "button",
          size: "lg",
          onClick: save,
          disabled: !form.product_id || saving,
          loading: saving,
          children: [!saving && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), isNew ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Create bump", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Save changes", "cartlane")]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
      className: "cartlane-order-bumps-editor-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
        className: "cartlane-order-bumps-editor-main",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.SegmentedControl, {
          ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Order bump editor sections", "cartlane"),
          className: "cartlane-order-bumps-editor-tabs",
          onChange: setActiveSection,
          options: ORDER_BUMP_EDITOR_TABS,
          size: "sm",
          value: activeSection
        }), activeSection === 'setup' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("section", {
          className: "cartlane-order-bumps-panel",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.CardHeader, {
            className: "cartlane-order-bumps-panel__header",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Basic settings", "cartlane"),
            action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.StatusBadge, {
              status: form.status ? 'active' : 'inactive',
              size: "sm"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
            className: "cartlane-order-bumps-panel__body",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Bump title", "cartlane"),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("input", {
                className: "cartlane-order-bumps-field cartlane-type-body",
                value: form.title,
                onChange: event => setField('title', event.target.value),
                placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Checkout Upsell - Protein Bar", "cartlane")
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Product", "cartlane"),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                className: "cartlane-order-bumps-product-search",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.SearchField, {
                  size: "lg",
                  value: productSearch,
                  onChange: nextValue => {
                    setProductSearch(nextValue);
                    setProductPage(1);
                    setProductResults([]);
                  },
                  onFocus: () => {
                    setProductSearchActive(true);
                    setProductPage(1);
                  },
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Search products...", "cartlane"),
                  ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Search products", "cartlane"),
                  clearable: true
                }), !!productError && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.Alert, {
                  type: "error",
                  compact: true,
                  onDismiss: () => setProductError(''),
                  children: productError
                }), productSearchActive && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                  className: "cartlane-order-bumps-product-results",
                  "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Product search results", "cartlane"),
                  children: [productResults.map(product => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("button", {
                    type: "button",
                    onClick: () => selectProduct(product),
                    className: "cartlane-order-bumps-product-result",
                    children: [!!product.image && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("img", {
                      src: product.image,
                      width: 36,
                      height: 36,
                      alt: ""
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("span", {
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("strong", {
                        children: product.name
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("small", {
                        className: "cartlane-type-number",
                        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_18__.toPlainPrice)(product.price_formatted)
                      })]
                    })]
                  }, product.id)), productLoading && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
                    className: "cartlane-order-bumps-product-message",
                    role: "status",
                    children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Searching products...", "cartlane")
                  }), !productLoading && !productError && productResults.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
                    className: "cartlane-order-bumps-product-message",
                    children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("No products found.", "cartlane")
                  }), productHasMore && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("button", {
                    type: "button",
                    className: "cartlane-order-bumps-product-more cartlane-type-button",
                    disabled: productLoading,
                    onClick: () => setProductPage(page => page + 1),
                    children: productLoading ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Loading more products...", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Load more products", "cartlane")
                  })]
                })]
              }), !!selectedProduct && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                className: "cartlane-order-bumps-selected-product",
                children: [!!selectedProduct.image && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("img", {
                  src: selectedProduct.image,
                  width: 36,
                  height: 36,
                  alt: ""
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
                  children: selectedProduct.name
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("button", {
                  type: "button",
                  onClick: () => {
                    setSelectedProduct(null);
                    setField('product_id', '');
                    setProductSearch('');
                    setProductPage(1);
                    setProductSearchActive(false);
                  },
                  "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Remove selected product", "cartlane"),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                  })
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.TemplatePicker, {
              value: activeTemplate,
              onChange: value => setField('template', value),
              canUseHighlight: canUseHighlightTemplate
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Show when", "cartlane"),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                className: "cartlane-order-bumps-select is-wide",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("select", {
                  className: "cartlane-select-reset",
                  value: form.condition_type,
                  onChange: event => setField('condition_type', event.target.value),
                  children: _config_js__WEBPACK_IMPORTED_MODULE_17__.CONDITIONS.map(condition => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("option", {
                    value: condition.value,
                    children: condition.label
                  }, condition.value))
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
                  className: "h-4 w-4",
                  "aria-hidden": "true"
                })]
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("label", {
              className: "cartlane-order-bumps-toggle-row",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("span", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("strong", {
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Bump active", "cartlane")
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("small", {
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Only active bumps are shown on checkout.", "cartlane")
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("span", {
                className: "cartlane-order-bumps-switch",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("input", {
                  type: "checkbox",
                  checked: !!form.status,
                  onChange: event => setField('status', event.target.checked ? 1 : 0)
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
                  "aria-hidden": "true"
                })]
              })]
            })]
          })]
        }) : null, activeSection === 'advanced' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("section", {
          className: "cartlane-order-bumps-panel",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.CardHeader, {
            className: "cartlane-order-bumps-panel__header",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Offer timer", "cartlane"),
            action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.Badge, {
              variant: "neutral",
              rounded: "full",
              children: timerMode
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
            className: "cartlane-order-bumps-panel__body",
            children: canUseCountdownTimer ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.Fragment, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Timer source", "cartlane"),
                note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Choose whether this bump ignores timers, follows Checkout Manager, or uses its own timer.", "cartlane"),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                  className: "cartlane-order-bumps-select is-wide",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("select", {
                    className: "cartlane-select-reset",
                    value: timerMode,
                    onChange: event => {
                      const value = event.target.value;
                      setForm(current => ({
                        ...current,
                        display_settings: {
                          ...current.display_settings,
                          timer_mode: value,
                          timer_enabled: value !== 'off'
                        }
                      }));
                    },
                    children: _config_js__WEBPACK_IMPORTED_MODULE_17__.TIMER_MODE_OPTIONS.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("option", {
                      value: option.value,
                      children: option.label
                    }, option.value))
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                  })]
                })
              }), timerEnabled && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                className: "cartlane-order-bumps-field-grid",
                children: [timerMode === 'custom' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Timer duration", "cartlane"),
                  note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Use 5-15 minutes for stronger but believable urgency.", "cartlane"),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                    className: "cartlane-order-bumps-unit-field",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("input", {
                      type: "number",
                      value: timerMinutes,
                      onChange: event => setDisplay('timer_minutes', Math.max(1, Math.min(120, Number.parseInt(event.target.value, 10) || 10))),
                      className: "cartlane-type-body"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
                      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("minutes", "cartlane")
                    })]
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("After expiry", "cartlane"),
                  note: timerMode === 'global' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Runs when the Checkout Manager timer reaches zero.", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Hide, disable, or keep the expired bump visible.", "cartlane"),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                    className: "cartlane-order-bumps-select is-wide",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("select", {
                      className: "cartlane-select-reset",
                      value: timerExpiryBehavior,
                      onChange: event => setDisplay('timer_expiry_behavior', event.target.value),
                      children: _config_js__WEBPACK_IMPORTED_MODULE_17__.TIMER_EXPIRY_BEHAVIORS.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("option", {
                        value: option.value,
                        children: option.label
                      }, option.value))
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
                      className: "h-4 w-4",
                      "aria-hidden": "true"
                    })]
                  })
                })]
              })]
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.LockedFeatureCard, {
              title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Per-bump timers are Pro", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Free keeps one global Checkout Manager countdown. Pro unlocks off/global/custom timer source, duration, and expiry behavior for each bump.", "cartlane")
            })
          })]
        }) : null, activeSection === 'content' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("section", {
          className: "cartlane-order-bumps-panel",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.CardHeader, {
            className: "cartlane-order-bumps-panel__header",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Display content", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
            className: "cartlane-order-bumps-panel__body",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
              className: "cartlane-order-bumps-field-grid",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Headline", "cartlane"),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("input", {
                  className: "cartlane-order-bumps-field cartlane-type-body",
                  value: form.display_settings.headline || '',
                  onChange: event => setDisplay('headline', event.target.value)
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("CTA text", "cartlane"),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("input", {
                  className: "cartlane-order-bumps-field cartlane-type-body",
                  value: ctaText,
                  onChange: event => setDisplay('cta_text', event.target.value)
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Description", "cartlane"),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("textarea", {
                className: "cartlane-order-bumps-field cartlane-type-body",
                value: form.display_settings.description || '',
                onChange: event => setDisplay('description', event.target.value),
                rows: 3
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.FieldRow, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Badge text", "cartlane"),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("input", {
                className: "cartlane-order-bumps-field cartlane-type-body",
                value: form.display_settings.badge_text || '',
                onChange: event => setDisplay('badge_text', event.target.value)
              })
            })]
          })]
        }) : null, activeSection === 'advanced' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("section", {
          className: "cartlane-order-bumps-panel",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.CardHeader, {
            className: "cartlane-order-bumps-panel__header",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Display order", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
            className: "cartlane-order-bumps-panel__body",
            children: canUseCustomDisplayOrder ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
              className: "cartlane-order-bumps-sort-list",
              children: displayOrder.map((key, index) => {
                const item = _config_js__WEBPACK_IMPORTED_MODULE_17__.DISPLAY_ORDER_ITEMS.find(entry => entry.key === key);
                if (!item) return null;
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                  className: "cartlane-order-bumps-sort-item",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
                    children: item.label
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("button", {
                    type: "button",
                    onClick: () => moveDisplayItem(item.key, -1),
                    disabled: index === 0,
                    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.sprintf)(/* translators: %s is the order bump display item label. */
                    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Move %s up", "cartlane"), item.label),
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
                      className: "h-3.5 w-3.5",
                      "aria-hidden": "true"
                    })
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("button", {
                    type: "button",
                    onClick: () => moveDisplayItem(item.key, 1),
                    disabled: index === displayOrder.length - 1,
                    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.sprintf)(/* translators: %s is the order bump display item label. */
                    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Move %s down", "cartlane"), item.label),
                    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
                      className: "h-3.5 w-3.5",
                      "aria-hidden": "true"
                    })
                  })]
                }, item.key);
              })
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_OrderBumpsShared_jsx__WEBPACK_IMPORTED_MODULE_19__.LockedFeatureCard, {
              title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Custom display order is Pro", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Free uses the optimized default block order. Pro unlocks reorder controls for product summary, headline, timer, description, and CTA.", "cartlane")
            })
          })]
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("aside", {
        className: "cartlane-order-bumps-editor-side",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("section", {
          className: "cartlane-order-bumps-panel",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.CardHeader, {
            className: "cartlane-order-bumps-panel__header",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_14__.__)("Live preview", "cartlane"),
            action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.Badge, {
              variant: "neutral",
              rounded: "full",
              children: previewTemplate
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
            className: "cartlane-order-bumps-panel__body",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
              className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_13__.cn)('cartlane-order-bumps-preview', previewClasses.wrapper),
              children: [previewClasses.accentBar && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
                className: "cartlane-order-bumps-preview__accent"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                className: "cartlane-order-bumps-preview__top",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
                  className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_13__.cn)('cartlane-order-bumps-preview__badge', previewClasses.badge),
                  children: previewBadgeText
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
                  className: "cartlane-order-bumps-preview__template",
                  children: previewTemplate
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsxs)("div", {
                className: "cartlane-order-bumps-preview__content",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("span", {
                  className: "cartlane-order-bumps-preview__checkbox",
                  "aria-hidden": "true"
                }), selectedProduct?.image && previewTemplate !== 'minimal' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("img", {
                  src: selectedProduct.image,
                  alt: selectedProduct.name,
                  width: 64,
                  height: 64,
                  className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_13__.cn)('cartlane-order-bumps-preview__image', previewClasses.productImage)
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_20__.jsx)("div", {
                  children: displayOrder.map(item => previewContent[item])
                })]
              })]
            })
          })]
        })
      })]
    })]
  });
}

/***/ },

/***/ 24470
/*!**************************************************************!*\
  !*** ./src/js/components/order-bumps/OrderBumpsListPage.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderBumpsListPage: () => (/* binding */ OrderBumpsListPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 8252);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 51776);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 80339);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./config.js */ 66606);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./utils.js */ 93975);
/* harmony import */ var _activation_ActivationPrompt_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../activation/ActivationPrompt.jsx */ 86890);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! react/jsx-runtime */ 74848);










function OrderBumpsListPage({
  onEdit,
  onNotify,
  onReturnToFunnel,
  returnToFunnelId = 0
}) {
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [deleting, setDeleting] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [statusFilter, setStatusFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [templateFilter, setTemplateFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const {
    data,
    isLoading,
    isError,
    error,
    refetch
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['bumps'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_10__.api.getBumps,
    staleTime: 45_000,
    gcTime: 10 * 60_000
  });
  const {
    mutate: deleteBump,
    isPending: deletingNow
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: id => _api_index_js__WEBPACK_IMPORTED_MODULE_10__.api.deleteBump(id),
    onSuccess() {
      qc.invalidateQueries({
        queryKey: ['bumps']
      });
      setDeleting(null);
      onNotify?.({
        type: 'success',
        message: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Order bump deleted successfully.", "cartlane")
      });
    },
    onError(err) {
      onNotify?.({
        type: 'error',
        message: err?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Failed to delete order bump.", "cartlane")
      });
    }
  });
  const bumps = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => data?.items || [], [data?.items]);
  const limit = Number(data?.limit ?? 0);
  const activeCount = Number(data?.active_count || 0);
  const servingCount = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => bumps.filter(bump => Boolean(bump.status) && !bump.plan_blocked).length, [bumps]);
  const canCreate = Boolean(data?.can_create ?? true);
  const canActivate = Boolean(data?.can_activate ?? (limit === 0 ? true : activeCount < limit));
  const hasFilters = Boolean(query.trim() || statusFilter !== 'all' || templateFilter !== 'all');
  const visibleBumps = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const q = query.trim().toLowerCase();
    return bumps.filter(bump => {
      const matchesQuery = !q ? true : [bump.title, bump.product_name, bump.product_id ? `Product #${bump.product_id}` : ''].filter(Boolean).join(' ').toLowerCase().includes(q);
      let matchesStatus = true;
      if (statusFilter === 'active') {
        matchesStatus = Boolean(bump.status);
      } else if (statusFilter === 'inactive') {
        matchesStatus = !bump.status;
      }
      const matchesTemplate = templateFilter === 'all' || String(bump.template || '') === templateFilter;
      return matchesQuery && matchesStatus && matchesTemplate;
    });
  }, [bumps, query, statusFilter, templateFilter]);
  function openEditor(bump) {
    (0,_utils_js__WEBPACK_IMPORTED_MODULE_13__.scrollAdminContentToTop)();
    onEdit(bump);
  }
  function resetFilters() {
    setQuery('');
    setStatusFilter('all');
    setTemplateFilter('all');
  }
  let addButtonTitle = '';
  if (canCreate && !canActivate && limit > 0) {
    addButtonTitle = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %d is the active order bump limit. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Active bump limit reached (%d). You can still create an inactive draft.", "cartlane"), limit);
  }
  const librarySummary = !isLoading && !isError && bumps.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
    className: "cartlane-order-bumps-panel__summary cartlane-type-meta-xs",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %d is the total number of order bumps. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("%d bumps", "cartlane"), bumps.length)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      "aria-hidden": "true",
      children: "\xB7"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %d is the number of order bumps currently serving customers. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("%d active", "cartlane"), servingCount)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      "aria-hidden": "true",
      children: "\xB7"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      children: limit > 0 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: 1: used active order bump slots, 2: active order bump limit. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("%1$d/%2$d slots", "cartlane"), Math.min(servingCount, limit), limit) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Unlimited slots", "cartlane")
    })]
  }) : null;
  let libraryContent;
  if (isLoading) {
    libraryContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
      className: "cartlane-order-bumps-loading",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Spinner, {})
    });
  } else if (isError) {
    libraryContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-order-bumps-empty is-compact",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h3", {
        className: "cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Order bumps failed to load", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
        className: "cartlane-type-body",
        children: error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Please retry the request.", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
        type: "button",
        variant: "secondary",
        onClick: () => refetch(),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Retry", "cartlane")
      })]
    });
  } else if (bumps.length === 0) {
    libraryContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-order-bumps-empty",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
        className: "cartlane-order-bumps-empty__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
          className: "h-5 w-5"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h3", {
        className: "cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("No order bumps yet", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
        className: "cartlane-type-body",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Create your first bump and start lifting average order value.", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
        type: "button",
        size: "lg",
        onClick: () => openEditor({}),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Create first bump", "cartlane")]
      })]
    });
  } else if (visibleBumps.length === 0) {
    libraryContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-order-bumps-empty is-compact",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h3", {
        className: "cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("No matching bumps", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
        className: "cartlane-type-body",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Try a different search or reset filters.", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
        type: "button",
        variant: "secondary",
        onClick: resetFilters,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Reset filters", "cartlane")
      })]
    });
  } else {
    libraryContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
      className: "cartlane-order-bumps-list",
      children: visibleBumps.map(bump => {
        const productName = bump.product_name ? `${bump.product_name} - ${(0,_utils_js__WEBPACK_IMPORTED_MODULE_13__.toPlainPrice)(bump.product_price_formatted)}` : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s is a WooCommerce product ID or fallback label. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Product #%s", "cartlane"), bump.product_id);
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("article", {
          className: "cartlane-order-bumps-row",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
            className: "cartlane-order-bumps-row__media",
            children: bump.product_image ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("img", {
              src: bump.product_image,
              alt: "",
              width: 48,
              height: 48
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
            className: "cartlane-order-bumps-row__main",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h3", {
              className: "cartlane-order-bumps-row__title cartlane-type-button",
              children: bump.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Untitled bump", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("p", {
              className: "cartlane-order-bumps-row__meta cartlane-type-meta-xs",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
                children: productName
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
                children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_13__.getTemplateLabel)(bump.template)
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
                children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_13__.getConditionLabel)(bump.condition_type)
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
            className: "cartlane-order-bumps-row__actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.StatusBadge, {
              status: bump.plan_blocked ? 'plan_blocked' : bump.status ? 'active' : 'inactive',
              size: "sm"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("button", {
              type: "button",
              onClick: () => openEditor(bump),
              className: "cartlane-order-bumps-icon-button",
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Edit bump", "cartlane"),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("button", {
              type: "button",
              onClick: () => setDeleting(bump.id),
              className: "cartlane-order-bumps-icon-button is-danger",
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Delete bump", "cartlane"),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
              })
            })]
          })]
        }, bump.id);
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-order-bumps-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("header", {
      className: "cartlane-order-bumps-hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-order-bumps-hero__leading",
        children: [returnToFunnelId > 0 && onReturnToFunnel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
          type: "button",
          variant: "ghost",
          size: "sm",
          onClick: onReturnToFunnel,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Back to funnel", "cartlane")]
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h1", {
          className: "cartlane-order-bumps-title cartlane-type-heading-lg",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Order Bumps", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
        type: "button",
        onClick: () => openEditor({}),
        disabled: !canCreate,
        title: addButtonTitle,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("New bump", "cartlane")]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_activation_ActivationPrompt_jsx__WEBPACK_IMPORTED_MODULE_14__.ActivationPrompt, {
      actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Create order bump", "cartlane"),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Choose one relevant product and publish your first checkout offer.", "cartlane"),
      icon: "gift",
      onAction: () => openEditor({}),
      promptKey: "order_bumps",
      show: !isLoading && !isError && activeCount === 0,
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Create your first checkout offer", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
      className: "cartlane-order-bumps-panel",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.CardHeader, {
        className: "cartlane-order-bumps-panel__header",
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Bump library", "cartlane"),
        meta: librarySummary,
        action: hasFilters ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Badge, {
          variant: "neutral",
          rounded: "full",
          children: [visibleBumps.length, " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("showing", "cartlane")]
        }) : null
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.FilterToolbar, {
        className: "cartlane-order-bumps-toolbar",
        search: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.SearchField, {
          value: query,
          onChange: setQuery,
          placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Search title, product, or ID", "cartlane"),
          ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Search order bumps", "cartlane"),
          clearable: true
        }),
        filters: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Select, {
            value: statusFilter,
            onChange: setStatusFilter,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Filter order bumps by status", "cartlane"),
            options: [{
              value: 'all',
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("All status", "cartlane")
            }, {
              value: 'active',
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Active", "cartlane")
            }, {
              value: 'inactive',
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Inactive", "cartlane")
            }]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Select, {
            value: templateFilter,
            onChange: setTemplateFilter,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Filter order bumps by template", "cartlane"),
            options: [{
              value: 'all',
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("All templates", "cartlane")
            }, ..._config_js__WEBPACK_IMPORTED_MODULE_12__.TEMPLATES.map(template => ({
              value: template.value,
              label: template.label
            }))]
          })]
        }),
        action: hasFilters ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
          type: "button",
          variant: "secondary",
          className: "cartlane-order-bumps-clear",
          onClick: resetFilters,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Clear", "cartlane")
        }) : null
      }), libraryContent]
    }), !!deleting && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
      className: "cartlane-order-bumps-modal",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "cartlane-delete-bump-title",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        className: "cartlane-order-bumps-modal__card",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("h3", {
          id: "cartlane-delete-bump-title",
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Delete this order bump?", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
          className: "cartlane-type-body",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("This action cannot be undone.", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
          className: "cartlane-order-bumps-modal__actions",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
            type: "button",
            variant: "secondary",
            onClick: () => setDeleting(null),
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Cancel", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_9__.Button, {
            type: "button",
            variant: "danger",
            onClick: () => deleteBump(deleting),
            loading: deletingNow,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)("Delete", "cartlane")
          })]
        })]
      })
    })]
  });
}

/***/ },

/***/ 79360
/*!************************************************************!*\
  !*** ./src/js/components/order-bumps/OrderBumpsShared.jsx ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FieldRow: () => (/* binding */ FieldRow),
/* harmony export */   LockedFeatureCard: () => (/* binding */ LockedFeatureCard),
/* harmony export */   TemplatePicker: () => (/* binding */ TemplatePicker)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 73138);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config.js */ 66606);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils.js */ 93975);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








function FieldRow({
  label,
  note = '',
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("label", {
    className: "cartlane-order-bumps-field-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-order-bumps-field-row__label cartlane-type-label",
      children: label
    }), children, note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-order-bumps-field-row__note cartlane-type-meta-xs",
      children: note
    })]
  });
}
function TemplatePicker({
  value,
  onChange,
  canUseHighlight = false
}) {
  const [lockedTemplate, setLockedTemplate] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-order-bumps-field-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-order-bumps-field-row__label cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("Template", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-order-bumps-template-grid",
      children: _config_js__WEBPACK_IMPORTED_MODULE_4__.TEMPLATES.map(template => {
        const locked = Boolean(template.pro && !canUseHighlight);
        const selected = value === template.value;
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
          type: "button",
          onClick: () => {
            if (locked) {
              setLockedTemplate(template);
              return;
            }
            setLockedTemplate(null);
            onChange(template.value);
          },
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-order-bumps-template-card', selected && 'is-selected', locked && 'is-locked'),
          "aria-label": locked ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is an order bump template name. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("%s template is a Pro feature", "cartlane"), template.label) : template.label,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                children: template.label
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Badge, {
                variant: template.pro ? 'primary' : 'neutral',
                rounded: "full",
                size: "xs",
                children: template.badge
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("em", {
              children: template.description
            })]
          }), locked && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })]
        }, template.value);
      })
    }), lockedTemplate ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ProUpgradeHint, {
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is an order bump template name. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("%s template is available in CartLane Pro.", "cartlane"), lockedTemplate.label)
    }) : null]
  });
}
function LockedFeatureCard({
  title,
  description
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-order-bumps-locked-card",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("small", {
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
      type: "button",
      className: "cartlane-order-bumps-pro-action cartlane-type-button",
      onClick: _utils_js__WEBPACK_IMPORTED_MODULE_5__.openUpgradePage,
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("View Pro", "cartlane")
    })]
  });
}
function ProUpgradeHint({
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-order-bumps-pro-hint",
    role: "status",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-order-bumps-pro-hint__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: "h-3 w-3"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      children: children
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
      type: "button",
      className: "cartlane-order-bumps-pro-action cartlane-type-button",
      onClick: _utils_js__WEBPACK_IMPORTED_MODULE_5__.openUpgradePage,
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("View Pro", "cartlane")
    })]
  });
}

/***/ },

/***/ 66606
/*!*************************************************!*\
  !*** ./src/js/components/order-bumps/config.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CONDITIONS: () => (/* binding */ CONDITIONS),
/* harmony export */   DEFAULT_DISPLAY_ORDER: () => (/* binding */ DEFAULT_DISPLAY_ORDER),
/* harmony export */   DEFAULT_DISPLAY_SETTINGS: () => (/* binding */ DEFAULT_DISPLAY_SETTINGS),
/* harmony export */   DISPLAY_ORDER_ITEMS: () => (/* binding */ DISPLAY_ORDER_ITEMS),
/* harmony export */   FREE_ORDER_BUMP_TEMPLATES: () => (/* binding */ FREE_ORDER_BUMP_TEMPLATES),
/* harmony export */   TEMPLATES: () => (/* binding */ TEMPLATES),
/* harmony export */   TIMER_EXPIRY_BEHAVIORS: () => (/* binding */ TIMER_EXPIRY_BEHAVIORS),
/* harmony export */   TIMER_MODE_OPTIONS: () => (/* binding */ TIMER_MODE_OPTIONS)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

const FREE_ORDER_BUMP_TEMPLATES = ['classic', 'minimal'];
const TEMPLATES = [{
  value: 'classic',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Classic", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Balanced bordered card for everyday add-ons.", "cartlane"),
  badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Free", "cartlane")
}, {
  value: 'minimal',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Minimal", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Clean inline offer for compact checkout layouts.", "cartlane"),
  badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Free", "cartlane")
}, {
  value: 'highlight',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Highlight", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Colored high-conversion sale treatment.", "cartlane"),
  badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Pro", "cartlane"),
  pro: true
}];
const CONDITIONS = [{
  value: 'all',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Show on all orders", "cartlane")
}, {
  value: 'product',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Specific products in cart", "cartlane")
}, {
  value: 'category',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Specific category in cart", "cartlane")
}, {
  value: 'cart_total',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Specific cart total range", "cartlane")
}];
const DISPLAY_ORDER_ITEMS = [{
  key: 'headline',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Headline", "cartlane")
}, {
  key: 'product_summary',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Product Summary", "cartlane")
}, {
  key: 'timer',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Offer Timer", "cartlane")
}, {
  key: 'description',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Description", "cartlane")
}, {
  key: 'cta_button',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("CTA Button", "cartlane")
}];
const DEFAULT_DISPLAY_ORDER = DISPLAY_ORDER_ITEMS.map(item => item.key);
const DEFAULT_DISPLAY_SETTINGS = {
  headline: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Wait! Special One-Time Offer", "cartlane"),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Add this to your order now!", "cartlane"),
  cta_text: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Yes! Add to my order", "cartlane"),
  badge_text: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Special Offer", "cartlane"),
  display_order: DEFAULT_DISPLAY_ORDER,
  timer_mode: 'off',
  timer_enabled: false,
  timer_minutes: 10,
  timer_expiry_behavior: 'hide'
};
const TIMER_MODE_OPTIONS = [{
  value: 'off',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("No card timer", "cartlane")
}, {
  value: 'global',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Use checkout global timer", "cartlane"),
  pro: true
}, {
  value: 'custom',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Custom bump timer", "cartlane"),
  pro: true
}];
const TIMER_EXPIRY_BEHAVIORS = [{
  value: 'hide',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Hide bump after expiry", "cartlane")
}, {
  value: 'disable',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Disable add-to-order action", "cartlane")
}, {
  value: 'badge',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Show expired badge only", "cartlane")
}];

/***/ },

/***/ 93975
/*!************************************************!*\
  !*** ./src/js/components/order-bumps/utils.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getConditionLabel: () => (/* binding */ getConditionLabel),
/* harmony export */   getOptionLabel: () => (/* binding */ getOptionLabel),
/* harmony export */   getSafeBumpTemplate: () => (/* binding */ getSafeBumpTemplate),
/* harmony export */   getTemplateLabel: () => (/* binding */ getTemplateLabel),
/* harmony export */   isFreeBumpTemplate: () => (/* binding */ isFreeBumpTemplate),
/* harmony export */   normalizeDisplayOrder: () => (/* binding */ normalizeDisplayOrder),
/* harmony export */   normalizeFreeBumpPayload: () => (/* binding */ normalizeFreeBumpPayload),
/* harmony export */   normalizeFreeDisplaySettings: () => (/* binding */ normalizeFreeDisplaySettings),
/* harmony export */   openUpgradePage: () => (/* binding */ openUpgradePage),
/* harmony export */   scrollAdminContentToTop: () => (/* binding */ scrollAdminContentToTop),
/* harmony export */   toPlainPrice: () => (/* binding */ toPlainPrice)
/* harmony export */ });
/* harmony import */ var _app_routes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../app/routes.js */ 99424);
/* harmony import */ var _upgrade_context_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../upgrade/context.js */ 31929);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config.js */ 66606);





function normalizeDisplayOrder(value) {
  const incoming = Array.isArray(value) ? value : [];
  const allowed = new Set(_config_js__WEBPACK_IMPORTED_MODULE_4__.DEFAULT_DISPLAY_ORDER);
  const ordered = incoming.filter((item, index) => allowed.has(item) && incoming.indexOf(item) === index);
  return [...ordered, ..._config_js__WEBPACK_IMPORTED_MODULE_4__.DEFAULT_DISPLAY_ORDER.filter(item => !ordered.includes(item))];
}
function isFreeBumpTemplate(template) {
  return _config_js__WEBPACK_IMPORTED_MODULE_4__.FREE_ORDER_BUMP_TEMPLATES.includes(String(template || ''));
}
function getSafeBumpTemplate(template, capabilities = {}) {
  const value = String(template || 'classic');
  if (capabilities.highlight_template || isFreeBumpTemplate(value)) {
    return value;
  }
  return 'classic';
}
function normalizeFreeDisplaySettings(settings, capabilities = {}) {
  const nextSettings = {
    ...settings,
    display_order: normalizeDisplayOrder(settings?.display_order)
  };
  const normalized = {
    ...nextSettings
  };
  if (!capabilities.custom_display_order) {
    normalized.display_order = _config_js__WEBPACK_IMPORTED_MODULE_4__.DEFAULT_DISPLAY_ORDER;
  }
  if (!capabilities.countdown_timer) {
    normalized.timer_mode = 'off';
    normalized.timer_enabled = false;
    normalized.timer_minutes = 10;
    normalized.timer_expiry_behavior = 'hide';
  }
  return normalized;
}
function normalizeFreeBumpPayload(form, capabilities = {}) {
  return {
    ...form,
    template: getSafeBumpTemplate(form.template, capabilities),
    display_settings: normalizeFreeDisplaySettings(form.display_settings || {}, capabilities)
  };
}
function getOptionLabel(options, value, fallback = '') {
  const option = options.find(item => item.value === value);
  return option?.label || fallback || String(value || '').split('_').join(' ');
}
function getTemplateLabel(value) {
  return getOptionLabel(_config_js__WEBPACK_IMPORTED_MODULE_4__.TEMPLATES, String(value || 'classic'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("Classic", "cartlane"));
}
function getConditionLabel(value) {
  return getOptionLabel(_config_js__WEBPACK_IMPORTED_MODULE_4__.CONDITIONS, String(value || 'all'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("Show on all orders", "cartlane"));
}
function openUpgradePage() {
  ;(0,_app_routes_js__WEBPACK_IMPORTED_MODULE_0__.setWindowAppRoute)((0,_upgrade_context_js__WEBPACK_IMPORTED_MODULE_1__.buildUpgradePath)('order_bumps', '/order-bumps'));
}
function scrollAdminContentToTop() {
  if (typeof document === 'undefined') return;
  const containers = [document.querySelector('main'), document.querySelector('[class*="overflow-y-auto"]'), document.scrollingElement, document.documentElement, document.body].filter(Boolean);
  containers.forEach(container => {
    try {
      container.scrollTop = 0;
      container.scrollLeft = 0;
      if (typeof container.scrollTo === 'function') {
        container.scrollTo(0, 0);
      }
    } catch (error) {
      container.scrollTop = 0;
    }
  });
}
function toPlainPrice(value) {
  if (!value) return '';
  const withoutHtml = (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.stripHtmlTags)(value);
  return (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.normalizeWhitespace)((0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.decodeHtmlEntities)(withoutHtml));
}

/***/ },

/***/ 22866
/*!****************************************!*\
  !*** ./src/css/routes/order-bumps.css ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);