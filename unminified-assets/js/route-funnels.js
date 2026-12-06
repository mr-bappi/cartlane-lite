"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[718],{

/***/ 52496
/*!***************************************!*\
  !*** ./src/js/components/Funnels.jsx ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Funnels)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-router-dom */ 47767);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _layout_AdminRailLayout_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./layout/AdminRailLayout.jsx */ 88403);
/* harmony import */ var _app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../app/proExtensions.jsx */ 52171);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _lib_proAccess_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../lib/proAccess.js */ 289);
/* harmony import */ var _funnels_config_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./funnels/config.js */ 85605);
/* harmony import */ var _funnels_FunnelCreateMenu_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./funnels/FunnelCreateMenu.jsx */ 61456);
/* harmony import */ var _funnels_FunnelGuidance_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./funnels/FunnelGuidance.jsx */ 59843);
/* harmony import */ var _funnels_FunnelsList_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./funnels/FunnelsList.jsx */ 82562);
/* harmony import */ var _funnels_utils_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./funnels/utils.js */ 31562);
/* harmony import */ var _css_routes_funnels_css__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../css/routes/funnels.css */ 18597);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! react/jsx-runtime */ 74848);
















const FUNNEL_PAGE_SIZE = 100;
const STATUS_OPTIONS = [{
  value: 'draft',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Draft', 'cartlane')
}, {
  value: 'active',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Active', 'cartlane')
}, {
  value: 'archived',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Archived', 'cartlane')
}];
const STEP_OPTIONS = [{
  value: 'landing',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Landing page', 'cartlane')
}, {
  value: 'checkout',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Checkout', 'cartlane')
}, {
  value: 'thankyou',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Thank-you page', 'cartlane')
}];
const EMPTY_FORM = {
  title: '',
  status: 'draft',
  firstType: 'landing',
  firstPageId: '',
  secondType: 'checkout',
  secondPageId: ''
};
function node(id, stepType, pageId) {
  return {
    id,
    type: 'step',
    data: {
      stepType,
      pageId: Math.max(0, Number(pageId || 0))
    }
  };
}
function toFreePayload(form) {
  const nodes = [node('step-1', form.firstType, form.firstPageId)];
  if (form.secondType) {
    nodes.push(node('step-2', form.secondType, form.secondPageId));
  }
  return {
    title: form.title.trim(),
    status: form.status,
    settings: {
      version: 1,
      graph: {
        nodes,
        edges: nodes.length === 2 ? [{
          id: 'edge-1-2',
          source: 'step-1',
          target: 'step-2'
        }] : []
      }
    }
  };
}
function formFromFunnel(funnel) {
  const nodes = Array.isArray(funnel?.settings?.graph?.nodes) ? funnel.settings.graph.nodes : [];
  const first = nodes[0]?.data || {};
  const second = nodes[1]?.data || {};
  return {
    ...EMPTY_FORM,
    title: funnel?.title || '',
    status: funnel?.status || 'draft',
    firstType: first.stepType || first.step_type || 'landing',
    firstPageId: String(first.pageId || first.page_id || ''),
    secondType: second.stepType || second.step_type || '',
    secondPageId: String(second.pageId || second.page_id || '')
  };
}
function FreeFunnelDialog({
  funnel,
  open,
  onOpenChange
}) {
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [form, setForm] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => formFromFunnel(funnel));
  const readOnly = Boolean(funnel?.planBlocked || funnel?.freeCompatible === false);
  const mutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: data => funnel?.id ? _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.updateFunnel(funnel.id, data) : _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.createFunnel(data),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ['funnels']
      });
      onOpenChange(false);
    }
  });
  const update = (key, value) => {
    setForm(current => ({
      ...current,
      [key]: value
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialog, {
    open: open,
    onOpenChange: onOpenChange,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDrawerContent, {
      className: "cartlane-funnels-free-drawer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
        className: "cartlane-funnels-free-drawer__header",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogHeader, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogTitle, {
            children: readOnly ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Funnel details', 'cartlane') : funnel?.id ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Edit funnel', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Create funnel', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogDescription, {
            children: readOnly ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('This advanced journey is preserved, but editing its Pro-only graph is unavailable in Free.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Build a focused linear journey with up to two executable steps.', 'cartlane')
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
        className: "cartlane-funnels-free-drawer__body",
        children: [mutation.isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Alert, {
          type: "error",
          children: mutation.error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Funnel could not be saved.', 'cartlane')
        }) : null, readOnly ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Alert, {
          type: "warning",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Upgrade to edit branching, deeper journeys, advanced targeting, and multi-offer sequences. Your saved funnel remains intact.', 'cartlane')
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
            className: "cartlane-funnels-editor-section",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
              className: "cartlane-funnels-editor-section__head",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                className: "cartlane-funnels-editor-section__eyebrow",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Details', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("h3", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Funnel details', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("p", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Name the journey and choose whether it should run.', 'cartlane')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
              className: "cartlane-funnels-editor-details-grid",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Input, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Funnel name', 'cartlane'),
                value: form.title,
                onChange: value => update('title', value),
                maxLength: 190
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Select, {
                label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Status', 'cartlane'),
                value: form.status,
                onChange: value => update('status', value),
                options: STATUS_OPTIONS
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
            className: "cartlane-funnels-editor-section",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
              className: "cartlane-funnels-editor-section__head",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                className: "cartlane-funnels-editor-section__eyebrow",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Journey', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("h3", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Linear path', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("p", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Free supports one direct path with a maximum of two executable steps.', 'cartlane')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
              className: "cartlane-funnels-free-editor-grid",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                className: "cartlane-funnels-free-editor-step",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                  className: "cartlane-funnels-free-editor-step__head",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                    className: "cartlane-funnels-free-editor-step__index",
                    children: "01"
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("strong", {
                      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Entry step', 'cartlane')
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Start the customer journey.', 'cartlane')
                    })]
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                  className: "cartlane-funnels-free-editor-step__fields",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Select, {
                    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Step type', 'cartlane'),
                    value: form.firstType,
                    onChange: value => update('firstType', value),
                    options: STEP_OPTIONS
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Input, {
                    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('WordPress page ID', 'cartlane'),
                    type: "number",
                    min: "0",
                    value: form.firstPageId,
                    onChange: value => update('firstPageId', value),
                    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Use 0 when the step does not need a custom page.', 'cartlane')
                  })]
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
                className: "cartlane-funnels-free-editor-connector",
                "aria-hidden": "true"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                className: "cartlane-funnels-free-editor-step",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                  className: "cartlane-funnels-free-editor-step__head",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                    className: "cartlane-funnels-free-editor-step__index",
                    children: "02"
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("strong", {
                      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Next step', 'cartlane')
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Complete the direct path.', 'cartlane')
                    })]
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
                  className: "cartlane-funnels-free-editor-step__fields",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Select, {
                    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Step type', 'cartlane'),
                    value: form.secondType,
                    onChange: value => update('secondType', value),
                    options: [{
                      value: '',
                      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No second step', 'cartlane')
                    }, ...STEP_OPTIONS]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Input, {
                    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('WordPress page ID', 'cartlane'),
                    type: "number",
                    min: "0",
                    value: form.secondPageId,
                    onChange: value => update('secondPageId', value),
                    disabled: !form.secondType
                  })]
                })]
              })]
            })]
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
        className: "cartlane-funnels-free-drawer__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          variant: "secondary",
          type: "button",
          onClick: () => onOpenChange(false),
          children: readOnly ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Close', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Cancel', 'cartlane')
        }), !readOnly ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          loading: mutation.isPending,
          disabled: !form.title.trim(),
          onClick: () => mutation.mutate(toFreePayload(form)),
          children: funnel?.id ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Save changes', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Create funnel', 'cartlane')
        }) : null]
      })]
    })
  });
}
function Funnels() {
  const nav = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_4__.useNavigate)();
  const {
    id
  } = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_4__.useParams)();
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const ProBuilder = (0,_app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_7__.useProAdminComponent)('routes', 'funnelBuilder');
  const access = (0,_lib_proAccess_js__WEBPACK_IMPORTED_MODULE_10__.useProAccess)('funnels');
  const isPro = Boolean(access.isPro);
  const [editing, setEditing] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [dialogOpen, setDialogOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [createChoiceOpen, setCreateChoiceOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [deleteTarget, setDeleteTarget] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [mutationError, setMutationError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [statusFilter, setStatusFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const {
    data,
    error: loadError,
    isError,
    isFetching,
    isLoading,
    refetch
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['funnels'],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.getFunnels({
      page: 1,
      per_page: FUNNEL_PAGE_SIZE
    }),
    staleTime: 15_000,
    gcTime: 5 * 60_000
  });
  const rawItems = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (Array.isArray(data)) {
      return data;
    }
    return Array.isArray(data?.items) ? data.items : [];
  }, [data]);
  const items = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => rawItems.filter(funnel => !(0,_funnels_utils_js__WEBPACK_IMPORTED_MODULE_15__.isBlankDraftFunnel)(funnel)), [rawItems]);
  const stats = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_funnels_utils_js__WEBPACK_IMPORTED_MODULE_15__.getFunnelStats)(items), [items]);
  const filterCounts = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_funnels_utils_js__WEBPACK_IMPORTED_MODULE_15__.getFunnelFilterCounts)(items), [items]);
  const visibleItems = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_funnels_utils_js__WEBPACK_IMPORTED_MODULE_15__.filterFunnels)(items, {
    search,
    status: statusFilter
  }), [items, search, statusFilter]);
  const activeLimit = Number(window.cartlaneAdmin?.features?.funnels?.limits?.active ?? 1);
  const activeCount = items.filter(item => item.status === 'active' && !item.planBlocked).length;
  const invalidate = () => qc.invalidateQueries({
    queryKey: ['funnels']
  });
  const createMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: payload => _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.createFunnel(payload),
    onMutate: () => setMutationError(''),
    onSuccess: created => {
      invalidate();
      if (created?.id && isPro && ProBuilder) {
        nav(`/funnels/${created.id}`);
      }
    },
    onError: error => {
      setMutationError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Failed to create funnel.', 'cartlane'));
    }
  });
  const statusMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: ({
      funnelId,
      status
    }) => _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.updateFunnel(funnelId, {
      status
    }),
    onMutate: () => setMutationError(''),
    onSuccess: invalidate,
    onError: error => {
      setMutationError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Failed to update funnel status.', 'cartlane'));
    }
  });
  const duplicateMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: funnelId => _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.duplicateFunnel(funnelId),
    onMutate: () => setMutationError(''),
    onSuccess: invalidate,
    onError: error => {
      setMutationError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Failed to duplicate funnel.', 'cartlane'));
    }
  });
  const archiveMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: funnelId => _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.archiveFunnel(funnelId),
    onMutate: () => setMutationError(''),
    onSuccess: invalidate,
    onError: error => {
      setMutationError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Failed to archive funnel.', 'cartlane'));
    }
  });
  const deleteMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: funnelId => _api_index_js__WEBPACK_IMPORTED_MODULE_8__.api.deleteFunnel(funnelId),
    onMutate: () => setMutationError(''),
    onSuccess: () => {
      setDeleteTarget(null);
      invalidate();
    },
    onError: error => {
      setMutationError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Failed to delete funnel.', 'cartlane'));
    }
  });
  const openFreeEditor = (funnel = null) => {
    setEditing(funnel);
    setDialogOpen(true);
    if (funnel?.id) {
      nav(`/funnels/${funnel.id}`);
    }
  };
  const openFunnel = funnel => {
    if (isPro && ProBuilder) {
      nav(`/funnels/${funnel.id}`);
      return;
    }
    openFreeEditor(funnel);
  };
  const createProFunnel = funnelType => {
    const defaultTitles = {
      store_revenue: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Store Revenue Funnel', 'cartlane'),
      product_sales: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Product Sales Funnel', 'cartlane'),
      custom: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Custom Funnel', 'cartlane')
    };
    setCreateChoiceOpen(false);
    createMutation.mutate({
      title: defaultTitles[funnelType] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('New Funnel', 'cartlane'),
      status: 'draft',
      settings: (0,_funnels_config_js__WEBPACK_IMPORTED_MODULE_11__.getInitialFunnelSettings)(funnelType)
    });
  };
  const handleCreate = () => {
    if (!isPro || !ProBuilder) {
      openFreeEditor();
      return;
    }
    setCreateChoiceOpen(true);
  };
  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('all');
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!id || isPro || dialogOpen || !items.length) {
      return;
    }
    const current = items.find(item => String(item.id) === String(id));
    if (current) {
      setEditing(current);
      setDialogOpen(true);
    }
  }, [dialogOpen, id, isPro, items]);
  if (isPro && id && ProBuilder) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(ProBuilder, {});
  }
  const busyFunnelId = statusMutation.isPending ? statusMutation.variables?.funnelId : duplicateMutation.isPending ? duplicateMutation.variables : archiveMutation.isPending ? archiveMutation.variables : deleteMutation.isPending ? deleteMutation.variables : 0;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.PageShell, {
    className: "cartlane-funnels-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.PageHeader, {
      className: "cartlane-funnels-hero",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Funnels', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Build and manage checkout and post-purchase journeys.', 'cartlane'),
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_funnels_FunnelCreateMenu_jsx__WEBPACK_IMPORTED_MODULE_12__.FunnelCreateMenu, {
        open: createChoiceOpen,
        onOpenChange: setCreateChoiceOpen,
        onSelect: createProFunnel,
        pending: createMutation.isPending
      })
    }), !!mutationError && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Alert, {
      type: "error",
      onDismiss: () => setMutationError(''),
      children: mutationError
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_layout_AdminRailLayout_jsx__WEBPACK_IMPORTED_MODULE_6__.AdminRailLayout, {
      className: "cartlane-funnels-workspace",
      ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Funnel management workspace', 'cartlane'),
      rail: isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(FunnelGuidanceSkeleton, {}) : !isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_funnels_FunnelGuidance_jsx__WEBPACK_IMPORTED_MODULE_13__.FunnelGuidance, {
        items: items,
        stats: stats,
        activeCount: activeCount,
        activeLimit: activeLimit,
        isPro: isPro,
        onCreate: handleCreate,
        onOpen: openFunnel
      }) : null,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_funnels_FunnelsList_jsx__WEBPACK_IMPORTED_MODULE_14__.FunnelsList, {
        busyFunnelId: busyFunnelId,
        creating: createMutation.isPending,
        filterCounts: filterCounts,
        isFetching: isFetching,
        isLoading: isLoading,
        items: visibleItems,
        loadError: loadError,
        isPro: isPro,
        onArchive: funnel => archiveMutation.mutate(funnel.id),
        onClearFilters: handleClearFilters,
        onCreate: handleCreate,
        onDelete: setDeleteTarget,
        onDraft: funnel => statusMutation.mutate({
          funnelId: funnel.id,
          status: 'draft'
        }),
        onDuplicate: funnel => duplicateMutation.mutate(funnel.id),
        onEdit: openFunnel,
        onPublish: funnel => statusMutation.mutate({
          funnelId: funnel.id,
          status: 'active'
        }),
        onRetry: () => refetch(),
        search: search,
        setSearch: setSearch,
        setStatusFilter: setStatusFilter,
        statusFilter: statusFilter,
        totalItems: items.length,
        summaryActive: isPro ? stats.active : activeCount,
        summaryTotal: stats.total,
        summarySteps: stats.steps,
        summaryLoading: isLoading,
        summaryUnavailable: isError
      })
    }), !isPro && dialogOpen ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(FreeFunnelDialog, {
      funnel: editing,
      open: dialogOpen,
      onOpenChange: next => {
        setDialogOpen(next);
        if (!next) {
          nav('/funnels');
        }
      }
    }, editing?.id || 'new') : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.ConfirmDialog, {
      open: Boolean(deleteTarget),
      onOpenChange: next => {
        if (!next) {
          setDeleteTarget(null);
        }
      },
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Delete funnel?', 'cartlane'),
      description: deleteTarget ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.sprintf)(/* translators: %s is the funnel title. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('“%s” will be permanently deleted. This cannot be undone.', 'cartlane'), deleteTarget.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Untitled funnel', 'cartlane')) : '',
      confirmLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Delete permanently', 'cartlane'),
      loading: deleteMutation.isPending,
      onConfirm: () => {
        if (deleteTarget?.id) {
          deleteMutation.mutate(deleteTarget.id);
        }
      }
    })]
  });
}
function FunnelGuidanceSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("aside", {
    className: "cartlane-funnels-side is-loading",
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
      className: "cartlane-funnels-rail-card cartlane-funnels-side-skeleton-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
        className: "cartlane-funnels-rail-section cartlane-funnels-side-skeleton is-action",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
          className: "cartlane-funnels-side-skeleton__header",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-side-skeleton__icon motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-side-skeleton__chip motion-reduce:animate-none"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-side-skeleton__title motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-side-skeleton__copy motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-side-skeleton__copy is-short motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-side-skeleton__button motion-reduce:animate-none"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
        className: "cartlane-funnels-rail-section cartlane-funnels-side-skeleton is-structure",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
          className: "cartlane-funnels-side-skeleton__header",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-side-skeleton__icon motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-side-skeleton__chip motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-side-skeleton__meta motion-reduce:animate-none"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
          className: "cartlane-funnels-side-skeleton__list",
          children: Array.from({
            length: 3
          }).map((_, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
            className: "cartlane-funnels-side-skeleton__item",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
              className: "cartlane-funnels-side-skeleton__item-icon motion-reduce:animate-none"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
              className: "cartlane-funnels-side-skeleton__item-copy",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
                className: "cartlane-funnels-side-skeleton__item-label motion-reduce:animate-none"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
                className: "cartlane-funnels-side-skeleton__item-value motion-reduce:animate-none"
              })]
            })]
          }, index))
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-side-skeleton__note motion-reduce:animate-none"
        })]
      })]
    })
  });
}

/***/ },

/***/ 61456
/*!********************************************************!*\
  !*** ./src/js/components/funnels/FunnelCreateMenu.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FunnelCreateMenu: () => (/* binding */ FunnelCreateMenu)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./config.js */ 85605);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





const FUNNEL_CREATE_ICONS = {
  store_revenue: 'revenue',
  product_sales: 'funnel',
  custom: 'document'
};
function focusMenuItem(menuRef, index) {
  const items = menuRef.current?.querySelectorAll('[role="menuitem"]') || [];
  const target = items[index];
  if (typeof target?.focus === 'function') target.focus();
}
function FunnelCreateMenu({
  open,
  onOpenChange,
  onSelect,
  pending = false
}) {
  const rootRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const menuRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!open) return undefined;
    focusMenuItem(menuRef, 0);
    const handlePointerDown = event => {
      if (!rootRef.current?.contains(event.target)) onOpenChange(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open, onOpenChange]);
  const closeAndRestoreFocus = () => {
    rootRef.current?.querySelector('.cartlane-funnels-create-trigger')?.focus();
    onOpenChange(false);
  };
  const handleMenuKeyDown = event => {
    const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') || []);
    const currentIndex = items.indexOf(document.activeElement);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % items.length;else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + items.length) % items.length;else if (event.key === 'Home') nextIndex = 0;else if (event.key === 'End') nextIndex = items.length - 1;else if (event.key === 'Escape') {
      event.preventDefault();
      closeAndRestoreFocus();
      return;
    } else return;
    event.preventDefault();
    items[nextIndex]?.focus();
  };
  const handleSelect = funnelType => {
    onOpenChange(false);
    onSelect(funnelType);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    ref: rootRef,
    className: "cartlane-funnels-create-menu",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
      className: "cartlane-funnels-primary-action cartlane-funnels-create-trigger",
      "aria-haspopup": "menu",
      "aria-expanded": open,
      onClick: () => onOpenChange(!open),
      disabled: pending,
      loading: pending,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "funnel",
        size: 16
      }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('New funnel', 'cartlane')]
    }), open ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      ref: menuRef,
      className: "cartlane-funnels-create-popover",
      role: "menu",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Choose a funnel', 'cartlane'),
      onKeyDown: handleMenuKeyDown,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-funnels-create-popover__header",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Choose a funnel', 'cartlane')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-funnel-create-types",
        children: _config_js__WEBPACK_IMPORTED_MODULE_3__.FUNNEL_CREATE_TYPES.map(type => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("button", {
          type: "button",
          role: "menuitem",
          className: "cartlane-funnel-create-type",
          onClick: () => handleSelect(type.value),
          disabled: pending,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            className: "cartlane-funnel-create-type__icon",
            "data-testid": "funnel-create-icon",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
              name: FUNNEL_CREATE_ICONS[type.value],
              size: 17
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
            className: "cartlane-funnel-create-type__content",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
              className: "cartlane-funnel-create-type__title",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
                children: type.label
              }), type.recommended ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recommended', 'cartlane')
              }) : null]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
              className: "cartlane-funnel-create-type__path",
              "aria-hidden": "true",
              children: type.steps.map(step => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
                className: "cartlane-funnel-create-type__path-step",
                children: step
              }, step))
            })]
          })]
        }, type.value))
      })]
    }) : null]
  });
}

/***/ },

/***/ 59843
/*!******************************************************!*\
  !*** ./src/js/components/funnels/FunnelGuidance.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FunnelGuidance: () => (/* binding */ FunnelGuidance)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 25279);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 27298);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 97687);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 93614);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 72408);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./utils.js */ 31562);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function RailHeader({
  icon: Icon,
  title,
  meta
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-funnels-rail-header",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      className: "cartlane-funnels-rail-header__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(Icon, {
        className: "h-3.5 w-3.5"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h2", {
      className: "cartlane-type-heading-sm",
      children: title
    }), meta ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
      className: "cartlane-funnels-rail-header__meta",
      children: meta
    }) : null]
  });
}
function FunnelGuidance({
  items,
  stats,
  activeCount = 0,
  activeLimit = 1,
  isPro = false,
  onCreate,
  onOpen
}) {
  const guidance = resolveGuidance(items, stats, activeCount, activeLimit, isPro);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("aside", {
    className: "cartlane-funnels-side",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Funnel operations guidance', 'cartlane'),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
      className: "cartlane-funnels-rail-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-funnels-rail-section cartlane-funnels-next-action",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(RailHeader, {
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"],
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Next step', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h3", {
          className: "cartlane-funnels-next-action__title",
          children: guidance.title
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-funnels-next-action__copy",
          children: guidance.description
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
          variant: "secondary",
          size: "sm",
          className: "cartlane-funnels-next-action__button",
          onClick: guidance.funnel ? () => onOpen(guidance.funnel) : onCreate,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            children: guidance.actionLabel
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-funnels-rail-section cartlane-funnels-structure",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(RailHeader, {
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Current setup', 'cartlane'),
          meta: String(stats.total)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-funnels-structure__list",
          role: "list",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(StructureItem, {
            icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Configured', 'cartlane'),
            value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: %1$s is the configured funnel count and %2$s is the total funnel count. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%1$s of %2$s', 'cartlane'), String(stats.configured), String(stats.total))
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(StructureItem, {
            icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"],
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Steps', 'cartlane'),
            value: String(stats.steps)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(StructureItem, {
            icon: isPro ? lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"] : lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
            label: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Paths', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Free path', 'cartlane'),
            value: isPro ? String(stats.paths) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Linear · 2 max', 'cartlane'),
            locked: !isPro
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-funnels-structure__note",
          children: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Blank drafts stay hidden until a journey step is saved.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('One active funnel is included. Branching and deeper journeys remain available in Pro.', 'cartlane')
        })]
      })]
    })
  });
}
function StructureItem({
  icon: Icon,
  label,
  value,
  locked = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-funnels-structure__item",
    role: "listitem",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(Icon, {
        className: "h-3.5 w-3.5"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("small", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        className: "cartlane-type-number",
        children: value
      }), locked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Badge, {
        variant: "neutral",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Pro', 'cartlane')
      }) : null]
    })]
  });
}
function resolveGuidance(items, stats, activeCount, activeLimit, isPro) {
  if (stats.total === 0) {
    return {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Create the first journey', 'cartlane'),
      description: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Start with checkout, add offers, and finish with a completion step.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Start with one direct path and up to two executable steps.', 'cartlane'),
      actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Create funnel', 'cartlane'),
      funnel: null
    };
  }
  const draft = items.find(funnel => (funnel?.status || 'draft') === 'draft' && !funnel?.planBlocked);
  if (draft) {
    return {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Review the draft', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Check the customer path, then publish when it is ready.', 'cartlane'),
      actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Review draft', 'cartlane'),
      funnel: draft
    };
  }
  if (!isPro && activeLimit > 0 && activeCount >= activeLimit) {
    const active = items.find(funnel => funnel?.status === 'active' && !funnel?.planBlocked);
    return {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Active slot is in use', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Move the current live funnel to draft before activating another.', 'cartlane'),
      actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Review live funnel', 'cartlane'),
      funnel: active || items[0]
    };
  }
  const unconfigured = items.find(funnel => (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.getGraph)(funnel).nodes.length === 0 && !funnel?.planBlocked);
  if (unconfigured) {
    return {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Finish the empty journey', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Add the customer path before publishing.', 'cartlane'),
      actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Open unfinished funnel', 'cartlane'),
      funnel: unconfigured
    };
  }
  const active = items.find(funnel => funnel?.status === 'active');
  return {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Review the live journey', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Recheck the saved path after checkout, product, or offer changes.', 'cartlane'),
    actionLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Review journey', 'cartlane'),
    funnel: active || items[0]
  };
}

/***/ },

/***/ 67297
/*!*************************************************!*\
  !*** ./src/js/components/funnels/FunnelRow.jsx ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FunnelRow: () => (/* binding */ FunnelRow)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 7287);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 21951);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 95864);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 93614);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 72408);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./config.js */ 85605);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./utils.js */ 31562);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function FunnelRow({
  funnel,
  isPro,
  onEdit,
  onDuplicate,
  onPublish,
  onDraft,
  onArchive,
  onDelete,
  busy
}) {
  const status = funnel?.status || 'draft';
  const {
    nodes
  } = (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.getGraph)(funnel);
  const stepSummary = (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.getStepSummary)(nodes);
  const previewSteps = (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.getPreviewSteps)(nodes);
  const remainingSteps = (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.getRemainingStepCount)(nodes);
  const statusClass = _config_js__WEBPACK_IMPORTED_MODULE_9__.STATUS_LABELS[status] ? status : 'draft';
  const title = funnel?.title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Untitled funnel', 'cartlane');
  const updatedLabel = (0,_utils_js__WEBPACK_IMPORTED_MODULE_10__.formatFunnelDate)(funnel?.updated_at || funnel?.created_at);
  const readOnly = !isPro && Boolean(funnel?.planBlocked || funnel?.freeCompatible === false);
  const menuItems = [{
    id: 'duplicate',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Duplicate', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
      "aria-hidden": "true"
    }),
    disabled: busy,
    onSelect: onDuplicate
  }, !readOnly && status !== 'active' ? {
    id: 'publish',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Publish', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
      "aria-hidden": "true"
    }),
    tone: 'primary',
    disabled: busy,
    onSelect: onPublish
  } : null, !readOnly && status === 'active' ? {
    id: 'draft',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Move to draft', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
      "aria-hidden": "true"
    }),
    disabled: busy,
    onSelect: onDraft
  } : null, status !== 'archived' ? {
    id: 'archive',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Archive', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
      "aria-hidden": "true"
    }),
    disabled: busy,
    onSelect: onArchive
  } : null, {
    id: 'delete',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Delete', 'cartlane'),
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
      "aria-hidden": "true"
    }),
    tone: 'danger',
    separatorBefore: true,
    disabled: busy,
    onSelect: onDelete
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("article", {
    className: `cartlane-funnels-row is-${statusClass}${readOnly ? ' is-plan-locked' : ''}`,
    "aria-busy": busy,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-funnels-row__top",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-funnels-row__identity",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
          className: "cartlane-funnels-row__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
            className: "h-4 w-4"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
          className: "cartlane-funnels-row__heading",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
            className: "cartlane-funnels-row__title-line",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("h3", {
              className: "cartlane-funnels-row__title",
              children: title
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(StatusBadge, {
              status: status
            }), readOnly ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
              variant: "neutral",
              className: "cartlane-funnels-capability-badge",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
                className: "h-3 w-3",
                "aria-hidden": "true"
              }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Pro journey', 'cartlane')]
            }) : null]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("p", {
            className: "cartlane-funnels-row__meta cartlane-type-meta-xs",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s is the funnel update date. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Updated %s', 'cartlane'), updatedLabel)
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-funnels-row__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("button", {
          type: "button",
          onClick: onEdit,
          className: "cartlane-funnels-edit-button",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s is the funnel title. */
          readOnly ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('View %s', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Edit %s', 'cartlane'), title),
          children: [readOnly ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
            children: readOnly ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Details', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Edit', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__.RowActionsMenu, {
          ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s is the funnel title. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('More actions for %s', 'cartlane'), title),
          menuLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Funnel actions', 'cartlane'),
          items: menuItems
        })]
      })]
    }), previewSteps.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-funnels-journey",
      "aria-label": stepSummary,
      children: [previewSteps.map((step, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(FunnelStepPreview, {
        index: index,
        step: step
      }, `${step.key}-${index}`)), remainingSteps > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        className: "cartlane-funnels-journey__more",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %d is the number of additional funnel steps. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('+%d more', 'cartlane'), remainingSteps)
      }) : null]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      className: "cartlane-funnels-journey cartlane-funnels-journey--empty",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Journey setup pending', 'cartlane')
      })
    })]
  });
}
function FunnelStepPreview({
  index,
  step
}) {
  const destination = step.pageId > 0 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %d is the WordPress page ID used by this funnel step. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Page #%d', 'cartlane'), step.pageId) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Store route', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: "cartlane-funnels-journey__group",
    children: [index > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
      className: "cartlane-funnels-connector",
      "aria-hidden": "true"
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: `cartlane-funnels-step is-${step.tone}`,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-funnels-step__header",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
          className: "cartlane-funnels-step__label cartlane-type-number",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.sprintf)(/* translators: %s is the zero-padded funnel step number. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Step %s', 'cartlane'), String(index + 1).padStart(2, '0'))
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
        className: "cartlane-funnels-step__name",
        children: step.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        className: "cartlane-funnels-step__type cartlane-type-meta-xs",
        children: destination
      })]
    })]
  });
}
function StatusBadge({
  status
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_8__.Badge, {
    variant: _config_js__WEBPACK_IMPORTED_MODULE_9__.STATUS_VARIANTS[status] || 'warning',
    className: "cartlane-funnels-status",
    children: _config_js__WEBPACK_IMPORTED_MODULE_9__.STATUS_LABELS[status] || status || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_11__.__)('Draft', 'cartlane')
  });
}

/***/ },

/***/ 82562
/*!***************************************************!*\
  !*** ./src/js/components/funnels/FunnelsList.jsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FunnelsList: () => (/* binding */ FunnelsList)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 16749);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 80339);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 18820);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./config.js */ 85605);
/* harmony import */ var _FunnelRow_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./FunnelRow.jsx */ 67297);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







const INITIAL_VISIBLE_ROWS = 6;
const ROW_INCREMENT = 6;
const SKELETON_ROWS = [2, 4, 3];
function FunnelsList({
  busyFunnelId,
  creating,
  filterCounts,
  isFetching,
  isLoading,
  items,
  loadError,
  isPro,
  onArchive,
  onClearFilters,
  onCreate,
  onDelete,
  onDraft,
  onDuplicate,
  onEdit,
  onPublish,
  onRetry,
  search,
  setSearch,
  setStatusFilter,
  statusFilter,
  totalItems,
  summaryActive,
  summaryTotal,
  summarySteps,
  summaryLoading = false,
  summaryUnavailable = false
}) {
  const [visibleCount, setVisibleCount] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(INITIAL_VISIBLE_ROWS);
  const hasFilters = Boolean(search.trim()) || statusFilter !== 'all';
  const rows = items.slice(0, visibleCount);
  const hiddenCount = Math.max(0, items.length - rows.length);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.SectionCard, {
    className: "cartlane-funnels-panel",
    contentClassName: "cartlane-funnels-panel__content",
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Saved funnels', 'cartlane'),
    action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FunnelListSummary, {
      active: summaryActive,
      total: summaryTotal,
      steps: summarySteps,
      loading: summaryLoading,
      unavailable: summaryUnavailable
    }),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-funnels-toolbar",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.SearchField, {
        value: search,
        onChange: setSearch,
        onClear: () => setSearch(''),
        placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Search title or ID', 'cartlane'),
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Search funnels by title or ID', 'cartlane'),
        className: "cartlane-funnels-search",
        clearable: true,
        size: "sm"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.SegmentedControl, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Filter funnels by status', 'cartlane'),
        className: "cartlane-funnels-status-filter",
        onChange: setStatusFilter,
        options: _config_js__WEBPACK_IMPORTED_MODULE_6__.FUNNEL_FILTERS.map(filter => ({
          value: filter.value,
          label: filter.label,
          count: filterCounts[filter.value] || 0
        })),
        size: "sm",
        value: statusFilter
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-funnels-result-meta",
      role: "status",
      "aria-live": "polite",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        children: isLoading ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Loading funnel journeys…', 'cartlane') : isFetching ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Refreshing funnel journeys…', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: %1$s is the visible result count and %2$s is the matching result count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Showing %1$s of %2$s matching funnels', 'cartlane'), String(rows.length), String(items.length))
      }), hasFilters && !isLoading && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
        type: "button",
        onClick: onClearFilters,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Clear filters', 'cartlane')
      })]
    }), loadError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-funnels-load-error",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Alert, {
        type: "error",
        children: loadError?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Unable to load funnels.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
        variant: "secondary",
        size: "sm",
        onClick: onRetry,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Retry', 'cartlane')
      })]
    }) : isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FunnelsListSkeleton, {}) : totalItems === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.EmptyState, {
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: "h-5 w-5",
        "aria-hidden": "true"
      }),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('No funnels yet', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Create a focused checkout or post-purchase journey.', 'cartlane'),
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
        onClick: onCreate,
        disabled: creating,
        loading: creating,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Create funnel', 'cartlane')]
      })
    }) : items.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.EmptyState, {
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
        className: "h-5 w-5",
        "aria-hidden": "true"
      }),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('No matching funnels', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Try another title, funnel ID, or status filter.', 'cartlane'),
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
        variant: "secondary",
        onClick: onClearFilters,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Clear filters', 'cartlane')
      })
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-funnels-list",
        children: rows.map(funnel => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_FunnelRow_jsx__WEBPACK_IMPORTED_MODULE_7__.FunnelRow, {
          funnel: funnel,
          isPro: isPro,
          onEdit: () => onEdit(funnel),
          onDuplicate: () => onDuplicate(funnel),
          onPublish: () => onPublish(funnel),
          onDraft: () => onDraft(funnel),
          onArchive: () => onArchive(funnel),
          onDelete: () => onDelete(funnel),
          busy: Number(busyFunnelId) === Number(funnel.id)
        }, funnel.id))
      }), hiddenCount > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-funnels-list-more",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          variant: "secondary",
          size: "sm",
          onClick: () => setVisibleCount(count => count + ROW_INCREMENT),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)(/* translators: %d is the number of additional funnels that can be revealed. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Show more (%d)', 'cartlane'), hiddenCount)]
        })
      }) : null]
    })]
  });
}
function FunnelListSummary({
  active,
  total,
  steps,
  loading,
  unavailable
}) {
  const value = number => unavailable ? '—' : number;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
    className: "cartlane-funnels-list-summary",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Funnel workspace summary', 'cartlane'),
    "aria-busy": loading,
    role: "status",
    children: loading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-funnels-list-summary__skeleton",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-funnels-list-summary__skeleton",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-funnels-list-summary__skeleton",
        "aria-hidden": "true"
      })]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SummaryToken, {
        value: value(active),
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('active', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SummaryToken, {
        value: value(total),
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('total', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SummaryToken, {
        value: value(steps),
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('steps', 'cartlane')
      })]
    })
  });
}
function SummaryToken({
  value,
  label
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
    className: "cartlane-funnels-list-summary__item",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
      className: "cartlane-type-number",
      children: value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      children: label
    })]
  });
}
function FunnelsListSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
    className: "cartlane-funnels-list cartlane-funnels-list--skeleton",
    "aria-hidden": "true",
    children: SKELETON_ROWS.map((steps, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FunnelsListSkeletonRow, {
      steps: steps
    }, index))
  });
}
function FunnelsListSkeletonRow({
  steps
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-funnels-row cartlane-funnels-row--skeleton",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-funnels-row__top cartlane-funnels-row__top--skeleton",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-funnels-row__identity cartlane-funnels-row__identity--skeleton",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-skeleton-icon motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-funnels-skeleton-copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-skeleton-title motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-skeleton-meta motion-reduce:animate-none"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-funnels-row__actions cartlane-funnels-row__actions--skeleton",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-skeleton-action motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
          className: "cartlane-funnels-skeleton-kebab motion-reduce:animate-none"
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-funnels-journey cartlane-funnels-journey--skeleton",
      children: Array.from({
        length: steps
      }).map((_, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-funnels-journey__group cartlane-funnels-journey__group--skeleton",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-funnels-step cartlane-funnels-step--skeleton",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-skeleton-step-label motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-skeleton-step-name motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Skeleton, {
            className: "cartlane-funnels-skeleton-step-type motion-reduce:animate-none"
          })]
        }), index < steps - 1 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-funnels-connector cartlane-funnels-connector--skeleton"
        }) : null]
      }, index))
    })]
  });
}

/***/ },

/***/ 85605
/*!*********************************************!*\
  !*** ./src/js/components/funnels/config.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FUNNEL_CREATE_TYPES: () => (/* binding */ FUNNEL_CREATE_TYPES),
/* harmony export */   FUNNEL_FILTERS: () => (/* binding */ FUNNEL_FILTERS),
/* harmony export */   STATUS_LABELS: () => (/* binding */ STATUS_LABELS),
/* harmony export */   STATUS_VARIANTS: () => (/* binding */ STATUS_VARIANTS),
/* harmony export */   STEP_TYPE_LABELS: () => (/* binding */ STEP_TYPE_LABELS),
/* harmony export */   STEP_TYPE_TONES: () => (/* binding */ STEP_TYPE_TONES),
/* harmony export */   createStarterFunnelGraph: () => (/* binding */ createStarterFunnelGraph),
/* harmony export */   getInitialFunnelSettings: () => (/* binding */ getInitialFunnelSettings)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

const STATUS_VARIANTS = {
  active: 'success',
  archived: 'neutral',
  draft: 'warning'
};
const STATUS_LABELS = {
  active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Active', 'cartlane'),
  archived: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Archived', 'cartlane'),
  draft: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Draft', 'cartlane')
};
const FUNNEL_FILTERS = [{
  value: 'all',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('All', 'cartlane')
}, {
  value: 'active',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Active', 'cartlane')
}, {
  value: 'draft',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Draft', 'cartlane')
}, {
  value: 'archived',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Archived', 'cartlane')
}];
const STEP_TYPE_LABELS = {
  landing: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Landing', 'cartlane'),
  checkout: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane'),
  upsell: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Upsell', 'cartlane'),
  downsell: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Downsell', 'cartlane'),
  thankyou: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Thank you', 'cartlane')
};
const STEP_TYPE_TONES = {
  landing: 'entry',
  checkout: 'checkout',
  upsell: 'offer',
  downsell: 'offer',
  thankyou: 'complete'
};
const FUNNEL_CREATE_TYPES = [{
  value: 'store_revenue',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Store revenue', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Start with checkout and order confirmation, then add post-purchase offers.', 'cartlane'),
  recommended: true,
  steps: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Thank you', 'cartlane')]
}, {
  value: 'product_sales',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Product sales', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Launch a focused landing-to-checkout purchase journey.', 'cartlane'),
  steps: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Landing', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Thank you', 'cartlane')]
}, {
  value: 'custom',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Start from scratch', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Begin with a blank canvas and build the journey step by step.', 'cartlane'),
  steps: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Blank canvas', 'cartlane')]
}];
function createStarterNode(id, stepType, x, label) {
  return {
    id,
    type: 'step',
    position: {
      x,
      y: 160
    },
    data: {
      label,
      stepType,
      pageId: null
    }
  };
}
function createStarterEdge(source, target) {
  return {
    id: `e-${source}-${target}`,
    source,
    target,
    type: 'smoothstep',
    data: {}
  };
}
function createStarterFunnelGraph(funnelType = 'custom') {
  if (funnelType === 'store_revenue') {
    const checkoutId = 'checkout-starter';
    const thankYouId = 'thankyou-starter';
    return {
      nodes: [createStarterNode(checkoutId, 'checkout', 160, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane')), createStarterNode(thankYouId, 'thankyou', 480, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Thank You', 'cartlane'))],
      edges: [createStarterEdge(checkoutId, thankYouId)],
      viewport: {
        x: 0,
        y: 0,
        zoom: 1
      }
    };
  }
  if (funnelType === 'product_sales') {
    const landingId = 'landing-starter';
    const checkoutId = 'checkout-starter';
    const thankYouId = 'thankyou-starter';
    return {
      nodes: [createStarterNode(landingId, 'landing', 80, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Landing', 'cartlane')), createStarterNode(checkoutId, 'checkout', 360, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout', 'cartlane')), createStarterNode(thankYouId, 'thankyou', 640, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Thank You', 'cartlane'))],
      edges: [createStarterEdge(landingId, checkoutId), createStarterEdge(checkoutId, thankYouId)],
      viewport: {
        x: 0,
        y: 0,
        zoom: 1
      }
    };
  }
  return {
    nodes: [],
    edges: [],
    viewport: {
      x: 0,
      y: 0,
      zoom: 1
    }
  };
}
function getInitialFunnelSettings(funnelType = 'custom') {
  return {
    version: 2,
    funnelType,
    entry: {
      mode: 'everyone',
      rules: []
    },
    draftMeta: {
      temporary: true
    },
    graph: createStarterFunnelGraph(funnelType)
  };
}

/***/ },

/***/ 31562
/*!********************************************!*\
  !*** ./src/js/components/funnels/utils.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   filterFunnels: () => (/* binding */ filterFunnels),
/* harmony export */   formatFunnelDate: () => (/* binding */ formatFunnelDate),
/* harmony export */   getFunnelFilterCounts: () => (/* binding */ getFunnelFilterCounts),
/* harmony export */   getFunnelStats: () => (/* binding */ getFunnelStats),
/* harmony export */   getGraph: () => (/* binding */ getGraph),
/* harmony export */   getGraphStats: () => (/* binding */ getGraphStats),
/* harmony export */   getPreviewSteps: () => (/* binding */ getPreviewSteps),
/* harmony export */   getRemainingStepCount: () => (/* binding */ getRemainingStepCount),
/* harmony export */   getStepSummary: () => (/* binding */ getStepSummary),
/* harmony export */   isBlankDraftFunnel: () => (/* binding */ isBlankDraftFunnel)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.js */ 85605);


function getGraph(funnel) {
  const settings = funnel?.settings && typeof funnel.settings === 'object' ? funnel.settings : {};
  const graph = settings.graph && typeof settings.graph === 'object' ? settings.graph : {};
  return {
    nodes: Array.isArray(graph.nodes) ? graph.nodes : [],
    edges: Array.isArray(graph.edges) ? graph.edges : []
  };
}
function getGraphStats(funnel) {
  const graph = getGraph(funnel);
  return {
    nodes: graph.nodes.length,
    edges: graph.edges.length
  };
}
function isBlankDraftFunnel(funnel) {
  const status = funnel?.status || 'draft';
  if (status === 'active') {
    return false;
  }
  const graph = getGraph(funnel);
  return graph.nodes.length === 0 && graph.edges.length === 0;
}
function getStepSummary(nodes) {
  if (!nodes.length) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No steps configured', 'cartlane');
  }
  return nodes.map(node => getNodeLabel(node)).join(' -> ');
}
function getPreviewSteps(nodes) {
  if (!nodes.length) {
    return [];
  }
  return nodes.slice(0, 4).map((node, index) => {
    const rawType = normalizeStepType(node?.data?.stepType);
    const rawPageId = node?.data?.pageId ?? node?.data?.page_id ?? 0;
    const pageId = Math.max(0, Number(rawPageId || 0));
    return {
      key: node?.id || `step-${index}`,
      label: getNodeLabel(node),
      type: _config_js__WEBPACK_IMPORTED_MODULE_1__.STEP_TYPE_LABELS[rawType] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Journey step', 'cartlane'),
      tone: _config_js__WEBPACK_IMPORTED_MODULE_1__.STEP_TYPE_TONES[rawType] || 'default',
      pageId: Number.isFinite(pageId) ? pageId : 0
    };
  });
}
function getRemainingStepCount(nodes) {
  return Math.max(0, nodes.length - 4);
}
function getFunnelStats(items) {
  return items.reduce((stats, funnel) => {
    const status = normalizeStatus(funnel?.status);
    const graph = getGraph(funnel);
    stats.total += 1;
    stats[status] += 1;
    stats.steps += graph.nodes.length;
    stats.paths += graph.edges.length;
    if (graph.nodes.length > 0) {
      stats.configured += 1;
    }
    return stats;
  }, {
    total: 0,
    active: 0,
    draft: 0,
    archived: 0,
    configured: 0,
    steps: 0,
    paths: 0
  });
}
function getFunnelFilterCounts(items) {
  return items.reduce((counts, funnel) => {
    counts.all += 1;
    counts[normalizeStatus(funnel?.status)] += 1;
    return counts;
  }, {
    all: 0,
    active: 0,
    draft: 0,
    archived: 0
  });
}
function filterFunnels(items, {
  search = '',
  status = 'all'
} = {}) {
  const normalizedSearch = String(search).trim().toLocaleLowerCase();
  return items.filter(funnel => {
    const normalizedStatus = normalizeStatus(funnel?.status);
    const matchesStatus = status === 'all' || normalizedStatus === status;
    if (!matchesStatus) {
      return false;
    }
    if (!normalizedSearch) {
      return true;
    }
    const title = String(funnel?.title || '').toLocaleLowerCase();
    const id = String(funnel?.id || '');
    return title.includes(normalizedSearch) || id.includes(normalizedSearch);
  });
}
function formatFunnelDate(value) {
  const parsed = parseDatabaseDate(value);
  if (!parsed) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Not recorded', 'cartlane');
  }
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(parsed);
}
function getNodeLabel(node) {
  return node?.data?.label || _config_js__WEBPACK_IMPORTED_MODULE_1__.STEP_TYPE_LABELS[normalizeStepType(node?.data?.stepType)] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Journey step', 'cartlane');
}
function normalizeStepType(value) {
  return String(value || '').trim().toLocaleLowerCase().replace(/[_-]+/g, '');
}
function normalizeStatus(value) {
  if (value === 'active' || value === 'archived') {
    return value;
  }
  return 'draft';
}
function parseDatabaseDate(value) {
  if (!value) {
    return null;
  }
  const normalized = String(value).includes('T') ? String(value) : String(value).replace(' ', 'T');
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/***/ },

/***/ 18597
/*!************************************!*\
  !*** ./src/css/routes/funnels.css ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);