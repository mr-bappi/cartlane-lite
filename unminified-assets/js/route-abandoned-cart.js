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
/* harmony import */ var _abandoned_cart_RecentCartsSection_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./abandoned-cart/RecentCartsSection.jsx */ 91354);
/* harmony import */ var _abandoned_cart_RecoveryOverview_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./abandoned-cart/RecoveryOverview.jsx */ 99581);
/* harmony import */ var _abandoned_cart_RecoverySettingsSequence_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./abandoned-cart/RecoverySettingsSequence.jsx */ 68216);
/* harmony import */ var _abandoned_cart_RecoverySidebar_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./abandoned-cart/RecoverySidebar.jsx */ 48942);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _abandoned_cart_useAbandonedCartController_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./abandoned-cart/useAbandonedCartController.js */ 55868);
/* harmony import */ var _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./abandoned-cart/abandonedCartUtils.js */ 95564);
/* harmony import */ var _css_routes_abandoned_cart_css__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../css/routes/abandoned-cart.css */ 82847);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);













function AbandonedCartEditor() {
  const state = (0,_abandoned_cart_useAbandonedCartController_js__WEBPACK_IMPORTED_MODULE_9__["default"])();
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
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      className: "flex justify-center p-16",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Spinner, {})
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: "cartlane-page-frame cartlane-ac-token-scope cartlane-abandoned-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.ToastStack, {
      toasts: [{
        id: 'abandoned-test-email-success',
        type: 'success',
        message: testSent ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_8__.__)("Test email sent successfully.", "cartlane") : '',
        onDismiss: () => setTestSent(false)
      }, {
        id: 'abandoned-test-email-error',
        type: 'error',
        message: testError,
        onDismiss: () => setTestError('')
      }]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-abandoned-page__inner",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_RecoveryOverview_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
        avgCartValue: state.avgCartValue,
        bestSendTimeLabel: state.bestSendTimeLabel,
        currencyCode: state.abandonedCurrency.code,
        currencySymbol: state.abandonedCurrencySymbol,
        currentViewLabel: state.currentViewLabel,
        emailsBarWidthClass: state.emailsBarWidthClass,
        emailsPerCart: state.emailsPerCart,
        emailsSentTotal: state.emailsSentTotal,
        formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatMoney,
        formatNumber: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatNumber,
        formatPercent: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatPercent,
        hasRecoveryEmailStats: state.hasRecoveryEmailStats,
        idleRevenue: state.idleRevenue,
        onRangeChange: range => {
          state.setViewRange(range);
          state.setPage(1);
        },
        pipelineAnimated: state.pipelineAnimated,
        recoveredBarWidthClass: state.recoveredBarWidthClass,
        recoveryRate: state.recoveryRate,
        revenuePerSend: state.revenuePerSend,
        revenueRecovered: state.revenueRecovered,
        topRecoveringEmailLabel: state.topRecoveringEmailLabel,
        totalAbandoned: state.totalAbandoned,
        totalRecovered: state.totalRecovered,
        viewRange: state.viewRange,
        viewRanges: state.viewRanges
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-ac-main-grid",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
          className: "cartlane-ac-column",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_RecoverySettingsSequence_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
            capturePhoneEnabled: state.capturePhoneEnabled,
            currencyCode: state.abandonedCurrency.code,
            currencySymbol: state.abandonedCurrencySymbol,
            formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatMoney,
            marketingConsentRequired: state.marketingConsentRequired,
            minCartValue: state.minCartValue,
            onConfigure: () => state.setSettingsDrawerOpen(true),
            recoveryEnabled: state.recoveryEnabled,
            sequenceRows: state.sequenceRows,
            settings: state.settings,
            senderName: state.senderName,
            toDelay: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.toDelay
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_RecentCartsSection_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
            carts: state.carts,
            currencyCode: state.abandonedCurrency.code,
            currencySymbol: state.abandonedCurrencySymbol,
            deletingCart: state.deletingCart,
            formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatMoney,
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
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_RecoverySidebar_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
          currencyCode: state.abandonedCurrency.code,
          currencySymbol: state.abandonedCurrencySymbol,
          formatDate: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatDate,
          formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatMoney,
          formatSendLabel: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatSendLabel,
          onSendTest: state.sendTest,
          onTestEmailChange: state.setTestEmail,
          onTestNumChange: state.setTestNum,
          sendingTest: state.sendingTest,
          StatusBadge: _abandoned_cart_AbandonedCartStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_3__["default"],
          testEmail: state.testEmail,
          testNum: state.testNum,
          timeline: state.timeline
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.RecoverySettingsDrawer, {
      capturePhoneEnabled: state.capturePhoneEnabled,
      currencyCode: state.abandonedCurrency.code || _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.cartlaneAdminConfig.currency?.code || 'USD',
      hasChanges: state.hasChanges,
      marketingConsentRequired: state.marketingConsentRequired,
      normalizeHexColor: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.normalizeHexColor,
      onOpenChange: state.setSettingsDrawerOpen,
      onSave: state.saveCurrentPage,
      open: state.settingsDrawerOpen,
      recoveryEnabled: state.recoveryEnabled,
      senderEmail: state.senderEmail,
      settings: state.settings,
      setSetting: state.set
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.MessageEditorModal, {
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
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.EmailPreviewModal, {
      emailPreview: state.emailPreview,
      onClose: () => state.setEmailPreview(null)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.DeleteCartConfirmDialog, {
      cart: cartPendingDelete,
      deleting: state.deletingCart,
      onCancel: () => setCartPendingDelete(null),
      onConfirm: confirmCartDelete,
      open: Boolean(cartPendingDelete)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_abandoned_cart_AbandonedCartModals_jsx__WEBPACK_IMPORTED_MODULE_2__.CartDetailsModal, {
      currencyCode: state.abandonedCurrency.code,
      currencySymbol: state.abandonedCurrencySymbol,
      deletingCart: state.deletingCart,
      formatDate: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatDate,
      formatMoney: _abandoned_cart_abandonedCartUtils_js__WEBPACK_IMPORTED_MODULE_10__.formatMoney,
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

/***/ 43389
/*!******************************************************************!*\
  !*** ./src/js/components/abandoned-cart/AbandonedCartModals.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CartDetailsModal: () => (/* binding */ CartDetailsModal),
/* harmony export */   DeleteCartConfirmDialog: () => (/* binding */ DeleteCartConfirmDialog),
/* harmony export */   EmailPreviewModal: () => (/* binding */ EmailPreviewModal),
/* harmony export */   MessageEditorModal: () => (/* binding */ MessageEditorModal),
/* harmony export */   RecoverySettingsDrawer: () => (/* binding */ RecoverySettingsDrawer)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 63626);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 80817);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 38993);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function RecoverySettingsDrawer({
  capturePhoneEnabled,
  currencyCode,
  hasChanges,
  marketingConsentRequired,
  onOpenChange,
  onSave,
  open,
  recoveryEnabled,
  senderEmail,
  settings,
  setSetting,
  normalizeHexColor
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialog, {
    open: open,
    onOpenChange: onOpenChange,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-settings-drawer cartlane-scrollbar max-h-screen overflow-y-auto",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogHeader, {
        className: "cartlane-ac-settings-drawer__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogDescription, {
          className: "cartlane-ac-settings-drawer__eyebrow cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Recovery", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogTitle, {
          className: "cartlane-ac-settings-drawer__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Recovery settings", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-ac-settings-drawer__body",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Trigger", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(UnitField, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Abandon threshold", "cartlane"),
            type: "number",
            value: settings.cartlane_abandon_threshold || 30,
            onChange: value => setSetting('cartlane_abandon_threshold', Number.parseInt(value, 10) || 30),
            suffix: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("minutes", "cartlane"),
            note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Cart is marked abandoned after this inactivity period.", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(UnitField, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Minimum cart value", "cartlane"),
            type: "number",
            value: settings.cartlane_abandon_min_cart_value || 0,
            onChange: value => setSetting('cartlane_abandon_min_cart_value', Math.max(0, Number.parseFloat(value) || 0)),
            prefix: currencyCode,
            note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Carts below this value are skipped.", "cartlane")
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Sender identity", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-form-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(FieldText, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("From name", "cartlane"),
              value: settings.cartlane_abandon_email_from_name || '',
              onChange: value => setSetting('cartlane_abandon_email_from_name', value),
              placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("CartLane Store", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(FieldText, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("From email", "cartlane"),
              type: "email",
              value: settings.cartlane_abandon_email_from_email || '',
              onChange: value => setSetting('cartlane_abandon_email_from_email', value),
              placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("hello@example.com", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(FieldText, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Reply-to email", "cartlane"),
            type: "email",
            value: settings.cartlane_abandon_reply_to_email || '',
            onChange: value => setSetting('cartlane_abandon_reply_to_email', value),
            placeholder: senderEmail || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("support@example.com", "cartlane"),
            note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Customer replies land here.", "cartlane")
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Branding", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(FieldText, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Logo URL", "cartlane"),
            type: "url",
            value: settings.cartlane_abandon_logo_url || '',
            onChange: value => setSetting('cartlane_abandon_logo_url', value),
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("https://yourstore.com/logo.png", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-color-field",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("label", {
                className: "cartlane-ac-label cartlane-type-label",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Brand colour", "cartlane")
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("input", {
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Brand colour", "cartlane"),
                className: "cartlane-ac-field cartlane-type-body",
                type: "text",
                value: settings.cartlane_abandon_brand_color || normalizeHexColor(''),
                onChange: event => setSetting('cartlane_abandon_brand_color', event.target.value)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("input", {
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Pick brand colour", "cartlane"),
              className: "cartlane-ac-color-swatch",
              type: "color",
              value: normalizeHexColor(settings.cartlane_abandon_brand_color || '#B85C28'),
              onChange: event => setSetting('cartlane_abandon_brand_color', event.target.value)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(FieldText, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Store URL", "cartlane"),
            type: "url",
            value: settings.cartlane_abandon_store_url || '',
            onChange: value => setSetting('cartlane_abandon_store_url', value),
            placeholder: window.location.origin
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(DrawerSection, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Automation", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-toggle-list cartlane-ac-toggle-list--drawer",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SettingToggle, {
              checked: recoveryEnabled,
              onChange: value => setSetting('cartlane_abandon_enabled', value ? 'yes' : 'no'),
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Enable recovery", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Capture recoverable carts and send the fixed 3-step sequence.", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SettingToggle, {
              checked: capturePhoneEnabled,
              onChange: value => setSetting('cartlane_abandon_capture_phone', value ? 'yes' : 'no'),
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Capture phone number", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Store checkout phone when available for future reporting.", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SettingToggle, {
              checked: marketingConsentRequired,
              onChange: value => setSetting('cartlane_abandon_require_marketing_consent', value ? 'yes' : 'no'),
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Require marketing consent", "cartlane"),
              description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Only send recovery emails to contacts with accepted consent.", "cartlane")
            })]
          }), !marketingConsentRequired && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Alert, {
            type: "warning",
            compact: true,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Confirm your store's legal basis for recovery emails before sending without explicit marketing consent.", "cartlane")
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-ac-settings-drawer__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
          className: "cartlane-type-meta-xs text-(--cartlane-ac-ink-4)",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Changes apply to new carts only.", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-ac-settings-drawer__actions",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
            onClick: () => onOpenChange(false),
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Discard", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--primary cartlane-ac-button--sm cartlane-type-button",
            disabled: !hasChanges,
            onClick: () => {
              onSave().then(() => onOpenChange(false));
            },
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Save settings", "cartlane")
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialog, {
    open: Boolean(editingEmail),
    onOpenChange: open => !open && onClose(),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-message-modal cartlane-scrollbar max-h-[90vh] max-w-3xl overflow-y-auto",
      children: editingEmail && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogHeader, {
          className: "cartlane-ac-message-modal__header",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-message-modal__header-left",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
              className: "cartlane-ac-message-modal__num cartlane-type-ordinal",
              children: editingEmail.number
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogDescription, {
                className: "cartlane-ac-message-modal__eyebrow cartlane-type-label",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Editing message", "cartlane")
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogTitle, {
                className: "cartlane-ac-message-modal__title cartlane-type-heading-sm",
                children: editingEmail.label
              })]
            })]
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-ac-message-modal__body",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-form-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(MessageInput, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Subject line", "cartlane"),
              value: getEmailMessageValue(editingEmail.emailNumber, 'subject'),
              onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'subject', value),
              note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Keep it specific - vague subjects get skipped.", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(MessageInput, {
              label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Preview text", "cartlane"),
              value: getEmailMessageValue(editingEmail.emailNumber, 'preheader'),
              onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'preheader', value),
              note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Shown after the subject line in inbox previews.", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(MessageInput, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Headline", "cartlane"),
            value: getEmailMessageValue(editingEmail.emailNumber, 'headline'),
            onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'headline', value)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-editor",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
              className: "cartlane-ac-editor__toolbar",
              children: ['[Customer Name]', '[Store Name]', '[Cart Items Summary]', '[Coupon Code]', '[Button: Return to checkout]'].map(token => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
                type: "button",
                className: "cartlane-ac-editor__token cartlane-type-code",
                onClick: () => appendEmailBodyToken(token),
                children: token
              }, token))
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("textarea", {
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Message body", "cartlane"),
              className: "cartlane-ac-editor__area cartlane-type-body",
              value: getEmailMessageValue(editingEmail.emailNumber, 'body'),
              onChange: event => setEmailMessageValue(editingEmail.emailNumber, 'body', event.target.value)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(MessageInput, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("CTA button text", "cartlane"),
            value: getEmailMessageValue(editingEmail.emailNumber, 'cta'),
            onChange: value => setEmailMessageValue(editingEmail.emailNumber, 'cta', value)
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-ac-message-modal__footer",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-message-modal__footer-actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("button", {
              type: "button",
              className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
              disabled: loadingPreview,
              onClick: () => {
                saveCurrentPage().then(() => onPreview(editingEmail.emailNumber));
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
                className: "h-3.5 w-3.5"
              }), loadingPreview ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Loading...", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Preview", "cartlane")]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("button", {
              type: "button",
              className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
              disabled: !testEmail || sendingTest,
              onClick: () => {
                saveCurrentPage().then(() => onSendTest({
                  email: testEmail,
                  num: editingEmail.emailNumber
                }));
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
                className: "h-3.5 w-3.5"
              }), sendingTest ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Sending...", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Send test", "cartlane")]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-message-modal__footer-actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
              type: "button",
              className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
              onClick: onClose,
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Close", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
              type: "button",
              className: "cartlane-ac-button cartlane-ac-button--primary cartlane-ac-button--sm cartlane-type-button",
              onClick: onClose,
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Save message", "cartlane")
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
  const subject = emailPreview?.subject || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Preview the recovery message before sending.", "cartlane");
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialog, {
    open: Boolean(emailPreview),
    onOpenChange: open => !open && onClose(),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-preview-modal cartlane-scrollbar max-h-[92vh] max-w-4xl overflow-y-auto",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogHeader, {
        className: "cartlane-ac-modal__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogTitle, {
          className: "cartlane-ac-modal__title",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Email preview", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogDescription, {
          className: "cartlane-ac-modal__description",
          children: subject
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-ac-email-preview",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-ac-email-preview__meta",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Email metadata", "cartlane"),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-email-preview__meta-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("From", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Your store", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-email-preview__meta-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Subject", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
              children: subject
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-email-preview__meta-row",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Mode", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Rendered email", "cartlane")
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-ac-email-preview__stage",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-email-preview__chrome",
            "aria-hidden": "true",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {})]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("iframe", {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Abandoned cart email preview", "cartlane"),
            srcDoc: emailPreview?.html || '',
            sandbox: ""
          })]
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
  const cartLabel = cart?.email || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('this abandoned cart', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialog, {
    open: open,
    onOpenChange: nextOpen => !nextOpen && onCancel(),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-confirm-modal",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogHeader, {
        className: "cartlane-ac-confirm-modal__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
          className: "cartlane-ac-confirm-modal__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "h-4 w-4"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogTitle, {
            className: "cartlane-ac-confirm-modal__title",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Delete abandoned cart?', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogDescription, {
            className: "cartlane-ac-confirm-modal__description",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('This removes the recovery record from CartLane. Existing WooCommerce orders are not changed.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
        className: "cartlane-ac-confirm-modal__record cartlane-type-meta-sm",
        children: cartLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-ac-confirm-modal__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          variant: "secondary",
          onClick: onCancel,
          disabled: deleting,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Cancel', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          variant: "danger",
          loading: deleting,
          onClick: onConfirm,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-3.5 w-3.5"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Delete record', 'cartlane')]
        })]
      })]
    })
  });
}
function CartDetailsModal({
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
  let modalContent;
  if (loadingSelectedCart) {
    modalContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "flex justify-center p-8",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Spinner, {})
    });
  } else if (selectedCart) {
    modalContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-ac-modal__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "grid gap-3 sm:grid-cols-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailStat, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Status", "cartlane"),
          value: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(StatusBadge, {
            status: selectedCart.status
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailStat, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Cart Total", "cartlane"),
          value: formatMoney(selectedCart.cart_total, selectedCart.currency || currencyCode, currencySymbol)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailStat, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Emails Sent", "cartlane"),
          value: `${selectedCart.emails_sent || 0}/3`
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "grid gap-3 sm:grid-cols-2",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Email", "cartlane"),
          value: selectedCart.email
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Phone", "cartlane"),
          value: selectedCart.phone || '—'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Source", "cartlane"),
          value: selectedCart.source || '—'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Consent", "cartlane"),
          value: selectedCart.consent_status || 'unknown'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Last Activity", "cartlane"),
          value: formatDate(selectedCart.last_activity)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Recovered At", "cartlane"),
          value: formatDate(selectedCart.recovered_at)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Order ID", "cartlane"),
          value: selectedCart.order_id ? `#${selectedCart.order_id}` : '—'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailRow, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Failed Attempts", "cartlane"),
          value: selectedCart.failed_email_attempts || 0
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("h4", {
          className: "cartlane-ac-modal__section-title cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Cart Items", "cartlane")
        }), selectedCart.items?.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
          className: "cartlane-ac-modal-table-wrap",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("table", {
            className: "cartlane-ac-modal-table",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("thead", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("tr", {
                children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Product", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Qty", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Line Total", "cartlane")].map(header => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("th", {
                  className: "cartlane-type-label",
                  children: header
                }, header))
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("tbody", {
              children: selectedCart.items.map(item => {
                const itemKey = item.key || [item.product_id, item.variation_id, item.sku, item.quantity, item.line_total].join('-');
                return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("tr", {
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("td", {
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
                      className: "cartlane-ac-modal-table__product cartlane-type-button",
                      children: item.name
                    }), item.sku && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
                      className: "cartlane-ac-modal-table__sku cartlane-type-meta-xs",
                      children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("SKU", "cartlane"), ": ", item.sku]
                    })]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("td", {
                    className: "cartlane-ac-modal-table__qty cartlane-type-data-sm",
                    children: item.quantity
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("td", {
                    className: "cartlane-ac-modal-table__total cartlane-type-data-md",
                    children: formatMoney(item.line_total, selectedCart.currency || currencyCode, currencySymbol)
                  })]
                }, itemKey);
              })
            })]
          })
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
          className: "cartlane-ac-empty-note cartlane-type-meta-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("No item details available.", "cartlane")
        })]
      }), selectedCart.last_email_error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Alert, {
        type: "warning",
        compact: true,
        children: selectedCart.last_email_error
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(EmailDeliveryAudit, {
        cart: selectedCart,
        formatDate: formatDate
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-ac-modal__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          variant: "secondary",
          onClick: onClose,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Close", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          variant: "secondary",
          loading: resendingEmail,
          disabled: ['recovered', 'unsubscribed'].includes(String(selectedCart.status || '')),
          onClick: () => onResend({
            id: selectedCart.id,
            num: Math.min(3, Math.max(1, Number(selectedCart.emails_sent || 0) + 1))
          }),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
            className: "h-3.5 w-3.5"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Resend email", "cartlane")]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Button, {
          type: "button",
          variant: "danger",
          loading: deletingCart,
          onClick: () => onDelete(selectedCart),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-3.5 w-3.5"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Delete", "cartlane")]
        })]
      })]
    });
  } else {
    modalContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
      className: "cartlane-type-meta-sm py-6 text-center text-[var(--cartlane-color-text-muted)]",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Cart details could not be loaded.", "cartlane")
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialog, {
    open: open,
    onOpenChange: onOpenChange,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogContent, {
      className: "cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-modal cartlane-scrollbar max-h-[90vh] max-w-3xl overflow-y-auto",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogHeader, {
        className: "cartlane-ac-modal__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogTitle, {
          className: "cartlane-ac-modal__title",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Abandoned Cart Details", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.UIDialogDescription, {
          className: "cartlane-ac-modal__description",
          children: selectedCart?.email || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Review captured cart data, recovery state, and email activity.", "cartlane")
        })]
      }), modalContent]
    })
  });
}
function DrawerSection({
  title,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("section", {
    className: "cartlane-ac-drawer-section",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "cartlane-ac-drawer-section__title cartlane-type-label",
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-ac-field-stack",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_7__.cn)('cartlane-ac-unit-field', prefix && 'has-prefix', suffix && 'has-suffix'),
      children: [prefix && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: "cartlane-ac-unit-field__addon cartlane-type-code",
        children: prefix
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("input", {
        className: "cartlane-ac-unit-field__input cartlane-type-body",
        "aria-label": label,
        type: type,
        value: value,
        onChange: event => onChange(event.target.value)
      }), suffix && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: "cartlane-ac-unit-field__addon cartlane-type-code",
        children: suffix
      })]
    }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: note ? 'cartlane-ac-field-stack' : undefined,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("input", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_7__.cn)('cartlane-ac-field cartlane-type-body', code && 'cartlane-ac-field--code'),
      "aria-label": label,
      type: type,
      value: value,
      onChange: event => onChange(event.target.value),
      placeholder: placeholder
    }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("label", {
    className: "cartlane-ac-toggle-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
      className: "cartlane-ac-toggle-label",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: "cartlane-ac-toggle-title cartlane-type-button block",
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: "cartlane-ac-toggle-sub cartlane-type-meta-xs block",
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("input", {
      className: "sr-only",
      type: "checkbox",
      checked: checked,
      onChange: event => onChange(event.target.checked)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_7__.cn)('cartlane-ac-switch', checked && 'is-checked'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("input", {
      "aria-label": label,
      className: "cartlane-ac-field cartlane-type-body",
      type: "text",
      value: value,
      onChange: event => onChange(event.target.value)
    }), note && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "cartlane-ac-field-note cartlane-type-meta-xs",
      children: note
    })]
  });
}
function DetailStat({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-ac-detail-stat",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
      className: "cartlane-ac-detail-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-ac-detail-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
      className: "cartlane-ac-detail-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-ac-delivery-audit",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "cartlane-ac-modal__section-title cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Delivery audit", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "cartlane-ac-delivery-audit__grid",
      children: rows.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_7__.cn)('cartlane-ac-delivery-audit__item', row.sent && 'is-sent'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
          className: "cartlane-ac-delivery-audit__dot"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "cartlane-ac-delivery-audit__title cartlane-type-button",
            children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Email", "cartlane"), " ", String(row.number).padStart(2, '0')]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
            className: "cartlane-ac-delivery-audit__meta cartlane-type-meta-xs",
            children: row.sentAt ? formatDate(row.sentAt) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Not sent yet", "cartlane")
          })]
        })]
      }, row.number))
    }), Number(cart?.failed_email_attempts || 0) > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-ac-delivery-audit__warning cartlane-type-meta-sm",
      children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Failed attempts", "cartlane"), ": ", Number(cart.failed_email_attempts || 0)]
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
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function RecentCartsSection({
  carts,
  currencyCode,
  currencySymbol,
  deletingCart,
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
  let tableContent;
  if (isLoading) {
    tableContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-ac-empty",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.Spinner, {})
    });
  } else if (carts.length === 0) {
    tableContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
      className: "cartlane-ac-empty cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("No abandoned carts captured yet.", "cartlane")
    });
  } else {
    tableContent = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "cartlane-ac-table-wrap",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("table", {
          className: "cartlane-ac-table",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("thead", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("tr", {
              children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Customer", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Cart total", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Sequence", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Status", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Actions", "cartlane")].map(heading => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("th", {
                className: "cartlane-type-label",
                children: heading
              }, heading))
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("tbody", {
            children: carts.map(cart => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("tr", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("td", {
                className: "cartlane-ac-table__email cartlane-type-body",
                children: cart.email
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("td", {
                className: "cartlane-type-data-md",
                children: formatMoney(cart.cart_total, cart.currency || currencyCode, currencySymbol)
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("td", {
                className: "cartlane-type-data-sm text-(--cartlane-ac-ink-4)",
                children: [cart.emails_sent, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("/3", "cartlane")]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("td", {
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(StatusBadge, {
                  status: cart.status
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("td", {
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                  className: "cartlane-ac-table__actions",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
                    type: "button",
                    className: "cartlane-ac-icon-button cartlane-ac-icon-button--ghost",
                    onClick: () => onView(cart),
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
                      className: "h-3.5 w-3.5"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                      className: "sr-only",
                      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("View cart details", "cartlane")
                    })]
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
                    type: "button",
                    className: "cartlane-ac-icon-button cartlane-ac-icon-button--danger",
                    disabled: deletingCart && selectedCartId === cart.id,
                    onClick: () => onDelete(cart),
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
                      className: "h-3.5 w-3.5"
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                      className: "sr-only",
                      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Delete abandoned cart", "cartlane")
                    })]
                  })]
                })
              })]
            }, cart.id))
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-table-footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("p", {
          className: "cartlane-type-meta-sm text-(--cartlane-ac-ink-3)",
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Showing", "cartlane"), " ", carts.length, " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("of", "cartlane"), " ", pagination.total || carts.length]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "flex items-center gap-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
            disabled: page <= 1 || isLoading,
            onClick: () => onPageChange(Math.max(1, page - 1)),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
              className: "h-3.5 w-3.5"
            }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Prev", "cartlane")]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            className: "cartlane-type-data-sm min-w-[82px] text-center text-(--cartlane-ac-ink-3)",
            children: [page, " / ", totalPages]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
            type: "button",
            className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button",
            disabled: page >= totalPages || isLoading,
            onClick: () => onPageChange(page + 1),
            children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Next", "cartlane"), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
              className: "h-3.5 w-3.5"
            })]
          })]
        })]
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: "cartlane-ac-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-ac-card__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "cartlane-ac-card__title cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Recent carts", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-ac-table-tools",
        role: "search",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "cartlane-ac-table-tools__search",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_5__.SearchField, {
            size: "sm",
            value: searchTerm,
            ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Search abandoned carts", "cartlane"),
            onChange: onSearchChange,
            placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Email, phone, source", "cartlane"),
            clearable: true
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "cartlane-ac-table-tools__select",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "cartlane-ac-filter-icon h-3.5 w-3.5",
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Filter carts by status", "cartlane"),
            className: "cartlane-ac-field cartlane-ac-field--select cartlane-type-body",
            value: statusFilter,
            onChange: event => onStatusFilterChange(event.target.value),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "all",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("All", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "active",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Active", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "abandoned",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Abandoned", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "recovered",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Recovered", "cartlane")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "unsubscribed",
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)("Unsubscribed", "cartlane")
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: "cartlane-ac-select-caret",
            "aria-hidden": "true"
          })]
        })]
      })]
    }), tableContent]
  });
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 25279);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function RecoveryOverview({
  avgCartValue,
  bestSendTimeLabel,
  currencyCode,
  currencySymbol,
  currentViewLabel,
  emailsBarWidthClass,
  emailsPerCart,
  emailsSentTotal,
  formatMoney,
  formatNumber,
  formatPercent,
  hasRecoveryEmailStats,
  idleRevenue,
  onRangeChange,
  pipelineAnimated,
  recoveredBarWidthClass,
  recoveryRate,
  revenuePerSend,
  revenueRecovered,
  topRecoveringEmailLabel,
  totalAbandoned,
  totalRecovered,
  viewRange,
  viewRanges
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("header", {
      className: "cartlane-page-header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h1", {
          className: "cartlane-page-title cartlane-type-heading-lg",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Abandoned cart recovery", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
          className: "cartlane-page-subtitle cartlane-type-meta-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Track lost carts, recovery emails, and restored revenue.", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "cartlane-ac-view-tabs",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Recovery date range", "cartlane"),
        children: viewRanges.map(range => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-ac-view-tab cartlane-type-label', viewRange === range.value && 'is-active'),
          onClick: () => onRangeChange(range.value),
          children: range.label
        }, range.value))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-ac-card cartlane-ac-pipeline', pipelineAnimated && 'is-animated'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "cartlane-ac-pipeline__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
          className: "cartlane-ac-pipeline__title cartlane-type-heading-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("The recovery pipeline", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
          className: "cartlane-ac-pipeline__period cartlane-type-label",
          children: currentViewLabel
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "cartlane-ac-pipeline__grid",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          className: "cartlane-ac-pipeline__stage",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__value cartlane-type-data-xl",
            children: formatNumber(totalAbandoned)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__label cartlane-ac-pipeline__label--copper cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Carts abandoned", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__bar-wrap",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
              className: "cartlane-ac-pipeline__bar cartlane-ac-pipeline__bar--copper w-full"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
            className: "cartlane-ac-pipeline__sub cartlane-type-meta-sm",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
              className: "cartlane-type-number",
              children: formatMoney(idleRevenue, currencyCode, currencySymbol)
            }), " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("sitting idle", "cartlane")]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
          className: "cartlane-ac-pipeline__arrow",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "h-[18px] w-[18px]"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          className: "cartlane-ac-pipeline__stage",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__value cartlane-type-data-xl",
            children: formatNumber(emailsSentTotal)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__label cartlane-ac-pipeline__label--muted cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Emails sent", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__bar-wrap",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
              className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-ac-pipeline__bar cartlane-ac-pipeline__bar--muted', emailsBarWidthClass)
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
            className: "cartlane-ac-pipeline__sub cartlane-type-meta-sm",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
              className: "cartlane-type-number",
              children: emailsPerCart.toFixed(1)
            }), " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("sends per cart, avg.", "cartlane")]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
          className: "cartlane-ac-pipeline__arrow",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "h-[18px] w-[18px]"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          className: "cartlane-ac-pipeline__stage",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
            className: "cartlane-ac-pipeline__value cartlane-ac-pipeline__value--moss cartlane-type-data-xl",
            children: [formatNumber(totalRecovered), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
              className: "cartlane-ac-pipeline__pct cartlane-type-button cartlane-type-number",
              children: formatPercent(recoveryRate)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__label cartlane-ac-pipeline__label--moss cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Carts recovered", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-pipeline__bar-wrap",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
              className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-ac-pipeline__bar cartlane-ac-pipeline__bar--moss', recoveredBarWidthClass)
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
            className: "cartlane-ac-pipeline__sub cartlane-type-meta-sm",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
              className: "cartlane-type-number",
              children: formatMoney(revenueRecovered, currencyCode, currencySymbol)
            }), " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("back in revenue", "cartlane")]
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
      className: "cartlane-ac-stat-strip",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MetricCard, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Avg. cart value", "cartlane"),
        value: formatMoney(avgCartValue, currencyCode, currencySymbol)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MetricCard, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Best send time", "cartlane"),
        value: bestSendTimeLabel,
        empty: !hasRecoveryEmailStats
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MetricCard, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Top recovering email", "cartlane"),
        value: topRecoveringEmailLabel,
        serif: true,
        empty: !hasRecoveryEmailStats
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MetricCard, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Revenue per send", "cartlane"),
        value: formatMoney(revenuePerSend, currencyCode, currencySymbol),
        moss: true
      })]
    })]
  });
}
function MetricCard({
  label,
  value,
  serif = false,
  moss = false,
  empty = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("article", {
    className: "cartlane-ac-card cartlane-ac-stat",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-ac-stat__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-ac-stat__value', empty ? 'cartlane-ac-stat__empty cartlane-type-meta-md' : 'cartlane-type-data-lg', serif && !empty && 'cartlane-ac-stat__value--serif', moss && 'cartlane-ac-stat__value--moss'),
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 7287);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 43588);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function RecoverySettingsSequence({
  capturePhoneEnabled,
  currencyCode,
  currencySymbol,
  formatMoney,
  marketingConsentRequired,
  minCartValue,
  onConfigure,
  recoveryEnabled,
  sequenceRows,
  settings,
  senderName,
  toDelay
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
      className: "cartlane-ac-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "cartlane-ac-card__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
          className: "cartlane-ac-card__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Recovery settings", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("button", {
          type: "button",
          className: "cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-ac-configure-button cartlane-type-button",
          onClick: onConfigure,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-3.5 w-3.5"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Configure", "cartlane")]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "cartlane-ac-settings-summary",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(SummaryItem, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Abandon after", "cartlane"),
          value: `${settings.cartlane_abandon_threshold || 30} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("min", "cartlane")}`
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(SummaryItem, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Sending as", "cartlane"),
          value: senderName
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(SummaryItem, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Min. cart value", "cartlane"),
          value: minCartValue > 0 ? formatMoney(minCartValue, currencyCode, currencySymbol) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("No minimum", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "cartlane-ac-settings-foot",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
          children: marketingConsentRequired ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Subscribers only", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Consent not required", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
          children: capturePhoneEnabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Phone capture on", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Phone capture off", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
          children: recoveryEnabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Automation active", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Automation paused", "cartlane")
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
      className: "cartlane-ac-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "cartlane-ac-card__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
          className: "cartlane-ac-card__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Email sequence", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Badge, {
          variant: "neutral",
          rounded: "full",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("3 steps", "cartlane")
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "cartlane-ac-sequence-list",
        children: sequenceRows.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(EmailDelayRow, {
          ...row,
          toDelay: toDelay
        }, row.number))
      })]
    })]
  });
}
function SummaryItem({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "cartlane-ac-settings-summary__item",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "cartlane-ac-settings-summary__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "cartlane-ac-settings-summary__value cartlane-type-data-sm",
      children: value
    })]
  });
}
function EmailDelayRow({
  number,
  label,
  subtitle,
  value,
  onChange,
  couponValue,
  onCouponChange,
  onEdit,
  toDelay
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "cartlane-ac-sequence",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-ac-sequence__head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "cartlane-ac-sequence__left",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
          className: "cartlane-ac-sequence__num cartlane-type-ordinal",
          children: number
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
            className: "cartlane-ac-sequence__title cartlane-type-button",
            children: label
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
            className: "cartlane-ac-sequence__sub cartlane-type-meta-sm",
            children: subtitle
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Badge, {
        className: "cartlane-ac-sequence__timing",
        variant: "neutral",
        size: "sm",
        uppercase: false,
        children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Sends at", "cartlane"), " ", toDelay(value)]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-ac-sequence__fields",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(FieldText, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Delay (minutes)", "cartlane"),
        value: value,
        onChange: onChange,
        type: "number"
      }), typeof couponValue !== 'undefined' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(FieldText, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Coupon", "cartlane"),
        value: couponValue,
        onChange: onCouponChange,
        placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("SAVE10", "cartlane"),
        code: true
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("label", {
          className: "cartlane-ac-label cartlane-type-label",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Coupon", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
          className: "cartlane-ac-field-disabled cartlane-type-meta-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("No coupon on this email", "cartlane")
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("button", {
      type: "button",
      className: "cartlane-ac-sequence__edit cartlane-type-button",
      onClick: onEdit,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: "h-3.5 w-3.5"
      }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Edit message", "cartlane")]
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
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-ac-field cartlane-type-body', code && 'cartlane-ac-field--code'),
      "aria-label": label,
      type: type,
      value: value,
      onChange: event => onChange(event.target.value),
      placeholder: placeholder
    })]
  });
}

/***/ },

/***/ 48942
/*!**************************************************************!*\
  !*** ./src/js/components/abandoned-cart/RecoverySidebar.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RecoverySidebar)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 38993);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function RecoverySidebar({
  currencyCode,
  currencySymbol,
  formatDate,
  formatMoney,
  formatSendLabel,
  onSendTest,
  onTestEmailChange,
  onTestNumChange,
  sendingTest,
  StatusBadge,
  testEmail,
  testNum,
  timeline
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("aside", {
    className: "cartlane-ac-column",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
      className: "cartlane-ac-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "cartlane-ac-card__header",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
          className: "cartlane-ac-card__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Activity", "cartlane")
        })
      }), timeline.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "cartlane-ac-empty cartlane-type-meta-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Timeline will appear once carts are captured.", "cartlane")
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "cartlane-ac-timeline",
        children: timeline.map((item, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          className: "cartlane-ac-timeline__item",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
            className: "cartlane-ac-timeline__track",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
              className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-ac-timeline__dot', item.status === 'recovered' && 'cartlane-ac-timeline__dot--recovered')
            }), index < timeline.length - 1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
              className: "cartlane-ac-timeline__line"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
            className: "cartlane-ac-timeline__content",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
              className: "cartlane-ac-timeline__head",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
                className: "cartlane-ac-timeline__name cartlane-type-button",
                children: item.email
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(StatusBadge, {
                status: item.status,
                compact: true
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
              className: "cartlane-ac-timeline__meta cartlane-type-meta-sm",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
                className: "cartlane-type-number",
                children: item.emails_sent
              }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("/3 emails sent - cart ", "cartlane"), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
                className: "cartlane-type-number",
                children: formatMoney(item.cart_total, item.currency || currencyCode, currencySymbol)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
              className: "cartlane-ac-timeline__time cartlane-type-meta-xs",
              children: formatDate(item.last_activity)
            })]
          })]
        }, item.id))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
      className: "cartlane-ac-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "cartlane-ac-card__header",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
          className: "cartlane-ac-card__title cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Send a test", "cartlane")
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "cartlane-ac-card__body cartlane-ac-form-gap",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(FieldText, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Recipient", "cartlane"),
          type: "email",
          value: testEmail,
          onChange: onTestEmailChange,
          placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("you@example.com", "cartlane")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("label", {
            className: "cartlane-ac-label cartlane-type-label",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Which email", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "cartlane-ac-test-tabs",
            children: [1, 2, 3].map(number => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
              type: "button",
              className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-ac-test-tab cartlane-type-data-md', testNum === number && 'is-active'),
              onClick: () => onTestNumChange(number),
              children: String(number).padStart(2, '0')
            }, number))
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("button", {
          type: "button",
          className: "cartlane-ac-button cartlane-ac-button--copper cartlane-type-button w-full",
          onClick: () => onSendTest({
            email: testEmail,
            num: testNum
          }),
          disabled: !testEmail || sendingTest,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            className: "h-3.5 w-3.5"
          }), sendingTest ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Sending...", "cartlane") : formatSendLabel(testNum)]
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
  placeholder
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("label", {
      className: "cartlane-ac-label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
      className: "cartlane-ac-field cartlane-type-body",
      "aria-label": label,
      type: type,
      value: value,
      onChange: event => onChange(event.target.value),
      placeholder: placeholder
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
    subject: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Still thinking? Here's a little discount for you", 'cartlane'),
    preheader: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('A saved cart and a small offer are waiting for you.', 'cartlane'),
    headline: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Still thinking?', 'cartlane'),
    body: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Hi [Customer Name],', 'cartlane'), '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("We noticed you didn't complete your purchase. We want to make it easier with a discount for your cart.", 'cartlane'), '', '[Cart Items Summary]', '', '[Coupon Code]', '', '[Button: Return to checkout]', '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('The [Store Name] Team', 'cartlane')].join('\n'),
    cta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Claim My Discount Now', 'cartlane')
  },
  3: {
    subject: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Last chance - your cart expires soon!', 'cartlane'),
    preheader: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your saved cart may not be available much longer.', 'cartlane'),
    headline: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('This is your final reminder.', 'cartlane'),
    body: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Hi [Customer Name],', 'cartlane'), '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)("Your cart is about to expire. After tonight, we can't guarantee these items will still be available.", 'cartlane'), '', '[Cart Items Summary]', '', '[Coupon Code]', '', '[Button: Return to checkout]', '', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('The [Store Name] Team', 'cartlane')].join('\n'),
    cta: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Complete My Order Now', 'cartlane')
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
    subtitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Last call before the cart goes cold', 'cartlane'),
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