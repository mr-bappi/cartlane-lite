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
/* harmony import */ var _integrations_IntegrationsProviders_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./integrations/IntegrationsProviders.jsx */ 90038);
/* harmony import */ var _integrations_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./integrations/integrationsUtils.js */ 85845);
/* harmony import */ var _css_routes_integrations_css__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../css/routes/integrations.css */ 91921);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ 74848);











const cfg = window.cartlaneAdmin || {};
function getGatewaySettingsUrl() {
  const baseUrl = cfg.adminUrl || 'admin.php';
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}page=wc-settings&tab=checkout`;
}
function IntegrationsLoading() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
    className: "cartlane-integrations-page",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
      className: "cartlane-integrations-loading",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Spinner, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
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
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(IntegrationsLoading, {});
  }
  const summary = (0,_integrations_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_8__.getIntegrationSummary)(data || {});
  const gateways = Array.isArray(data?.woocommerceGateways) ? data.woocommerceGateways : [];
  const gatewaySettingsUrl = getGatewaySettingsUrl();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
    className: "cartlane-integrations-page",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
      className: "cartlane-integrations-inner",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_integrations_IntegrationsOverview_jsx__WEBPACK_IMPORTED_MODULE_6__.IntegrationsOverview, {
        summary: summary
      }), error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Alert, {
        type: "error",
        className: "cartlane-integrations-error",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("strong", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Integration status could not be loaded.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("p", {
            children: error.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Refresh the page or try again.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
          variant: "secondary",
          size: "sm",
          loading: isFetching,
          onClick: () => refetch(),
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Try again', 'cartlane')
        })]
      }) : null, data ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_integrations_IntegrationsProviders_jsx__WEBPACK_IMPORTED_MODULE_7__.IntegrationsProviders, {
          providers: summary.providers,
          gatewaySettingsUrl: gatewaySettingsUrl
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_integrations_IntegrationsGatewayWorkspace_jsx__WEBPACK_IMPORTED_MODULE_5__.IntegrationsGatewayWorkspace, {
          gateways: gateways,
          realAdapters: data.realAdapters || {},
          gatewaySettingsUrl: gatewaySettingsUrl
        })]
      }) : null]
    })
  });
}
function Integrations() {
  const ProIntegrations = (0,_app_proExtensions_jsx__WEBPACK_IMPORTED_MODULE_2__.useProAdminComponent)('extensions', 'integrations');
  return ProIntegrations ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(ProIntegrations, {}) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(FreeIntegrations, {});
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 93614);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 51166);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _integrationsUtils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./integrationsUtils.js */ 85845);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function GatewayIcon({
  category
}) {
  if (category === 'paypal') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], {
      className: "h-4 w-4"
    });
  }
  if (category === 'offline') {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], {
      className: "h-4 w-4"
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: "h-4 w-4"
  });
}
function GatewayTable({
  gateways,
  realAdapters
}) {
  if (gateways.length === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
      className: "cartlane-integrations-empty-state",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
        className: "cartlane-integrations-empty-state__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
          className: "h-5 w-5"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("h3", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No supported gateways detected', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("p", {
          className: "cartlane-type-meta-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Install or enable a supported WooCommerce payment gateway, then use Sync to refresh this view.', 'cartlane')
        })]
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
    className: "cartlane-integrations-table-wrap",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("table", {
      className: "cartlane-integrations-table",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("caption", {
        className: "sr-only",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('WooCommerce gateway status and post-purchase readiness', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("thead", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("th", {
            scope: "col",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Gateway', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("th", {
            scope: "col",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Type', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("th", {
            scope: "col",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Post-purchase', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("th", {
            scope: "col",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Status', 'cartlane')
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("tbody", {
        children: gateways.map(gateway => {
          const readiness = (0,_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_10__.getGatewayReadiness)(gateway, realAdapters);
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("tr", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("td", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
                className: "cartlane-integrations-gateway-name",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
                  className: "cartlane-integrations-gateway-name__icon",
                  "aria-hidden": "true",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(GatewayIcon, {
                    category: gateway.category
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("strong", {
                    className: "cartlane-type-button",
                    children: gateway.title || gateway.id
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
                    className: "cartlane-type-code",
                    children: gateway.id
                  })]
                })]
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("td", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
                className: "cartlane-integrations-category",
                children: (0,_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_10__.getGatewayCategoryLabel)(gateway.category)
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("td", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
                className: `cartlane-integrations-readiness-chip is-${readiness.state}`,
                children: readiness.label
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("td", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
                className: `cartlane-integrations-gateway-status ${gateway.enabled ? 'is-enabled' : 'is-disabled'}`,
                children: gateway.enabled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Enabled', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Disabled', 'cartlane')
              })
            })]
          }, gateway.id);
        })
      })]
    })
  });
}
function AdapterRow({
  adapter
}) {
  const available = adapter.state !== 'blocked';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("article", {
    className: `cartlane-integrations-adapter-row is-${adapter.state}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-integrations-adapter-row__icon",
      "aria-hidden": "true",
      children: available ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
        className: "h-4 w-4"
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: "h-4 w-4"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("span", {
      className: "cartlane-integrations-adapter-row__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("strong", {
        children: adapter.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("small", {
        children: adapter.detail
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "cartlane-integrations-adapter-row__status",
      children: adapter.statusLabel
    })]
  });
}
function IntegrationsGatewayWorkspace({
  gateways,
  realAdapters,
  gatewaySettingsUrl
}) {
  const adapters = (0,_integrationsUtils_js__WEBPACK_IMPORTED_MODULE_10__.getAdapterRows)(realAdapters);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("section", {
    className: "cartlane-integrations-workspace",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Gateway and readiness overview', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("article", {
      className: "cartlane-integrations-panel cartlane-integrations-gateway-panel",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("header", {
        className: "cartlane-integrations-panel__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
            className: "cartlane-integrations-panel__eyebrow",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('WooCommerce registry', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("h2", {
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Payment gateways', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Payment methods currently registered by WooCommerce.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("a", {
          className: "cartlane-integrations-manage-link",
          href: gatewaySettingsUrl,
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Manage gateways', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(GatewayTable, {
        gateways: gateways,
        realAdapters: realAdapters
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("aside", {
      className: "cartlane-integrations-panel cartlane-integrations-readiness-panel",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("header", {
        className: "cartlane-integrations-panel__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
            className: "cartlane-integrations-panel__eyebrow",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Compatibility', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("h2", {
            className: "cartlane-type-heading-md",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Post-purchase readiness', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Source-backed adapter availability without exposing credentials.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("span", {
          className: "cartlane-integrations-secure-chip",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Protected', 'cartlane')]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
        className: "cartlane-integrations-adapter-list",
        children: adapters.length > 0 ? adapters.map(adapter => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(AdapterRow, {
          adapter: adapter
        }, adapter.id)) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("p", {
          className: "cartlane-integrations-empty-copy",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('No compatible adapters are currently detected.', 'cartlane')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
        className: "cartlane-integrations-upgrade-card",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
          className: "cartlane-integrations-upgrade-card__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], {
            className: "h-4 w-4"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("strong", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Validate real order readiness with CartLane Pro', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("p", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Manage encrypted credentials, run provider checks, and test compatible orders without capturing payment.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
          className: "cartlane-integrations-upgrade-card__link",
          to: "/upgrade",
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_9__.__)('Explore Pro', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-3.5 w-3.5",
            "aria-hidden": "true"
          })]
        })]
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 23867);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 82025);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 50933);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function OverviewItem({
  icon: Icon,
  label,
  value,
  note,
  tone = 'neutral'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: `cartlane-integrations-overview__item is-${tone}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      className: "cartlane-integrations-overview__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Icon, {
        className: "h-4 w-4"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
      className: "cartlane-integrations-overview__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("small", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
        children: value
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        children: note
      })]
    })]
  });
}
function IntegrationsOverview({
  summary
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("header", {
      className: "cartlane-integrations-hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
          className: "cartlane-integrations-eyebrow",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Payment operations', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h1", {
          className: "cartlane-integrations-title cartlane-type-heading-xl",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Integrations', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "cartlane-integrations-subtitle",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Review provider configuration, WooCommerce gateways, and post-purchase payment readiness from one workspace.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
        className: "cartlane-integrations-readonly-chip",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Read-only overview', 'cartlane')]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
      className: "cartlane-integrations-overview",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Integration status summary', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(OverviewItem, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Provider setup', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %1$s is the configured provider count and %2$s is the supported provider count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%1$s of %2$s ready', 'cartlane'), String(summary.configuredProviders), '2'),
        note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Stripe and PayPal configuration', 'cartlane'),
        tone: summary.configuredProviders === 2 ? 'success' : 'warning'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(OverviewItem, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('WooCommerce gateways', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %1$s is the enabled gateway count and %2$s is the detected gateway count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%1$s of %2$s enabled', 'cartlane'), String(summary.enabledGateways), String(summary.gatewayCount)),
        note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Detected payment methods', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(OverviewItem, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Post-purchase adapters', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %1$s is the available adapter count and %2$s is the detected adapter count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%1$s of %2$s available', 'cartlane'), String(summary.availableAdapters), String(summary.adapterCount)),
        note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Source-backed compatibility checks', 'cartlane'),
        tone: summary.availableAdapters > 0 ? 'brand' : 'neutral'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(OverviewItem, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Payment environment', 'cartlane'),
        value: summary.environment,
        note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Derived from enabled providers', 'cartlane'),
        tone: summary.environmentState
      })]
    })]
  });
}

/***/ },

/***/ 90038
/*!******************************************************************!*\
  !*** ./src/js/components/integrations/IntegrationsProviders.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IntegrationsProviders: () => (/* binding */ IntegrationsProviders)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 60526);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 77905);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 32747);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 93979);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 51166);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



const PROVIDER_ICONS = {
  stripe: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
  paypal: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"]
};
const STATUS_ICONS = {
  configured: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
  attention: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
  disabled: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
  'not-installed': lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
};
function ProviderSignal({
  label,
  value,
  state = 'neutral'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: `cartlane-integrations-provider-signal is-${state}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
      children: value
    })]
  });
}
function ProviderCard({
  provider
}) {
  const ProviderIcon = PROVIDER_ICONS[provider.key] || lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"];
  const StatusIcon = STATUS_ICONS[provider.state] || lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("article", {
    className: `cartlane-integrations-provider-card is-${provider.key} state-${provider.state}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("header", {
      className: "cartlane-integrations-provider-card__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-integrations-provider-card__brand",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "cartlane-integrations-provider-card__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ProviderIcon, {
            className: "h-5 w-5"
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
            className: "cartlane-type-heading-md",
            children: provider.name
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
            className: "cartlane-type-meta-sm",
            children: provider.key === 'stripe' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Card payments and compatible Stripe-based post-purchase paths.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('PayPal REST credentials and compatible vaulted-payment paths.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
        className: `cartlane-integrations-status state-${provider.state}`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(StatusIcon, {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }), provider.statusLabel]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-integrations-provider-card__state",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
        children: provider.statusDetail
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        children: provider.adapter.detail
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-integrations-provider-card__signals",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ProviderSignal, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Credentials', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.sprintf)(/* translators: %1$s is the saved credential count and %2$s is the expected credential count. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%1$s / %2$s', 'cartlane'), String(provider.credentialCount), String(provider.credentialTotal)),
        state: provider.credentialCount === provider.credentialTotal ? 'ready' : 'attention'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ProviderSignal, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Gateway', 'cartlane'),
        value: provider.enabledGatewayCount > 0 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Enabled', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Unavailable', 'cartlane'),
        state: provider.enabledGatewayCount > 0 ? 'ready' : 'blocked'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ProviderSignal, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Adapter', 'cartlane'),
        value: provider.adapter.label,
        state: provider.adapter.state
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("footer", {
      className: "cartlane-integrations-provider-card__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: "cartlane-integrations-provider-card__mode",
        children: provider.modeLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.sprintf)(/* translators: %s is the number of compatible WooCommerce gateways. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('%s compatible gateways', 'cartlane'), String(provider.compatibleGatewayCount))
      })]
    })]
  });
}
function IntegrationsProviders({
  providers,
  gatewaySettingsUrl
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: "cartlane-integrations-provider-section",
    "aria-labelledby": "cartlane-integrations-provider-heading",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("header", {
      className: "cartlane-integrations-section-heading",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "cartlane-integrations-section-heading__eyebrow",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Provider readiness', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
          id: "cartlane-integrations-provider-heading",
          className: "cartlane-type-heading-md",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Payment providers', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("a", {
        className: "cartlane-integrations-text-link",
        href: gatewaySettingsUrl,
        children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Open WooCommerce payments', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-integrations-provider-grid",
      children: providers.map(provider => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(ProviderCard, {
        provider: provider
      }, provider.key))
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