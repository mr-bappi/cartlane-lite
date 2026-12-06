"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[80],{

/***/ 73878
/*!***************************************************!*\
  !*** ./src/js/components/AbandonedCartEditor.jsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AbandonedCartEditor)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./abandoned-cart/AbandonedCartModals.jsx */ 43389);
/* harmony import */ var _abandoned_cart_AbandonedCartStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./abandoned-cart/AbandonedCartStatusBadge.jsx */ 13884);
/* harmony import */ var _abandoned_cart_AbandonedCartLoadingSkeleton_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./abandoned-cart/AbandonedCartLoadingSkeleton.jsx */ 42698);
/* harmony import */ var _abandoned_cart_RecentCartsSection_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./abandoned-cart/RecentCartsSection.jsx */ 91354);
/* harmony import */ var _abandoned_cart_RecoveryOverview_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./abandoned-cart/RecoveryOverview.jsx */ 99581);
/* harmony import */ var _abandoned_cart_RecoverySettingsSequence_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./abandoned-cart/RecoverySettingsSequence.jsx */ 68216);
/* harmony import */ var _abandoned_cart_RecoveryWorkspace_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./abandoned-cart/RecoveryWorkspace.jsx */ 36681);
/* harmony import */ var _app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../app/proExtensions.jsx */ 52171);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _abandoned_cart_useAbandonedCartController_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./abandoned-cart/useAbandonedCartController.js */ 55868);
/* harmony import */ var _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./abandoned-cart/abandonedCartUtils.js */ 95564);
/* harmony import */ var _css_routes_abandoned_cart_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../css/routes/abandoned-cart.css */ 82847);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react/jsx-runtime */ 74848);















function AbandonedCartEditor() {
  const ProRecoveryCampaigns = (0,_app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_9__.useProAdminComponent)('extensions', 'abandonedCartCampaigns');
  const state = (0,_abandoned_cart_useAbandonedCartController_js__WEBPACK_IMPORTED_MODULE_11__["default"])();
  const {
    setTestError,
    setTestSent,
    testError,
    testSent
  } = state;
  const [cartPendingDelete, setCartPendingDelete] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const requestCartDelete = cart => {
    setCartPendingDelete(cart);
  };
  const confirmCartDelete = () => {
    if (!cartPendingDelete?.id) return;
    state.deleteCart(cartPendingDelete.id);
    setCartPendingDelete(null);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!testSent && !testError) return undefined;
    const timerId = window.setTimeout(() => {
      setTestSent(false);
      setTestError('');
    }, _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.TOAST_AUTO_DISMISS_MS);
    return () => window.clearTimeout(timerId);
  }, [setTestError, setTestSent, testError, testSent]);
  if (state.loadingSettings || !state.settings) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_AbandonedCartLoadingSkeleton_jsx__WEBPACK_IMPORTED_MODULE_4__.AbandonedCartPageSkeleton, {
      hasCampaignWorkspace: Boolean(ProRecoveryCampaigns)
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-abandoned-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.ToastStack, {
      toasts: [{
        id: 'abandoned-test-email-success',
        type: 'success',
        message: testSent ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)("Test email sent successfully.", "cartlane") : '',
        onDismiss: () => setTestSent(false)
      }, {
        id: 'abandoned-test-email-error',
        type: 'error',
        message: testError,
        onDismiss: () => setTestError('')
      }]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
      className: "cartlane-abandoned-page__inner",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_RecoveryOverview_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
        avgCartValue: state.avgCartValue,
        bestSendTimeLabel: state.bestSendTimeLabel,
        currencyCode: state.abandonedCurrency.code,
        currencySymbol: state.abandonedCurrencySymbol,
        emailsSentTotal: state.emailsSentTotal,
        formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatMoney,
        formatNumber: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatNumber,
        formatPercent: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatPercent,
        hasRecoveryEmailStats: state.hasRecoveryEmailStats,
        idleRevenue: state.idleRevenue,
        onConfigure: () => state.setSettingsDrawerOpen(true),
        onRangeChange: range => {
          state.setViewRange(range);
          state.setPage(1);
        },
        recoveryEnabled: state.recoveryEnabled,
        recoveryRate: state.recoveryRate,
        scheduler: state.scheduler,
        revenuePerSend: state.revenuePerSend,
        revenueRecovered: state.revenueRecovered,
        totalAbandoned: state.totalAbandoned,
        totalRecovered: state.totalRecovered,
        viewRange: state.viewRange,
        viewRanges: state.viewRanges
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
        className: "cartlane-ac-column cartlane-ac-column--single",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_RecoverySettingsSequence_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
          capturePhoneEnabled: state.capturePhoneEnabled,
          currencyCode: state.abandonedCurrency.code,
          currencySymbol: state.abandonedCurrencySymbol,
          formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatMoney,
          formatSendLabel: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatSendLabel,
          marketingConsentRequired: state.marketingConsentRequired,
          minCartValue: state.minCartValue,
          onConfigure: () => state.setSettingsDrawerOpen(true),
          onSendTest: state.sendTest,
          onTestEmailChange: state.setTestEmail,
          onTestNumChange: state.setTestNum,
          recoveryEnabled: state.recoveryEnabled,
          sendingTest: state.sendingTest,
          sequenceRows: state.sequenceRows,
          settings: state.settings,
          senderName: state.senderName,
          testEmail: state.testEmail,
          testNum: state.testNum,
          toDelay: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.toDelay
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_RecoveryWorkspace_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
          campaignWorkspace: ProRecoveryCampaigns ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(ProRecoveryCampaigns, {
            embedded: true,
            view: "campaigns"
          }) : null,
          performanceWorkspace: ProRecoveryCampaigns ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(ProRecoveryCampaigns, {
            embedded: true,
            view: "performance"
          }) : null,
          recentCarts: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_RecentCartsSection_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
            embedded: Boolean(ProRecoveryCampaigns),
            carts: state.carts,
            currencyCode: state.abandonedCurrency.code,
            currencySymbol: state.abandonedCurrencySymbol,
            deletingCart: state.deletingCart,
            formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatMoney,
            isLoading: state.loadingAbandoned,
            onDelete: requestCartDelete,
            onPageChange: state.setPage,
            onSearchChange: value => {
              state.setSearchTerm(value);
              state.setPage(1);
            },
            onStatusFilterChange: value => {
              state.setStatusFilter(value);
              state.setPage(1);
            },
            onView: cart => state.setSelectedCartId(cart.id),
            page: state.page,
            pagination: state.pagination,
            searchTerm: state.searchTerm,
            selectedCartId: state.selectedCartId,
            statusFilter: state.statusFilter,
            StatusBadge: _abandoned_cart_AbandonedCartStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_3__["default"]
          })
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.RecoverySettingsDrawer, {
      capturePhoneEnabled: state.capturePhoneEnabled,
      currencyCode: state.abandonedCurrency.code || _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.cartlaneAdminConfig.currency?.code || 'USD',
      hasChanges: state.hasChanges,
      marketingConsentRequired: state.marketingConsentRequired,
      normalizeHexColor: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.normalizeHexColor,
      onOpenChange: state.setSettingsDrawerOpen,
      onSave: state.saveCurrentPage,
      open: state.settingsDrawerOpen,
      recoveryEnabled: state.recoveryEnabled,
      scheduler: state.scheduler,
      senderEmail: state.senderEmail,
      settings: state.settings,
      setSetting: state.set
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.MessageEditorModal, {
      appendEmailBodyToken: state.appendEmailBodyToken,
      editingEmail: state.editingEmail,
      getEmailMessageValue: state.getEmailMessageValue,
      loadingPreview: state.loadingPreview,
      onClose: () => state.setEditingEmailNumber(null),
      onPreview: state.previewEmail,
      onSendTest: state.sendTest,
      saveCurrentPage: state.saveCurrentPage,
      sendingTest: state.sendingTest,
      setEmailMessageValue: state.setEmailMessageValue,
      testEmail: state.testEmail
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.EmailPreviewModal, {
      emailPreview: state.emailPreview,
      onClose: () => state.setEmailPreview(null)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.DeleteCartConfirmDialog, {
      cart: cartPendingDelete,
      deleting: state.deletingCart,
      onCancel: () => setCartPendingDelete(null),
      onConfirm: confirmCartDelete,
      open: Boolean(cartPendingDelete)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.CartDetailsDrawer, {
      currencyCode: state.abandonedCurrency.code,
      currencySymbol: state.abandonedCurrencySymbol,
      deletingCart: state.deletingCart,
      formatDate: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatDate,
      formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_12__.formatMoney,
      loadingSelectedCart: state.loadingSelectedCart,
      onClose: () => state.setSelectedCartId(null),
      onDelete: requestCartDelete,
      onOpenChange: open => !open && state.setSelectedCartId(null),
      onResend: state.resendEmail,
      open: Boolean(state.selectedCartId),
      resendingEmail: state.resendingEmail,
      selectedCart: state.selectedCart,
      StatusBadge: _abandoned_cart_AbandonedCartStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_3__["default"]
    })]
  });
}

/***/ },

/***/ 42698
/*!***************************************************************************!*\
  !*** ./src/js/components/abandoned-cart/AbandonedCartLoadingSkeleton.jsx ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbandonedCartPageSkeleton: () => (/* binding */ AbandonedCartPageSkeleton),
/* harmony export */   RecentCartsTableSkeleton: () => (/* binding */ RecentCartsTableSkeleton)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



const motionSafeSkeleton = 'motion-reduce:animate-none';
const sk = className => `${className} ${motionSafeSkeleton}`;
function AbandonedCartPageSkeleton({
  hasCampaignWorkspace = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-abandoned-page",
    "aria-busy": "true",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "sr-only",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Loading abandoned cart recovery", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-abandoned-page__inner",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("header", {
        className: "cartlane-page-header cartlane-ac-page-header",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
          className: "min-w-0",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('cartlane-ac-loading-heading-skeleton h-7 w-80 max-w-[62vw] rounded-md')
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
          className: "flex items-center gap-1 rounded-full border border-(--cartlane-ac-border) bg-(--cartlane-ac-surface) p-1 max-[720px]:w-full",
          children: [64, 52, 64, 64].map((width, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk(`h-7 rounded-full max-[720px]:flex-1 ${width === 52 ? 'w-13' : width === 64 ? 'w-16' : 'w-14'}`)
          }, index))
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("section", {
        className: "cartlane-ac-card cartlane-ac-overview-card",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
          className: "cartlane-ac-overview-layout",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
            className: "cartlane-ac-overview-main",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
              className: "cartlane-ac-overview-flow",
              children: [0, 1, 2].map((item, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
                className: "cartlane-ac-overview-flow__metric",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk(`h-9 ${index === 1 ? 'w-10' : 'w-12'}`)
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('mt-1.5 h-2.5 w-20')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('mt-2.5 h-3 w-24')
                })]
              }, item))
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
              className: "cartlane-ac-overview-meta",
              children: [[0, 1].map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
                className: "cartlane-ac-overview-meta__item",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-2.5 w-16')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-3 w-20')
                })]
              }, item)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
                className: "cartlane-ac-overview-health",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-5 w-5 shrink-0 rounded-full')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-3 w-24')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-2.5 w-14')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-2.5 w-14')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-2.5 w-32')
                })]
              })]
            })]
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "cartlane-ac-column cartlane-ac-column--single",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("section", {
          className: "cartlane-ac-card cartlane-ac-setup-card",
          "aria-hidden": "true",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
            className: "cartlane-ac-setup-card__top",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
              className: "cartlane-ac-setup-card__heading",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('h-3.5 w-28')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('h-3 w-12 rounded-full')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
              className: "cartlane-ac-setup-card__actions",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('h-8 w-20')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('h-8 w-24')
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
            className: "cartlane-ac-settings-summary",
            children: [0, 1, 2].map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
              className: "cartlane-ac-settings-summary__item",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('h-2.5 w-20')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('mt-2 h-3 w-16')
              })]
            }, item))
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
            className: "cartlane-ac-sequence-block",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
              className: "cartlane-ac-sequence-block__head",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('h-3.5 w-24')
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
              className: "cartlane-ac-sequence-list cartlane-ac-sequence-list--timeline",
              children: [0, 1, 2].map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
                className: "cartlane-ac-sequence flex min-h-16 items-center gap-3 px-3 py-2",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-7 w-7 shrink-0 rounded-md')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
                  className: "min-w-0 flex-1",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                    className: sk('h-3.5 w-36 max-w-[70%]')
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                    className: sk('mt-2 h-2.5 w-52 max-w-[86%]')
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-5 w-8 rounded-full max-[720px]:hidden')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-8 w-24 max-[720px]:hidden')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-8 w-8 shrink-0')
                })]
              }, item))
            })]
          })]
        }), hasCampaignWorkspace ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("section", {
          className: "cartlane-ac-workspace",
          "aria-hidden": "true",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
            className: "cartlane-ac-workspace__nav",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
              className: "cartlane-ac-workspace__tab-list",
              children: [72, 84, 88].map(width => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk(`h-8 ${width === 72 ? 'w-18' : width === 84 ? 'w-21' : 'w-22'}`)
              }, width))
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
            className: "cartlane-ac-workspace__content",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
              className: "cartlane-ac-card__header",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-3.5 w-20')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                  className: sk('h-5 w-12 rounded-full')
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
                className: sk('h-8 w-28')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(CampaignRowsSkeleton, {
              rows: 4
            })]
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(RecentCartsTableSkeleton, {})]
      })]
    })]
  });
}
function RecentCartsTableSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("section", {
    className: "cartlane-ac-card",
    "aria-busy": "true",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "sr-only",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Loading recent carts", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-ac-card__header",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-3.5 w-24')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "flex items-center gap-2 max-[720px]:w-full",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
          className: sk('h-8 w-44 max-[720px]:flex-1')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
          className: sk('h-8 w-20')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(CartRowsSkeleton, {
      rows: 7
    })]
  });
}
function CampaignRowsSkeleton({
  rows
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "grid min-h-10 grid-cols-[minmax(0,2fr)_minmax(80px,.65fr)_minmax(72px,.5fr)_minmax(110px,.8fr)] items-center gap-4 border-b border-(--cartlane-ac-border-light) bg-(--cartlane-ac-surface-muted) px-5 max-[720px]:hidden",
      children: [0, 1, 2, 3].map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-2 w-14')
      }, item))
    }), Array.from({
      length: rows
    }, (_, rowIndex) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "grid min-h-16 grid-cols-[minmax(0,2fr)_minmax(80px,.65fr)_minmax(72px,.5fr)_minmax(110px,.8fr)] items-center gap-4 border-b border-(--cartlane-ac-border-light) px-5 last:border-b-0 max-[720px]:grid-cols-[minmax(0,1fr)_auto] max-[720px]:gap-y-3 max-[720px]:px-4 max-[720px]:py-3.5",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "min-w-0",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
          className: sk('h-3.5 w-40 max-w-[80%]')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
          className: sk('mt-2 h-2.5 w-44 max-w-[72%]')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-3 w-14 max-[720px]:hidden')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-3 w-10 max-[720px]:hidden')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-3 w-24 max-[720px]:hidden')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('hidden h-8 w-8 justify-self-end max-[720px]:block')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "hidden max-[720px]:col-span-2 max-[720px]:grid max-[720px]:grid-cols-2 max-[720px]:gap-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
          className: "grid gap-1.5",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-2 w-14')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-3 w-16')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
          className: "grid justify-items-end gap-1.5",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-2 w-14')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-3 w-24')
          })]
        })]
      })]
    }, rowIndex))]
  });
}
function CartRowsSkeleton({
  rows
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "grid min-h-10 grid-cols-[minmax(0,2fr)_minmax(90px,.75fr)_minmax(72px,.6fr)_minmax(88px,.75fr)_52px] items-center gap-4 border-b border-(--cartlane-ac-border-light) bg-(--cartlane-ac-surface-muted) px-5 max-[720px]:hidden",
      children: [0, 1, 2, 3, 4].map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-2 w-14')
      }, item))
    }), Array.from({
      length: rows
    }, (_, rowIndex) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "grid min-h-14 grid-cols-[minmax(0,2fr)_minmax(90px,.75fr)_minmax(72px,.6fr)_minmax(88px,.75fr)_52px] items-center gap-4 border-b border-(--cartlane-ac-border-light) px-5 last:border-b-0 max-[720px]:grid-cols-[minmax(0,1fr)_auto_auto] max-[720px]:gap-x-2 max-[720px]:gap-y-3 max-[720px]:px-3 max-[720px]:py-3.5",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "flex min-w-0 items-center gap-2.5",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
          className: sk('h-7 w-7 shrink-0 rounded-md')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
          className: sk('h-3.5 w-40 max-w-[75%]')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-3 w-16 max-[720px]:hidden')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-3 w-8 max-[720px]:hidden')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-5 w-20 rounded-full')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: sk('h-8 w-8 justify-self-end')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        className: "hidden max-[720px]:col-span-3 max-[720px]:grid max-[720px]:grid-cols-2 max-[720px]:gap-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
          className: "grid gap-1.5",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-2 w-14')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-3 w-20')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
          className: "grid justify-items-end gap-1.5",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-2 w-12')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
            className: sk('h-3 w-8')
          })]
        })]
      })]
    }, rowIndex))]
  });
}

/***/ },

/***/ 43389
/*!******************************************************************!*\
  !*** ./src/js/components/abandoned-cart/AbandonedCartModals.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CartDetailsDrawer: () => (/* binding */ CartDetailsDrawer),
/* harmony export */   DeleteCartConfirmDialog: () => (/* binding */ DeleteCartConfirmDialog),
/* harmony export */   EmailPreviewModal: () => (/* binding */ EmailPreviewModal),
/* harmony export */   MessageEditorModal: () => (/* binding */ MessageEditorModal),
/* harmony export */   RecoverySettingsDrawer: () => (/* binding */ RecoverySettingsDrawer)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 63626);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 80817);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 38993);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function RecoverySettingsDrawer({
  capturePhoneEnabled,
  currencyCode,
  hasChanges,
  marketingConsentRequired,
  onOpenChange,
  onSave,
  open,
  recoveryEnabled,
  scheduler,
  senderEmail,
  settings,
  setSetting,
  normalizeHexColor
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialog, {
    open: open,
    onOpenChange: onOpenChange,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-settings-drawer cartlane-scrollbar max-h-screen overflow-y-auto",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogHeader, {
        className: "cartlane-ac-settings-drawer__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogDescription, {
          className: "cartlane-ac-settings-drawer__eyebrow cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Recovery", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogTitle, {
          className: "cartlane-ac-settings-drawer__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Recovery settings", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-ac-settings-drawer__body",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Trigger", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(UnitField, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Abandon threshold", "cartlane"),
            type: "number",
            value: settings.cartlane_abandon_threshold || 30,
            onChange: value => setSetting('cartlane_abandon_threshold', Number.parseInt(value, 10) || 30),
            suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("minutes", "cartlane"),
            note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Cart is marked abandoned after this inactivity period.", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(UnitField, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Minimum cart value", "cartlane"),
            type: "number",
            value: settings.cartlane_abandon_min_cart_value || 0,
            onChange: value => setSetting('cartlane_abandon_min_cart_value', Math.max(0, Number.parseFloat(value) || 0)),
            prefix: currencyCode,
            note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Carts below this value are skipped.", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FieldSelect, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Recovery link behavior", "cartlane"),
            value: settings.cartlane_abandon_restore_policy || 'ask',
            onChange: value => setSetting('cartlane_abandon_restore_policy', value),
            options: [{
              value: 'ask',
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Ask the customer", "cartlane")
            }, {
              value: 'merge',
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Merge saved items", "cartlane")
            }, {
              value: 'replace',
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Replace the current cart", "cartlane")
            }],
            note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Ask is safest when a customer already has items in the current cart.", "cartlane")
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Sender identity", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-form-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FieldText, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("From name", "cartlane"),
              value: settings.cartlane_abandon_email_from_name || '',
              onChange: value => setSetting('cartlane_abandon_email_from_name', value),
              placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("CartLane Store", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FieldText, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("From email", "cartlane"),
              type: "email",
              value: settings.cartlane_abandon_email_from_email || '',
              onChange: value => setSetting('cartlane_abandon_email_from_email', value),
              placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("hello@example.com", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FieldText, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Reply-to email", "cartlane"),
            type: "email",
            value: settings.cartlane_abandon_reply_to_email || '',
            onChange: value => setSetting('cartlane_abandon_reply_to_email', value),
            placeholder: senderEmail || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("support@example.com", "cartlane"),
            note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Customer replies land here.", "cartlane")
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Branding", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FieldText, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Logo URL", "cartlane"),
            type: "url",
            value: settings.cartlane_abandon_logo_url || '',
            onChange: value => setSetting('cartlane_abandon_logo_url', value),
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("https://yourstore.com/logo.png", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-color-field",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("label", {
                className: "cartlane-ac-label cartlane-type-label",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Brand colour", "cartlane")
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("input", {
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Brand colour", "cartlane"),
                className: "cartlane-ac-field cartlane-type-body",
                type: "text",
                value: settings.cartlane_abandon_brand_color || normalizeHexColor(''),
                onChange: event => setSetting('cartlane_abandon_brand_color', event.target.value)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("input", {
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Pick brand colour", "cartlane"),
              className: "cartlane-ac-color-swatch",
              type: "color",
              value: normalizeHexColor(settings.cartlane_abandon_brand_color || '#B85C28'),
              onChange: event => setSetting('cartlane_abandon_brand_color', event.target.value)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FieldText, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Store URL", "cartlane"),
            type: "url",
            value: settings.cartlane_abandon_store_url || '',
            onChange: value => setSetting('cartlane_abandon_store_url', value),
            placeholder: window.location.origin
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Automation", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-toggle-list cartlane-ac-toggle-list--drawer",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SettingToggle, {
              checked: recoveryEnabled,
              onChange: value => setSetting('cartlane_abandon_enabled', value ? 'yes' : 'no'),
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Enable recovery", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Capture recoverable carts and send the fixed 3-step sequence.", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SettingToggle, {
              checked: capturePhoneEnabled,
              onChange: value => setSetting('cartlane_abandon_capture_phone', value ? 'yes' : 'no'),
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Capture phone number", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Store checkout phone when available for future reporting.", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SettingToggle, {
              checked: marketingConsentRequired,
              onChange: value => setSetting('cartlane_abandon_require_marketing_consent', value ? 'yes' : 'no'),
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Require marketing consent", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Only send recovery emails to contacts with accepted consent.", "cartlane")
            })]
          }), !marketingConsentRequired && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Alert, {
            type: "warning",
            compact: true,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Confirm your store's legal basis for recovery emails before sending without explicit marketing consent.", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Alert, {
            type: scheduler?.available ? 'info' : 'warning',
            compact: true,
            children: scheduler?.available ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: %d is the number of pending abandoned-cart recovery actions. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Action Scheduler is active with %d recovery actions pending.", "cartlane"), Number(scheduler?.pending_actions || 0)) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("WP-Cron fallback is active. Recovery jobs will be reconciled every 15 minutes.", "cartlane")
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-ac-settings-drawer__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-type-meta-xs text-(--cartlane-ac-ink-4)",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Changes apply to future recovery sends and visits.", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-ac-settings-drawer__actions",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
            onClick: () => onOpenChange(false),
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Discard", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--primary cartlane-ac-button--sm cartlane-type-button",
            disabled: !hasChanges,
            onClick: () => {
              onSave().then(() => onOpenChange(false));
            },
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Save settings", "cartlane")
          })]
        })]
      })]
    })
  });
}
function MessageEditorModal({
  appendEmailBodyToken,
  editingEmail,
  getEmailMessageValue,
  loadingPreview,
  onClose,
  onPreview,
  onSendTest,
  saveCurrentPage,
  sendingTest,
  setEmailMessageValue,
  testEmail
}) {
  const [savingMessage, setSavingMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!editingEmail) setSavingMessage(false);
  }, [editingEmail]);
  const saveMessage = async () => {
    setSavingMessage(true);
    try {
      await saveCurrentPage();
      onClose();
    } finally {
      setSavingMessage(false);
    }
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialog, {
    open: Boolean(editingEmail),
    onOpenChange: open => !open && onClose(),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-message-modal cartlane-ac-message-drawer cartlane-scrollbar",
      children: editingEmail && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogHeader, {
          className: "cartlane-ac-message-modal__header",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-message-modal__header-left",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
              className: "cartlane-ac-message-modal__num cartlane-type-ordinal",
              children: editingEmail.number
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogDescription, {
                className: "cartlane-ac-message-modal__eyebrow cartlane-type-label",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Editing message", "cartlane")
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogTitle, {
                className: "cartlane-ac-message-modal__title cartlane-type-heading-sm",
                children: editingEmail.label
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-ac-message-modal__body",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-form-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(MessageInput, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Subject line", "cartlane"),
              value: getEmailMessageValue(editingEmail.emailNumber, 'subject'),
              onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'subject', value),
              note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Keep it specific - vague subjects get skipped.", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(MessageInput, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Preview text", "cartlane"),
              value: getEmailMessageValue(editingEmail.emailNumber, 'preheader'),
              onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'preheader', value),
              note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Shown after the subject line in inbox previews.", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(MessageInput, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Headline", "cartlane"),
            value: getEmailMessageValue(editingEmail.emailNumber, 'headline'),
            onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'headline', value)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-editor",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
              className: "cartlane-ac-editor__toolbar",
              children: ['[Customer Name]', '[Store Name]', '[Cart Items Summary]', '[Coupon Code]', '[Button: Return to checkout]'].map(token => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
                type: "button",
                className: "cartlane-ac-editor__token cartlane-type-code",
                onClick: () => appendEmailBodyToken(token),
                children: token
              }, token))
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("textarea", {
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Message body", "cartlane"),
              className: "cartlane-ac-editor__area cartlane-type-body",
              value: getEmailMessageValue(editingEmail.emailNumber, 'body'),
              onChange: event => setEmailMessageValue(editingEmail.emailNumber, 'body', event.target.value)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(MessageInput, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("CTA button text", "cartlane"),
            value: getEmailMessageValue(editingEmail.emailNumber, 'cta'),
            onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'cta', value)
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-ac-message-modal__footer",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-message-modal__footer-actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("button", {
              type: "button",
              className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
              disabled: loadingPreview,
              onClick: () => {
                saveCurrentPage().then(() => onPreview(editingEmail.emailNumber));
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
                className: "h-3.5 w-3.5"
              }), loadingPreview ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Loading...", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Preview", "cartlane")]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("button", {
              type: "button",
              className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
              disabled: !testEmail || sendingTest,
              onClick: () => {
                saveCurrentPage().then(() => onSendTest({
                  email: testEmail,
                  num: editingEmail.emailNumber
                }));
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
                className: "h-3.5 w-3.5"
              }), sendingTest ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Sending...", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Send test", "cartlane")]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-message-modal__footer-actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
              type: "button",
              variant: "secondary",
              size: "sm",
              onClick: onClose,
              disabled: savingMessage,
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Close", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
              type: "button",
              size: "sm",
              loading: savingMessage,
              onClick: saveMessage,
              children: savingMessage ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Saving...", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Save message", "cartlane")
            })]
          })]
        })]
      })
    })
  });
}
function EmailPreviewModal({
  emailPreview,
  onClose
}) {
  const subject = emailPreview?.subject || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Preview the recovery message before sending.", "cartlane");
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialog, {
    open: Boolean(emailPreview),
    onOpenChange: open => !open && onClose(),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-preview-modal max-w-4xl",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogHeader, {
        className: "cartlane-ac-modal__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogTitle, {
          className: "cartlane-ac-modal__title",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Email preview", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogDescription, {
          className: "cartlane-ac-modal__description",
          children: subject
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-ac-email-preview",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-ac-email-preview__meta",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Email metadata", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-email-preview__meta-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("From", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
              children: emailPreview?.from_name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Your store", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-email-preview__meta-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Subject", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
              children: subject
            })]
          })]
        }), Boolean(emailPreview?.diagnostics?.length) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Alert, {
          type: "warning",
          compact: true,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Expiry is shown only when the cart or coupon has a real expiry date.", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
          className: "cartlane-ac-email-preview__stage",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("iframe", {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Abandoned cart email preview", "cartlane"),
            srcDoc: emailPreview?.html || '',
            sandbox: ""
          })
        })]
      })]
    })
  });
}
function DeleteCartConfirmDialog({
  cart,
  deleting,
  onCancel,
  onConfirm,
  open
}) {
  const cartLabel = cart?.email || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('this abandoned cart', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialog, {
    open: open,
    onOpenChange: nextOpen => !nextOpen && onCancel(),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-confirm-modal",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogHeader, {
        className: "cartlane-ac-confirm-modal__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-ac-confirm-modal__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogTitle, {
            className: "cartlane-ac-confirm-modal__title",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Delete abandoned cart?', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogDescription, {
            className: "cartlane-ac-confirm-modal__description",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('This removes the recovery record from CartLane. Existing WooCommerce orders are not changed.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-ac-confirm-modal__record cartlane-type-meta-sm",
        children: cartLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-ac-confirm-modal__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
          type: "button",
          variant: "secondary",
          onClick: onCancel,
          disabled: deleting,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Cancel', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
          type: "button",
          variant: "danger",
          loading: deleting,
          onClick: onConfirm,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
            className: "h-3.5 w-3.5"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Delete record', 'cartlane')]
        })]
      })]
    })
  });
}
function CartDetailsDrawer({
  currencyCode,
  currencySymbol,
  deletingCart,
  formatDate,
  formatMoney,
  loadingSelectedCart,
  onClose,
  onDelete,
  onOpenChange,
  onResend,
  open,
  resendingEmail,
  selectedCart,
  StatusBadge
}) {
  let drawerContent;
  if (loadingSelectedCart) {
    drawerContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(CartDetailsDrawerSkeleton, {});
  } else if (selectedCart) {
    const cartStatus = String(selectedCart.status || '').toLowerCase();
    const isRecovered = cartStatus === 'recovered';
    const hasPhone = Boolean(String(selectedCart.phone || '').trim());
    const consentStatus = String(selectedCart.consent_status || '').toLowerCase();
    const hasConsentSignal = Boolean(consentStatus && consentStatus !== 'unknown');
    const failedAttempts = Number(selectedCart.failed_email_attempts || 0);
    drawerContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-ac-details-drawer__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
        className: "cartlane-ac-details-summary",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Recovery summary", "cartlane"),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailStat, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Status", "cartlane"),
          value: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(StatusBadge, {
            status: selectedCart.status
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailStat, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Cart total", "cartlane"),
          value: formatMoney(selectedCart.cart_total, selectedCart.currency || currencyCode, currencySymbol)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailStat, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Emails sent", "cartlane"),
          value: `${selectedCart.emails_sent || 0}/3`
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DrawerSection, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Contact", "cartlane"),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-ac-details-list",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Email", "cartlane"),
            value: selectedCart.email
          }), hasPhone && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Phone", "cartlane"),
            value: selectedCart.phone
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DrawerSection, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Recovery", "cartlane"),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-ac-details-list",
          children: [selectedCart.source && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Source", "cartlane"),
            value: selectedCart.source
          }), hasConsentSignal && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Consent", "cartlane"),
            value: selectedCart.consent_status
          }), selectedCart.last_activity && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Last activity", "cartlane"),
            value: formatDate(selectedCart.last_activity)
          }), isRecovered && selectedCart.recovered_at && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Recovered at", "cartlane"),
            value: formatDate(selectedCart.recovered_at)
          }), isRecovered && selectedCart.order_id && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Order ID", "cartlane"),
            value: `#${selectedCart.order_id}`
          }), failedAttempts > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DetailRow, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Failed attempts", "cartlane"),
            value: failedAttempts
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(DrawerSection, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Cart items", "cartlane"),
        children: selectedCart.items?.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
          className: "cartlane-ac-modal-table-wrap",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("table", {
            className: "cartlane-ac-modal-table",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("thead", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("tr", {
                children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Product", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Qty", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Line total", "cartlane")].map(header => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("th", {
                  className: "cartlane-type-label",
                  children: header
                }, header))
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("tbody", {
              children: selectedCart.items.map(item => {
                const itemKey = item.key || [item.product_id, item.variation_id, item.sku, item.quantity, item.line_total].join('-');
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("tr", {
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("td", {
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
                      className: "cartlane-ac-modal-table__product cartlane-type-button",
                      children: item.name
                    }), item.sku && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
                      className: "cartlane-ac-modal-table__sku cartlane-type-meta-xs",
                      children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("SKU", "cartlane"), ": ", item.sku]
                    })]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
                    className: "cartlane-ac-modal-table__qty cartlane-type-data-sm",
                    children: item.quantity
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
                    className: "cartlane-ac-modal-table__total cartlane-type-data-md",
                    children: formatMoney(item.line_total, selectedCart.currency || currencyCode, currencySymbol)
                  })]
                }, itemKey);
              })
            })]
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          className: "cartlane-ac-empty-note cartlane-type-meta-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("No item details available.", "cartlane")
        })
      }), selectedCart.last_email_error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Alert, {
        type: "warning",
        compact: true,
        children: selectedCart.last_email_error
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(EmailDeliveryAudit, {
        cart: selectedCart,
        formatDate: formatDate
      })]
    });
  } else {
    drawerContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
      className: "cartlane-type-meta-sm py-6 text-center text-[var(--cartlane-color-text-muted)]",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Cart details could not be loaded.", "cartlane")
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialog, {
    open: open,
    onOpenChange: onOpenChange,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDrawerContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-details-drawer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogHeader, {
        className: "cartlane-ac-details-drawer__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogTitle, {
          className: "cartlane-ac-details-drawer__title",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Abandoned cart", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.UIDialogDescription, {
          className: "cartlane-ac-details-drawer__description",
          children: selectedCart?.email || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Loading captured cart details…", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-ac-details-drawer__scroll cartlane-scrollbar",
        "aria-busy": loadingSelectedCart ? 'true' : undefined,
        children: drawerContent
      }), selectedCart ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-ac-details-drawer__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
          type: "button",
          variant: "secondary",
          loading: resendingEmail,
          disabled: ['recovered', 'unsubscribed'].includes(String(selectedCart.status || '')),
          onClick: () => onResend({
            id: selectedCart.id,
            num: Math.min(3, Math.max(1, Number(selectedCart.emails_sent || 0) + 1))
          }),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "h-3.5 w-3.5"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Resend email", "cartlane")]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Button, {
          type: "button",
          variant: "danger",
          loading: deletingCart,
          onClick: () => onDelete(selectedCart),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
            className: "h-3.5 w-3.5"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Delete", "cartlane")]
        })]
      }) : null]
    })
  });
}
function CartDetailsDrawerSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-ac-details-drawer__body",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Loading cart details", "cartlane"),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("section", {
      className: "cartlane-ac-details-summary",
      "aria-hidden": "true",
      children: [0, 1, 2].map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-ac-details-summary__skeleton",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
          className: "h-3 w-16 motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
          className: "mt-3 h-6 w-20 motion-reduce:animate-none"
        })]
      }, item))
    }), [0, 1].map(section => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
      className: "cartlane-ac-details-drawer-skeleton",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
        className: "h-3 w-20 motion-reduce:animate-none"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
        className: "cartlane-ac-details-list mt-3",
        children: [0, 1, 2].map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          className: "cartlane-ac-details-list__row",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
            className: "h-3 w-20 motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
            className: "h-4 w-32 motion-reduce:animate-none"
          })]
        }, row))
      })]
    }, section)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
      className: "cartlane-ac-details-drawer-skeleton",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
        className: "h-3 w-16 motion-reduce:animate-none"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-ac-details-item-skeleton mt-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
          className: "h-4 w-36 motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
          className: "h-3 w-24 motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Skeleton, {
          className: "h-4 w-14 motion-reduce:animate-none"
        })]
      })]
    })]
  });
}
function DrawerSection({
  title,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
    className: "cartlane-ac-drawer-section",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-drawer-section__title cartlane-type-label",
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-drawer-section__body",
      children: children
    })]
  });
}
function UnitField({
  label,
  value,
  onChange,
  type = 'text',
  prefix,
  suffix,
  note
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-ac-field-stack",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_8__.cn)('cartlane-ac-unit-field', prefix && 'has-prefix', suffix && 'has-suffix'),
      children: [prefix && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-ac-unit-field__addon cartlane-type-code",
        children: prefix
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("input", {
        className: "cartlane-ac-unit-field__input cartlane-type-body",
        "aria-label": label,
        type: type,
        value: value,
        onChange: event => onChange(event.target.value)
      }), suffix && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-ac-unit-field__addon cartlane-type-code",
        children: suffix
      })]
    }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-field-note cartlane-type-meta-xs",
      children: note
    })]
  });
}
function FieldText({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  code = false,
  note
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: note ? 'cartlane-ac-field-stack' : undefined,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("input", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_8__.cn)('cartlane-ac-field cartlane-type-body', code && 'cartlane-ac-field--code'),
      "aria-label": label,
      type: type,
      value: value,
      onChange: event => onChange(event.target.value),
      placeholder: placeholder
    }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-field-note cartlane-type-meta-xs",
      children: note
    })]
  });
}
function FieldSelect({
  label,
  value,
  onChange,
  options,
  note
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-ac-field-stack",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: [label, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("select", {
        "aria-label": label,
        className: "cartlane-ac-field cartlane-ac-field--select cartlane-type-body",
        value: value,
        onChange: event => onChange(event.target.value),
        children: options.map(option => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("option", {
          value: option.value,
          children: option.label
        }, option.value))
      })]
    }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-field-note cartlane-type-meta-xs",
      children: note
    })]
  });
}
function SettingToggle({
  checked,
  onChange,
  label,
  description
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("label", {
    className: "cartlane-ac-toggle-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
      className: "cartlane-ac-toggle-label",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-ac-toggle-title cartlane-type-button block",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-ac-toggle-sub cartlane-type-meta-xs block",
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("input", {
      className: "sr-only",
      type: "checkbox",
      checked: checked,
      onChange: event => onChange(event.target.checked)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_8__.cn)('cartlane-ac-switch', checked && 'is-checked'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "cartlane-ac-switch__thumb"
      })
    })]
  });
}
function MessageInput({
  label,
  value,
  onChange,
  note
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("input", {
      "aria-label": label,
      className: "cartlane-ac-field cartlane-type-body",
      type: "text",
      value: value,
      onChange: event => onChange(event.target.value)
    }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-field-note cartlane-type-meta-xs",
      children: note
    })]
  });
}
function DetailStat({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-ac-detail-stat",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
      className: "cartlane-ac-detail-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-detail-stat__value cartlane-type-data-md",
      children: value
    })]
  });
}
function DetailRow({
  label,
  value
}) {
  const displayValue = value === undefined || value === null || value === '' ? '—' : value;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-ac-detail-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
      className: "cartlane-ac-detail-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
      className: "cartlane-ac-detail-row__value cartlane-type-body",
      children: displayValue
    })]
  });
}
function EmailDeliveryAudit({
  cart,
  formatDate
}) {
  const timeline = cart?.timeline || {};
  const rows = [1, 2, 3].map(number => ({
    number,
    sentAt: timeline[`email_${number}_sent_at`],
    sent: Number(cart?.emails_sent || 0) >= number
  }));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-ac-delivery-audit",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-modal__section-title cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Delivery audit", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-ac-delivery-audit__grid",
      children: rows.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_8__.cn)('cartlane-ac-delivery-audit__item', row.sent && 'is-sent'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-ac-delivery-audit__dot"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            className: "cartlane-ac-delivery-audit__title cartlane-type-button",
            children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Email", "cartlane"), " ", String(row.number).padStart(2, '0')]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
            className: "cartlane-ac-delivery-audit__meta cartlane-type-meta-xs",
            children: row.sentAt ? formatDate(row.sentAt) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Not sent yet", "cartlane")
          })]
        })]
      }, row.number))
    }), cart?.delivery?.next_scheduled_at && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-ac-delivery-audit__warning cartlane-type-meta-sm",
      children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Next recovery email", "cartlane"), " ", Number(cart.delivery.next_email_step || 0), " \xB7 ", formatDate(cart.delivery.next_scheduled_at)]
    }), Number(cart?.failed_email_attempts || 0) > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-ac-delivery-audit__warning cartlane-type-meta-sm",
      children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Failed attempts", "cartlane"), ": ", Number(cart.failed_email_attempts || 0)]
    })]
  });
}

/***/ },

/***/ 13884
/*!***********************************************************************!*\
  !*** ./src/js/components/abandoned-cart/AbandonedCartStatusBadge.jsx ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AbandonedCartStatusBadge)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ 74848);


function AbandonedCartStatusBadge({
  status,
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.StatusBadge, {
    status: status || 'active',
    size: compact ? 'xs' : 'sm'
  });
}

/***/ },

/***/ 91354
/*!*****************************************************************!*\
  !*** ./src/js/components/abandoned-cart/RecentCartsSection.jsx ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RecentCartsSection)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 9431);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 44810);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 70885);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react-dom */ 75206);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _AbandonedCartLoadingSkeleton_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./AbandonedCartLoadingSkeleton.jsx */ 42698);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function RecentCartsSection({
  carts,
  currencyCode,
  currencySymbol,
  deletingCart,
  embedded = false,
  workspaceHeaderTargetId = '',
  isLoading,
  page,
  pagination,
  searchTerm,
  selectedCartId,
  statusFilter,
  StatusBadge,
  formatMoney,
  onDelete,
  onPageChange,
  onSearchChange,
  onStatusFilterChange,
  onView
}) {
  const totalPages = Math.max(1, pagination.total_pages || 1);
  const [workspaceHeaderTarget, setWorkspaceHeaderTarget] = (0,react__WEBPACK_IMPORTED_MODULE_5__.useState)(null);
  let tableContent;
  (0,react__WEBPACK_IMPORTED_MODULE_5__.useLayoutEffect)(() => {
    if (!embedded || !workspaceHeaderTargetId) {
      setWorkspaceHeaderTarget(null);
      return;
    }
    setWorkspaceHeaderTarget(document.getElementById(workspaceHeaderTargetId));
  }, [embedded, workspaceHeaderTargetId]);
  if (isLoading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_AbandonedCartLoadingSkeleton_jsx__WEBPACK_IMPORTED_MODULE_9__.RecentCartsTableSkeleton, {});
  }
  if (carts.length === 0) {
    tableContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("p", {
      className: "cartlane-ac-empty cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("No abandoned carts captured yet.", "cartlane")
    });
  } else {
    tableContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
        className: "cartlane-ac-table-wrap",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("table", {
          className: "cartlane-ac-table",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("thead", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("tr", {
              children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Customer", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Cart total", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Sequence", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Status", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Actions", "cartlane")].map(heading => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("th", {
                className: "cartlane-type-label",
                children: heading
              }, heading))
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("tbody", {
            children: carts.map(cart => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("tr", {
              className: "cartlane-ac-cart-row",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("td", {
                className: "cartlane-ac-table__email cartlane-ac-cart-row__customer cartlane-type-body",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("span", {
                  className: "cartlane-ac-customer-cell",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(CustomerAvatar, {
                    cart: cart
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("button", {
                    type: "button",
                    className: "cartlane-ac-customer-email cartlane-ac-customer-email--action",
                    onClick: () => onView(cart),
                    children: cart.email
                  })]
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("td", {
                className: "cartlane-ac-cart-row__total cartlane-type-data-md",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
                  className: "cartlane-ac-cart-row__label cartlane-type-label",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Cart total", "cartlane")
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
                  children: formatMoney(cart.cart_total, cart.currency || currencyCode, currencySymbol)
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("td", {
                className: "cartlane-ac-cart-row__sequence cartlane-type-data-sm text-(--cartlane-ac-ink-4)",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
                  className: "cartlane-ac-cart-row__label cartlane-type-label",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Sequence", "cartlane")
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("span", {
                  children: [cart.emails_sent, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("/3", "cartlane")]
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("td", {
                className: "cartlane-ac-cart-row__status",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(StatusBadge, {
                  status: cart.status
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("td", {
                className: "cartlane-ac-cart-row__actions-cell",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
                  className: "cartlane-ac-table__actions",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(CartActionsMenu, {
                    cart: cart,
                    deleting: deletingCart,
                    onDelete: onDelete,
                    onView: onView
                  })
                })
              })]
            }, cart.id))
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-ac-table-footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("p", {
          className: "cartlane-type-meta-sm text-(--cartlane-ac-ink-3)",
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Showing", "cartlane"), " ", carts.length, " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("of", "cartlane"), " ", pagination.total || carts.length]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
          className: "cartlane-ac-table-footer__pagination",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
            disabled: page <= 1 || isLoading,
            onClick: () => onPageChange(Math.max(1, page - 1)),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
              className: "h-3.5 w-3.5"
            }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Prev", "cartlane")]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("span", {
            className: "cartlane-type-data-sm min-w-[82px] text-center text-(--cartlane-ac-ink-3)",
            children: [page, " / ", totalPages]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
            disabled: page >= totalPages || isLoading,
            onClick: () => onPageChange(page + 1),
            children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Next", "cartlane"), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
              className: "h-3.5 w-3.5"
            })]
          })]
        })]
      })]
    });
  }
  const tableTools = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
    className: "cartlane-ac-table-tools",
    role: "search",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: "cartlane-ac-table-tools__search",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.SearchField, {
        size: "sm",
        value: searchTerm,
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Search abandoned carts", "cartlane"),
        onChange: onSearchChange,
        placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Email, phone, source", "cartlane"),
        clearable: true
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
      className: "cartlane-ac-table-tools__select",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: "cartlane-ac-filter-icon h-3.5 w-3.5",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("select", {
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Filter carts by status", "cartlane"),
        className: "cartlane-ac-field cartlane-ac-field--select cartlane-type-body",
        value: statusFilter,
        onChange: event => onStatusFilterChange(event.target.value),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("option", {
          value: "all",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("All", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("option", {
          value: "active",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Active", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("option", {
          value: "abandoned",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Abandoned", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("option", {
          value: "recovered",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Recovered", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("option", {
          value: "unsubscribed",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Unsubscribed", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
        className: "cartlane-ac-select-caret",
        "aria-hidden": "true"
      })]
    })]
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.Fragment, {
    children: [embedded && workspaceHeaderTarget ? /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_6__.createPortal)(tableTools, workspaceHeaderTarget) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("section", {
      className: `cartlane-ac-card ${embedded ? 'cartlane-ac-card--embedded' : ''}`.trim(),
      children: [!embedded ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
        className: "cartlane-ac-card__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
          className: "cartlane-ac-card__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Recent carts", "cartlane")
        }), tableTools]
      }) : null, tableContent]
    })]
  });
}
function CartActionsMenu({
  cart,
  deleting,
  onDelete,
  onView
}) {
  const customerLabel = cart.email || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('cart', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_7__.RowActionsMenu, {
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Actions for %s', 'cartlane'), customerLabel),
    menuLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Cart actions', 'cartlane'),
    boundarySelector: ".cartlane-ac-workspace",
    items: [{
      id: 'view',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('View details', 'cartlane'),
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
        "aria-hidden": "true"
      }),
      onSelect: () => onView(cart)
    }, {
      id: 'delete',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)('Delete cart', 'cartlane'),
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
        "aria-hidden": "true"
      }),
      tone: 'danger',
      separatorBefore: true,
      loading: deleting,
      onSelect: () => onDelete(cart)
    }]
  });
}
function CustomerAvatar({
  cart
}) {
  const [imageAvailable, setImageAvailable] = (0,react__WEBPACK_IMPORTED_MODULE_5__.useState)(true);
  const initials = getCustomerInitials(cart.email);
  const avatarUrl = typeof cart.avatar_url === 'string' ? cart.avatar_url : '';
  const showImage = Boolean(avatarUrl && imageAvailable);
  const handleImageError = () => {
    setImageAvailable(false);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("span", {
    className: `cartlane-ac-customer-avatar ${showImage ? 'is-image' : 'is-fallback'}`,
    "aria-hidden": "true",
    children: [showImage ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("img", {
      alt: "",
      className: "cartlane-ac-customer-avatar__image",
      loading: "lazy",
      src: avatarUrl,
      onError: handleImageError
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
      className: "cartlane-ac-customer-avatar__fallback",
      children: initials
    })]
  });
}
function getCustomerInitials(email) {
  const localPart = String(email || '').split('@')[0] || '';
  const parts = localPart.replace(/[._-]+/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return 'C';
  }
  const initials = parts.length > 1 ? `${parts[0][0] || ''}${parts[1][0] || ''}` : parts[0].slice(0, 2);
  return initials.toUpperCase();
}

/***/ },

/***/ 99581
/*!***************************************************************!*\
  !*** ./src/js/components/abandoned-cart/RecoveryOverview.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RecoveryOverview)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 63626);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 25279);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function RecoveryOverview({
  avgCartValue,
  bestSendTimeLabel,
  currencyCode,
  currencySymbol,
  emailsSentTotal,
  formatMoney,
  formatNumber,
  formatPercent,
  hasRecoveryEmailStats,
  idleRevenue,
  onConfigure,
  onRangeChange,
  recoveryEnabled,
  recoveryRate,
  revenuePerSend,
  revenueRecovered,
  scheduler = {},
  totalAbandoned,
  totalRecovered,
  viewRange,
  viewRanges
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("header", {
      className: "cartlane-page-header cartlane-ac-page-header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h1", {
        className: "cartlane-page-title cartlane-type-heading-lg",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Abandoned Cart Recovery', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.SegmentedControl, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery date range', 'cartlane'),
        className: "cartlane-ac-view-tabs",
        onChange: onRangeChange,
        options: viewRanges,
        value: viewRange
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("section", {
      className: "cartlane-ac-card cartlane-ac-overview-card",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery overview', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "cartlane-ac-overview-layout",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-ac-overview-main",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
            className: "cartlane-ac-overview-flow",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(FlowMetric, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Abandoned', 'cartlane'),
              value: formatNumber(totalAbandoned),
              meta: formatMoney(idleRevenue, currencyCode, currencySymbol)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
              className: "cartlane-ac-overview-flow__arrow h-4 w-4",
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(FlowMetric, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Emails sent', 'cartlane'),
              value: formatNumber(emailsSentTotal),
              meta: totalAbandoned > 0 ? `${(emailsSentTotal / totalAbandoned).toFixed(1)} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('per cart', 'cartlane')}` : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('No sends yet', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
              className: "cartlane-ac-overview-flow__arrow h-4 w-4",
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(FlowMetric, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovered', 'cartlane'),
              value: formatNumber(totalRecovered),
              meta: `${formatPercent(recoveryRate)} · ${formatMoney(revenueRecovered, currencyCode, currencySymbol)}`,
              success: true
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
            className: "cartlane-ac-overview-meta",
            role: "list",
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery highlights', 'cartlane'),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(MetaMetric, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Avg. cart', 'cartlane'),
              value: formatMoney(avgCartValue, currencyCode, currencySymbol)
            }), hasRecoveryEmailStats ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(MetaMetric, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Best send', 'cartlane'),
              value: bestSendTimeLabel
            }) : null, emailsSentTotal > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(MetaMetric, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Revenue / send', 'cartlane'),
              value: formatMoney(revenuePerSend, currencyCode, currencySymbol),
              success: true
            }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(RecoveryHealth, {
              onConfigure: onConfigure,
              recoveryEnabled: recoveryEnabled,
              scheduler: scheduler
            })]
          })]
        })
      })
    })]
  });
}
function RecoveryHealth({
  onConfigure,
  recoveryEnabled,
  scheduler
}) {
  const pendingActions = Math.max(0, Number(scheduler?.pending_actions || 0));
  const failedActions = Math.max(0, Number(scheduler?.failed_actions || 0));
  const needsAttention = !recoveryEnabled || failedActions > 0;
  const Icon = needsAttention ? lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"] : lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"];
  const title = !recoveryEnabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery paused', 'cartlane') : failedActions > 0 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Needs attention', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery active', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-ac-overview-health', needsAttention ? 'is-attention' : 'is-ready'),
    role: "listitem",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery health', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-ac-overview-health__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(Icon, {
        className: "h-3.5 w-3.5"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
      className: "cartlane-ac-overview-health__title cartlane-type-button",
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-ac-overview-health__metric cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%d queued', 'cartlane'), pendingActions)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-ac-overview-health__metric cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%d failed', 'cartlane'), failedActions)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      className: "cartlane-ac-overview-health__next cartlane-type-meta-sm",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Next send:', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
        children: formatScheduledSend(scheduler?.next_scheduled_at)
      })]
    }), needsAttention ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("button", {
      type: "button",
      className: "cartlane-ac-overview-health__action cartlane-type-button",
      onClick: onConfigure,
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Review setup', 'cartlane')
    }) : null]
  });
}
function formatScheduledSend(value) {
  if (!value) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Not scheduled', 'cartlane');
  const parsed = new Date(String(value).replace(' ', 'T'));
  if (Number.isNaN(parsed.getTime())) return String(value);
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(parsed);
}
function FlowMetric({
  label,
  value,
  meta,
  success = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-ac-overview-flow__metric', success && 'is-success'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "cartlane-ac-overview-flow__value cartlane-type-data-xl",
      children: value
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "cartlane-ac-overview-flow__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "cartlane-ac-overview-flow__meta cartlane-type-meta-sm",
      children: meta
    })]
  });
}
function MetaMetric({
  label,
  value,
  success = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: "cartlane-ac-overview-meta__item",
    role: "listitem",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-ac-overview-meta__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-ac-overview-meta__value cartlane-type-data-sm', success && 'is-success'),
      children: value
    })]
  });
}

/***/ },

/***/ 68216
/*!***********************************************************************!*\
  !*** ./src/js/components/abandoned-cart/RecoverySettingsSequence.jsx ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RecoverySettingsSequence)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 7287);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 38993);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 43588);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function RecoverySettingsSequence({
  currencyCode,
  currencySymbol,
  formatMoney,
  formatSendLabel,
  minCartValue,
  onConfigure,
  onSendTest,
  onTestEmailChange,
  onTestNumChange,
  recoveryEnabled,
  sendingTest,
  sequenceRows,
  settings,
  senderName,
  testEmail,
  testNum,
  toDelay
}) {
  const [testOpen, setTestOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: "cartlane-ac-card cartlane-ac-setup-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-ac-setup-card__top",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-setup-card__heading",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-ac-card__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Recovery setup", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
          className: "cartlane-ac-setup-card__status cartlane-type-meta-sm",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-ac-status-dot', recoveryEnabled && 'is-active'),
            "aria-hidden": "true"
          }), recoveryEnabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Active", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Paused", "cartlane")]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-setup-card__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
          type: "button",
          className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
          "aria-expanded": testOpen,
          "aria-controls": "cartlane-ac-test-panel",
          onClick: () => setTestOpen(open => !open),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Send test", "cartlane")]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
          type: "button",
          className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-ac-configure-button cartlane-type-button",
          onClick: onConfigure,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Configure", "cartlane")]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-ac-settings-summary",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryItem, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Abandon after", "cartlane"),
        value: `${settings.cartlane_abandon_threshold || 30} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("min", "cartlane")}`
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryItem, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Sending as", "cartlane"),
        value: senderName
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryItem, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Min. cart value", "cartlane"),
        value: minCartValue > 0 ? formatMoney(minCartValue, currencyCode, currencySymbol) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("No minimum", "cartlane")
      })]
    }), testOpen ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      id: "cartlane-ac-test-panel",
      className: "cartlane-ac-inline-test",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-inline-test__controls",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-ac-inline-test__recipient",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
            id: "cartlane-ac-test-recipient",
            className: "cartlane-ac-field cartlane-type-body",
            type: "email",
            value: testEmail,
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Test email recipient", "cartlane"),
            onChange: event => onTestEmailChange(event.target.value),
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Enter test email", "cartlane"),
            autoComplete: "email"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-ac-inline-test__step",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: "sr-only",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Template", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "cartlane-ac-test-tabs",
            role: "group",
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Recovery email to test", "cartlane"),
            children: [1, 2, 3].map(number => {
              const selected = Number(testNum) === number;
              return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                type: "button",
                className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-ac-test-tabs__button cartlane-type-data-sm', selected && 'is-selected'),
                "aria-pressed": selected,
                "aria-label": formatSendLabel(number),
                onClick: () => onTestNumChange(number),
                children: String(number).padStart(2, '0')
              }, number);
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
          type: "button",
          className: "cartlane-ac-button cartlane-ac-button--copper cartlane-type-button cartlane-ac-inline-test__send",
          "aria-label": formatSendLabel(testNum),
          onClick: () => onSendTest({
            email: testEmail,
            num: testNum
          }),
          disabled: !testEmail || sendingTest,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          }), sendingTest ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Sending…", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Send test", "cartlane")]
        })]
      })
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-ac-sequence-block",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "cartlane-ac-sequence-block__head",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-ac-card__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Email sequence", "cartlane")
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SequenceList, {
        sequenceRows: sequenceRows,
        toDelay: toDelay
      })]
    })]
  });
}
function SequenceList({
  sequenceRows,
  toDelay
}) {
  const [openSettingsNumber, setOpenSettingsNumber] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const rootRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (openSettingsNumber === null) {
      return undefined;
    }
    const closeFromOutside = event => {
      const activeShell = rootRef.current?.querySelector('[data-sequence-settings-open="true"]');
      if (activeShell && !activeShell.contains(event.target)) {
        setOpenSettingsNumber(null);
      }
    };
    const closeFromKeyboard = event => {
      if (event.key !== 'Escape') {
        return;
      }
      const trigger = rootRef.current?.querySelector(`[data-sequence-settings-trigger="${openSettingsNumber}"]`);
      setOpenSettingsNumber(null);
      trigger?.focus();
    };
    document.addEventListener('pointerdown', closeFromOutside);
    document.addEventListener('keydown', closeFromKeyboard);
    return () => {
      document.removeEventListener('pointerdown', closeFromOutside);
      document.removeEventListener('keydown', closeFromKeyboard);
    };
  }, [openSettingsNumber]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
    ref: rootRef,
    className: "cartlane-ac-sequence-list cartlane-ac-sequence-list--timeline",
    children: sequenceRows.map(row => {
      const settingsOpen = openSettingsNumber === row.number;
      const settingsId = getSequenceSettingsId(row.number);
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-sequence-shell",
        "data-sequence-settings-open": settingsOpen ? 'true' : undefined,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(EmailDelayRow, {
          ...row,
          settingsId: settingsId,
          settingsOpen: settingsOpen,
          onToggleSettings: () => setOpenSettingsNumber(current => current === row.number ? null : row.number),
          toDelay: toDelay
        }), settingsOpen ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(StepSettingsPopover, {
          settingsId: settingsId,
          row: row
        }) : null]
      }, row.number);
    })
  });
}
function getSequenceSettingsId(number) {
  return `cartlane-ac-sequence-settings-${String(number).replace(/[^a-zA-Z0-9_-]/g, '')}`;
}
function SummaryItem({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-ac-settings-summary__item",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-ac-settings-summary__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-ac-settings-summary__value cartlane-type-data-sm",
      children: value
    })]
  });
}
function EmailDelayRow({
  couponValue,
  label,
  number,
  onEdit,
  onToggleSettings,
  settingsId,
  settingsOpen,
  subtitle,
  toDelay,
  value
}) {
  const hasCoupon = typeof couponValue !== 'undefined';
  const couponSummary = hasCoupon && String(couponValue || '').trim() ? String(couponValue).trim() : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("No coupon", "cartlane");
  const hasVisibleCoupon = hasCoupon && couponSummary !== (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("No coupon", "cartlane");
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("article", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-ac-sequence', settingsOpen && 'has-settings-open'),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-ac-sequence__head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-sequence__left",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-ac-sequence__num cartlane-type-ordinal",
          children: number
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-ac-sequence__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "cartlane-ac-sequence__title cartlane-type-button",
            children: label
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "cartlane-ac-sequence__sub cartlane-type-meta-sm",
            children: subtitle
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-sequence__summary-actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-ac-sequence__summary",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Email step summary", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Badge, {
            className: "cartlane-ac-sequence__timing",
            variant: "neutral",
            size: "sm",
            uppercase: false,
            children: toDelay(value)
          }), hasVisibleCoupon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Tooltip, {
            label: couponSummary,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              tabIndex: 0,
              className: "cartlane-ac-sequence__coupon has-coupon cartlane-type-meta-xs",
              children: couponSummary
            })
          }) : null]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-ac-sequence__controls",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
            type: "button",
            className: "cartlane-ac-sequence__message-button cartlane-type-button",
            onClick: onEdit,
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
              className: "h-3.5 w-3.5",
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Edit message", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "cartlane-ac-sequence__settings-trigger",
            "aria-controls": settingsId,
            "aria-expanded": settingsOpen,
            "aria-haspopup": "dialog",
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Edit settings for %s", "cartlane"), label),
            "data-sequence-settings-trigger": number,
            onClick: onToggleSettings,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_6__.Icon, {
              name: "settings",
              size: 15
            })
          })]
        })]
      })]
    })
  });
}
function StepSettingsPopover({
  settingsId,
  row
}) {
  const hasCoupon = typeof row.couponValue !== 'undefined';
  const stepNumber = String(row.number).padStart(2, '0');
  const title = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Step %s settings", "cartlane"), stepNumber);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    id: settingsId,
    className: "cartlane-ac-sequence__settings-popover",
    role: "dialog",
    "aria-label": title,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-ac-sequence__settings-popover-head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "cartlane-ac-sequence__settings-popover-title cartlane-type-heading-sm",
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "cartlane-ac-sequence__settings-popover-meta cartlane-type-meta-sm",
        children: row.label
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-ac-sequence__settings-fields",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(FieldText, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Delay (minutes)", "cartlane"),
        value: row.value,
        onChange: row.onChange,
        type: "number"
      }), hasCoupon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(FieldText, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Coupon", "cartlane"),
        value: row.couponValue,
        onChange: row.onCouponChange,
        placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("SAVE10", "cartlane"),
        code: true
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
          className: "cartlane-ac-label cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("Coupon", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-ac-field-disabled cartlane-type-meta-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)("No coupon on this email", "cartlane")
        })]
      })]
    })]
  });
}
function FieldText({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  code = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-ac-field cartlane-type-body', code && 'cartlane-ac-field--code'),
      "aria-label": label,
      type: type,
      value: value,
      onChange: event => onChange(event.target.value),
      placeholder: placeholder
    })]
  });
}

/***/ },

/***/ 36681
/*!****************************************************************!*\
  !*** ./src/js/components/abandoned-cart/RecoveryWorkspace.jsx ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RecoveryWorkspace)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function RecoveryWorkspace({
  campaignWorkspace,
  performanceWorkspace,
  recentCarts
}) {
  const [activeView, setActiveView] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('campaigns');
  const tabsId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const tabRefs = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)([]);
  const workspaceHeaderTargetId = `${tabsId}-actions`;
  if (!campaignWorkspace) {
    return recentCarts;
  }
  const tabs = [{
    key: 'campaigns',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Campaigns', 'cartlane'),
    content: campaignWorkspace
  }, {
    key: 'recent',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recent carts', 'cartlane'),
    content: recentCarts
  }, ...(performanceWorkspace ? [{
    key: 'performance',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Performance', 'cartlane'),
    content: performanceWorkspace
  }] : [])];
  const activeIndex = Math.max(0, tabs.findIndex(tab => tab.key === activeView));
  const activeTab = tabs[activeIndex] || tabs[0];
  const activeContent = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.isValidElement)(activeTab.content) ? /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_0__.cloneElement)(activeTab.content, {
    workspaceHeaderTargetId
  }) : activeTab.content;
  const selectTab = (index, focus = false) => {
    const nextIndex = Math.max(0, Math.min(tabs.length - 1, index));
    setActiveView(tabs[nextIndex].key);
    if (focus) {
      window.requestAnimationFrame(() => tabRefs.current[nextIndex]?.focus());
    }
  };
  const handleTabKeyDown = (event, index) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') {
      selectTab(0, true);
      return;
    }
    if (event.key === 'End') {
      selectTab(tabs.length - 1, true);
      return;
    }
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    selectTab((index + direction + tabs.length) % tabs.length, true);
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("section", {
    className: "cartlane-ac-workspace",
    "aria-labelledby": `${tabsId}-title`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("h2", {
      id: `${tabsId}-title`,
      className: "screen-reader-text",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovery workspace', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-ac-workspace__nav",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        className: "cartlane-ac-workspace__tab-list",
        role: "tablist",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recovery workspace', 'cartlane'),
        children: tabs.map((tab, index) => {
          const selected = activeTab.key === tab.key;
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("button", {
            ref: node => {
              tabRefs.current[index] = node;
            },
            id: `${tabsId}-tab-${tab.key}`,
            type: "button",
            role: "tab",
            className: `cartlane-ac-workspace__tab cartlane-type-button ${selected ? 'is-active' : ''}`,
            "aria-controls": `${tabsId}-panel-${tab.key}`,
            "aria-selected": selected,
            tabIndex: selected ? 0 : -1,
            onClick: () => selectTab(index),
            onKeyDown: event => handleTabKeyDown(event, index),
            children: tab.label
          }, tab.key);
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        id: workspaceHeaderTargetId,
        className: "cartlane-ac-workspace__actions"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      id: `${tabsId}-panel-${activeTab.key}`,
      className: "cartlane-ac-workspace__content",
      role: "tabpanel",
      "aria-labelledby": `${tabsId}-tab-${activeTab.key}`,
      tabIndex: 0,
      children: activeContent
    })]
  });
}

/***/ },

/***/ 95564
/*!****************************************************************!*\
  !*** ./src/js/components/abandoned-cart/abandonedCartUtils.js ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EMAIL_MESSAGE_DEFAULTS: () => (/* binding */ EMAIL_MESSAGE_DEFAULTS),
/* harmony export */   VIEW_RANGES: () => (/* binding */ VIEW_RANGES),
/* harmony export */   cartlaneAdminConfig: () => (/* binding */ cartlaneAdminConfig),
/* harmony export */   currencySymbol: () => (/* binding */ currencySymbol),
/* harmony export */   emailMessageKey: () => (/* binding */ emailMessageKey),
/* harmony export */   formatDate: () => (/* binding */ formatDate),
/* harmony export */   formatMoney: () => (/* binding */ formatMoney),
/* harmony export */   formatNumber: () => (/* binding */ formatNumber),
/* harmony export */   formatPercent: () => (/* binding */ formatPercent),
/* harmony export */   formatSendLabel: () => (/* binding */ formatSendLabel),
/* harmony export */   getBarWidthClass: () => (/* binding */ getBarWidthClass),
/* harmony export */   normalizeHexColor: () => (/* binding */ normalizeHexColor),
/* harmony export */   rangeToDates: () => (/* binding */ rangeToDates),
/* harmony export */   sortRecentCarts: () => (/* binding */ sortRecentCarts),
/* harmony export */   toDelay: () => (/* binding */ toDelay)
/* harmony export */ });
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);


const cartlaneAdminConfig = window.cartlaneAdmin || {};
const currencySymbol = (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_0__.decodeHtmlEntities)(cartlaneAdminConfig.currency?.symbol || '$');
const NUMBER_FORMATTER = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 0
});
const PERCENT_FORMATTER = new Intl.NumberFormat(undefined, {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});
const MONEY_FORMATTERS = new Map();
const EMAIL_MESSAGE_DEFAULTS = {
  1: {
    subject: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('You left something behind at [Store Name]', 'cartlane'),
    preheader: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('We saved your items. Complete your order before they sell out.', 'cartlane'),
    headline: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('You left something behind!', 'cartlane'),
    body: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Hi [Customer Name],', 'cartlane'), '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("You left some great items in your cart at [Store Name]. They're still waiting for you.", 'cartlane'), '', '[Cart Items Summary]', '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Ready to finish your order?', 'cartlane'), '', '[Button: Return to checkout]', '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Need a hand? Just reply to this email - we're here.", 'cartlane'), '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Thanks,', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('The [Store Name] Team', 'cartlane')].join('\n'),
    cta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Complete My Order', 'cartlane')
  },
  2: {
    subject: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('A reminder about your saved cart', 'cartlane'),
    preheader: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your saved items are ready when you are.', 'cartlane'),
    headline: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Still thinking it over?', 'cartlane'),
    body: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Hi [Customer Name],', 'cartlane'), '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your saved items are still available when stock permits. Return to your cart whenever you are ready to continue checkout.', 'cartlane'), '', '[Cart Items Summary]', '', '[Coupon Code]', '', '[Button: Return to checkout]', '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('The [Store Name] Team', 'cartlane')].join('\n'),
    cta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Return to My Cart', 'cartlane')
  },
  3: {
    subject: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('A final reminder about your saved cart', 'cartlane'),
    preheader: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your saved items are still available when stock permits.', 'cartlane'),
    headline: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your saved cart is waiting.', 'cartlane'),
    body: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Hi [Customer Name],', 'cartlane'), '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('This is a final reminder about the items you saved at [Store Name]. Availability can change, so return to your cart when you are ready.', 'cartlane'), '', '[Cart Items Summary]', '', '[Coupon Code]', '', '[Button: Return to checkout]', '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('The [Store Name] Team', 'cartlane')].join('\n'),
    cta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Return to My Cart', 'cartlane')
  }
};
const VIEW_RANGES = [{
  value: 'all',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('All time', 'cartlane'),
  days: 0
}, {
  value: '7',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('7 days', 'cartlane'),
  days: 7
}, {
  value: '30',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('30 days', 'cartlane'),
  days: 30
}, {
  value: '90',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('90 days', 'cartlane'),
  days: 90
}];
function emailMessageKey(number, field) {
  return `cartlane_abandon_email_${number}_${field}`;
}
function rangeToDates(range) {
  const option = VIEW_RANGES.find(item => item.value === range);
  if (!option?.days) return {};
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - option.days + 1);
  return {
    date_from: start.toISOString().slice(0, 10),
    date_to: end.toISOString().slice(0, 10)
  };
}
function toDelay(mins) {
  const value = Number.parseInt(mins, 10) || 0;
  if (value < 60) return `${value}m`;
  if (value < 1440) return `${Math.round(value / 60)}h`;
  return `${Math.round(value / 1440)}d`;
}
function formatSendLabel(value) {
  return `${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Send email', 'cartlane')} ${String(value).padStart(2, '0')}`;
}
function formatNumber(value) {
  return NUMBER_FORMATTER.format(Number(value || 0));
}
function formatPercent(value) {
  return PERCENT_FORMATTER.format(Number(value || 0));
}
function getBarWidthClass(value) {
  const width = Math.max(0, Math.min(100, Number(value || 0)));
  const bucket = Math.round(width / 10) * 10;
  return `cartlane-ac-bar-width-${bucket}`;
}
function formatMoney(value, currencyCode, fallbackSymbol) {
  const amount = Number(value || 0);
  const code = currencyCode || cartlaneAdminConfig.currency?.code || 'USD';
  try {
    if (!MONEY_FORMATTERS.has(code)) {
      MONEY_FORMATTERS.set(code, new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: code,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }));
    }
    return MONEY_FORMATTERS.get(code).format(amount);
  } catch (error) {
    return `${fallbackSymbol || '$'}${amount.toFixed(2)}`;
  }
}
function formatDate(value) {
  if (!value) return '—';
  const ts = new Date(value);
  if (Number.isNaN(ts.getTime())) return '—';
  return ts.toLocaleString();
}
function normalizeHexColor(value) {
  const color = String(value || '').trim();
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (typeof window !== 'undefined' && window.getComputedStyle) {
    try {
      const rootVal = window.getComputedStyle(window.document.documentElement).getPropertyValue('--cartlane-color-chart-2')?.trim();
      if (/^#[0-9a-f]{6}$/i.test(rootVal)) return rootVal;
    } catch (e) {
      // fallthrough
    }
  }
  return '#B85C28';
}
function sortRecentCarts(carts) {
  return Array.from(carts).sort((a, b) => {
    const aTs = a?.last_activity ? new Date(a.last_activity).getTime() : 0;
    const bTs = b?.last_activity ? new Date(b.last_activity).getTime() : 0;
    return bTs - aTs;
  });
}

/***/ },

/***/ 55868
/*!************************************************************************!*\
  !*** ./src/js/components/abandoned-cart/useAbandonedCartController.js ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ useAbandonedCartController)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../app/adminActions.jsx */ 64768);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./abandonedCartUtils.js */ 95564);







function useAbandonedCartController() {
  const {
    registerSaveHandler,
    setDirtyState
  } = (0,_app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_5__.useAdminPageActions)();
  const qc = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [settings, setSettings] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [original, setOriginal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [testEmail, setTestEmail] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [testNum, setTestNum] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [testSent, setTestSent] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [testError, setTestError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [statusFilter, setStatusFilter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [searchTerm, setSearchTerm] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [debouncedSearch, setDebouncedSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [page, setPage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [selectedCartId, setSelectedCartId] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [editingEmailNumber, setEditingEmailNumber] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [viewRange, setViewRange] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [emailPreview, setEmailPreview] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [settingsDrawerOpen, setSettingsDrawerOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [pipelineAnimated, setPipelineAnimated] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const {
    data: settingsData,
    isLoading: loadingSettings
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['settings'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const timer = window.setTimeout(() => setPipelineAnimated(true), 100);
    return () => window.clearTimeout(timer);
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchTerm.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [searchTerm]);
  const abandonFilters = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    page,
    per_page: 10,
    status: statusFilter === 'all' ? '' : statusFilter,
    search: debouncedSearch,
    ...(0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.rangeToDates)(viewRange)
  }), [debouncedSearch, page, statusFilter, viewRange]);
  const {
    data: abandonData,
    isLoading: loadingAbandoned
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['abandoned', abandonFilters],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.getAbandoned(abandonFilters),
    staleTime: 60_000,
    gcTime: 10 * 60_000
  });
  const {
    data: selectedCart,
    isLoading: loadingSelectedCart
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['abandoned-cart', selectedCartId],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.getAbandonedCart(selectedCartId),
    enabled: Boolean(selectedCartId),
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!settingsData) return;
    setSettings(settingsData);
    setOriginal(JSON.stringify(settingsData));
    setTestEmail(current => current || _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.cartlaneAdminConfig.adminEmail || '');
  }, [settingsData]);
  const {
    mutateAsync: saveSettings
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.saveSettings,
    onSuccess() {
      setOriginal(JSON.stringify(settings));
      qc.invalidateQueries({
        queryKey: ['settings']
      });
    }
  });
  const {
    mutate: sendTest,
    isPending: sendingTest
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: ({
      email,
      num
    }) => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.testEmail(String(email || '').trim(), num),
    onMutate() {
      setTestError('');
      setTestSent(false);
    },
    onSuccess() {
      setTestError('');
      setTestSent(true);
    },
    onError(error) {
      setTestSent(false);
      setTestError(error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Failed to send email. Check your mail configuration.', 'cartlane'));
    }
  });
  const {
    mutate: previewEmail,
    isPending: loadingPreview
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: num => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.previewAbandonedEmail(num),
    onSuccess(data) {
      setEmailPreview(data);
    }
  });
  const {
    mutate: resendEmail,
    isPending: resendingEmail
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: ({
      id,
      num
    }) => _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.resendAbandonedEmail(id, num),
    onSuccess() {
      qc.invalidateQueries({
        queryKey: ['abandoned']
      });
      if (selectedCartId) {
        qc.invalidateQueries({
          queryKey: ['abandoned-cart', selectedCartId]
        });
      }
    }
  });
  const {
    mutate: deleteCart,
    isPending: deletingCart
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: _api_index_js__WEBPACK_IMPORTED_MODULE_4__.api.deleteAbandonedCart,
    onSuccess() {
      setSelectedCartId(null);
      qc.invalidateQueries({
        queryKey: ['abandoned']
      });
    }
  });
  const set = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((key, value) => setSettings(current => ({
    ...current,
    [key]: value
  })), []);
  const hasChanges = settings && JSON.stringify(settings) !== original;
  const stats = abandonData?.stats || {};
  const scheduler = abandonData?.scheduler || {};
  const carts = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => abandonData?.items || abandonData?.carts || [], [abandonData?.carts, abandonData?.items]);
  const pagination = abandonData?.pagination || {
    page,
    per_page: 10,
    total: carts.length,
    total_pages: 1
  };
  const abandonedCurrency = abandonData?.currency || _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.cartlaneAdminConfig.currency || {};
  const abandonedCurrencySymbol = (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.decodeHtmlEntities)(abandonedCurrency.symbol || _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.currencySymbol);
  const activeSettings = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => settings || {}, [settings]);
  const activeBrandColor = (0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.normalizeHexColor)(activeSettings.cartlane_abandon_brand_color || '#B85C28');
  const totalAbandoned = Number(stats.total_abandoned || pagination.total || carts.length || 0);
  const totalRecovered = Number(stats.total_recovered || 0);
  const revenueRecovered = Number(stats.revenue_recovered || 0);
  const emailsSentTotal = Number(stats.emails_sent || carts.reduce((total, cart) => total + Number(cart.emails_sent || 0), 0));
  const idleRevenue = Number(stats.revenue_abandoned || stats.total_abandoned_revenue || carts.reduce((total, cart) => total + Number(cart.cart_total || 0), 0));
  const recoveryRate = totalAbandoned > 0 ? totalRecovered / totalAbandoned : 0;
  const avgCartValue = totalAbandoned > 0 ? idleRevenue / totalAbandoned : 0;
  const revenuePerSend = emailsSentTotal > 0 ? revenueRecovered / emailsSentTotal : 0;
  const emailsPerCart = totalAbandoned > 0 ? emailsSentTotal / totalAbandoned : 0;
  const recoveredBarWidthClass = (0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.getBarWidthClass)(recoveryRate * 100);
  const emailsBarWidthClass = (0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.getBarWidthClass)(Math.min(100, emailsPerCart / 3 * 100));
  const topRecoveringEmail = stats.top_recovering_email || null;
  const topRecoveringEmailNumber = Number(topRecoveringEmail?.email_number || 0);
  const bestSendTimeMinutes = Number(topRecoveringEmail?.delay_minutes || 0);
  const hasRecoveryEmailStats = topRecoveringEmailNumber > 0;
  const bestSendTimeLabel = bestSendTimeMinutes > 0 ? (0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.toDelay)(bestSendTimeMinutes) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('No recovery yet', 'cartlane');
  const topRecoveringEmailLabel = hasRecoveryEmailStats ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('No.', 'cartlane') + ` ${topRecoveringEmailNumber}` : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('No recovery yet', 'cartlane');
  const currentViewLabel = stats.view_label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('All time', 'cartlane');
  const getEmailMessageValue = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((number, field) => {
    const value = activeSettings[(0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.emailMessageKey)(number, field)];
    return value === undefined || value === null || value === false || value === '' ? _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.EMAIL_MESSAGE_DEFAULTS[number]?.[field] || '' : value;
  }, [activeSettings]);
  const setEmailMessageValue = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((number, field, value) => set((0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.emailMessageKey)(number, field), value), [set]);
  const sequenceRows = [{
    emailNumber: 1,
    number: '01',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Friendly reminder', 'cartlane'),
    subtitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Just a nudge - no pressure yet', 'cartlane'),
    value: activeSettings.cartlane_abandon_email_1_delay || 60,
    onChange: value => set('cartlane_abandon_email_1_delay', Number.parseInt(value, 10) || 60),
    onEdit: () => setEditingEmailNumber(1)
  }, {
    emailNumber: 2,
    number: '02',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Discount follow-up', 'cartlane'),
    subtitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Your strongest recoverer - add a coupon if needed', 'cartlane'),
    value: activeSettings.cartlane_abandon_email_2_delay || 1440,
    onChange: value => set('cartlane_abandon_email_2_delay', Number.parseInt(value, 10) || 1440),
    couponValue: activeSettings.cartlane_abandon_coupon_2 || '',
    onCouponChange: value => set('cartlane_abandon_coupon_2', value),
    onEdit: () => setEditingEmailNumber(2)
  }, {
    emailNumber: 3,
    number: '03',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Final reminder', 'cartlane'),
    subtitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('A final reminder without unsupported urgency', 'cartlane'),
    value: activeSettings.cartlane_abandon_email_3_delay || 4320,
    onChange: value => set('cartlane_abandon_email_3_delay', Number.parseInt(value, 10) || 4320),
    couponValue: activeSettings.cartlane_abandon_coupon_3 || '',
    onCouponChange: value => set('cartlane_abandon_coupon_3', value),
    onEdit: () => setEditingEmailNumber(3)
  }];
  const editingEmail = sequenceRows.find(row => row.emailNumber === editingEmailNumber) || null;
  const recoveryEnabled = (activeSettings.cartlane_abandon_enabled || 'yes') === 'yes';
  const marketingConsentRequired = activeSettings.cartlane_abandon_require_marketing_consent === 'yes';
  const capturePhoneEnabled = (activeSettings.cartlane_abandon_capture_phone || 'yes') === 'yes';
  const senderName = activeSettings.cartlane_abandon_email_from_name || _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.cartlaneAdminConfig.siteName || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('CartLane Store', 'cartlane');
  const senderEmail = activeSettings.cartlane_abandon_email_from_email || _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.cartlaneAdminConfig.adminEmail || '';
  const minCartValue = Number(activeSettings.cartlane_abandon_min_cart_value || 0);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (typeof document === 'undefined') return undefined;
    const root = document.documentElement;
    root.style.setProperty('--cartlane-ac-brand', activeBrandColor);
    return () => {
      root.style.removeProperty('--cartlane-ac-brand');
    };
  }, [activeBrandColor]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setDirtyState(Boolean(hasChanges));
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);
  const saveCurrentPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async () => {
    if (!hasChanges) return;
    await saveSettings(settings);
  }, [hasChanges, saveSettings, settings]);
  const appendEmailBodyToken = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(token => {
    if (!editingEmailNumber) return;
    const currentBody = getEmailMessageValue(editingEmailNumber, 'body');
    const separator = currentBody && !currentBody.endsWith('\n') ? '\n' : '';
    setEmailMessageValue(editingEmailNumber, 'body', `${currentBody}${separator}${token}`);
  }, [editingEmailNumber, getEmailMessageValue, setEmailMessageValue]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);
  const timeline = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.sortRecentCarts)(carts).slice(0, 8), [carts]);
  return {
    abandonedCurrency,
    abandonedCurrencySymbol,
    appendEmailBodyToken,
    avgCartValue,
    bestSendTimeLabel,
    capturePhoneEnabled,
    carts,
    currentViewLabel,
    deleteCart,
    deletingCart,
    editingEmail,
    emailPreview,
    emailsBarWidthClass,
    emailsPerCart,
    emailsSentTotal,
    getEmailMessageValue,
    hasChanges,
    hasRecoveryEmailStats,
    idleRevenue,
    loadingAbandoned,
    loadingPreview,
    loadingSelectedCart,
    loadingSettings,
    marketingConsentRequired,
    minCartValue,
    page,
    pagination,
    pipelineAnimated,
    previewEmail,
    recoveredBarWidthClass,
    recoveryEnabled,
    recoveryRate,
    resendEmail,
    resendingEmail,
    revenuePerSend,
    revenueRecovered,
    saveCurrentPage,
    scheduler,
    searchTerm,
    selectedCart,
    selectedCartId,
    senderEmail,
    senderName,
    sendTest,
    sendingTest,
    sequenceRows,
    set,
    setEmailMessageValue,
    setEmailPreview,
    setEditingEmailNumber,
    setPage,
    setSearchTerm,
    setSelectedCartId,
    setSettingsDrawerOpen,
    setStatusFilter,
    setTestEmail,
    setTestError,
    setTestNum,
    setTestSent,
    setViewRange,
    settings,
    settingsDrawerOpen,
    statusFilter,
    testEmail,
    testError,
    testNum,
    testSent,
    timeline,
    topRecoveringEmailLabel,
    totalAbandoned,
    totalRecovered,
    viewRange,
    viewRanges: _abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_8__.VIEW_RANGES
  };
}

/***/ },

/***/ 82847
/*!*******************************************!*\
  !*** ./src/css/routes/abandoned-cart.css ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);