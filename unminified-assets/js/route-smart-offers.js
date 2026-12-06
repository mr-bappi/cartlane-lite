"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[818],{

/***/ 46749
/*!*******************************************!*\
  !*** ./src/js/components/SmartOffers.jsx ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SmartOffers)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 23867);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 50168);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 3120);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 80339);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../lib/useDebouncedValue.js */ 27205);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../lib/proAccess.js */ 289);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./analytics/shared/utils.js */ 86523);
/* harmony import */ var _smartOffers_RecommendationEditorDrawer_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./smartOffers/RecommendationEditorDrawer.jsx */ 7867);
/* harmony import */ var _smartOffers_OfferTemplateLibrary_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./smartOffers/OfferTemplateLibrary.jsx */ 93811);
/* harmony import */ var _smartOffers_SmartOffersLibrary_jsx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./smartOffers/SmartOffersLibrary.jsx */ 19709);
/* harmony import */ var _smartOffers_templates_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./smartOffers/templates.js */ 9727);
/* harmony import */ var _smartOffers_recipes_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./smartOffers/recipes.js */ 57104);
/* harmony import */ var _css_routes_smart_offers_css__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../css/routes/smart-offers.css */ 3609);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! react/jsx-runtime */ 74848);
















function getStats(items) {
  return items.reduce((stats, campaign) => {
    stats.total += 1;
    if (campaign.effective) stats.active += 1;
    if (campaign.status === 'draft') stats.draft += 1;
    if (campaign.status === 'archived') stats.archived += 1;
    if (campaign.planBlocked) stats.planBlocked += 1;
    return stats;
  }, {
    total: 0,
    active: 0,
    draft: 0,
    archived: 0,
    planBlocked: 0
  });
}
function SummaryCard({
  icon: Icon,
  label,
  value,
  detail,
  primary = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsxs)("section", {
    className: primary ? 'cartlane-recommendations-stat is-primary' : 'cartlane-recommendations-stat',
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)("div", {
      className: "cartlane-recommendations-stat__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(Icon, {})
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)("span", {
      className: "cartlane-recommendations-stat__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)("strong", {
      className: "cartlane-recommendations-stat__value cartlane-type-number tabular-nums",
      children: value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)("span", {
      className: "cartlane-recommendations-stat__detail cartlane-type-meta-xs",
      children: detail
    })]
  });
}
function SmartOffers() {
  const access = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_12__.useProAccess)('smart_offers');
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [statusFilter, setStatusFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [placementFilter, setPlacementFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [editorState, setEditorState] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    open: false,
    mode: 'create',
    campaign: null
  });
  const [deleteTarget, setDeleteTarget] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const debouncedSearch = (0,_lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_11__.useDebouncedValue)(search);
  const {
    data,
    error,
    isLoading,
    isRefetching,
    refetch
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['recommendations', debouncedSearch, statusFilter, placementFilter],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_9__.api.getRecommendations({
      page: 1,
      per_page: 100,
      search: debouncedSearch,
      status: statusFilter,
      placement: placementFilter
    }),
    staleTime: 15_000,
    gcTime: 5 * 60_000,
    retry: false
  });
  const {
    data: analytics
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['recommendations', 'analytics', 30],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_9__.api.getRecommendationAnalytics(30),
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    retry: false
  });
  const items = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => data?.items || [], [data?.items]);
  const stats = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => getStats(items), [items]);
  const activeLimit = Number(access.limits?.active ?? 1);
  const activeQuotaFull = !access.isPro && activeLimit > 0 && stats.active >= activeLimit;
  const deleteMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: id => _api_index_js__WEBPACK_IMPORTED_MODULE_9__.api.deleteRecommendation(id),
    onSuccess: () => {
      setDeleteTarget(null);
      queryClient.invalidateQueries({
        queryKey: ['recommendations']
      });
    }
  });
  const openCreateDrawer = (campaign = null) => setEditorState({
    open: true,
    mode: 'create',
    campaign
  });
  const openEditDrawer = campaign => setEditorState({
    open: true,
    mode: 'edit',
    campaign
  });
  const closeEditorDrawer = () => setEditorState(current => ({
    ...current,
    open: false
  }));
  const openTemplateDrawer = template => openCreateDrawer((0,_smartOffers_templates_js__WEBPACK_IMPORTED_MODULE_18__.campaignFromTemplate)(template));
  const openRecipeDrawer = recipe => openCreateDrawer((0,_smartOffers_recipes_js__WEBPACK_IMPORTED_MODULE_19__.campaignFromRecipe)(recipe));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_10__.PageShell, {
    className: "cartlane-recommendations-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_10__.PageHeader, {
      className: "cartlane-recommendations-hero",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Smart Offers', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Manage product recommendations with one consistent workspace across CartLane Free and Pro.', 'cartlane'),
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_10__.Button, {
        type: "button",
        onClick: () => openCreateDrawer(),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Create Smart Offer', 'cartlane')]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsxs)("section", {
      className: "cartlane-recommendations-summary",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Smart Offers performance summary', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(SummaryCard, {
        primary: true,
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"],
        label: access.isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Active campaigns', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Active · Free 1 max', 'cartlane'),
        value: String(stats.active),
        detail: access.isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.sprintf)(/* translators: %d: total campaign count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%d total campaigns', 'cartlane'), stats.total) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.sprintf)(/* translators: 1: draft count, 2: plan-limited count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('%1$d draft · %2$d plan limited', 'cartlane'), stats.draft, stats.planBlocked)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(SummaryCard, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Accepted', 'cartlane'),
        value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(analytics?.accepted),
        detail: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.sprintf)(/* translators: %s: Smart Offer impression count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('From %s impressions', 'cartlane'), (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatInt)(analytics?.impressions))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(SummaryCard, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Tracked revenue', 'cartlane'),
        value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatMoney)(analytics?.revenue, analytics?.currency),
        detail: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('From accepted Smart Offers', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(SummaryCard, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Conversion rate', 'cartlane'),
        value: (0,_analytics_shared_utils_js__WEBPACK_IMPORTED_MODULE_14__.formatPercent)(analytics?.acceptance_rate),
        detail: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Offer acceptance', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(_smartOffers_OfferTemplateLibrary_jsx__WEBPACK_IMPORTED_MODULE_16__.OfferTemplateLibrary, {
      locked: !access.capabilities?.recipes,
      onUseRecipe: openRecipeDrawer,
      onUseTemplate: openTemplateDrawer
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(_smartOffers_SmartOffersLibrary_jsx__WEBPACK_IMPORTED_MODULE_17__.SmartOffersLibrary, {
      access: access,
      error: error?.message || deleteMutation.error?.message || '',
      items: items,
      isLoading: isLoading,
      isRefetching: isRefetching,
      onCreateCampaign: () => openCreateDrawer(),
      onDeleteCampaign: setDeleteTarget,
      onEditCampaign: openEditDrawer,
      onRefresh: () => refetch(),
      placementFilter: placementFilter,
      search: search,
      setPlacementFilter: setPlacementFilter,
      setSearch: setSearch,
      setStatusFilter: setStatusFilter,
      stats: stats,
      statusFilter: statusFilter
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(_smartOffers_RecommendationEditorDrawer_jsx__WEBPACK_IMPORTED_MODULE_15__.RecommendationEditorDrawer, {
      access: access,
      activeQuotaFull: activeQuotaFull,
      campaign: editorState.campaign,
      mode: editorState.mode,
      onClose: closeEditorDrawer,
      open: editorState.open
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_21__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_10__.ConfirmDialog, {
      open: Boolean(deleteTarget),
      onOpenChange: open => !open && setDeleteTarget(null),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Delete Smart Offer?', 'cartlane'),
      description: deleteTarget ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.sprintf)(/* translators: %s: Smart Offer title. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('“%s” will be permanently deleted. This cannot be undone.', 'cartlane'), deleteTarget.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Untitled Smart Offer', 'cartlane')) : '',
      confirmLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_13__.__)('Delete Smart Offer', 'cartlane'),
      confirmVariant: "danger",
      loading: deleteMutation.isPending,
      onConfirm: () => deleteTarget?.id && deleteMutation.mutate(deleteTarget.id)
    })]
  });
}

/***/ },

/***/ 93811
/*!****************************************************************!*\
  !*** ./src/js/components/smartOffers/OfferTemplateLibrary.jsx ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OfferTemplateLibrary: () => (/* binding */ OfferTemplateLibrary)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 82025);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 25279);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 14954);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 3614);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _templates_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./templates.js */ 9727);
/* harmony import */ var _recipes_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./recipes.js */ 57104);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function TemplateMenuItem({
  template,
  onUseTemplate
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("button", {
    type: "button",
    className: "cartlane-recommendations-quickstart-menu__item",
    onClick: () => onUseTemplate(template),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      className: "cartlane-recommendations-quickstart-menu__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {})
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
      className: "cartlane-recommendations-quickstart-menu__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        children: template.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
        children: [template.stage, " \xB7 ", template.strategy]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
      "aria-hidden": "true"
    })]
  });
}
function RecipeMenuItem({
  recipe,
  onUseRecipe
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("button", {
    type: "button",
    className: "cartlane-recommendations-quickstart-menu__item is-recipe",
    onClick: () => onUseRecipe(recipe),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      className: "cartlane-recommendations-quickstart-menu__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {})
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
      className: "cartlane-recommendations-quickstart-menu__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        children: recipe.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.sprintf)(/* translators: 1: number of campaign steps, 2: recipe goal badge. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%1$d drafts · %2$s', 'cartlane'), recipe.steps.length, recipe.badge)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
      "aria-hidden": "true"
    })]
  });
}
function QuickStartMenu({
  type,
  open,
  onUseTemplate,
  onUseRecipe
}) {
  if (!open) return null;
  const isRecipes = type === 'recipes';
  const items = isRecipes ? _recipes_js__WEBPACK_IMPORTED_MODULE_8__.SMART_OFFER_RECIPES : _templates_js__WEBPACK_IMPORTED_MODULE_7__.SMART_OFFER_TEMPLATES;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-recommendations-quickstart-menu__panel",
    role: "menu",
    "aria-label": isRecipes ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Campaign recipes', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Template presets', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-quickstart-menu__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        children: isRecipes ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Start from recipe', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Start from template', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("small", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Draft only', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-recommendations-quickstart-menu__list",
      children: items.map(item => isRecipes ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(RecipeMenuItem, {
        recipe: item,
        onUseRecipe: onUseRecipe
      }, item.id) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(TemplateMenuItem, {
        template: item,
        onUseTemplate: onUseTemplate
      }, item.id))
    })]
  });
}
function OfferTemplateLibrary({
  locked = false,
  onUseTemplate,
  onUseRecipe
}) {
  const [openMenu, setOpenMenu] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const rootRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!openMenu) return undefined;
    const handlePointerDown = event => {
      if (!rootRef.current?.contains(event.target)) {
        setOpenMenu('');
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [openMenu]);
  const handleUseTemplate = template => {
    onUseTemplate(template);
    setOpenMenu('');
  };
  const handleUseRecipe = recipe => {
    onUseRecipe(recipe);
    setOpenMenu('');
  };
  const toggleMenu = menu => {
    setOpenMenu(current => current === menu ? '' : menu);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
    ref: rootRef,
    className: "cartlane-recommendations-template-launcher",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Smart Offers quick starts', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-template-launcher__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-recommendations-template-launcher__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {})
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h2", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Quick starts', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-type-meta-xs",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Optional draft presets. Real products and targeting are still required.', 'cartlane')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-template-launcher__actions",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Badge, {
        variant: "neutral",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Draft only', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-recommendations-quickstart-menu",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          variant: "secondary",
          onClick: () => !locked && toggleMenu('templates'),
          disabled: locked,
          title: locked ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Templates unlock with CartLane Pro.', 'cartlane') : undefined,
          "aria-expanded": openMenu === 'templates',
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Templates', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(QuickStartMenu, {
          type: "templates",
          open: openMenu === 'templates',
          onUseTemplate: handleUseTemplate,
          onUseRecipe: handleUseRecipe
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-recommendations-quickstart-menu",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          variant: "secondary",
          onClick: () => !locked && toggleMenu('recipes'),
          disabled: locked,
          title: locked ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Recipes unlock with CartLane Pro.', 'cartlane') : undefined,
          "aria-expanded": openMenu === 'recipes',
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Recipes', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(QuickStartMenu, {
          type: "recipes",
          open: openMenu === 'recipes',
          onUseTemplate: handleUseTemplate,
          onUseRecipe: handleUseRecipe
        })]
      })]
    })]
  });
}

/***/ },

/***/ 96379
/*!*********************************************************!*\
  !*** ./src/js/components/smartOffers/ProductPicker.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductPicker: () => (/* binding */ ProductPicker)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 85402);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 10290);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 40799);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 69237);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/useDebouncedValue.js */ 27205);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








function normalizeSearchProduct(item) {
  return {
    id: Number(item?.id || 0),
    title: item?.name || item?.title || '',
    meta: [item?.price_text || item?.price_formatted, item?.sku ? `SKU ${item.sku}` : ''].filter(Boolean).join(' · '),
    imageUrl: item?.image || item?.image_url || item?.imageUrl || ''
  };
}
function normalizeIdList(value) {
  if (!Array.isArray(value)) return [];
  return Array.from(new Set(value.map(item => Number.parseInt(item, 10)).filter(item => Number.isInteger(item) && item > 0)));
}
function normalizeProductItem(productId, item) {
  return {
    id: productId,
    title: item?.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.sprintf)(/* translators: %d is a WooCommerce product ID. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Product #%d', 'cartlane'), productId),
    meta: item?.meta || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Selected product', 'cartlane'),
    imageUrl: item?.imageUrl || ''
  };
}
function ProductPicker({
  label,
  description,
  value,
  onChange,
  error
}) {
  const selectedIds = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => normalizeIdList(value), [value]);
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [isOpen, setIsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const rootRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const generatedId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const fieldId = `cartlane-recommendation-product-search-${String(generatedId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const listboxId = `${fieldId}-results`;
  const debouncedQuery = (0,_lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_8__.useDebouncedValue)(query.trim(), 240);
  const selectedKey = selectedIds.join(',');
  const {
    data: selectedData
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['recommendation-selected-products', selectedKey],
    queryFn: async () => {
      if (selectedIds.length === 0) {
        return {
          items: []
        };
      }
      const responses = await Promise.all(selectedIds.map(productId => _api_index_js__WEBPACK_IMPORTED_MODULE_7__.api.searchProducts({
        id: productId
      }).then(items => ({
        items: (items || []).map(normalizeSearchProduct)
      })).catch(() => ({
        items: []
      }))));
      return {
        items: responses.flatMap(response => response?.items || [])
      };
    },
    enabled: selectedIds.length > 0,
    staleTime: 60_000,
    gcTime: 5 * 60_000
  });
  const {
    data: searchData,
    isLoading,
    isError,
    error: searchError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useInfiniteQuery)({
    queryKey: ['recommendation-product-search', debouncedQuery],
    queryFn: ({
      pageParam
    }) => _api_index_js__WEBPACK_IMPORTED_MODULE_7__.api.searchProductPage({
      q: debouncedQuery,
      page: pageParam
    }),
    initialPageParam: 1,
    getNextPageParam: lastPage => lastPage?.hasMore ? (Number(lastPage.page) || 1) + 1 : undefined,
    enabled: isOpen,
    staleTime: 10_000,
    gcTime: 2 * 60_000
  });
  const selectedById = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const map = new Map();
    (selectedData?.items || []).forEach(item => {
      map.set(Number(item.id), item);
    });
    return map;
  }, [selectedData?.items]);
  const selectedProducts = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => selectedIds.map(productId => normalizeProductItem(productId, selectedById.get(productId))), [selectedById, selectedIds]);
  const searchItems = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => Array.from(new Map((searchData?.pages || []).flatMap(page => page?.items || []).map(normalizeSearchProduct).map(item => [item.id, item])).values()), [searchData?.pages]);
  const availableSearchItems = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => searchItems.filter(item => !selectedIds.includes(Number(item.id))), [searchItems, selectedIds]);
  const showResults = isOpen;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen) return undefined;
    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen]);
  const addProduct = productId => {
    const normalizedId = Number.parseInt(productId, 10);
    if (!Number.isInteger(normalizedId) || normalizedId <= 0 || selectedIds.includes(normalizedId)) {
      return;
    }
    onChange([...selectedIds, normalizedId]);
    setQuery('');
    setIsOpen(false);
  };
  const removeProduct = productId => {
    onChange(selectedIds.filter(id => id !== productId));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
    ref: rootRef,
    className: "cartlane-recommendations-product-picker",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
      className: "cartlane-recommendations-product-picker__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        children: [label && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("label", {
          htmlFor: fieldId,
          className: "cartlane-type-label",
          children: label
        }), description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("p", {
          className: "cartlane-type-meta-xs",
          children: description
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Badge, {
        variant: "neutral",
        rounded: "full",
        size: "xs",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.sprintf)(/* translators: %d is the number of selected products. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('%d selected', 'cartlane'), selectedIds.length)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
      className: "cartlane-recommendations-product-picker__search",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
        className: "cartlane-recommendations-product-picker__search-icon",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("input", {
        id: fieldId,
        type: "search",
        value: query,
        onChange: event => setQuery(event.target.value),
        onFocus: () => setIsOpen(true),
        onKeyDown: event => {
          if (event.key === 'Escape') {
            setIsOpen(false);
          }
        },
        placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Search products by name or SKU', 'cartlane'),
        className: "cartlane-recommendations-product-picker__input cartlane-type-body",
        role: "combobox",
        "aria-autocomplete": "list",
        "aria-controls": showResults ? listboxId : undefined,
        "aria-expanded": showResults
      })]
    }), showResults && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      id: listboxId,
      className: "cartlane-recommendations-product-picker__results",
      role: "listbox",
      children: isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
        className: "cartlane-recommendations-product-picker__message cartlane-type-body",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Searching products...', 'cartlane')
      }) : isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
        className: "cartlane-recommendations-product-picker__message cartlane-type-body",
        role: "alert",
        children: searchError?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Product search is unavailable.', 'cartlane')
      }) : availableSearchItems.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-recommendations-product-picker__message cartlane-type-body",
        children: [hasNextPage ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No unselected products on this page.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No products found.', 'cartlane'), hasNextPage && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("button", {
          type: "button",
          className: "cartlane-recommendations-product-picker__more cartlane-type-button",
          onClick: () => fetchNextPage(),
          disabled: isFetchingNextPage,
          children: isFetchingNextPage ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Loading more products...', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Load more products', 'cartlane')
        })]
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-recommendations-product-picker__list",
        children: [availableSearchItems.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("button", {
          type: "button",
          onClick: () => addProduct(item.id),
          className: "cartlane-recommendations-product-picker__option",
          role: "option",
          "aria-selected": "false",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
            className: "cartlane-recommendations-product-picker__thumb",
            "aria-hidden": "true",
            children: item.imageUrl ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("img", {
              src: item.imageUrl,
              alt: ""
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {})
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("span", {
            className: "cartlane-recommendations-product-picker__option-copy",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("strong", {
              className: "cartlane-type-button",
              children: item.title
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
              className: "cartlane-type-meta-xs",
              children: item.meta || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.sprintf)(/* translators: %d is a WooCommerce product ID. */
              (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Product ID %d', 'cartlane'), item.id)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
            className: "cartlane-recommendations-product-picker__option-id cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.sprintf)(/* translators: %d is a WooCommerce product ID. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('ID %d', 'cartlane'), item.id)
          })]
        }, item.id)), hasNextPage && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("button", {
          type: "button",
          className: "cartlane-recommendations-product-picker__more cartlane-type-button",
          onClick: () => fetchNextPage(),
          disabled: isFetchingNextPage,
          children: isFetchingNextPage ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Loading more products...', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Load more products', 'cartlane')
        })]
      })
    }), selectedProducts.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: "cartlane-recommendations-product-picker__selected",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Selected products', 'cartlane'),
      children: selectedProducts.map(product => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-recommendations-product-picker__chip",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
          className: "cartlane-recommendations-product-picker__thumb",
          "aria-hidden": "true",
          children: product.imageUrl ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("img", {
            src: product.imageUrl,
            alt: ""
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {})
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("span", {
          className: "cartlane-recommendations-product-picker__chip-copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("strong", {
            className: "cartlane-type-button",
            children: product.title
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
            className: "cartlane-type-meta-xs",
            children: product.meta
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("button", {
          type: "button",
          className: "cartlane-recommendations-product-picker__remove",
          onClick: () => removeProduct(product.id),
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.sprintf)(/* translators: %s is a product title. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Remove %s', 'cartlane'), product.title),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          })
        })]
      }, product.id))
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: "cartlane-recommendations-product-picker__empty cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Search and select products instead of typing IDs manually.', 'cartlane')
    }), error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("p", {
      className: "cartlane-recommendations-editor__error cartlane-type-meta-xs",
      children: error
    })]
  });
}

/***/ },

/***/ 7867
/*!**********************************************************************!*\
  !*** ./src/js/components/smartOffers/RecommendationEditorDrawer.jsx ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RecommendationEditorDrawer: () => (/* binding */ RecommendationEditorDrawer)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/useDebouncedValue.js */ 27205);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../rules/RuleBuilder.jsx */ 32476);
/* harmony import */ var _ProductPicker_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./ProductPicker.jsx */ 96379);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ 74848);









const STATUS_OPTIONS = [{
  value: 'draft',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Draft', 'cartlane')
}, {
  value: 'active',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Active', 'cartlane')
}, {
  value: 'archived',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Archived', 'cartlane')
}];
const PLACEMENT_OPTIONS = [{
  value: 'side_cart',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Side Cart', 'cartlane')
}, {
  value: 'product_page',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Product Page', 'cartlane')
}, {
  value: 'checkout',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Checkout', 'cartlane')
}, {
  value: 'post_purchase',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Post-purchase', 'cartlane')
}];
const RECOMMENDATION_TYPE_OPTIONS = [{
  value: 'cart_recommendation',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cart recommendation', 'cartlane')
}, {
  value: 'frequently_bought_together',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Frequently bought together', 'cartlane')
}, {
  value: 'checkout_addon',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Checkout add-on', 'cartlane')
}, {
  value: 'manual_bundle',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Manual bundle', 'cartlane')
}, {
  value: 'recently_viewed',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Recently viewed', 'cartlane')
}];
const SOURCE_TYPE_OPTIONS = [{
  value: 'manual',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Manual products', 'cartlane')
}, {
  value: 'category',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Category based', 'cartlane')
}, {
  value: 'product_based',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Product based', 'cartlane')
}, {
  value: 'cart_based',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cart based', 'cartlane')
}, {
  value: 'order_history',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Order history', 'cartlane')
}];
const SOURCE_STRATEGY_OPTIONS = [{
  value: 'same_category',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Same category', 'cartlane')
}, {
  value: 'cross_sells',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cross-sells', 'cartlane')
}, {
  value: 'upsells',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Upsells', 'cartlane')
}, {
  value: 'manual',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Manual IDs', 'cartlane')
}];
const DEFAULT_FORM = {
  title: '',
  status: 'draft',
  placement: 'side_cart',
  recommendationType: 'cart_recommendation',
  sourceType: 'manual',
  sourceStrategy: 'same_category',
  productIdsText: '',
  sourceIdsText: '',
  priority: '10',
  template: 'default',
  startAt: '',
  endAt: '',
  rules: (0,_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__.ruleGroupFromConditions)({}),
  previewLimit: '3',
  previewCurrentProductId: '',
  previewCandidateIdsText: '',
  previewExcludeIdsText: '',
  previewCartProductIdsText: '',
  previewCartCategoryIdsText: '',
  previewCartSubtotal: '',
  previewCartItemCount: '',
  previewCustomerLoggedIn: 'false',
  previewCustomerRolesText: '',
  previewNow: ''
};
function toDateTimeInput(value) {
  if (!value) return '';
  return String(value).replace(' ', 'T').slice(0, 16);
}
function toApiDateTime(value) {
  if (!value) return null;
  const normalized = String(value).replace('T', ' ').slice(0, 16);
  return normalized.length === 16 ? `${normalized}:00` : normalized;
}
function parseIdList(value) {
  if (!value) return [];
  return Array.from(new Set(String(value).split(/[\s,]+/).map(item => Number.parseInt(item, 10)).filter(item => Number.isInteger(item) && item > 0)));
}
function getSourceValue(campaign) {
  const sourceValue = campaign?.sourceValue ?? campaign?.source_value ?? {};
  if (typeof sourceValue === 'string') {
    try {
      const parsed = JSON.parse(sourceValue);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }
  return sourceValue && typeof sourceValue === 'object' && !Array.isArray(sourceValue) ? sourceValue : {};
}
function sourceIdsFromSourceValue(sourceValue) {
  return sourceValue.categoryIds ?? sourceValue.category_ids ?? sourceValue.productIds ?? sourceValue.product_ids ?? sourceValue.sourceProductId ?? sourceValue.source_product_id ?? [];
}
function formFromCampaign(campaign, mode) {
  if (mode !== 'edit' && !campaign) {
    return {
      ...DEFAULT_FORM,
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('New Smart Offer', 'cartlane')
    };
  }
  const draft = campaign || {};
  const sourceValue = getSourceValue(draft);
  const productIds = Array.isArray(draft.productIds) ? draft.productIds : [];
  const conditions = draft.conditions && typeof draft.conditions === 'object' ? draft.conditions : {};
  const sourceIds = sourceIdsFromSourceValue(sourceValue);
  return {
    ...DEFAULT_FORM,
    title: draft.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('New Smart Offer', 'cartlane'),
    status: draft.status || 'draft',
    placement: draft.placement || 'side_cart',
    recommendationType: draft.recommendationType || 'cart_recommendation',
    sourceType: draft.sourceType || 'manual',
    sourceStrategy: sourceValue.strategy || sourceValue.mode || 'same_category',
    productIdsText: productIds.join(', '),
    sourceIdsText: Array.isArray(sourceIds) ? sourceIds.join(', ') : String(sourceIds || ''),
    priority: String(draft.priority ?? 10),
    template: draft.template || 'default',
    startAt: toDateTimeInput(draft.startAt),
    endAt: toDateTimeInput(draft.endAt),
    rules: (0,_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__.ruleGroupFromConditions)(conditions)
  };
}
function normalizeNumber(value, fallback = 0) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : fallback;
}
function normalizeInteger(value, fallback = 0) {
  const number = Number.parseInt(value, 10);
  return Number.isInteger(number) ? number : fallback;
}
function clampInteger(value, min, max, fallback) {
  return Math.min(max, Math.max(min, normalizeInteger(value, fallback)));
}
function buildPreviewContext(form) {
  const cartProductIds = parseIdList(form.previewCartProductIdsText);
  const cartItemCount = form.previewCartItemCount === '' ? cartProductIds.length : normalizeInteger(form.previewCartItemCount, cartProductIds.length);
  return {
    placement: form.placement,
    limit: clampInteger(form.previewLimit, 1, 12, 3),
    currentProductId: normalizeInteger(form.previewCurrentProductId, 0),
    candidateProductIds: parseIdList(form.previewCandidateIdsText),
    excludeProductIds: parseIdList(form.previewExcludeIdsText),
    cartItems: cartProductIds.map(productId => ({
      product_id: productId
    })),
    cartCategoryIds: parseIdList(form.previewCartCategoryIdsText),
    cartSubtotal: form.previewCartSubtotal === '' ? 0 : normalizeNumber(form.previewCartSubtotal, 0),
    cartItemCount: Math.max(0, cartItemCount),
    customerLoggedIn: form.previewCustomerLoggedIn === 'true',
    customerRoles: String(form.previewCustomerRolesText || '').split(/[\s,]+/).map(role => role.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '')).filter(Boolean),
    now: form.previewNow ? toApiDateTime(form.previewNow) : ''
  };
}
function buildPreviewParams(payload, previewContext) {
  return {
    ...payload,
    ...previewContext
  };
}
function buildPayload(form) {
  const sourceIds = parseIdList(form.sourceIdsText);
  const productIds = parseIdList(form.productIdsText);
  const sourceValue = {};
  if (form.sourceType === 'category') {
    sourceValue.categoryIds = sourceIds;
  }
  if (form.sourceType === 'product_based') {
    sourceValue.strategy = form.sourceStrategy;
    sourceValue.sourceProductId = sourceIds[0] || 0;
    if (form.sourceStrategy === 'manual') {
      sourceValue.productIds = productIds;
    }
  }
  if (form.sourceType === 'cart_based') {
    sourceValue.strategy = form.sourceStrategy;
  }
  const conditions = (0,_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__.normalizeRuleGroup)(form.rules);
  return {
    title: form.title.trim(),
    status: form.status,
    placement: form.placement,
    recommendationType: form.recommendationType,
    sourceType: form.sourceType,
    sourceValue,
    productIds,
    conditions,
    displaySettings: {},
    template: form.template.trim() || 'default',
    priority: Number.parseInt(form.priority, 10),
    startAt: toApiDateTime(form.startAt),
    endAt: toApiDateTime(form.endAt)
  };
}
function validateForm(form) {
  const errors = {};
  const priority = Number.parseInt(form.priority, 10);
  const productIds = parseIdList(form.productIdsText);
  const sourceIds = parseIdList(form.sourceIdsText);
  const ruleErrors = (0,_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__.getRuleValidationErrors)(form.rules);
  if (!form.title.trim()) {
    errors.title = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Campaign title is required.', 'cartlane');
  }
  if (form.title.trim().length > 120) {
    errors.title = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Campaign title must be 120 characters or fewer.', 'cartlane');
  }
  if (!Number.isInteger(priority) || priority < 0 || priority > 999) {
    errors.priority = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Priority must be a number between 0 and 999.', 'cartlane');
  }
  if (form.sourceType === 'manual' && productIds.length === 0) {
    errors.productIdsText = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Add at least one product ID for manual recommendations.', 'cartlane');
  }
  if (form.sourceType === 'category' && sourceIds.length === 0) {
    errors.sourceIdsText = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Add at least one category ID for category-based recommendations.', 'cartlane');
  }
  if (form.sourceType === 'product_based' && sourceIds.length === 0) {
    errors.sourceIdsText = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Add a source product ID for product-based recommendations.', 'cartlane');
  }
  if (ruleErrors.length > 0) {
    errors.rules = ruleErrors;
  }
  if (form.startAt && form.endAt && new Date(form.startAt).getTime() > new Date(form.endAt).getTime()) {
    errors.endAt = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('End date must be after the start date.', 'cartlane');
  }
  return errors;
}
function getBasicRuleValue(group, type) {
  const normalized = (0,_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__.normalizeRuleGroup)(group);
  const condition = (normalized.conditions || []).find(item => item?.type === type && item?.operator === 'gte');
  return condition ? Number(condition.value || 0) : 0;
}
function setBasicRuleValue(group, type, value) {
  const normalized = (0,_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__.normalizeRuleGroup)(group);
  const numericValue = Math.max(0, Number(value || 0));
  const conditions = (normalized.conditions || []).filter(item => item?.type !== type);
  if (numericValue > 0) {
    conditions.push({
      type,
      operator: 'gte',
      value: numericValue
    });
  }
  return {
    ...normalized,
    conditions
  };
}
function sectionHeadingId(sectionKey) {
  return `cartlane-recommendation-editor-${sectionKey}`;
}
function EditorSection({
  icon,
  sectionKey,
  title,
  badge = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Configured', 'cartlane'),
  children
}) {
  const headingId = sectionHeadingId(sectionKey);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("section", {
    className: "cartlane-recommendations-editor__section",
    "aria-labelledby": headingId,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.CardHeader, {
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Badge, {
        variant: "neutral",
        children: badge
      }),
      className: "cartlane-recommendations-editor__section-header",
      headingLevel: "h3",
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Icon, {
        name: icon,
        size: 16
      }),
      title: title,
      titleId: headingId
    }), children && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: "cartlane-recommendations-editor__section-fields",
      children: children
    })]
  });
}
function FieldGrid({
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
    className: "cartlane-recommendations-editor__field-grid",
    children: children
  });
}
function FieldTextArea({
  id,
  value,
  onChange,
  rows = 3,
  ...props
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("textarea", {
    id: id,
    value: value,
    onChange: event => onChange(event.target.value),
    rows: rows,
    className: "cartlane-recommendations-editor__textarea cartlane-type-body",
    ...props
  });
}
function PreviewResultList({
  enabled,
  isFetching,
  error,
  productIds,
  products
}) {
  if (!enabled) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: "cartlane-recommendations-editor__preview-state cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Resolve validation issues before the API preview can run.', 'cartlane')
    });
  }
  if (isFetching) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
      className: "cartlane-recommendations-editor__preview-state",
      role: "status",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Loading Smart Offers preview', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Spinner, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
        className: "cartlane-type-meta-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Resolving preview products...', 'cartlane')
      })]
    });
  }
  if (error) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: "cartlane-recommendations-editor__preview-state is-error cartlane-type-meta-sm",
      children: error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Could not resolve the preview.', 'cartlane')
    });
  }
  if (productIds.length === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: "cartlane-recommendations-editor__preview-state cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('No products match this campaign and preview context yet.', 'cartlane')
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("ul", {
    className: "cartlane-recommendations-editor__preview-products",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Resolved preview products', 'cartlane'),
    children: productIds.map(productId => {
      const product = products.find(item => Number(item.id) === Number(productId));
      const productLabel = product?.name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: %d is a WooCommerce product ID. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Product #%d', 'cartlane'), productId);
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("li", {
        className: "cartlane-recommendations-editor__preview-product",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
          className: "cartlane-recommendations-editor__preview-product-id cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: %d is a WooCommerce product ID. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('ID %d', 'cartlane'), productId)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("strong", {
          className: "cartlane-type-button",
          children: productLabel
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
          className: "cartlane-type-meta-xs",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: %s is the resolved product price. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Price: %s', 'cartlane'), product?.price ?? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Not available', 'cartlane'))
        })]
      }, productId);
    })
  });
}
function RecommendationEditorDrawer({
  access,
  activeQuotaFull = false,
  campaign,
  open,
  mode = 'create',
  onClose,
  onSaved
}) {
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const isEditing = mode === 'edit' && Boolean(campaign);
  const isPro = Boolean(access?.isPro);
  const activeStatusLocked = Boolean(!isPro && activeQuotaFull && !(isEditing && campaign?.status === 'active' && !campaign?.planBlocked));
  const advancedTargeting = Boolean(access?.capabilities?.advanced_targeting);
  const advancedPlacements = Boolean(access?.capabilities?.multiple_placements);
  const recommendationScoring = Boolean(access?.capabilities?.recommendation_scoring);
  const recipesUnlocked = Boolean(access?.capabilities?.recipes);
  const [form, setForm] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => formFromCampaign(campaign, mode));
  const [actionError, setActionError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (open) {
      setForm(formFromCampaign(campaign, mode));
      setActionError('');
    }
  }, [campaign, mode, open]);
  const errors = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => validateForm(form), [form]);
  const payload = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => buildPayload(form), [form]);
  const previewContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => buildPreviewContext(form), [form]);
  const previewParams = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => buildPreviewParams(payload, previewContext), [payload, previewContext]);
  const previewParamsKey = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => JSON.stringify(previewParams), [previewParams]);
  const debouncedPreviewParamsKey = (0,_lib_useDebouncedValue_js__WEBPACK_IMPORTED_MODULE_6__.useDebouncedValue)(previewParamsKey, 360);
  const debouncedPreviewParams = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    try {
      return JSON.parse(debouncedPreviewParamsKey);
    } catch {
      return previewParams;
    }
  }, [debouncedPreviewParamsKey, previewParams]);
  const isValid = Object.keys(errors).length === 0;
  const productCount = payload.productIds.length;
  const previewEnabled = open && isValid;
  const previewQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['recommendations-preview', debouncedPreviewParamsKey],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.previewRecommendation(debouncedPreviewParams),
    enabled: previewEnabled,
    staleTime: 10_000,
    retry: false
  });
  const previewProductIds = Array.isArray(previewQuery.data?.productIds) ? previewQuery.data.productIds : [];
  const previewProducts = Array.isArray(previewQuery.data?.products) ? previewQuery.data.products : [];
  const campaignTitle = form.title.trim() || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('New Smart Offer', 'cartlane');
  const campaignId = Number.parseInt(campaign?.id, 10);
  const hasCampaignId = Number.isInteger(campaignId) && campaignId > 0;
  const refreshCampaigns = () => {
    queryClient.invalidateQueries({
      queryKey: ['recommendations']
    });
  };
  const closeAfterSuccess = (nextCampaign = null) => {
    refreshCampaigns();
    onSaved?.(nextCampaign);
    onClose();
  };
  const saveMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: () => {
      if (isEditing && !hasCampaignId) {
        throw new Error((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Smart Offer ID is missing.', 'cartlane'));
      }
      return isEditing ? _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.updateRecommendation(campaignId, payload) : _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.createRecommendation(payload);
    },
    onSuccess: savedCampaign => closeAfterSuccess(savedCampaign),
    onError: error => setActionError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Could not save Smart Offer.', 'cartlane'))
  });
  const archiveMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.archiveRecommendation(campaignId),
    onSuccess: archivedCampaign => closeAfterSuccess(archivedCampaign),
    onError: error => setActionError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Could not archive Smart Offer.', 'cartlane'))
  });
  const duplicateMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.duplicateRecommendation(campaignId),
    onSuccess: duplicatedCampaign => closeAfterSuccess(duplicatedCampaign),
    onError: error => setActionError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Could not duplicate Smart Offer.', 'cartlane'))
  });
  const readOnlyPlanBlocked = Boolean(!isPro && campaign?.planBlocked);
  const isMutating = saveMutation.isPending || archiveMutation.isPending || duplicateMutation.isPending;
  const updateField = (field, value) => {
    setActionError('');
    setForm(current => ({
      ...current,
      [field]: value
    }));
  };
  const handleSave = () => {
    if (!isValid || isMutating || readOnlyPlanBlocked) {
      return;
    }
    setActionError('');
    saveMutation.mutate();
  };
  const handleArchive = () => {
    if (!isEditing || !hasCampaignId || isMutating) {
      return;
    }
    setActionError('');
    archiveMutation.mutate();
  };
  const handleDuplicate = () => {
    if (!isEditing || !hasCampaignId || isMutating) {
      return;
    }
    setActionError('');
    duplicateMutation.mutate();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIDialog, {
    open: open,
    onOpenChange: nextOpen => !nextOpen && onClose(),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIDrawerContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-recommendations-editor",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIDialogIdentityHeader, {
        className: "cartlane-recommendations-editor__header",
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Icon, {
          name: "upsell",
          size: 17
        }),
        title: campaignTitle,
        description: isEditing ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: 1: campaign status, 2: number of products. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Save edits for this campaign. Status: %1$s. Products: %2$d.', 'cartlane'), form.status, productCount) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Configure campaign fields, validate the payload, and save a draft Smart Offer.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-recommendations-editor__body",
        children: [!!actionError && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Alert, {
          type: "error",
          onDismiss: () => setActionError(''),
          children: actionError
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
          className: "cartlane-recommendations-editor__sections",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(EditorSection, {
            icon: "document",
            sectionKey: "details",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Details', 'cartlane'),
            badge: isValid ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Valid', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Needs input', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Campaign name', 'cartlane'),
                error: errors.title,
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  value: form.title,
                  onChange: event => updateField('title', event.target.value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Example: Cart drawer accessory offer', 'cartlane')
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Status', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Select, {
                  value: form.status,
                  onChange: value => updateField('status', value),
                  options: STATUS_OPTIONS.map(option => ({
                    ...option,
                    disabled: option.value === 'active' && activeStatusLocked
                  }))
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Priority', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Lower or higher priority can be used later to order competing campaigns.', 'cartlane'),
                error: errors.priority,
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  type: "number",
                  min: "0",
                  max: "999",
                  value: form.priority,
                  onChange: event => updateField('priority', event.target.value)
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Template key', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  value: form.template,
                  disabled: !recipesUnlocked,
                  onChange: event => updateField('template', event.target.value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('default', 'cartlane')
                })
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(EditorSection, {
            icon: "target",
            sectionKey: "placement",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Placement', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Placement', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Select, {
                  value: form.placement,
                  onChange: value => updateField('placement', value),
                  options: PLACEMENT_OPTIONS.map(option => ({
                    ...option,
                    disabled: option.value !== 'side_cart' && !advancedPlacements
                  }))
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Recommendation type', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Select, {
                  value: form.recommendationType,
                  onChange: value => updateField('recommendationType', value),
                  options: RECOMMENDATION_TYPE_OPTIONS.map(option => ({
                    ...option,
                    disabled: option.value !== 'cart_recommendation' && !recommendationScoring
                  }))
                })
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(EditorSection, {
            icon: "gift",
            sectionKey: "products",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Products', 'cartlane'),
            badge: productCount > 0 || form.sourceType !== 'manual' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Configured', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Needs products', 'cartlane'),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Source type', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Select, {
                  value: form.sourceType,
                  onChange: value => updateField('sourceType', value),
                  options: SOURCE_TYPE_OPTIONS.map(option => ({
                    ...option,
                    disabled: option.value !== 'manual' && !recommendationScoring
                  }))
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Source strategy', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Select, {
                  value: form.sourceStrategy,
                  disabled: !recommendationScoring,
                  onChange: value => updateField('sourceStrategy', value),
                  options: SOURCE_STRATEGY_OPTIONS
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
              className: "cartlane-recommendations-editor__product-picker-wrap",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_ProductPicker_jsx__WEBPACK_IMPORTED_MODULE_9__.ProductPicker, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Recommended products', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Search WooCommerce products and build the offer selection visually.', 'cartlane'),
                value: parseIdList(form.productIdsText),
                onChange: ids => updateField('productIdsText', ids.join(', ')),
                error: errors.productIdsText
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Source IDs', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Use category IDs for category campaigns or source product IDs for product-based campaigns.', 'cartlane'),
                error: errors.sourceIdsText,
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FieldTextArea, {
                  value: form.sourceIdsText,
                  disabled: !recommendationScoring,
                  onChange: value => updateField('sourceIdsText', value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('45, 78', 'cartlane')
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Advanced product IDs', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Optional fallback for bulk paste or support workflows. Search selection stays in sync.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FieldTextArea, {
                  value: form.productIdsText,
                  disabled: !recommendationScoring,
                  onChange: value => updateField('productIdsText', value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('101, 102, 103', 'cartlane'),
                  rows: 2
                })
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(EditorSection, {
            icon: "target",
            sectionKey: "rules",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Targeting rules', 'cartlane'),
            badge: payload.conditions.conditions.length > 0 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Targeted', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Open targeting', 'cartlane'),
            children: advancedTargeting ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_8__.RuleBuilder, {
              value: form.rules,
              onChange: rules => updateField('rules', rules),
              errors: errors.rules || []
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
              className: "cartlane-recommendations-editor__basic-targeting",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Minimum cart subtotal', 'cartlane'),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                    type: "number",
                    min: "0",
                    step: "0.01",
                    value: getBasicRuleValue(form.rules, 'cart_subtotal'),
                    onChange: event => updateField('rules', setBasicRuleValue(form.rules, 'cart_subtotal', event.target.value))
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Minimum cart items', 'cartlane'),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                    type: "number",
                    min: "0",
                    step: "1",
                    value: getBasicRuleValue(form.rules, 'cart_item_count'),
                    onChange: event => updateField('rules', setBasicRuleValue(form.rules, 'cart_item_count', event.target.value))
                  })
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("p", {
                className: "cartlane-type-meta-sm",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Advanced shopper, product, role, and nested targeting unlock with Pro.', 'cartlane')
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(EditorSection, {
            icon: "calendar",
            sectionKey: "schedule",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Schedule', 'cartlane'),
            badge: form.startAt || form.endAt ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Scheduled', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Always on', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Start at', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  type: "datetime-local",
                  disabled: !advancedTargeting,
                  value: form.startAt,
                  onChange: event => updateField('startAt', event.target.value)
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('End at', 'cartlane'),
                error: errors.endAt,
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  type: "datetime-local",
                  disabled: !advancedTargeting,
                  value: form.endAt,
                  onChange: event => updateField('endAt', event.target.value)
                })
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(EditorSection, {
            icon: "analytics",
            sectionKey: "preview",
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Preview', 'cartlane'),
            badge: previewQuery.isFetching ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Refreshing', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('API preview', 'cartlane'),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Preview limit', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Maximum products to resolve from the recommendation engine.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  type: "number",
                  min: "1",
                  max: "12",
                  value: form.previewLimit,
                  onChange: event => updateField('previewLimit', event.target.value)
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Current product ID', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Used for product-page and same-category preview contexts.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  type: "number",
                  min: "0",
                  value: form.previewCurrentProductId,
                  onChange: event => updateField('previewCurrentProductId', event.target.value),
                  placeholder: "0"
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Candidate product IDs', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Optional catalog candidates for category and same-category resolution.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FieldTextArea, {
                  value: form.previewCandidateIdsText,
                  onChange: value => updateField('previewCandidateIdsText', value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('301, 302, 303', 'cartlane')
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Exclude product IDs', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Products to remove from this preview result.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FieldTextArea, {
                  value: form.previewExcludeIdsText,
                  onChange: value => updateField('previewExcludeIdsText', value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('401, 402', 'cartlane')
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cart product IDs', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Used to simulate in-cart exclusions and cart-based recommendations.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FieldTextArea, {
                  value: form.previewCartProductIdsText,
                  onChange: value => updateField('previewCartProductIdsText', value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('201, 202', 'cartlane')
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cart category IDs', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Used by category targeting rules in the preview context.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FieldTextArea, {
                  value: form.previewCartCategoryIdsText,
                  onChange: value => updateField('previewCartCategoryIdsText', value),
                  placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('12, 14', 'cartlane')
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(FieldGrid, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
                className: "cartlane-recommendations-editor__preview-context-grid",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cart subtotal', 'cartlane'),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                    type: "number",
                    min: "0",
                    step: "0.01",
                    value: form.previewCartSubtotal,
                    onChange: event => updateField('previewCartSubtotal', event.target.value),
                    placeholder: "0.00"
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cart item count', 'cartlane'),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                    type: "number",
                    min: "0",
                    value: form.previewCartItemCount,
                    onChange: event => updateField('previewCartItemCount', event.target.value),
                    placeholder: "0"
                  })
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
                className: "cartlane-recommendations-editor__preview-context-grid",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Customer logged in', 'cartlane'),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Select, {
                    value: form.previewCustomerLoggedIn,
                    onChange: value => updateField('previewCustomerLoggedIn', value),
                    options: [{
                      value: 'false',
                      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('No', 'cartlane')
                    }, {
                      value: 'true',
                      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Yes', 'cartlane')
                    }]
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Customer roles', 'cartlane'),
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                    value: form.previewCustomerRolesText,
                    onChange: event => updateField('previewCustomerRolesText', event.target.value),
                    placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('customer, wholesale_customer', 'cartlane')
                  })
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FieldGrid, {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.FormField, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Preview date/time', 'cartlane'),
                description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Optional date used by date range targeting rules.', 'cartlane'),
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.UIInput, {
                  type: "datetime-local",
                  value: form.previewNow,
                  onChange: event => updateField('previewNow', event.target.value)
                })
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("dl", {
              className: "cartlane-recommendations-editor__payload-grid",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dt", {
                  className: "cartlane-type-label",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Payload products', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dd", {
                  className: "cartlane-type-meta-sm",
                  children: String(payload.productIds.length)
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dt", {
                  className: "cartlane-type-label",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Rules', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dd", {
                  className: "cartlane-type-meta-sm",
                  children: String(payload.conditions.conditions.length)
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dt", {
                  className: "cartlane-type-label",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Resolved products', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dd", {
                  className: "cartlane-type-meta-sm",
                  children: String(previewProductIds.length)
                })]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
              className: "cartlane-recommendations-editor__preview-panel",
              "aria-live": "polite",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(PreviewResultList, {
                enabled: previewEnabled,
                isFetching: previewQuery.isFetching,
                error: previewQuery.error,
                productIds: previewProductIds,
                products: previewProducts
              })
            })]
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("footer", {
        className: "cartlane-recommendations-editor__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Button, {
          type: "button",
          variant: "secondary",
          size: "sm",
          onClick: onClose,
          disabled: isMutating,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Close', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
          className: "cartlane-recommendations-editor__footer-actions",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
            className: "cartlane-type-meta-xs",
            "aria-live": "polite",
            children: isValid ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Form validation passed.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Save is disabled until validation passes.', 'cartlane')
          }), isEditing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
            className: "cartlane-recommendations-editor__secondary-actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Button, {
              type: "button",
              variant: "secondary",
              size: "sm",
              onClick: handleDuplicate,
              disabled: !hasCampaignId || isMutating,
              loading: duplicateMutation.isPending,
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Duplicate', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Button, {
              type: "button",
              variant: "secondary",
              size: "sm",
              onClick: handleArchive,
              disabled: !hasCampaignId || isMutating || form.status === 'archived',
              loading: archiveMutation.isPending,
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Archive', 'cartlane')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Button, {
            type: "button",
            size: "sm",
            onClick: handleSave,
            disabled: !isValid || isMutating || readOnlyPlanBlocked,
            loading: saveMutation.isPending,
            children: isEditing ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Save changes', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Create Smart Offer', 'cartlane')
          })]
        })]
      })]
    })
  });
}

/***/ },

/***/ 19709
/*!**************************************************************!*\
  !*** ./src/js/components/smartOffers/SmartOffersLibrary.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SmartOffersLibrary: () => (/* binding */ SmartOffersLibrary)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 30166);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 14954);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 80339);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 73175);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 9294);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




const STATUS_OPTIONS = [{
  value: '',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('All statuses', 'cartlane')
}, {
  value: 'active',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Active', 'cartlane')
}, {
  value: 'draft',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Draft', 'cartlane')
}, {
  value: 'archived',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Archived', 'cartlane')
}];
const PLACEMENT_OPTIONS = [{
  value: '',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('All placements', 'cartlane')
}, {
  value: 'side_cart',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Side Cart', 'cartlane')
}, {
  value: 'product_page',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Product Page', 'cartlane')
}, {
  value: 'checkout',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Checkout', 'cartlane')
}, {
  value: 'post_purchase',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Post-purchase', 'cartlane')
}];
const STATUS_VARIANTS = {
  active: 'success',
  draft: 'warning',
  archived: 'neutral'
};
const STATUS_LABELS = {
  active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Active', 'cartlane'),
  draft: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Draft', 'cartlane'),
  archived: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Archived', 'cartlane')
};
const PLACEMENT_LABELS = {
  side_cart: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Side Cart', 'cartlane'),
  product_page: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Product Page', 'cartlane'),
  checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Checkout', 'cartlane'),
  post_purchase: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Post-purchase', 'cartlane')
};
const PLAN_BLOCKED_REASON_LABELS = {
  quota: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Free active quota is already used by a higher-priority campaign.', 'cartlane'),
  placement: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('This placement requires CartLane Pro.', 'cartlane'),
  recommendation_type: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('This recommendation strategy requires CartLane Pro.', 'cartlane'),
  source_type: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Automatic recommendation sources require CartLane Pro.', 'cartlane'),
  template: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('This Smart Offer template requires CartLane Pro.', 'cartlane'),
  schedule: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Scheduled Smart Offers require CartLane Pro.', 'cartlane'),
  products: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Add at least one product to make this campaign eligible in CartLane Free.', 'cartlane'),
  targeting: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('This campaign uses advanced targeting that requires CartLane Pro.', 'cartlane')
};
function planBlockedReasonLabel(reason) {
  return PLAN_BLOCKED_REASON_LABELS[reason] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('This active campaign cannot execute under the current plan.', 'cartlane');
}
const TYPE_LABELS = {
  cart_recommendation: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Cart recommendation', 'cartlane'),
  frequently_bought_together: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Frequently bought together', 'cartlane'),
  checkout_addon: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Checkout add-on', 'cartlane'),
  manual_bundle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Manual bundle', 'cartlane'),
  recently_viewed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Recently viewed', 'cartlane')
};
function CampaignStatus({
  status,
  planBlocked
}) {
  if (planBlocked) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Badge, {
      variant: "warning",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Plan limited', 'cartlane')
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Badge, {
    variant: STATUS_VARIANTS[status] || 'neutral',
    children: STATUS_LABELS[status] || status || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Draft', 'cartlane')
  });
}
function CampaignMetric({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-recommendations-row__metric",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      className: "cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
      className: "cartlane-type-number tabular-nums",
      children: value
    })]
  });
}
function CampaignRow({
  campaign,
  onDeleteCampaign,
  onEditCampaign
}) {
  const productCount = Array.isArray(campaign.productIds) ? campaign.productIds.length : 0;
  const placement = PLACEMENT_LABELS[campaign.placement] || campaign.placement || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Side Cart', 'cartlane');
  const recommendationType = TYPE_LABELS[campaign.recommendationType] || campaign.recommendationType || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Cart recommendation', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("article", {
    className: "cartlane-recommendations-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-row__main",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-recommendations-row__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {})
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-recommendations-row__copy",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-recommendations-row__title-line",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h3", {
            className: "cartlane-type-heading-sm",
            children: campaign.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Untitled smart offer', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(CampaignStatus, {
            status: campaign.status,
            planBlocked: campaign.planBlocked
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-type-meta-xs",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: 1: recommendation type, 2: placement label. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('%1$s for %2$s', 'cartlane'), recommendationType, placement)
        }), campaign.planBlocked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-recommendations-row__blocked-reason cartlane-type-meta-xs",
          children: planBlockedReasonLabel(campaign.planBlockedReason)
        }) : null]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-row__actions",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-recommendations-row__metrics",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(CampaignMetric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Products', 'cartlane'),
          value: String(productCount)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(CampaignMetric, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Priority', 'cartlane'),
          value: String(campaign.priority ?? 0)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-recommendations-row__button-group",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
          className: "cartlane-recommendations-row__open-button",
          type: "button",
          variant: "secondary",
          size: "sm",
          onClick: () => onEditCampaign(campaign),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            className: "cartlane-recommendations-row__open-icon",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
              className: "h-4 w-4"
            })
          }), campaign.planBlocked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            children: campaign.planBlocked ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Details', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Open', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
          type: "button",
          variant: "secondary",
          size: "sm",
          onClick: () => onDeleteCampaign(campaign),
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Delete Smart Offer', 'cartlane'),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })
        })]
      })]
    })]
  });
}
function SmartOffersLibrary({
  access,
  error,
  items,
  isLoading,
  isRefetching,
  onCreateCampaign,
  onDeleteCampaign,
  onEditCampaign,
  onRefresh,
  placementFilter,
  search,
  setPlacementFilter,
  setSearch,
  setStatusFilter,
  stats,
  statusFilter
}) {
  const hasItems = items.length > 0;
  const hasFilters = Boolean(search || statusFilter || placementFilter);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
    className: "cartlane-recommendations-library",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Smart Offers library', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-library__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.CardHeader, {
        className: "cartlane-recommendations-library__title-row",
        divider: false,
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Campaign library', 'cartlane'),
        action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Badge, {
          variant: "neutral",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: %d is the number of Smart Offers campaigns. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('%d total', 'cartlane'), stats.total)
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.FilterToolbar, {
        className: "cartlane-recommendations-tools",
        search: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.SearchField, {
          value: search,
          onChange: setSearch,
          placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Search Smart Offers', 'cartlane'),
          ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Search Smart Offers campaigns', 'cartlane'),
          clearable: true
        }),
        filters: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Select, {
            value: statusFilter,
            onChange: setStatusFilter,
            options: STATUS_OPTIONS,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Filter Smart Offers by status', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Select, {
            value: placementFilter,
            onChange: setPlacementFilter,
            options: PLACEMENT_OPTIONS.map(option => ({
              ...option,
              disabled: Boolean(option.value && option.value !== 'side_cart' && !access?.capabilities?.multiple_placements)
            })),
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Filter Smart Offers by placement', 'cartlane')
          })]
        }),
        action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
          className: "cartlane-recommendations-refresh-button",
          type: "button",
          variant: "secondary",
          onClick: onRefresh,
          disabled: isLoading || isRefetching,
          "aria-busy": isRefetching,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: isRefetching ? 'h-4 w-4 is-refreshing' : 'h-4 w-4',
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Refresh', 'cartlane')]
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-summary-strip",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-recommendations-status-dot",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: 1: active count, 2: draft count, 3: archived count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('%1$d active · %2$d draft · %3$d archived', 'cartlane'), stats.active, stats.draft, stats.archived)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-recommendations-list",
      children: [!!error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Alert, {
        type: "error",
        children: error
      }), isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-recommendations-loading",
        role: "status",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Loading Smart Offers', 'cartlane'),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Spinner, {})
      }) : !hasItems && !hasFilters ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.EmptyState, {
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: "h-5 w-5",
          "aria-hidden": "true"
        }),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('No Smart Offers yet.', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Campaigns will appear here after they are created.', 'cartlane'),
        action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
          type: "button",
          onClick: onCreateCampaign,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Create Smart Offer', 'cartlane')]
        }),
        className: "cartlane-recommendations-empty"
      }) : !hasItems ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.EmptyState, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('No campaigns match this view.', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Adjust the search, status, or placement filter.', 'cartlane'),
        className: "cartlane-recommendations-empty"
      }) : items.map(campaign => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(CampaignRow, {
        campaign: campaign,
        onDeleteCampaign: onDeleteCampaign,
        onEditCampaign: onEditCampaign
      }, campaign.id))]
    })]
  });
}

/***/ },

/***/ 57104
/*!**************************************************!*\
  !*** ./src/js/components/smartOffers/recipes.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SMART_OFFER_RECIPES: () => (/* binding */ SMART_OFFER_RECIPES),
/* harmony export */   campaignFromRecipe: () => (/* binding */ campaignFromRecipe)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _templates_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./templates.js */ 9727);


function templateById(templateId) {
  return _templates_js__WEBPACK_IMPORTED_MODULE_1__.SMART_OFFER_TEMPLATES.find(template => template.id === templateId) || _templates_js__WEBPACK_IMPORTED_MODULE_1__.SMART_OFFER_TEMPLATES[0];
}
function recipeStep(templateId, title, note) {
  const template = templateById(templateId);
  return {
    id: templateId,
    title,
    note,
    stage: template.stage,
    strategy: template.strategy,
    template
  };
}
const SMART_OFFER_RECIPES = [{
  id: 'cart_drawer_aov_lift',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Cart drawer AOV lift', 'cartlane'),
  goal: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Start with a low-friction side-cart add-on, then test checkout add-ons after product selection is confirmed.', 'cartlane'),
  badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('AOV', 'cartlane'),
  steps: [recipeStep('side_cart_manual_accessories', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart accessory draft', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add one to three simple add-ons that fit the cart drawer.', 'cartlane')), recipeStep('checkout_manual_addon', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout add-on draft', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reuse proven add-ons near the final checkout decision.', 'cartlane'))]
}, {
  id: 'product_page_bundle_starter',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Product page bundle starter', 'cartlane'),
  goal: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Build a product-page comparison moment with same-category recommendations before moving the offer into cart.', 'cartlane'),
  badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Bundle', 'cartlane'),
  steps: [recipeStep('product_page_fbt_same_category', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Frequently bought together draft', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Choose a source product and candidates that shoppers compare together.', 'cartlane')), recipeStep('cart_based_cross_sells', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Cart follow-up draft', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Use WooCommerce cross-sells once the product reaches the cart.', 'cartlane'))]
}, {
  id: 'checkout_value_booster',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout value booster', 'cartlane'),
  goal: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create a focused checkout add-on campaign for small services, handling, refills, or warranty-style extras.', 'cartlane'),
  badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane'),
  steps: [recipeStep('checkout_manual_addon', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout add-on draft', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Pick one-click add-on products and keep the campaign focused.', 'cartlane'))]
}, {
  id: 'category_merchandising_starter',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Category merchandising starter', 'cartlane'),
  goal: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Use category-led recommendations for seasonal collections or curated product groups.', 'cartlane'),
  badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Category', 'cartlane'),
  steps: [recipeStep('category_product_recommendation', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Category recommendation draft', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add category IDs and candidate products before previewing.', 'cartlane')), recipeStep('product_page_fbt_same_category', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Product-page bundle draft', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Layer a product-page bundle once the category group is ready.', 'cartlane'))]
}];
function campaignFromRecipe(recipe) {
  const firstStep = recipe?.steps?.[0];
  const template = firstStep?.template || _templates_js__WEBPACK_IMPORTED_MODULE_1__.SMART_OFFER_TEMPLATES[0];
  const campaign = (0,_templates_js__WEBPACK_IMPORTED_MODULE_1__.campaignFromTemplate)(template);
  return {
    ...campaign,
    title: firstStep?.title || campaign.title,
    template: `recipe_${recipe?.id || template.id}`,
    displaySettings: {
      ...(campaign.displaySettings || {}),
      recipeId: recipe?.id || '',
      recipeTitle: recipe?.title || '',
      recipeStep: firstStep?.id || template.id
    }
  };
}

/***/ },

/***/ 9727
/*!****************************************************!*\
  !*** ./src/js/components/smartOffers/templates.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SMART_OFFER_TEMPLATES: () => (/* binding */ SMART_OFFER_TEMPLATES),
/* harmony export */   campaignFromTemplate: () => (/* binding */ campaignFromTemplate)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../rules/RuleBuilder.jsx */ 32476);


function emptyRuleGroup() {
  return (0,_rules_RuleBuilder_jsx__WEBPACK_IMPORTED_MODULE_1__.ruleGroupFromConditions)({});
}
const SMART_OFFER_TEMPLATES = [{
  id: 'side_cart_manual_accessories',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart accessory offer', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recommend hand-picked add-ons while the cart drawer is open.', 'cartlane'),
  stage: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side Cart', 'cartlane'),
  strategy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Manual products', 'cartlane'),
  fit: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Best for warranties, samples, bundles, and low-friction accessories.', 'cartlane'),
  requirements: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add real simple product IDs before saving this campaign.', 'cartlane'),
  campaign: {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side cart accessory offer', 'cartlane'),
    status: 'draft',
    placement: 'side_cart',
    recommendationType: 'cart_recommendation',
    sourceType: 'manual',
    sourceValue: {},
    productIds: [],
    conditions: emptyRuleGroup(),
    displaySettings: {},
    template: 'side_cart_manual_accessories',
    priority: 10
  }
}, {
  id: 'product_page_fbt_same_category',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Product page frequently bought together', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Create a product-page bundle block using related products from the same category.', 'cartlane'),
  stage: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Product Page', 'cartlane'),
  strategy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Same-category FBT', 'cartlane'),
  fit: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Best for complementary catalog items that shoppers compare together.', 'cartlane'),
  requirements: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add a source product ID and candidate product IDs before testing the preview.', 'cartlane'),
  campaign: {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Frequently bought together offer', 'cartlane'),
    status: 'draft',
    placement: 'product_page',
    recommendationType: 'frequently_bought_together',
    sourceType: 'product_based',
    sourceValue: {
      strategy: 'same_category',
      sourceProductId: 0
    },
    productIds: [],
    conditions: emptyRuleGroup(),
    displaySettings: {},
    template: 'product_page_fbt_same_category',
    priority: 10
  }
}, {
  id: 'checkout_manual_addon',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout add-on offer', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Offer one-click add-ons near the final checkout decision.', 'cartlane'),
  stage: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane'),
  strategy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Manual add-ons', 'cartlane'),
  fit: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Best for gift wrap, priority handling, refills, or small premium extras.', 'cartlane'),
  requirements: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add real add-on product IDs before saving this campaign.', 'cartlane'),
  campaign: {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout add-on offer', 'cartlane'),
    status: 'draft',
    placement: 'checkout',
    recommendationType: 'checkout_addon',
    sourceType: 'manual',
    sourceValue: {},
    productIds: [],
    conditions: emptyRuleGroup(),
    displaySettings: {},
    template: 'checkout_manual_addon',
    priority: 10
  }
}, {
  id: 'cart_based_cross_sells',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Cart-based cross-sells', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Resolve cross-sell products from items already in the cart.', 'cartlane'),
  stage: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Side Cart', 'cartlane'),
  strategy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Cart-based cross-sells', 'cartlane'),
  fit: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Best when WooCommerce cross-sell relationships are already curated.', 'cartlane'),
  requirements: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No products are preselected. Preview with cart product IDs before activating.', 'cartlane'),
  campaign: {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Cart-based cross-sell offer', 'cartlane'),
    status: 'draft',
    placement: 'side_cart',
    recommendationType: 'cart_recommendation',
    sourceType: 'cart_based',
    sourceValue: {
      strategy: 'cross_sells'
    },
    productIds: [],
    conditions: emptyRuleGroup(),
    displaySettings: {},
    template: 'cart_based_cross_sells',
    priority: 10
  }
}, {
  id: 'category_product_recommendation',
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Category-based product recommendation', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recommend products from selected WooCommerce categories.', 'cartlane'),
  stage: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Product Page', 'cartlane'),
  strategy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Category based', 'cartlane'),
  fit: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Best for collection-level merchandising and seasonal product groups.', 'cartlane'),
  requirements: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add category IDs and candidate product IDs before using the preview.', 'cartlane'),
  campaign: {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Category recommendation offer', 'cartlane'),
    status: 'draft',
    placement: 'product_page',
    recommendationType: 'cart_recommendation',
    sourceType: 'category',
    sourceValue: {
      categoryIds: []
    },
    productIds: [],
    conditions: emptyRuleGroup(),
    displaySettings: {},
    template: 'category_product_recommendation',
    priority: 10
  }
}];
function campaignFromTemplate(template) {
  return {
    ...template.campaign,
    conditions: template.campaign.conditions || emptyRuleGroup(),
    sourceValue: {
      ...(template.campaign.sourceValue || {})
    },
    productIds: Array.isArray(template.campaign.productIds) ? [...template.campaign.productIds] : [],
    displaySettings: {
      ...(template.campaign.displaySettings || {})
    }
  };
}

/***/ },

/***/ 3609
/*!*****************************************!*\
  !*** ./src/css/routes/smart-offers.css ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);