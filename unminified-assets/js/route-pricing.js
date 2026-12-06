"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[19],{

/***/ 2337
/*!***************************************!*\
  !*** ./src/js/components/Pricing.jsx ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Pricing)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 80339);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../lib/useDebouncedValue.js */ 27205);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../lib/proAccess.js */ 289);
/* harmony import */ var _pricing_PricingHero_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./pricing/PricingHero.jsx */ 88794);
/* harmony import */ var _pricing_PricingRuleForm_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./pricing/PricingRuleForm.jsx */ 35602);
/* harmony import */ var _pricing_PricingRulesLibrary_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./pricing/PricingRulesLibrary.jsx */ 31396);
/* harmony import */ var _pricing_PricingSidebar_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./pricing/PricingSidebar.jsx */ 47488);
/* harmony import */ var _layout_AdminRailLayout_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./layout/AdminRailLayout.jsx */ 88403);
/* harmony import */ var _pricing_utils_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./pricing/utils.js */ 50997);
/* harmony import */ var _css_routes_pricing_css__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../css/routes/pricing.css */ 71956);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! react/jsx-runtime */ 74848);
















function Pricing() {
  const access = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_10__.useProAccess)('pricing');
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [editing, setEditing] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [deleteTarget, setDeleteTarget] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [statusFilter, setStatusFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [ruleTypeFilter, setRuleTypeFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const debouncedSearch = (0,_lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_9__.useDebouncedValue)(search);
  const {
    data,
    isLoading
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['pricing-rules', debouncedSearch, statusFilter],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.getPricingRules({
      page: 1,
      per_page: 100,
      search: debouncedSearch,
      status: statusFilter
    }),
    staleTime: 15_000,
    gcTime: 5 * 60_000
  });
  const items = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => data?.items || [], [data?.items]);
  const filteredItems = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (!ruleTypeFilter) {
      return items;
    }
    return items.filter(rule => rule.ruleType === ruleTypeFilter);
  }, [items, ruleTypeFilter]);
  const stats = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_pricing_utils_js__WEBPACK_IMPORTED_MODULE_16__.getPricingStats)(items, filteredItems), [items, filteredItems]);
  const typeCounts = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_pricing_utils_js__WEBPACK_IMPORTED_MODULE_16__.getTypeCounts)(items), [items]);
  const freeActiveQuotaFull = !access.isPro && stats.active >= 1;
  const editingWasActive = Boolean(editing?.id && items.some(rule => String(rule.id) === String(editing.id) && rule.status === 'active' && !rule.planBlocked));
  const invalidatePricingRules = () => qc.invalidateQueries({
    queryKey: ['pricing-rules']
  });
  const saveMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: form => {
      const payload = (0,_pricing_utils_js__WEBPACK_IMPORTED_MODULE_16__.payloadFromForm)(form);
      return form.id ? _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.updatePricingRule(form.id, payload) : _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.createPricingRule(payload);
    },
    onSuccess: () => {
      setError('');
      setEditing(null);
      invalidatePricingRules();
    },
    onError: err => setError(err?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Could not save pricing rule.', 'cartlane'))
  });
  const archiveMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: id => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.archivePricingRule(id),
    onSuccess: () => {
      setError('');
      invalidatePricingRules();
    },
    onError: err => setError(err?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Could not archive pricing rule.', 'cartlane'))
  });
  const duplicateMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: id => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.duplicatePricingRule(id),
    onSuccess: () => {
      setError('');
      invalidatePricingRules();
    },
    onError: err => setError(err?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Could not duplicate pricing rule.', 'cartlane'))
  });
  const deleteMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: id => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.deletePricingRule(id),
    onSuccess: () => {
      setError('');
      setDeleteTarget(null);
      invalidatePricingRules();
    },
    onError: err => setError(err?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Could not delete pricing rule.', 'cartlane'))
  });
  const openCreateRule = (defaults = {}) => setEditing((0,_pricing_utils_js__WEBPACK_IMPORTED_MODULE_16__.normalizeRule)(defaults));
  const openRule = rule => setEditing((0,_pricing_utils_js__WEBPACK_IMPORTED_MODULE_16__.normalizeRule)(rule));
  const scrollToSafety = () => document.getElementById('cartlane-pricing-safety')?.scrollIntoView({
    block: 'start'
  });
  const mutating = archiveMutation.isPending || duplicateMutation.isPending || deleteMutation.isPending;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-pricing-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_pricing_PricingHero_jsx__WEBPACK_IMPORTED_MODULE_11__.PricingHero, {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Pricing & BOGO', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Discounts, BOGO, targeting, schedules, usage limits, and deterministic rule priority.', 'cartlane'),
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsxs)("div", {
        className: "cartlane-pricing-hero__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
          variant: "secondary",
          type: "button",
          onClick: scrollToSafety,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Check conflicts', 'cartlane')]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
          type: "button",
          onClick: () => openCreateRule(),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('New rule', 'cartlane')]
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_layout_AdminRailLayout_jsx__WEBPACK_IMPORTED_MODULE_15__.AdminRailLayout, {
      className: "cartlane-pricing-layout",
      ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Pricing rules workspace', 'cartlane'),
      rail: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_pricing_PricingSidebar_jsx__WEBPACK_IMPORTED_MODULE_14__.PricingSidebar, {
        stats: stats,
        typeCounts: typeCounts,
        access: access
      }),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_pricing_PricingRulesLibrary_jsx__WEBPACK_IMPORTED_MODULE_13__.PricingRulesLibrary, {
        access: access,
        error: error,
        filteredItems: filteredItems,
        isLoading: isLoading,
        items: items,
        mutating: mutating,
        ruleTypeFilter: ruleTypeFilter,
        search: search,
        setEditing: openRule,
        setError: setError,
        setRuleTypeFilter: setRuleTypeFilter,
        setSearch: setSearch,
        setStatusFilter: setStatusFilter,
        stats: stats,
        statusFilter: statusFilter,
        onArchive: id => archiveMutation.mutate(id),
        onCreate: () => openCreateRule(),
        onDelete: rule => setDeleteTarget(rule),
        onDuplicate: id => duplicateMutation.mutate(id)
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Dialog, {
      open: Boolean(editing),
      onOpenChange: open => !open && setEditing(null),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.DialogContent, {
        className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-pricing-rule-drawer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.UIDialogIdentityHeader, {
          className: "cartlane-pricing-rule-drawer__header",
          icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
            name: "pricing",
            size: 17
          }),
          title: editing?.id ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Edit pricing rule', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Create pricing rule', 'cartlane'),
          description: access.isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Configure rule type, targeting, pricing logic, schedule and limits.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Use the same Pricing workspace as Pro. Advanced controls stay visible and unlock when CartLane Pro is active.', 'cartlane')
        }), editing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_pricing_PricingRuleForm_jsx__WEBPACK_IMPORTED_MODULE_12__.PricingRuleForm, {
          access: access,
          activeQuotaLocked: freeActiveQuotaFull && !editingWasActive,
          form: editing,
          readOnly: Boolean(!access.isPro && (editing.planBlocked || editing.freeCompatible === false)),
          setForm: setEditing,
          onCancel: () => setEditing(null),
          onSave: () => saveMutation.mutate(editing),
          saving: saveMutation.isPending
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_18__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.ConfirmDialog, {
      open: Boolean(deleteTarget),
      onOpenChange: open => !open && setDeleteTarget(null),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Delete pricing rule?', 'cartlane'),
      description: deleteTarget ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: %s is the pricing rule title. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('“%s” will be permanently deleted. This cannot be undone.', 'cartlane'), deleteTarget.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Untitled rule', 'cartlane')) : '',
      confirmLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Delete rule', 'cartlane'),
      confirmVariant: "danger",
      onConfirm: () => deleteTarget && deleteMutation.mutate(deleteTarget.id),
      loading: deleteMutation.isPending
    })]
  });
}

/***/ },

/***/ 88794
/*!***************************************************!*\
  !*** ./src/js/components/pricing/PricingHero.jsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PricingHero: () => (/* binding */ PricingHero),
/* harmony export */   PricingSummaryGrid: () => (/* binding */ PricingSummaryGrid)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ 74848);


function PricingHero({
  title,
  description,
  action
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("header", {
    className: "cartlane-pricing-hero",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("h1", {
        className: "cartlane-pricing-title cartlane-type-heading-lg",
        children: title
      }), description ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
        className: "screen-reader-text",
        children: description
      }) : null]
    }), action]
  });
}
function PricingStat({
  label,
  value,
  description,
  tone = 'neutral'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("article", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.cn)('cartlane-pricing-stat', tone === 'primary' && 'is-primary'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      className: "cartlane-pricing-stat__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("strong", {
      className: "cartlane-pricing-stat__value cartlane-type-data-lg cartlane-type-number",
      children: value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      className: "cartlane-pricing-stat__description cartlane-type-meta-xs",
      children: description
    })]
  });
}
function PricingSummaryGrid({
  stats,
  labels
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("section", {
    className: "cartlane-pricing-summary-grid",
    "aria-label": labels.ariaLabel,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PricingStat, {
      label: labels.active,
      value: stats.active,
      description: labels.activeDescription,
      tone: "primary"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PricingStat, {
      label: labels.total,
      value: stats.total,
      description: labels.totalDescription
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PricingStat, {
      label: labels.bogo,
      value: stats.bogo,
      description: labels.bogoDescription
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PricingStat, {
      label: labels.filtered,
      value: stats.filtered,
      description: labels.filteredDescription
    })]
  });
}

/***/ },

/***/ 35602
/*!*******************************************************!*\
  !*** ./src/js/components/pricing/PricingRuleForm.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PricingRuleForm: () => (/* binding */ PricingRuleForm)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 93614);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./config.js */ 78080);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function FieldLockHint({
  label
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Tooltip, {
    label: label,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
      type: "button",
      className: "cartlane-ui-field-lock cartlane-focus-ring",
      "aria-label": label,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: "h-3.5 w-3.5",
        "aria-hidden": "true"
      })
    })
  });
}
function ProBadge() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Badge, {
    variant: "neutral",
    className: "cartlane-pricing-pro-badge",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
      className: "h-3 w-3",
      "aria-hidden": "true"
    }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Pro', 'cartlane')]
  });
}
function PricingRuleForm({
  access,
  activeQuotaLocked = false,
  form,
  readOnly = false,
  setForm,
  onCancel,
  onSave,
  saving
}) {
  const capabilities = access?.capabilities || {};
  const canRoleTarget = Boolean(capabilities.role_targeting);
  const canQuantityTier = Boolean(capabilities.quantity_tiers);
  const canSchedule = Boolean(capabilities.schedules);
  const canUseLimits = Boolean(capabilities.usage_limits);
  const advancedLocked = !access?.isPro;
  const activeQuotaMessage = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Free plan supports one active pricing rule. Deactivate the current active rule or upgrade to Pro for unlimited active rules.', 'cartlane');
  const advancedRuleMessage = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Role-based and quantity-tier pricing rules require CartLane Pro.', 'cartlane');
  const roleTargetingMessage = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Customer role targeting requires CartLane Pro.', 'cartlane');
  const update = (key, value) => setForm({
    ...form,
    [key]: value
  });
  const updateNested = (group, key, value) => setForm({
    ...form,
    [group]: {
      ...form[group],
      [key]: value
    }
  });
  const statusOptions = _config_js__WEBPACK_IMPORTED_MODULE_3__.STATUS_OPTIONS.map(option => ({
    ...option,
    disabled: option.value === 'active' && activeQuotaLocked
  }));
  const ruleOptions = _config_js__WEBPACK_IMPORTED_MODULE_3__.RULE_OPTIONS.map(option => ({
    ...option,
    disabled: option.value === 'role_based' && !canRoleTarget || option.value === 'quantity_tier' && !canQuantityTier
  }));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-pricing-form",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-pricing-rule-drawer__body",
      children: [readOnly ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Alert, {
        type: "warning",
        className: "cartlane-pricing-preserved-alert",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('This rule is preserved exactly as stored. Its advanced configuration remains visible, but editing and execution require CartLane Pro.', 'cartlane')
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.SectionCard, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Rule details', 'cartlane'),
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "document",
          size: 16
        }),
        className: "cartlane-pricing-form-section",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-pricing-form-grid",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Title', 'cartlane'),
            value: form.title,
            onChange: value => update('title', value),
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('VIP 15% discount', 'cartlane'),
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Select, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Status', 'cartlane'),
            value: form.status,
            onChange: value => update('status', value),
            options: statusOptions,
            labelAction: activeQuotaLocked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(FieldLockHint, {
              label: activeQuotaMessage
            }) : null,
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Select, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Rule type', 'cartlane'),
            value: form.ruleType,
            onChange: value => update('ruleType', value),
            options: ruleOptions,
            labelAction: advancedLocked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(FieldLockHint, {
              label: advancedRuleMessage
            }) : null,
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Priority', 'cartlane'),
            type: "number",
            value: form.priority,
            onChange: value => update('priority', value),
            disabled: readOnly
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.SectionCard, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Discount action', 'cartlane'),
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "pricing",
          size: 16
        }),
        className: "cartlane-pricing-form-section",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-pricing-form-grid",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Select, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Discount type', 'cartlane'),
            value: form.discountType,
            onChange: value => update('discountType', value),
            options: _config_js__WEBPACK_IMPORTED_MODULE_3__.DISCOUNT_OPTIONS,
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Discount value', 'cartlane'),
            type: "number",
            value: form.discountValue,
            onChange: value => update('discountValue', value),
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Buy quantity', 'cartlane'),
            type: "number",
            value: form.actions.buyQuantity,
            onChange: value => updateNested('actions', 'buyQuantity', value),
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Get quantity', 'cartlane'),
            type: "number",
            value: form.actions.getQuantity,
            onChange: value => updateNested('actions', 'getQuantity', value),
            disabled: readOnly
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.SectionCard, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Conditions', 'cartlane'),
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "target",
          size: 16
        }),
        className: "cartlane-pricing-form-section",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-pricing-form-grid",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Select, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Scope', 'cartlane'),
            value: form.conditions.scope,
            onChange: value => updateNested('conditions', 'scope', value),
            options: _config_js__WEBPACK_IMPORTED_MODULE_3__.SCOPE_OPTIONS,
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Product IDs', 'cartlane'),
            value: form.conditions.productIds,
            onChange: value => updateNested('conditions', 'productIds', value),
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('12, 18, 21', 'cartlane'),
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Category IDs', 'cartlane'),
            value: form.conditions.categoryIds,
            onChange: value => updateNested('conditions', 'categoryIds', value),
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('4, 9', 'cartlane'),
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Minimum quantity', 'cartlane'),
            type: "number",
            value: form.conditions.minQuantity,
            onChange: value => updateNested('conditions', 'minQuantity', value),
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Minimum subtotal', 'cartlane'),
            type: "number",
            value: form.conditions.minSubtotal,
            onChange: value => updateNested('conditions', 'minSubtotal', value),
            disabled: readOnly
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Customer roles', 'cartlane'),
            value: form.conditions.customerRoles,
            onChange: value => updateNested('conditions', 'customerRoles', value),
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('wholesale_customer, vip', 'cartlane'),
            labelAction: !canRoleTarget ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(FieldLockHint, {
              label: roleTargetingMessage
            }) : null,
            disabled: readOnly || !canRoleTarget
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.SectionCard, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Schedule & usage', 'cartlane'),
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "calendar",
          size: 16
        }),
        action: advancedLocked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ProBadge, {}) : null,
        className: "cartlane-pricing-form-section",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-pricing-form-grid",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Starts at', 'cartlane'),
            type: "datetime-local",
            value: form.scheduleSettings.startsAt,
            onChange: value => updateNested('scheduleSettings', 'startsAt', value),
            disabled: readOnly || !canSchedule
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Ends at', 'cartlane'),
            type: "datetime-local",
            value: form.scheduleSettings.endsAt,
            onChange: value => updateNested('scheduleSettings', 'endsAt', value),
            disabled: readOnly || !canSchedule
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Maximum uses', 'cartlane'),
            type: "number",
            value: form.usageLimits.maxUses,
            onChange: value => updateNested('usageLimits', 'maxUses', value),
            disabled: readOnly || !canUseLimits
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Input, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Per customer', 'cartlane'),
            type: "number",
            value: form.usageLimits.perCustomer,
            onChange: value => updateNested('usageLimits', 'perCustomer', value),
            disabled: readOnly || !canUseLimits
          })]
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-pricing-rule-drawer__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
        variant: "secondary",
        onClick: onCancel,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Cancel', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: onSave,
        disabled: readOnly || !form.title.trim() || saving || activeQuotaLocked && form.status === 'active',
        loading: saving,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Save rule', 'cartlane')
      })]
    })]
  });
}

/***/ },

/***/ 22314
/*!******************************************************!*\
  !*** ./src/js/components/pricing/PricingRuleRow.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PricingRuleRow: () => (/* binding */ PricingRuleRow),
/* harmony export */   StatusBadge: () => (/* binding */ StatusBadge)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 7287);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 21951);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 31571);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 95864);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./utils.js */ 50997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function StatusBadge({
  status,
  planBlocked = false
}) {
  if (planBlocked) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Badge, {
      variant: "warning",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Plan limited', 'cartlane')
    });
  }
  const variant = status === 'active' ? 'success' : status === 'draft' ? 'warning' : 'neutral';
  const labels = {
    active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Active', 'cartlane'),
    draft: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Draft', 'cartlane'),
    archived: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Archived', 'cartlane')
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Badge, {
    variant: variant,
    children: labels[status] || status || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Draft', 'cartlane')
  });
}
function RuleMetric({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
    className: "cartlane-pricing-rule-metric",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
      className: "cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("strong", {
      className: "cartlane-type-number",
      children: value
    })]
  });
}
function PricingRuleRow({
  rule,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
  mutating
}) {
  const Icon = (0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.getRuleTypeIcon)(rule.ruleType);
  const hasSchedule = Boolean(rule.scheduleSettings?.startsAt || rule.scheduleSettings?.endsAt);
  const menuItems = [{
    id: 'duplicate',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Duplicate', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
      "aria-hidden": "true"
    }),
    disabled: mutating,
    onSelect: onDuplicate
  }, {
    id: 'archive',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Archive', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
      "aria-hidden": "true"
    }),
    disabled: mutating,
    onSelect: onArchive
  }, {
    id: 'delete',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Delete', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
      "aria-hidden": "true"
    }),
    tone: 'danger',
    separatorBefore: true,
    disabled: mutating,
    onSelect: onDelete
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
    className: "cartlane-pricing-rule-row",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("article", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_7__.cn)('cartlane-pricing-rule-card', rule.planBlocked && 'is-plan-limited'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-pricing-rule-card__head",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
          className: "cartlane-pricing-rule-card__identity",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_7__.cn)('cartlane-pricing-rule-card__icon', `is-${(0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.sanitizeClassName)(rule.ruleType)}`),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(Icon, {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
            className: "cartlane-pricing-rule-card__heading",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
              className: "cartlane-pricing-rule-card__title-row",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("h3", {
                className: "cartlane-pricing-rule-card__title cartlane-type-heading-sm",
                children: rule.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Untitled rule', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(StatusBadge, {
                status: rule.status,
                planBlocked: rule.planBlocked
              })]
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
          className: "cartlane-pricing-rule-card__actions",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("button", {
            className: "cartlane-pricing-action is-primary",
            type: "button",
            onClick: onEdit,
            children: [rule.planBlocked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
              "aria-hidden": "true"
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
              "aria-hidden": "true"
            }), rule.planBlocked ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Details', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Edit', 'cartlane')]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.RowActionsMenu, {
            ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('More rule actions', 'cartlane'),
            menuLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Rule actions', 'cartlane'),
            items: menuItems
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-pricing-rule-card__body",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(RuleMetric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Rule type', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.getRuleTypeLabel)(rule.ruleType)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(RuleMetric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Value', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.formatDiscountValue)(rule)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(RuleMetric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Scope', 'cartlane'),
          value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.formatScope)(rule.conditions)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(RuleMetric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Priority', 'cartlane'),
          value: String(rule.priority ?? 0)
        })]
      }), hasSchedule ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-pricing-rule-card__foot",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
          className: "cartlane-pricing-rule-card__schedule cartlane-type-meta-xs",
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.formatSchedule)(rule.scheduleSettings)
        })]
      }) : null]
    })
  });
}

/***/ },

/***/ 31396
/*!***********************************************************!*\
  !*** ./src/js/components/pricing/PricingRulesLibrary.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PricingRulesLibrary: () => (/* binding */ PricingRulesLibrary)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 92624);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./config.js */ 78080);
/* harmony import */ var _PricingRuleRow_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./PricingRuleRow.jsx */ 22314);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils.js */ 50997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function PricingRulesLibrary({
  access,
  error,
  filteredItems,
  isLoading,
  items,
  mutating,
  ruleTypeFilter,
  search,
  setEditing,
  setError,
  setRuleTypeFilter,
  setSearch,
  setStatusFilter,
  stats,
  statusFilter,
  onArchive,
  onCreate,
  onDelete,
  onDuplicate
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("main", {
    className: "cartlane-pricing-main",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Pricing workspace', 'cartlane'),
    children: [!!error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Alert, {
      type: "error",
      onDismiss: () => setError(''),
      children: error
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
      className: "cartlane-pricing-card cartlane-pricing-library",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-pricing-library__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.CardHeader, {
          className: "cartlane-pricing-library__title-row",
          divider: false,
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Pricing rules', 'cartlane'),
          action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Badge, {
            variant: "neutral",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: %d is the number of pricing rules. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__._x)('%d total', 'pricing rule count badge', 'cartlane'), stats.total)
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.FilterToolbar, {
          className: "cartlane-pricing-tools",
          search: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.SearchField, {
            value: search,
            onChange: setSearch,
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Search pricing rules', 'cartlane'),
            clearable: true
          }),
          filters: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Select, {
              value: statusFilter,
              onChange: setStatusFilter,
              options: _config_js__WEBPACK_IMPORTED_MODULE_3__.STATUS_FILTER_OPTIONS,
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Filter pricing rules by status', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Select, {
              value: ruleTypeFilter,
              onChange: setRuleTypeFilter,
              options: _config_js__WEBPACK_IMPORTED_MODULE_3__.RULE_FILTER_OPTIONS,
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Filter pricing rules by type', 'cartlane')
            })]
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-pricing-summary-strip",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-pricing-summary-strip__copy cartlane-type-meta-xs",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "cartlane-pricing-status-dot",
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: 1: active count, 2: draft count, 3: archived count. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%1$d active · %2$d draft · %3$d archived', 'cartlane'), stats.active, stats.draft, stats.archived)
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          className: "cartlane-pricing-summary-strip__tag cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Priority order', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "cartlane-pricing-rule-list",
        children: isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
          className: "cartlane-pricing-loading",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Spinner, {})
        }) : items.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.EmptyState, {
          icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "h-5 w-5",
            "aria-hidden": "true"
          }),
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('No pricing rules yet.', 'cartlane'),
          description: access?.isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Create your first dynamic pricing or BOGO campaign.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Create a basic pricing or BOGO rule now. Advanced controls stay visible and unlock with Pro.', 'cartlane'),
          action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
            onClick: onCreate,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Create rule', 'cartlane')
          }),
          className: "cartlane-pricing-empty"
        }) : filteredItems.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.EmptyState, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('No rules match this view.', 'cartlane'),
          description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Adjust the search, status, or rule type filter.', 'cartlane'),
          className: "cartlane-pricing-empty"
        }) : filteredItems.map(rule => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_PricingRuleRow_jsx__WEBPACK_IMPORTED_MODULE_4__.PricingRuleRow, {
          rule: rule,
          onEdit: () => setEditing((0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.normalizeRule)(rule)),
          onDuplicate: () => onDuplicate(rule.id),
          onArchive: () => onArchive(rule.id),
          onDelete: () => onDelete(rule),
          mutating: mutating
        }, rule.id))
      })]
    })]
  });
}

/***/ },

/***/ 47488
/*!******************************************************!*\
  !*** ./src/js/components/pricing/PricingSidebar.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PricingSidebar: () => (/* binding */ PricingSidebar)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 82025);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 47720);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 93614);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function PricingRailHeader({
  icon: Icon,
  title,
  meta
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-pricing-rail-header",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-pricing-rail-header__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(Icon, {
        className: "h-3.5 w-3.5"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
      className: "cartlane-type-heading-sm",
      children: title
    }), meta ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-pricing-rail-header__meta",
      children: meta
    }) : null]
  });
}
function SideStat({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-pricing-side-stat",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      className: "cartlane-type-number",
      children: value
    })]
  });
}
function PricingSideSummary({
  stats,
  access
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-pricing-rail-section cartlane-pricing-side-card--summary",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PricingRailHeader, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Pricing status', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-pricing-side-stats",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Pricing status counts', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SideStat, {
        label: access?.isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Active', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Active · 1 max', 'cartlane'),
        value: String(stats.active)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SideStat, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Draft', 'cartlane'),
        value: String(stats.draft)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SideStat, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Plan limited', 'cartlane'),
        value: String(stats.planBlocked)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SideStat, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Total', 'cartlane'),
        value: String(stats.total)
      })]
    })]
  });
}
function SafetyRow({
  index,
  title,
  description,
  locked = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-pricing-guidance-row', locked && 'is-locked'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-pricing-guidance-row__icon cartlane-type-number",
      children: locked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
        className: "h-3.5 w-3.5",
        "aria-hidden": "true"
      }) : index
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-pricing-guidance-row__title-line",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
          children: title
        }), locked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Badge, {
          variant: "neutral",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Pro', 'cartlane')
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        children: description
      })]
    })]
  });
}
function CoverageRow({
  item
}) {
  const Icon = item.icon;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-pricing-guidance-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-pricing-guidance-row__icon', item.count > 0 && 'is-active'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(Icon, {
        className: "h-3.5 w-3.5",
        "aria-hidden": "true"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
        children: item.shortLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.sprintf)(/* translators: %d is the number of pricing rules in a rule type. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%d rules', 'cartlane'), item.count)
      })]
    })]
  });
}
function PricingSidebar({
  stats,
  typeCounts,
  access
}) {
  const usageCapsLocked = !access?.capabilities?.usage_limits;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("aside", {
    className: "cartlane-pricing-sidebar",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Pricing rule guidance', 'cartlane'),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "cartlane-pricing-card cartlane-pricing-side-card cartlane-pricing-rail-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PricingSideSummary, {
        stats: stats,
        access: access
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        id: "cartlane-pricing-safety",
        className: "cartlane-pricing-rail-section",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PricingRailHeader, {
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Conflict safety', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-pricing-guidance-list",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SafetyRow, {
            index: "1",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Priority wins first', 'cartlane'),
            description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Lower priority numbers run before later rules.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SafetyRow, {
            index: "2",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Coupon compatible', 'cartlane'),
            description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Server validation keeps discounts predictable.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SafetyRow, {
            locked: usageCapsLocked,
            index: "3",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Usage caps', 'cartlane'),
            description: usageCapsLocked ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Global and per-customer redemption caps unlock with Pro.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Limit redemptions before campaigns go live.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-pricing-rail-section cartlane-pricing-side-card--coverage",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PricingRailHeader, {
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Rule coverage', 'cartlane'),
          meta: String(stats.total)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-pricing-guidance-list",
          children: typeCounts.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(CoverageRow, {
            item: item
          }, item.value))
        })]
      })]
    })
  });
}

/***/ },

/***/ 78080
/*!*********************************************!*\
  !*** ./src/js/components/pricing/config.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DISCOUNT_OPTIONS: () => (/* binding */ DISCOUNT_OPTIONS),
/* harmony export */   EMPTY_FORM: () => (/* binding */ EMPTY_FORM),
/* harmony export */   RULE_FILTER_OPTIONS: () => (/* binding */ RULE_FILTER_OPTIONS),
/* harmony export */   RULE_OPTIONS: () => (/* binding */ RULE_OPTIONS),
/* harmony export */   SCOPE_OPTIONS: () => (/* binding */ SCOPE_OPTIONS),
/* harmony export */   STATUS_FILTER_OPTIONS: () => (/* binding */ STATUS_FILTER_OPTIONS),
/* harmony export */   STATUS_OPTIONS: () => (/* binding */ STATUS_OPTIONS)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 50168);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 92624);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 63609);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 90700);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 61085);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);


const EMPTY_FORM = {
  id: null,
  title: '',
  status: 'draft',
  ruleType: 'percentage',
  discountType: 'percentage',
  discountValue: '10',
  priority: '10',
  conditions: {
    scope: 'all_products',
    productIds: '',
    categoryIds: '',
    minQuantity: '',
    minSubtotal: '',
    customerRoles: ''
  },
  actions: {
    buyQuantity: '',
    getQuantity: '',
    applyTo: 'matching_items'
  },
  scheduleSettings: {
    startsAt: '',
    endsAt: ''
  },
  usageLimits: {
    maxUses: '',
    perCustomer: ''
  }
};
const STATUS_OPTIONS = [{
  value: 'draft',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Draft', 'cartlane')
}, {
  value: 'active',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Active', 'cartlane')
}, {
  value: 'archived',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Archived', 'cartlane')
}];
const STATUS_FILTER_OPTIONS = [{
  value: '',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('All statuses', 'cartlane')
}, ...STATUS_OPTIONS];
const RULE_OPTIONS = [{
  value: 'percentage',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Percentage discount', 'cartlane'),
  shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Percentage', 'cartlane'),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"]
}, {
  value: 'fixed',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Fixed discount', 'cartlane'),
  shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Fixed', 'cartlane'),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
}, {
  value: 'bogo',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('BOGO', 'cartlane'),
  shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('BOGO', 'cartlane'),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"]
}, {
  value: 'role_based',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Role based', 'cartlane'),
  shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Role based', 'cartlane'),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]
}, {
  value: 'quantity_tier',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Quantity tier', 'cartlane'),
  shortLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Quantity tier', 'cartlane'),
  icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"]
}];
const RULE_FILTER_OPTIONS = [{
  value: '',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('All rule types', 'cartlane')
}, ...RULE_OPTIONS];
const DISCOUNT_OPTIONS = [{
  value: 'percentage',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Percentage', 'cartlane')
}, {
  value: 'fixed',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Fixed amount', 'cartlane')
}, {
  value: 'free',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Free item', 'cartlane')
}];
const SCOPE_OPTIONS = [{
  value: 'all_products',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('All products', 'cartlane')
}, {
  value: 'product_ids',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Product IDs', 'cartlane')
}, {
  value: 'category_ids',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Category IDs', 'cartlane')
}];

/***/ },

/***/ 50997
/*!********************************************!*\
  !*** ./src/js/components/pricing/utils.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   formatDiscountValue: () => (/* binding */ formatDiscountValue),
/* harmony export */   formatLimit: () => (/* binding */ formatLimit),
/* harmony export */   formatRuleCopy: () => (/* binding */ formatRuleCopy),
/* harmony export */   formatRuleOffer: () => (/* binding */ formatRuleOffer),
/* harmony export */   formatRuleSubtitle: () => (/* binding */ formatRuleSubtitle),
/* harmony export */   formatSchedule: () => (/* binding */ formatSchedule),
/* harmony export */   formatScope: () => (/* binding */ formatScope),
/* harmony export */   formatScopeDetail: () => (/* binding */ formatScopeDetail),
/* harmony export */   getConditionChips: () => (/* binding */ getConditionChips),
/* harmony export */   getDiscountTypeLabel: () => (/* binding */ getDiscountTypeLabel),
/* harmony export */   getPricingStats: () => (/* binding */ getPricingStats),
/* harmony export */   getRuleTypeIcon: () => (/* binding */ getRuleTypeIcon),
/* harmony export */   getRuleTypeLabel: () => (/* binding */ getRuleTypeLabel),
/* harmony export */   getTypeCounts: () => (/* binding */ getTypeCounts),
/* harmony export */   listToNumbers: () => (/* binding */ listToNumbers),
/* harmony export */   listToText: () => (/* binding */ listToText),
/* harmony export */   normalizeList: () => (/* binding */ normalizeList),
/* harmony export */   normalizeRule: () => (/* binding */ normalizeRule),
/* harmony export */   payloadFromForm: () => (/* binding */ payloadFromForm),
/* harmony export */   sanitizeClassName: () => (/* binding */ sanitizeClassName)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 92624);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config.js */ 78080);



function normalizeRule(rule = {}) {
  const conditions = {
    ..._config_js__WEBPACK_IMPORTED_MODULE_2__.EMPTY_FORM.conditions,
    ...(rule.conditions || {})
  };
  const actions = {
    ..._config_js__WEBPACK_IMPORTED_MODULE_2__.EMPTY_FORM.actions,
    ...(rule.actions || {})
  };
  conditions.productIds = listToText(conditions.productIds);
  conditions.categoryIds = listToText(conditions.categoryIds);
  conditions.customerRoles = listToText(conditions.customerRoles);
  actions.buyQuantity = String(actions.buyQuantity || '');
  actions.getQuantity = String(actions.getQuantity || '');
  return {
    ..._config_js__WEBPACK_IMPORTED_MODULE_2__.EMPTY_FORM,
    id: rule.id || null,
    planBlocked: Boolean(rule.planBlocked),
    effective: Boolean(rule.effective),
    freeCompatible: rule.freeCompatible !== false,
    title: rule.title || '',
    status: rule.status || 'draft',
    ruleType: rule.ruleType || 'percentage',
    discountType: rule.discountType || 'percentage',
    discountValue: String(rule.discountValue ?? 10),
    priority: String(rule.priority ?? 10),
    conditions,
    actions,
    scheduleSettings: {
      ..._config_js__WEBPACK_IMPORTED_MODULE_2__.EMPTY_FORM.scheduleSettings,
      ...(rule.scheduleSettings || {})
    },
    usageLimits: {
      ..._config_js__WEBPACK_IMPORTED_MODULE_2__.EMPTY_FORM.usageLimits,
      ...(rule.usageLimits || {})
    }
  };
}
function listToText(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item).trim()).filter(Boolean).join(', ');
  }
  return String(value || '');
}
function listToNumbers(value) {
  return String(value || '').split(',').map(item => Number(item.trim())).filter(Boolean);
}
function payloadFromForm(form) {
  return {
    title: form.title.trim(),
    status: form.status,
    ruleType: form.ruleType,
    discountType: form.discountType,
    discountValue: Number(form.discountValue || 0),
    priority: Number(form.priority || 0),
    conditions: {
      ...form.conditions,
      productIds: listToNumbers(form.conditions.productIds),
      categoryIds: listToNumbers(form.conditions.categoryIds),
      customerRoles: String(form.conditions.customerRoles || '').split(',').map(item => item.trim()).filter(Boolean),
      minQuantity: Number(form.conditions.minQuantity || 0),
      minSubtotal: Number(form.conditions.minSubtotal || 0)
    },
    actions: {
      ...form.actions,
      buyQuantity: Number(form.actions.buyQuantity || 0),
      getQuantity: Number(form.actions.getQuantity || 0)
    },
    scheduleSettings: form.scheduleSettings,
    usageLimits: {
      maxUses: Number(form.usageLimits.maxUses || 0),
      perCustomer: Number(form.usageLimits.perCustomer || 0)
    }
  };
}
function getPricingStats(items, filteredItems) {
  const active = items.filter(rule => rule.status === 'active' && !rule.planBlocked).length;
  const planBlocked = items.filter(rule => rule.planBlocked).length;
  const draft = items.filter(rule => rule.status === 'draft').length;
  const archived = items.filter(rule => rule.status === 'archived').length;
  const bogo = items.filter(rule => rule.ruleType === 'bogo').length;
  return {
    active,
    draft,
    archived,
    bogo,
    planBlocked,
    total: items.length,
    filtered: filteredItems.length
  };
}
function getTypeCounts(items) {
  return _config_js__WEBPACK_IMPORTED_MODULE_2__.RULE_OPTIONS.map(option => ({
    ...option,
    count: items.filter(rule => rule.ruleType === option.value).length
  }));
}
function getRuleTypeIcon(ruleType) {
  return _config_js__WEBPACK_IMPORTED_MODULE_2__.RULE_OPTIONS.find(option => option.value === ruleType)?.icon || lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"];
}
function getRuleTypeLabel(ruleType) {
  return _config_js__WEBPACK_IMPORTED_MODULE_2__.RULE_OPTIONS.find(option => option.value === ruleType)?.label || ruleType || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Rule', 'cartlane');
}
function getDiscountTypeLabel(discountType) {
  return _config_js__WEBPACK_IMPORTED_MODULE_2__.DISCOUNT_OPTIONS.find(option => option.value === discountType)?.label || discountType || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Discount', 'cartlane');
}
function formatRuleSubtitle(rule) {
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: rule priority, 2: pricing scope, 3: discount type. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Priority %1$s · %2$s · %3$s action', 'cartlane'), String(rule.priority ?? 0), formatScope(rule.conditions), getDiscountTypeLabel(rule.discountType));
}
function formatRuleOffer(rule) {
  if (rule.ruleType === 'bogo' || rule.discountType === 'free') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: buy quantity, 2: get quantity. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Buy %1$d, get %2$d free', 'cartlane'), Number(rule.actions?.buyQuantity || rule.conditions?.minQuantity || 1), Number(rule.actions?.getQuantity || 1));
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: discount value, 2: discount type. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%1$s using %2$s pricing', 'cartlane'), formatDiscountValue(rule), getDiscountTypeLabel(rule.discountType));
}
function formatRuleCopy(rule) {
  const scope = formatScopeDetail(rule.conditions);
  const roles = normalizeList(rule.conditions?.customerRoles);
  if (roles.length > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: rule scope, 2: customer roles. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Applies to %1$s for customer roles: %2$s.', 'cartlane'), scope, roles.join(', '));
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s is the pricing rule scope. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Applies to %s for eligible customers.', 'cartlane'), scope);
}
function formatDiscountValue(rule) {
  const value = Number(rule.discountValue || 0);
  if (rule.discountType === 'percentage') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s is a discount percentage. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%s%%', 'cartlane'), value.toFixed(2));
  }
  if (rule.discountType === 'free') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Free item', 'cartlane');
  }
  return value.toFixed(2);
}
function formatScope(conditions = {}) {
  if (conditions.scope === 'product_ids') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Product IDs', 'cartlane');
  }
  if (conditions.scope === 'category_ids') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Category IDs', 'cartlane');
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('All products', 'cartlane');
}
function formatScopeDetail(conditions = {}) {
  const productIds = normalizeList(conditions.productIds);
  const categoryIds = normalizeList(conditions.categoryIds);
  if (conditions.scope === 'product_ids' && productIds.length > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d is the number of product IDs. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%d selected products', 'cartlane'), productIds.length);
  }
  if (conditions.scope === 'category_ids' && categoryIds.length > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d is the number of category IDs. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%d selected categories', 'cartlane'), categoryIds.length);
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('all products', 'cartlane');
}
function formatLimit(usageLimits = {}) {
  const maxUses = Number(usageLimits.maxUses || 0);
  const perCustomer = Number(usageLimits.perCustomer || 0);
  if (maxUses > 0 && perCustomer > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: maximum total uses, 2: per customer uses. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%1$d total, %2$d per customer', 'cartlane'), maxUses, perCustomer);
  }
  if (maxUses > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d is the maximum total uses. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__._x)('%d total', 'pricing rule maximum total uses', 'cartlane'), maxUses);
  }
  if (perCustomer > 0) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d is the per customer usage limit. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%d per customer', 'cartlane'), perCustomer);
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Unlimited', 'cartlane');
}
function formatSchedule(schedule = {}) {
  if (schedule.endsAt) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s is the rule end date/time. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Runs until %s', 'cartlane'), schedule.endsAt);
  }
  if (schedule.startsAt) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s is the rule start date/time. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Starts %s', 'cartlane'), schedule.startsAt);
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('No end date', 'cartlane');
}
function getConditionChips(rule) {
  const conditions = rule.conditions || {};
  const chips = [formatScope(conditions)];
  const minQuantity = Number(conditions.minQuantity || 0);
  const minSubtotal = Number(conditions.minSubtotal || 0);
  const roles = normalizeList(conditions.customerRoles);
  if (minQuantity > 0) {
    chips.push((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d is the minimum quantity required. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Min qty: %d', 'cartlane'), minQuantity));
  }
  if (minSubtotal > 0) {
    chips.push((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s is the minimum subtotal required. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Min subtotal: %s', 'cartlane'), minSubtotal.toFixed(2)));
  }
  if (roles.length > 0) {
    chips.push((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s is a comma-separated list of customer roles. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Roles: %s', 'cartlane'), roles.join(', ')));
  } else {
    chips.push((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('All customers', 'cartlane'));
  }
  return chips;
}
function normalizeList(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item).trim()).filter(Boolean);
  }
  return String(value || '').split(',').map(item => item.trim()).filter(Boolean);
}
function sanitizeClassName(value) {
  return String(value || 'default').replace(/[^a-z0-9_-]/gi, '-').toLowerCase();
}

/***/ },

/***/ 71956
/*!************************************!*\
  !*** ./src/css/routes/pricing.css ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);