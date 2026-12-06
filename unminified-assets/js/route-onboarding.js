"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[60],{

/***/ 77980
/*!******************************************!*\
  !*** ./src/js/components/Onboarding.jsx ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Onboarding)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-router-dom */ 47767);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _onboarding_OnboardingProgress_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./onboarding/OnboardingProgress.jsx */ 15191);
/* harmony import */ var _onboarding_StoreReadinessPanel_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./onboarding/StoreReadinessPanel.jsx */ 95712);
/* harmony import */ var _onboarding_EssentialsPanel_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./onboarding/EssentialsPanel.jsx */ 15658);
/* harmony import */ var _onboarding_TestFlowPanel_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./onboarding/TestFlowPanel.jsx */ 47815);
/* harmony import */ var _onboarding_GoLivePanel_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./onboarding/GoLivePanel.jsx */ 1975);
/* harmony import */ var _onboarding_OrderBumpQuickSetupDrawer_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./onboarding/OrderBumpQuickSetupDrawer.jsx */ 24238);
/* harmony import */ var _onboarding_OnboardingCompletionHub_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./onboarding/OnboardingCompletionHub.jsx */ 50159);
/* harmony import */ var _css_routes_onboarding_css__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../css/routes/onboarding.css */ 70347);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! react/jsx-runtime */ 74848);















const STEP_KEYS = ['store_check', 'essentials', 'test_flow', 'go_live'];
function Onboarding() {
  const navigate = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_5__.useNavigate)();
  const [searchParams, setSearchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_4__.useSearchParams)();
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const onboardingQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['onboarding'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.getOnboarding,
    staleTime: 15_000,
    gcTime: 5 * 60_000,
    refetchInterval: query => query.state.data?.test_flow?.session?.status === 'active' ? 5_000 : false,
    refetchIntervalInBackground: false
  });
  const [activeStep, setActiveStep] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('store_check');
  const [notice, setNotice] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [orderBumpQuickSetupOpen, setOrderBumpQuickSetupOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const reviewMode = searchParams.get('review') === '1';
  const onboarding = onboardingQuery.data || null;
  const steps = Array.isArray(onboarding?.steps) ? onboarding.steps : [];
  const activeIndex = Math.max(0, STEP_KEYS.indexOf(activeStep));
  const activeStepData = steps.find(step => step.key === activeStep) || steps[activeIndex] || null;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!onboarding) return;
    const requestedStep = searchParams.get('step');
    const persistedStep = onboarding.state?.current_step;
    const nextStep = onboarding.next_step?.key;
    const resolved = STEP_KEYS.includes(requestedStep) ? requestedStep : STEP_KEYS.includes(persistedStep) ? persistedStep : STEP_KEYS.includes(nextStep) ? nextStep : 'store_check';
    setActiveStep(resolved);
  }, [onboarding, searchParams]);
  const mutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: payload => _api_index_js__WEBPACK_IMPORTED_MODULE_6__.api.updateOnboarding(payload),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(['onboarding'], data);
      queryClient.setQueriesData({
        queryKey: ['dashboard', 'overview']
      }, current => current ? {
        ...current,
        activation_journey: data
      } : current);
      setNotice({
        type: 'success',
        message: successMessage(variables.action)
      });
    },
    onError: error => {
      setNotice({
        type: 'error',
        message: error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('CartLane could not update the setup journey.', 'cartlane')
      });
    }
  });
  const canGoBack = activeIndex > 0;
  const canContinue = Boolean(activeStepData?.complete) || activeStep === 'essentials';
  const isLastStep = activeStep === 'go_live';
  const requiredMilestonesComplete = steps.filter(step => step.key !== 'go_live').every(step => step.complete);
  function selectStep(stepKey) {
    if (!STEP_KEYS.includes(stepKey)) return;
    setNotice(null);
    setActiveStep(stepKey);
    const nextSearchParams = {
      step: stepKey
    };
    if (reviewMode) {
      nextSearchParams.review = '1';
    }
    setSearchParams(nextSearchParams, {
      replace: true
    });
    if (!reviewMode) {
      mutation.mutate({
        action: 'set_step',
        step: stepKey
      });
    }
  }
  function moveStep(direction) {
    const nextIndex = activeIndex + direction;
    const stepKey = STEP_KEYS[nextIndex];
    if (stepKey) selectStep(stepKey);
  }
  async function refreshOnboarding() {
    setNotice(null);
    await queryClient.invalidateQueries({
      queryKey: ['onboarding']
    });
    await onboardingQuery.refetch();
  }
  function skipForNow() {
    if (reviewMode) {
      setSearchParams({
        view: 'complete'
      }, {
        replace: true
      });
      return;
    }
    mutation.mutate({
      action: 'skip'
    }, {
      onSuccess: () => navigate('/')
    });
  }
  function completeSetup() {
    mutation.mutate({
      action: 'complete'
    });
  }
  function handleOrderBumpCreated(createdBump) {
    setOrderBumpQuickSetupOpen(false);
    navigate(`/order-bumps/${createdBump.id}`);
  }
  if (onboardingQuery.isLoading && !onboarding) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
      className: "cartlane-onboarding-loading",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.LoadingSpinner, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Preparing your CartLane setup…', 'cartlane')
      })]
    });
  }
  if (onboardingQuery.isError && !onboarding) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
      className: "cartlane-onboarding-error",
      role: "alert",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Alert, {
        type: "error",
        children: onboardingQuery.error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('CartLane could not load the setup journey.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
        variant: "outline",
        onClick: () => onboardingQuery.refetch(),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Try again', 'cartlane')
      })]
    });
  }
  if (onboarding?.state?.status === 'complete' && !reviewMode) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_onboarding_OnboardingCompletionHub_jsx__WEBPACK_IMPORTED_MODULE_15__.OnboardingCompletionHub, {
      onboarding: onboarding
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
    className: "cartlane-ac-token-scope cartlane-onboarding-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
      className: "cartlane-onboarding-shell",
      "aria-labelledby": "cartlane-onboarding-title",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("header", {
        className: "cartlane-onboarding-header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
          className: "cartlane-onboarding-header__title",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
            className: "cartlane-onboarding-header__icon",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Icon, {
              name: "bolt",
              size: 17
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("h1", {
            id: "cartlane-onboarding-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Get your Side Cart live', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
          className: "cartlane-onboarding-header__progress",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Current setup step', 'cartlane'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("strong", {
            className: "cartlane-type-data-md",
            children: formatStepPosition(activeIndex, onboarding?.progress?.total)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("small", {
            className: "cartlane-type-meta-xs",
            children: formatCompleted(onboarding?.progress?.completed)
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_onboarding_OnboardingProgress_jsx__WEBPACK_IMPORTED_MODULE_9__.OnboardingProgress, {
        activeStep: activeStep,
        steps: steps,
        onSelect: selectStep,
        disabled: mutation.isPending
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
        className: "cartlane-onboarding-workspace cartlane-scrollbar",
        children: [notice ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
          className: "cartlane-onboarding-notice",
          "aria-live": "polite",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Alert, {
            type: notice.type,
            children: notice.message
          })
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
          className: "cartlane-onboarding-stage",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(OnboardingStepContent, {
            activeStep: activeStep,
            onboarding: onboarding,
            mutation: mutation,
            refreshOnboarding: refreshOnboarding,
            refreshing: onboardingQuery.isFetching,
            onCreateOrderBump: () => setOrderBumpQuickSetupOpen(true)
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("footer", {
        className: "cartlane-onboarding-actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("button", {
          type: "button",
          className: "cartlane-onboarding-skip cartlane-type-button cartlane-focus-ring",
          onClick: skipForNow,
          disabled: mutation.isPending,
          children: reviewMode ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Back to summary', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Skip for now', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
          className: "cartlane-onboarding-actions__primary",
          children: [canGoBack ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
            variant: "outline",
            onClick: () => moveStep(-1),
            disabled: mutation.isPending,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Back', 'cartlane')
          }) : null, isLastStep ? reviewMode ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
            onClick: () => setSearchParams({
              view: 'complete'
            }, {
              replace: true
            }),
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Return to summary', 'cartlane')
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
            onClick: completeSetup,
            loading: mutation.isPending,
            disabled: !requiredMilestonesComplete,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Finish setup', 'cartlane')
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.Button, {
            onClick: () => moveStep(1),
            disabled: !canContinue || mutation.isPending,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Save and continue', 'cartlane')
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_onboarding_OrderBumpQuickSetupDrawer_jsx__WEBPACK_IMPORTED_MODULE_14__.OrderBumpQuickSetupDrawer, {
      open: orderBumpQuickSetupOpen,
      onOpenChange: setOrderBumpQuickSetupOpen,
      onCreated: handleOrderBumpCreated
    })]
  });
}
function OnboardingStepContent({
  activeStep,
  onboarding,
  mutation,
  refreshOnboarding,
  refreshing,
  onCreateOrderBump
}) {
  if (activeStep === 'essentials') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_onboarding_EssentialsPanel_jsx__WEBPACK_IMPORTED_MODULE_11__.EssentialsPanel, {
      essentials: onboarding?.essentials,
      onApplyRecommended: () => mutation.mutate({
        action: 'apply_recommended'
      }),
      onCreateOrderBump: onCreateOrderBump,
      applying: mutation.isPending
    });
  }
  if (activeStep === 'test_flow') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_onboarding_TestFlowPanel_jsx__WEBPACK_IMPORTED_MODULE_12__.TestFlowPanel, {
      testFlow: onboarding?.test_flow,
      onRefresh: refreshOnboarding,
      refreshing: refreshing,
      onStartSession: () => mutation.mutate({
        action: 'start_test_session'
      }),
      onEndSession: () => mutation.mutate({
        action: 'end_test_session'
      }),
      mutating: mutation.isPending
    });
  }
  if (activeStep === 'go_live') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_onboarding_GoLivePanel_jsx__WEBPACK_IMPORTED_MODULE_13__.GoLivePanel, {
      summary: onboarding?.summary,
      ready: onboarding?.steps?.slice(0, 3).every(step => step.complete)
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_onboarding_StoreReadinessPanel_jsx__WEBPACK_IMPORTED_MODULE_10__.StoreReadinessPanel, {
    readiness: onboarding?.readiness,
    settingsUrl: onboarding?.links?.woocommerce_settings,
    onRefresh: refreshOnboarding,
    refreshing: refreshing
  });
}
function formatStepPosition(activeIndex, total) {
  const safeTotal = Number.isFinite(Number(total)) ? Number(total) : 4;
  return `${activeIndex + 1} / ${safeTotal}`;
}
function formatCompleted(completed) {
  const safeCompleted = Number.isFinite(Number(completed)) ? Number(completed) : 0;
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('%d completed', 'cartlane').replace('%d', String(safeCompleted));
}
function successMessage(action) {
  if (action === 'apply_recommended') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Recommended CartLane settings were applied.', 'cartlane');
  }
  if (action === 'start_test_session') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Storefront test session started.', 'cartlane');
  }
  if (action === 'end_test_session') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Storefront test session ended.', 'cartlane');
  }
  if (action === 'complete') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('CartLane setup is complete.', 'cartlane');
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Setup progress saved.', 'cartlane');
}

/***/ },

/***/ 15658
/*!**********************************************************!*\
  !*** ./src/js/components/onboarding/EssentialsPanel.jsx ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EssentialsPanel: () => (/* binding */ EssentialsPanel)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




const MODULE_ICONS = {
  side_cart: 'cart',
  checkout: 'checkout',
  cart_recovery: 'recovery',
  order_bump: 'gift'
};
function EssentialsPanel({
  essentials,
  onApplyRecommended,
  onCreateOrderBump,
  applying
}) {
  const items = Array.isArray(essentials?.items) ? essentials.items : [];
  const ready = essentials?.status === 'ready';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
    className: "cartlane-onboarding-panel",
    "aria-labelledby": "cartlane-essentials-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-onboarding-panel__heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-panel__ordinal cartlane-type-ordinal",
          children: "02"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
            id: "cartlane-essentials-title",
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Prepare your Side Cart', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Start with the fastest visible CartLane result. Other conversion modules can be added when you need them.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
        className: `cartlane-onboarding-status is-${ready ? 'ready' : 'attention'} cartlane-type-label`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: ready ? 'check' : 'settings',
          size: 14
        }), ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Configured', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Setup needed', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-onboarding-modules",
      children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("article", {
        className: "cartlane-onboarding-module",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-module__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
            name: MODULE_ICONS[item.key] || 'settings',
            size: 18
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
          className: "cartlane-onboarding-module__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
            className: "cartlane-type-button",
            children: item.label
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("small", {
            className: "cartlane-type-meta-xs",
            children: item.description
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: `cartlane-onboarding-module__status is-${item.status} cartlane-type-label`,
          children: moduleStatusLabel(item)
        }), item.key === 'order_bump' && item.status !== 'active' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          className: "cartlane-onboarding-module__link cartlane-type-button cartlane-focus-ring",
          onClick: onCreateOrderBump,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Choose product', 'cartlane')
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
          className: "cartlane-onboarding-module__link cartlane-type-button cartlane-focus-ring",
          to: item.route,
          children: item.status === 'active' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Customize', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review', 'cartlane')
        })]
      }, item.key))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-onboarding-panel__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "cartlane-type-meta-xs",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recommended setup enables the Side Cart essentials only. Checkout, recovery, and offers stay under your control.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: onApplyRecommended,
        loading: applying,
        disabled: ready,
        children: ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Side Cart setup ready', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Apply Side Cart setup', 'cartlane')
      })]
    })]
  });
}
function moduleStatusLabel(item) {
  if (item.status === 'active') {
    if (item.key === 'order_bump' && Number(item.count) > 0) {
      return `${item.count} ${Number(item.count) === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('offer', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('offers', 'cartlane')}`;
    }
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Active', 'cartlane');
  }
  if (item.status === 'optional') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Optional', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Needs setup', 'cartlane');
}

/***/ },

/***/ 1975
/*!******************************************************!*\
  !*** ./src/js/components/onboarding/GoLivePanel.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GoLivePanel: () => (/* binding */ GoLivePanel)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function GoLivePanel({
  summary = [],
  ready
}) {
  const items = Array.isArray(summary) ? summary : [];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("section", {
    className: "cartlane-onboarding-panel",
    "aria-labelledby": "cartlane-go-live-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-onboarding-panel__heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-onboarding-panel__ordinal cartlane-type-ordinal",
          children: "04"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("h2", {
            id: "cartlane-go-live-title",
            className: "cartlane-type-heading-md",
            children: ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your Side Cart is ready', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Complete the remaining checks', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Finish setup now that your first storefront experience is verified. You can add recovery, offers, and checkout enhancements next.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('CartLane will unlock this final action after the required setup and storefront test pass.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
        className: `cartlane-onboarding-status is-${ready ? 'ready' : 'attention'} cartlane-type-label`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
          name: ready ? 'check' : 'info',
          size: 14
        }), ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Ready to finish', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('In progress', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-onboarding-summary",
      children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "cartlane-onboarding-summary__row",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-type-button",
          children: item.label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: `cartlane-onboarding-summary__status is-${item.status} cartlane-type-label`,
          children: summaryStatus(item)
        })]
      }, item.key))
    })]
  });
}
function summaryStatus(item) {
  if (item.status === 'active') {
    if (Number(item.count) > 0) return String(item.count);
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Active', 'cartlane');
  }
  if (item.status === 'collecting') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Collecting data', 'cartlane');
  if (item.status === 'optional') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Optional', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Needs setup', 'cartlane');
}

/***/ },

/***/ 50159
/*!******************************************************************!*\
  !*** ./src/js/components/onboarding/OnboardingCompletionHub.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OnboardingCompletionHub: () => (/* binding */ OnboardingCompletionHub)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function OnboardingCompletionHub({
  onboarding
}) {
  const summary = Array.isArray(onboarding?.summary) ? onboarding.summary : [];
  const activeTools = summary.filter(item => item.status === 'active').length;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
    className: "cartlane-ac-token-scope cartlane-onboarding-page cartlane-onboarding-page--complete",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("main", {
      className: "cartlane-onboarding-complete",
      "aria-labelledby": "cartlane-onboarding-complete-title",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
        className: "cartlane-onboarding-complete__card",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-onboarding-complete__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Icon, {
            name: "check",
            size: 26
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-onboarding-complete__status cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Setup complete', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-onboarding-complete__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h1", {
            id: "cartlane-onboarding-complete-title",
            className: "cartlane-type-heading-lg",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your Side Cart is live-ready', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
            className: "cartlane-type-body",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your store is connected and the Side Cart journey is verified. Add recovery, offers, checkout enhancements, and analytics workflows when they fit your store.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-onboarding-complete__actions",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.buttonVariants)({
              variant: 'primary',
              size: 'md'
            })),
            to: "/",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Go to Dashboard', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.buttonVariants)({
              variant: 'outline',
              size: 'md'
            })),
            to: "/onboarding?review=1&step=store_check",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Review setup', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("ul", {
          className: "cartlane-onboarding-complete__summary",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Activation summary', 'cartlane'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CompletionItem, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Store connected', 'cartlane'),
            description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('WooCommerce foundation confirmed', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CompletionItem, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Side Cart ready', 'cartlane'),
            description: activeToolsLabel(activeTools)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CompletionItem, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Side Cart test verified', 'cartlane'),
            description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Add-to-cart and Side Cart signals detected', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "cartlane-onboarding-complete__note",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Icon, {
              name: "analytics",
              size: 16
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Analytics will begin updating after real shopper activity is recorded.', 'cartlane')
          })]
        })]
      })
    })
  });
}
function CompletionItem({
  label,
  description
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("li", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: "cartlane-onboarding-complete__item-icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Icon, {
        name: "check",
        size: 14
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
      className: "cartlane-onboarding-complete__item-copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
        className: "cartlane-type-button",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: description
      })]
    })]
  });
}
function activeToolsLabel(count) {
  if (count === 1) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('1 conversion tool active', 'cartlane');
  }
  if (count > 1) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('%d conversion tools active', 'cartlane').replace('%d', String(count));
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recommended tools are enabled', 'cartlane');
}

/***/ },

/***/ 15191
/*!*************************************************************!*\
  !*** ./src/js/components/onboarding/OnboardingProgress.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OnboardingProgress: () => (/* binding */ OnboardingProgress)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function OnboardingProgress({
  steps = [],
  activeStep,
  onSelect,
  disabled
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("nav", {
    className: "cartlane-onboarding-progress",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Onboarding steps', 'cartlane'),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("ol", {
      children: steps.map((step, index) => {
        const isActive = step.key === activeStep;
        const className = ['cartlane-onboarding-progress__step', isActive ? 'is-active' : '', step.complete ? 'is-complete' : ''].filter(Boolean).join(' ');
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("li", {
          className: className,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("button", {
            type: "button",
            onClick: () => onSelect(step.key),
            disabled: disabled,
            "aria-current": isActive ? 'step' : undefined,
            className: "cartlane-onboarding-progress__button cartlane-focus-ring",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
              className: "cartlane-onboarding-progress__marker",
              "aria-hidden": "true",
              children: step.complete ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
                name: "check",
                size: 14
              }) : String(index + 1).padStart(2, '0')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
              className: "cartlane-onboarding-progress__copy",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("strong", {
                className: "cartlane-type-button",
                children: step.label
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("small", {
                className: "cartlane-type-meta-xs",
                children: step.description
              })]
            })]
          })
        }, step.key);
      })
    })
  });
}

/***/ },

/***/ 24238
/*!********************************************************************!*\
  !*** ./src/js/components/onboarding/OrderBumpQuickSetupDrawer.jsx ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderBumpQuickSetupDrawer: () => (/* binding */ OrderBumpQuickSetupDrawer)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _EntitySearchPicker_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../EntitySearchPicker.jsx */ 46324);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







const TEMPLATE_OPTIONS = [{
  value: 'classic',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Classic', 'cartlane')
}, {
  value: 'minimal',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Minimal', 'cartlane')
}];
function toEntity(product) {
  const meta = [product.price_text || product.price_formatted, product.sku ? `SKU ${product.sku}` : ''].filter(Boolean).join(' · ');
  return {
    id: product.id,
    title: product.name,
    meta
  };
}
function OrderBumpQuickSetupDrawer({
  open,
  onOpenChange,
  onCreated
}) {
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQueryClient)();
  const productCache = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(new Map());
  const [productId, setProductId] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [selectedProduct, setSelectedProduct] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [title, setTitle] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [template, setTemplate] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('classic');
  const searchProducts = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async ({
    q,
    id,
    page = 1
  }) => {
    if (id) {
      const cachedProduct = productCache.current.get(String(id));
      if (cachedProduct) return {
        items: [toEntity(cachedProduct)]
      };
      const products = await _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.searchProducts({
        id
      });
      return {
        items: products.map(toEntity)
      };
    }
    const response = await _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.searchProductPage({
      q: q || '',
      page
    });
    const products = response.items || [];
    products.forEach(product => {
      productCache.current.set(String(product.id), product);
    });
    return {
      items: products.map(toEntity),
      hasMore: response.hasMore,
      page: response.page
    };
  }, []);
  const createMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useMutation)({
    mutationFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.createBump({
      title: title.trim() || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is a WooCommerce product name. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Add %s at checkout', 'cartlane'), selectedProduct?.name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('this product', 'cartlane')),
      product_id: Number(productId),
      condition_type: 'all',
      template,
      status: 1,
      priority: 0
    }),
    onSuccess: createdBump => {
      queryClient.setQueryData(['bump', createdBump.id], createdBump);
      queryClient.invalidateQueries({
        queryKey: ['bumps']
      });
      queryClient.invalidateQueries({
        queryKey: ['onboarding']
      });
      queryClient.invalidateQueries({
        queryKey: ['dashboard', 'overview']
      });
      clearDraft();
      onCreated?.(createdBump);
    }
  });
  function clearDraft() {
    productCache.current.clear();
    setProductId(null);
    setSelectedProduct(null);
    setTitle('');
    setTemplate('classic');
  }
  function resetDraft() {
    clearDraft();
    createMutation.reset();
  }
  function handleOpenChange(nextOpen) {
    if (!nextOpen && createMutation.isPending) return;
    if (nextOpen) createMutation.reset();
    if (!nextOpen) resetDraft();
    onOpenChange?.(nextOpen);
  }
  function selectProduct(nextProductId) {
    const normalizedId = nextProductId ? String(nextProductId) : '';
    setProductId(nextProductId || null);
    setSelectedProduct(normalizedId ? productCache.current.get(normalizedId) || null : null);
  }
  const canCreate = Boolean(productId && selectedProduct) && !createMutation.isPending;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialog, {
    open: open,
    onOpenChange: handleOpenChange,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDrawerContent, {
      className: "cartlane-onboarding-bump-drawer",
      "aria-busy": createMutation.isPending,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogHeader, {
        className: "cartlane-onboarding-bump-drawer__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "cartlane-onboarding-eyebrow cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Order Bump quick setup', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogTitle, {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Create your first checkout offer', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogDescription, {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Choose one relevant product, publish the offer, then refine it in the full editor.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-onboarding-bump-drawer__body cartlane-scrollbar",
        children: [createMutation.isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          role: "alert",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Alert, {
            type: "error",
            children: createMutation.error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane could not create the checkout offer.', 'cartlane')
          })
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
          className: "cartlane-onboarding-bump-drawer__section",
          "aria-labelledby": "cartlane-onboarding-bump-product",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-onboarding-bump-drawer__section-heading",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "cartlane-onboarding-bump-drawer__step cartlane-type-ordinal",
              children: "01"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
                id: "cartlane-onboarding-bump-product",
                className: "cartlane-type-heading-sm",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Choose an offer product', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
                className: "cartlane-type-meta-xs",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Select a simple, relevant add-on that is already published in WooCommerce.', 'cartlane')
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_EntitySearchPicker_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Offer product', 'cartlane'),
            value: productId,
            onChange: selectProduct,
            type: "product",
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Search products by name or SKU…', 'cartlane'),
            search: searchProducts
          }), selectedProduct ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-onboarding-bump-preview",
            "aria-live": "polite",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
              className: "cartlane-onboarding-bump-preview__media",
              children: selectedProduct.image ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("img", {
                src: selectedProduct.image,
                alt: selectedProduct.name,
                width: 56,
                height: 56
              }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Icon, {
                name: "gift",
                size: 20
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "cartlane-onboarding-bump-preview__copy",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Badge, {
                variant: "neutral",
                rounded: "full",
                size: "xs",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('WooCommerce product', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                className: "cartlane-type-button",
                children: selectedProduct.name
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                className: "cartlane-type-meta-xs",
                children: [selectedProduct.price_formatted, selectedProduct.sku ? `SKU ${selectedProduct.sku}` : ''].filter(Boolean).join(' · ')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
              className: "cartlane-onboarding-bump-preview__status cartlane-type-label",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Icon, {
                name: "check",
                size: 13
              }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Selected', 'cartlane')]
            })]
          }) : null]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
          className: "cartlane-onboarding-bump-drawer__section",
          "aria-labelledby": "cartlane-onboarding-bump-presentation",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-onboarding-bump-drawer__section-heading",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "cartlane-onboarding-bump-drawer__step cartlane-type-ordinal",
              children: "02"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
                id: "cartlane-onboarding-bump-presentation",
                className: "cartlane-type-heading-sm",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Set the presentation', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
                className: "cartlane-type-meta-xs",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The full editor remains available after creation.', 'cartlane')
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.FormField, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Offer name', 'cartlane'),
            description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Leave blank and CartLane will create a clear product-based name.', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIInput, {
              value: title,
              onChange: event => setTitle(event.target.value),
              placeholder: selectedProduct ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is a WooCommerce product name. */
              (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Add %s at checkout', 'cartlane'), selectedProduct.name) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Add a useful product at checkout', 'cartlane'),
              maxLength: 190
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "cartlane-onboarding-bump-drawer__field",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "cartlane-type-label",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Checkout style', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.SegmentedControl, {
              ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Checkout offer style', 'cartlane'),
              value: template,
              onChange: setTemplate,
              options: TEMPLATE_OPTIONS,
              fullWidth: true
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
              className: "cartlane-type-meta-xs",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Classic adds stronger emphasis. Minimal keeps the checkout more restrained.', 'cartlane')
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Alert, {
          type: "info",
          compact: true,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Quick setup uses the product’s current WooCommerce price. It does not simulate or apply a hidden discount.', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-onboarding-bump-drawer__publish-note",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Icon, {
            name: "check",
            size: 18
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
              className: "cartlane-type-button",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Publish as active', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
              className: "cartlane-type-meta-xs",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The offer is created for all eligible carts and opens immediately in the existing editor.', 'cartlane')
            })]
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("footer", {
        className: "cartlane-onboarding-bump-drawer__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
          type: "button",
          variant: "secondary",
          onClick: () => handleOpenChange(false),
          disabled: createMutation.isPending,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Cancel', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
          type: "button",
          onClick: () => createMutation.mutate(),
          loading: createMutation.isPending,
          disabled: !canCreate,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Create and open editor', 'cartlane')
        })]
      })]
    })
  });
}

/***/ },

/***/ 95712
/*!**************************************************************!*\
  !*** ./src/js/components/onboarding/StoreReadinessPanel.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StoreReadinessPanel: () => (/* binding */ StoreReadinessPanel)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function StoreReadinessPanel({
  readiness,
  settingsUrl,
  onRefresh,
  refreshing
}) {
  const checks = Array.isArray(readiness?.checks) ? readiness.checks : [];
  const ready = readiness?.status === 'ready';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
    className: "cartlane-onboarding-panel",
    "aria-labelledby": "cartlane-store-check-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-onboarding-panel__heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-panel__ordinal cartlane-type-ordinal",
          children: "01"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
            id: "cartlane-store-check-title",
            className: "cartlane-type-heading-md",
            children: ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Your store is ready for CartLane', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review your store foundation', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane checks the WooCommerce foundation before enabling conversion tools.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
        className: `cartlane-onboarding-status is-${ready ? 'ready' : 'attention'} cartlane-type-label`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
          name: ready ? 'check' : 'info',
          size: 14
        }), ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Ready', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Needs attention', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-onboarding-checks",
      children: checks.map(check => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: `cartlane-onboarding-check is-${check.status}`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-check__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
            name: check.status === 'ready' ? 'check' : 'info',
            size: 16
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
          className: "cartlane-onboarding-check__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
            className: "cartlane-type-button",
            children: check.label
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("small", {
            className: "cartlane-type-meta-xs",
            children: check.description
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-check__status cartlane-type-label",
          children: check.status === 'ready' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Ready', 'cartlane') : check.required ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Required', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Recommended', 'cartlane')
        })]
      }, check.key))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-onboarding-panel__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Button, {
        variant: "outline",
        onClick: onRefresh,
        loading: refreshing,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Refresh checks', 'cartlane')
      }), !ready && settingsUrl ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("a", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.buttonVariants)({
          variant: 'primary',
          size: 'md'
        }), 'no-underline'),
        href: settingsUrl,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review WooCommerce settings', 'cartlane')
      }) : null]
    })]
  });
}

/***/ },

/***/ 47815
/*!********************************************************!*\
  !*** ./src/js/components/onboarding/TestFlowPanel.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TestFlowPanel: () => (/* binding */ TestFlowPanel)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




const SESSION_LABELS = {
  idle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Not started', 'cartlane'),
  active: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Live test active', 'cartlane'),
  complete: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Verified', 'cartlane'),
  stopped: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Test ended', 'cartlane'),
  expired: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Session expired', 'cartlane')
};
function TestFlowPanel({
  testFlow,
  onRefresh,
  refreshing,
  onStartSession,
  onEndSession,
  mutating
}) {
  const checks = Array.isArray(testFlow?.checks) ? testFlow.checks : [];
  const session = testFlow?.session || {};
  const sessionStatus = normalizeSessionStatus(session.status);
  const complete = testFlow?.status === 'complete';
  const legacyEvidence = Boolean(session.legacy_evidence);
  const active = sessionStatus === 'active';
  const canLaunch = active && Boolean(session.launch_url);
  const canRestart = !complete && ['idle', 'stopped', 'expired'].includes(sessionStatus) && !legacyEvidence;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
    className: "cartlane-onboarding-panel",
    "aria-labelledby": "cartlane-test-flow-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-onboarding-panel__heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-panel__ordinal cartlane-type-ordinal",
          children: "03"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
            id: "cartlane-test-flow-title",
            className: "cartlane-type-heading-md",
            children: complete ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Your Side Cart test is complete', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Test your Side Cart on the storefront', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Run a bounded storefront session and verify the first visible CartLane experience without creating an order or counting test revenue.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
        className: `cartlane-onboarding-status is-${complete ? 'ready' : 'attention'} cartlane-type-label`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
          name: complete ? 'check' : 'target',
          size: 14
        }), complete ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Verified', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Verification required', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SessionStatus, {
      session: session,
      status: sessionStatus,
      complete: complete,
      legacyEvidence: legacyEvidence
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-onboarding-checks",
      "aria-live": "polite",
      children: checks.map(check => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: `cartlane-onboarding-check is-${check.status}`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-check__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
            name: checkIcon(check),
            size: 16
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
          className: "cartlane-onboarding-check__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
            className: "cartlane-type-button",
            children: check.label
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("small", {
            className: "cartlane-type-meta-xs",
            children: check.description
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-check__status cartlane-type-label",
          children: checkStatusLabel(check)
        })]
      }, check.key))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-onboarding-panel__footer cartlane-onboarding-test-actions",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "cartlane-onboarding-test-actions__secondary",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Button, {
          variant: "outline",
          onClick: onRefresh,
          loading: refreshing,
          disabled: mutating,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Refresh activity', 'cartlane')
        }), active ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Button, {
          variant: "ghost",
          onClick: onEndSession,
          loading: mutating,
          disabled: refreshing,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('End test session', 'cartlane')
        }) : null]
      }), canLaunch ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("a", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.buttonVariants)({
          variant: 'primary',
          size: 'md'
        }), 'no-underline'),
        href: session.launch_url,
        target: "_blank",
        rel: "noopener noreferrer",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Open test storefront', 'cartlane')
      }) : null, canRestart ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Button, {
        onClick: onStartSession,
        loading: mutating,
        disabled: refreshing,
        children: sessionStatus === 'idle' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Start guided test', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Restart test session', 'cartlane')
      }) : null]
    })]
  });
}
function SessionStatus({
  session,
  status,
  complete,
  legacyEvidence
}) {
  const message = sessionMessage(status, complete, legacyEvidence);
  const meta = sessionMeta(session, status, legacyEvidence);
  const visualStatus = complete ? 'complete' : status;
  const label = legacyEvidence ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Previously verified', 'cartlane') : SESSION_LABELS[visualStatus];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: `cartlane-onboarding-test-session is-${visualStatus}`,
    role: "status",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      className: "cartlane-onboarding-test-session__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
        name: sessionIcon(status, complete),
        size: 18
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-onboarding-test-session__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "cartlane-onboarding-test-session__title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
          className: "cartlane-type-button",
          children: label
        }), status === 'active' && !complete ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-onboarding-test-session__pulse",
          "aria-hidden": "true"
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "cartlane-type-meta-sm",
        children: message
      })]
    }), meta ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      className: "cartlane-onboarding-test-session__meta cartlane-type-label",
      children: meta
    }) : null]
  });
}
function normalizeSessionStatus(status) {
  return ['idle', 'active', 'complete', 'stopped', 'expired'].includes(status) ? status : 'idle';
}
function sessionMessage(status, complete, legacyEvidence) {
  if (legacyEvidence) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('This store completed onboarding before guided test sessions were introduced.', 'cartlane');
  }
  if (complete || status === 'complete') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('The required add-to-cart and Side Cart signals were detected for this session.', 'cartlane');
  }
  if (status === 'active') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Use the new storefront tab while this page refreshes the checklist every five seconds.', 'cartlane');
  }
  if (status === 'expired') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('The 30-minute verification window ended. Start a fresh session to continue.', 'cartlane');
  }
  if (status === 'stopped') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('The previous session was ended safely. Existing storefront behavior was not changed.', 'cartlane');
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Start a 30-minute session, add a product, and confirm the CartLane Side Cart opens. Checkout is optional for this first-value test.', 'cartlane');
}
function sessionMeta(session, status, legacyEvidence) {
  if (legacyEvidence) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Completed', 'cartlane');
  if (status === 'active') return formatRemaining(session.seconds_remaining);
  if (status === 'complete') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Session complete', 'cartlane');
  return '';
}
function formatRemaining(seconds) {
  const safeSeconds = Number.isFinite(Number(seconds)) ? Math.max(0, Number(seconds)) : 0;
  const minutes = Math.max(1, Math.ceil(safeSeconds / 60));
  return minutes === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('1 minute left', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%d minutes left', 'cartlane'), minutes);
}
function sessionIcon(status, complete) {
  if (complete || status === 'complete') return 'check';
  if (status === 'expired' || status === 'stopped') return 'recovery';
  if (status === 'active') return 'bolt';
  return 'target';
}
function checkIcon(check) {
  if (check.status === 'complete') return 'check';
  if (check.status === 'optional') return 'info';
  if (check.key === 'side_cart_open' || check.key === 'add_to_cart') return 'cart';
  if (check.key === 'checkout_view') return 'checkout';
  return 'target';
}
function checkStatusLabel(check) {
  if (check.status === 'complete') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Detected', 'cartlane');
  if (check.status === 'optional') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Optional', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Not detected', 'cartlane');
}

/***/ },

/***/ 70347
/*!***************************************!*\
  !*** ./src/css/routes/onboarding.css ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);