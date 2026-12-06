"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[618],{

/***/ 76754
/*!********************************************!*\
  !*** ./src/js/components/Integrations.jsx ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Integrations)
/* harmony export */ });
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../app/proExtensions.jsx */ 52171);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _integrations_IntegrationsGatewayWorkspace_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./integrations/IntegrationsGatewayWorkspace.jsx */ 13155);
/* harmony import */ var _integrations_IntegrationsOverview_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./integrations/IntegrationsOverview.jsx */ 35059);
/* harmony import */ var _integrations_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./integrations/integrationsUtils.js */ 85845);
/* harmony import */ var _css_routes_integrations_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../css/routes/integrations.css */ 91921);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);










const cfg = window.cartlaneAdmin || {};
function getGatewaySettingsUrl() {
  const baseUrl = cfg.adminUrl || 'admin.php';
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}page=wc-settings&tab=checkout`;
}
function IntegrationsLoading() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
    className: "cartlane-integrations-page",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-integrations-loading",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Spinner, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Loading integration status…', 'cartlane')
      })]
    })
  });
}
function FreeIntegrations() {
  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch
  } = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_0__.useQuery)({
    queryKey: ['integrations'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getIntegrations,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });
  if (isLoading && !data) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(IntegrationsLoading, {});
  }
  const summary = (0,_integrations_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_7__.getIntegrationSummary)(data || {});
  const gateways = Array.isArray(data?.woocommerceGateways) ? data.woocommerceGateways : [];
  const gatewaySettingsUrl = getGatewaySettingsUrl();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
    className: "cartlane-integrations-page",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-integrations-inner",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_integrations_IntegrationsOverview_jsx__WEBPACK_IMPORTED_MODULE_6__.IntegrationsOverview, {
        summary: summary
      }), error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Alert, {
        type: "error",
        className: "cartlane-integrations-error",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Integration status could not be loaded.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
            children: error.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Refresh the page or try again.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
          variant: "secondary",
          size: "sm",
          loading: isFetching,
          onClick: () => refetch(),
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Try again', 'cartlane')
        })]
      }) : null, data ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_integrations_IntegrationsGatewayWorkspace_jsx__WEBPACK_IMPORTED_MODULE_5__.IntegrationsGatewayWorkspace, {
        gateways: gateways,
        realAdapters: data.realAdapters || {},
        gatewaySettingsUrl: gatewaySettingsUrl
      }) : null]
    })
  });
}
function Integrations() {
  const ProIntegrations = (0,_app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_2__.useProAdminComponent)('extensions', 'integrations');
  return ProIntegrations ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(ProIntegrations, {}) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(FreeIntegrations, {});
}

/***/ },

/***/ 13155
/*!*************************************************************************!*\
  !*** ./src/js/components/integrations/IntegrationsGatewayWorkspace.jsx ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IntegrationsGatewayWorkspace: () => (/* binding */ IntegrationsGatewayWorkspace)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 60526);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 82025);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 77905);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 90917);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 93979);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 19663);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lucide-react */ 51166);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _upgrade_context_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../upgrade/context.js */ 31929);
/* harmony import */ var _integrationsUtils_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./integrationsUtils.js */ 85845);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function GatewayIcon({
  category
}) {
  if (category === 'paypal') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"], {
      className: "h-4 w-4"
    });
  }
  if (category === 'offline') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: "h-4 w-4"
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: "h-4 w-4"
  });
}
function GatewayList({
  gateways,
  realAdapters
}) {
  if (gateways.length === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
      className: "cartlane-integrations-empty-state",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
        className: "cartlane-integrations-empty-state__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
          className: "h-5 w-5"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("h3", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('No WooCommerce gateways detected', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("p", {
          className: "cartlane-type-meta-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Enable at least one WooCommerce payment method, then refresh this page.', 'cartlane')
        })]
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
    className: "cartlane-integrations-gateway-list",
    role: "list",
    children: gateways.map(gateway => {
      const readiness = (0,_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_13__.getGatewayReadiness)(gateway, realAdapters);
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("article", {
        className: "cartlane-integrations-gateway-row",
        role: "listitem",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
          className: "cartlane-integrations-gateway-row__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(GatewayIcon, {
            category: gateway.category
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
          className: "cartlane-integrations-gateway-row__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("strong", {
            children: gateway.title || gateway.id
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
            children: gateway.id
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
          className: "cartlane-integrations-category",
          children: (0,_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_13__.getGatewayCategoryLabel)(gateway.category)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
          className: `cartlane-integrations-readiness-chip is-${readiness.state}`,
          children: readiness.label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
          className: `cartlane-integrations-gateway-status ${gateway.enabled ? 'is-enabled' : 'is-disabled'}`,
          children: gateway.enabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Enabled', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Disabled', 'cartlane')
        })]
      }, gateway.id);
    })
  });
}
function ProFeature({
  icon: Icon,
  title,
  description
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("li", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(Icon, {
        className: "h-4 w-4"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("strong", {
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("p", {
        children: description
      })]
    })]
  });
}
function IntegrationsGatewayWorkspace({
  gateways,
  realAdapters,
  gatewaySettingsUrl
}) {
  const adapters = (0,_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_13__.getAdapterRows)(realAdapters);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("section", {
    className: "cartlane-integrations-workspace",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Gateway and Pro integration overview', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("article", {
      className: "cartlane-integrations-panel cartlane-integrations-gateway-panel",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.CardHeader, {
        className: "cartlane-integrations-panel__header",
        headingLevel: "h2",
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.Icon, {
          name: "checkout",
          size: 16
        }),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('WooCommerce payment methods', 'cartlane'),
        action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("a", {
          className: "cartlane-integrations-manage-link",
          href: gatewaySettingsUrl,
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Manage gateways', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(GatewayList, {
        gateways: gateways,
        realAdapters: realAdapters
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("aside", {
      className: "cartlane-integrations-panel cartlane-integrations-pro-panel",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.CardHeader, {
        className: "cartlane-integrations-pro-panel__hero",
        headingLevel: "h2",
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_11__.Icon, {
          name: "lock",
          size: 16
        }),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Unlock payment integrations', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("ul", {
        className: "cartlane-integrations-pro-list",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(ProFeature, {
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"],
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Provider credentials', 'cartlane'),
          description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Store Stripe and PayPal keys with the Pro encryption flow.', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(ProFeature, {
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"],
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Secure readiness checks', 'cartlane'),
          description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Check supported payment adapters before enabling revenue workflows.', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(ProFeature, {
          icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Order dry runs', 'cartlane'),
          description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Verify saved-payment orders without charging the customer.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
        className: "cartlane-integrations-adapter-summary",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("strong", {
            children: adapters.length
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('adapter checks detected', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("p", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Detailed adapter diagnostics become actionable after Pro activation.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        className: "cartlane-integrations-pro-cta cartlane-type-button cartlane-focus-ring",
        to: (0,_upgrade_context_js__WEBPACK_IMPORTED_MODULE_12__.buildUpgradePath)('integrations', '/integrations'),
        children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Upgrade to Pro', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)("p", {
        className: "cartlane-integrations-pro-note",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_10__.__)('Free keeps this page read-only. Existing checkout payment methods continue working.', 'cartlane')]
      })]
    })]
  });
}

/***/ },

/***/ 35059
/*!*****************************************************************!*\
  !*** ./src/js/components/integrations/IntegrationsOverview.jsx ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IntegrationsOverview: () => (/* binding */ IntegrationsOverview)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 82025);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 50933);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 93614);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function SummaryMetric({
  icon: Icon,
  label,
  value,
  note,
  tone = 'neutral'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("article", {
    className: `cartlane-integrations-summary-card is-${tone}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      className: "cartlane-integrations-summary-card__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Icon, {
        className: "h-4 w-4"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
        children: value
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        children: note
      })]
    })]
  });
}
function IntegrationsOverview({
  summary
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("header", {
      className: "cartlane-integrations-hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h1", {
          className: "cartlane-integrations-title cartlane-type-heading-xl",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Integrations', 'cartlane')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
        className: "cartlane-integrations-readonly-chip",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Read-only in Free', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("section", {
      className: "cartlane-integrations-summary",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Integration status summary', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(SummaryMetric, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('WooCommerce gateways', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %1$s is the enabled gateway count and %2$s is the detected gateway count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s of %2$s enabled', 'cartlane'), String(summary.enabledGateways), String(summary.gatewayCount)),
        note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Detected from WooCommerce checkout settings.', 'cartlane'),
        tone: summary.enabledGateways > 0 ? 'success' : 'neutral'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(SummaryMetric, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Provider setup', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Locked in Free', 'cartlane'),
        note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Stripe and PayPal credentials are configured in Pro.', 'cartlane'),
        tone: "locked"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(SummaryMetric, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Order validation', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Pro workflow', 'cartlane'),
        note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Run adapter checks without capturing payment after upgrade.', 'cartlane'),
        tone: "brand"
      })]
    })]
  });
}

/***/ },

/***/ 85845
/*!*************************************************************!*\
  !*** ./src/js/components/integrations/integrationsUtils.js ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PROVIDER_DEFINITIONS: () => (/* binding */ PROVIDER_DEFINITIONS),
/* harmony export */   formatCount: () => (/* binding */ formatCount),
/* harmony export */   getAdapterRows: () => (/* binding */ getAdapterRows),
/* harmony export */   getGatewayCategoryLabel: () => (/* binding */ getGatewayCategoryLabel),
/* harmony export */   getGatewayReadiness: () => (/* binding */ getGatewayReadiness),
/* harmony export */   getIntegrationSummary: () => (/* binding */ getIntegrationSummary),
/* harmony export */   getProviderAdapterState: () => (/* binding */ getProviderAdapterState),
/* harmony export */   getProviderCredentialCount: () => (/* binding */ getProviderCredentialCount),
/* harmony export */   getProviderView: () => (/* binding */ getProviderView)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

const PROVIDER_DEFINITIONS = [{
  key: 'stripe',
  category: 'stripe',
  name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Stripe', 'cartlane'),
  credentialTotal: 3,
  adapterKeys: ['wooPayments', 'woocommerceStripe']
}, {
  key: 'paypal',
  category: 'paypal',
  name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('PayPal', 'cartlane'),
  credentialTotal: 2,
  adapterKeys: ['paypalPayments']
}];
function getProviderCredentialCount(definition, provider = {}) {
  if (definition.key === 'stripe') {
    return [Boolean(provider.publishableKey), Boolean(provider.hasSecretKey), Boolean(provider.hasWebhookSecret)].filter(Boolean).length;
  }
  return [Boolean(provider.clientId), Boolean(provider.hasSecret)].filter(Boolean).length;
}
function getProviderAdapterState(realAdapters = {}, adapterKeys = []) {
  const adapters = adapterKeys.map(key => realAdapters?.[key]).filter(Boolean);
  if (adapters.some(adapter => adapter.status === 'chargeable')) {
    return {
      state: 'ready',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Ready', 'cartlane'),
      detail: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('A verified order context can be charged through this provider.', 'cartlane')
    };
  }
  if (adapters.some(adapter => adapter.available || ['needs_order_token', 'needs_order_context'].includes(adapter.status))) {
    return {
      state: 'available',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order required', 'cartlane'),
      detail: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('The adapter is available and needs a compatible saved-payment order.', 'cartlane')
    };
  }
  return {
    state: 'blocked',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Unavailable', 'cartlane'),
    detail: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No compatible post-purchase adapter is currently available.', 'cartlane')
  };
}
function getProviderView(definition, provider = {}, gateways = [], realAdapters = {}) {
  const compatibleGateways = gateways.filter(gateway => gateway.category === definition.category);
  const enabledGateways = compatibleGateways.filter(gateway => gateway.enabled);
  const credentialCount = getProviderCredentialCount(definition, provider);
  const adapter = getProviderAdapterState(realAdapters, definition.adapterKeys);
  let state = 'configured';
  let statusLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Configured', 'cartlane');
  let statusDetail = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Credentials and a compatible WooCommerce gateway are ready.', 'cartlane');
  if (compatibleGateways.length === 0) {
    state = 'not-installed';
    statusLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Not installed', 'cartlane');
    statusDetail = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No compatible WooCommerce gateway is currently registered.', 'cartlane');
  } else if (provider.enabled !== 'yes') {
    state = 'disabled';
    statusLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Disabled', 'cartlane');
    statusDetail = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('CartLane provider settings are currently disabled.', 'cartlane');
  } else if (provider.status !== 'configured') {
    state = 'attention';
    statusLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Needs credentials', 'cartlane');
    statusDetail = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('The provider is enabled, but one or more credentials are incomplete.', 'cartlane');
  } else if (enabledGateways.length === 0) {
    state = 'attention';
    statusLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Gateway disabled', 'cartlane');
    statusDetail = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Credentials are present, but the compatible WooCommerce gateway is disabled.', 'cartlane');
  }
  return {
    ...definition,
    provider,
    state,
    statusLabel,
    statusDetail,
    adapter,
    credentialCount,
    compatibleGatewayCount: compatibleGateways.length,
    enabledGatewayCount: enabledGateways.length,
    modeLabel: getModeLabel(provider.mode)
  };
}
function getIntegrationSummary(data = {}) {
  const gateways = Array.isArray(data.woocommerceGateways) ? data.woocommerceGateways : [];
  const realAdapters = data.realAdapters || {};
  const providers = PROVIDER_DEFINITIONS.map(definition => getProviderView(definition, data?.[definition.key] || {}, gateways, realAdapters));
  const adapters = Object.values(realAdapters).filter(Boolean);
  const availableAdapters = adapters.filter(adapter => adapter.available || adapter.status === 'chargeable').length;
  const enabledGateways = gateways.filter(gateway => gateway.enabled).length;
  const enabledModes = providers.filter(provider => provider.provider?.enabled === 'yes').map(provider => provider.provider?.mode);
  let environment = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Not active', 'cartlane');
  let environmentState = 'neutral';
  if (enabledModes.includes('live')) {
    environment = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Live mode', 'cartlane');
    environmentState = 'live';
  } else if (enabledModes.length > 0) {
    environment = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Test mode', 'cartlane');
    environmentState = 'test';
  }
  return {
    providers,
    configuredProviders: providers.filter(provider => provider.state === 'configured').length,
    enabledGateways,
    gatewayCount: gateways.length,
    availableAdapters,
    adapterCount: adapters.length,
    environment,
    environmentState
  };
}
function getGatewayCategoryLabel(category) {
  switch (category) {
    case 'stripe':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Stripe', 'cartlane');
    case 'paypal':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('PayPal', 'cartlane');
    case 'offline':
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Offline', 'cartlane');
    default:
      return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Other', 'cartlane');
  }
}
function getGatewayReadiness(gateway, realAdapters = {}) {
  if (gateway.category === 'offline') {
    return {
      state: 'neutral',
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout only', 'cartlane')
    };
  }
  const adapterKeys = gateway.category === 'paypal' ? ['paypalPayments'] : ['wooPayments', 'woocommerceStripe'];
  const adapter = getProviderAdapterState(realAdapters, adapterKeys);
  return {
    state: adapter.state,
    label: adapter.label
  };
}
function getAdapterRows(realAdapters = {}) {
  return Object.values(realAdapters).filter(Boolean).map(adapter => {
    const needsOrder = ['needs_order_token', 'needs_order_context'].includes(adapter.status);
    const ready = adapter.status === 'chargeable';
    const state = ready ? 'ready' : needsOrder || adapter.available ? 'available' : 'blocked';
    const label = ready ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Ready', 'cartlane') : needsOrder || adapter.available ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order required', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Unavailable', 'cartlane');
    const detail = adapter.diagnostics?.nextAction || adapter.reasons?.[0] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('No readiness detail is currently available.', 'cartlane');
    return {
      id: adapter.id || adapter.gatewayId || adapter.label,
      label: adapter.label || adapter.id,
      state,
      statusLabel: label,
      detail
    };
  });
}
function formatCount(value, singular, plural) {
  return Number(value) === 1 ? singular : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %1$s is a number and %2$s is a plural item label. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('%1$s %2$s', 'cartlane'), String(value), plural);
}
function getModeLabel(mode) {
  if (mode === 'live') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Live', 'cartlane');
  }
  if (mode === 'sandbox') {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Sandbox', 'cartlane');
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Test', 'cartlane');
}

/***/ },

/***/ 91921
/*!*****************************************!*\
  !*** ./src/css/routes/integrations.css ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);