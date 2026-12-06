"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[465],{

/***/ 38574
/*!*******************************************!*\
  !*** ./src/js/components/UpgradePage.jsx ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ UpgradePage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./upgrade/UpgradeSections.jsx */ 94874);
/* harmony import */ var _upgrade_context_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./upgrade/context.js */ 31929);
/* harmony import */ var _css_routes_upgrade_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../css/routes/upgrade.css */ 31810);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








function UpgradePage() {
  const cfg = window.cartlaneAdmin || {};
  const [searchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_1__.useSearchParams)();
  const upgradeUrl = cfg.upgradeUrl || 'https://cartlane.tophive.dev/';
  const codecanyonUrl = cfg.codecanyonUrl || 'https://codecanyon.net/item/cartlane-woocommerce-upsells-order-bumps-funnels-cart-recovery/64398873';
  const proPrice = cfg.proPrice || '$39';
  const isPro = Boolean(cfg.isPro);
  const isProInstalled = Boolean(cfg.isProInstalled);
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_upgrade_context_js__WEBPACK_IMPORTED_MODULE_5__.resolveUpgradeContext)(searchParams.get('feature'), searchParams.get('from')), [searchParams]);
  const action = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (isPro) {
      return {
        to: context.returnPath,
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Open workspace', 'cartlane'),
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is the CartLane workspace name. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Open %s', 'cartlane'), context.sourceLabel)
      };
    }
    if (isProInstalled) {
      return {
        href: cfg.proLicenseUrl,
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Activate Pro', 'cartlane'),
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Activate CartLane Pro', 'cartlane'),
        openInNewTab: false
      };
    }
    return {
      href: upgradeUrl,
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Upgrade to Pro', 'cartlane'),
      ariaLabel: context.actionLabel
    };
  }, [context, isPro, isProInstalled, upgradeUrl, cfg.proLicenseUrl]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.PageShell, {
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-upgrade-page",
      "data-cl-page": "upgrade",
      "data-upgrade-feature": context.feature,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeHeroSection, {
        action: action,
        context: context,
        isPro: isPro,
        isProInstalled: isProInstalled,
        proPrice: proPrice
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeOutcomesSection, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeCompareSection, {
        action: action,
        context: context,
        isPro: isPro,
        isProInstalled: isProInstalled,
        proPrice: proPrice
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeBeforeFaqSection, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradePurchaseSection, {
        codecanyonUrl: codecanyonUrl,
        isPro: isPro,
        liveSiteUrl: upgradeUrl
      })]
    })
  });
}

/***/ },

/***/ 11875
/*!***********************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeAssuranceFaq.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeBeforeFaqSection: () => (/* binding */ UpgradeBeforeFaqSection)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function UpgradeBeforeFaqSection() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
    className: "cartlane-upgrade-section",
    "aria-labelledby": "cartlane-upgrade-before-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_2__.UpgradeSectionHeader, {
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('FAQ', 'cartlane'),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Questions before upgrading.', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Short answers about activation, billing, and what happens to your existing setup.', 'cartlane'),
      id: "cartlane-upgrade-before-title"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-upgrade-faq-list",
      children: _config_js__WEBPACK_IMPORTED_MODULE_1__.FAQS.map((faq, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("article", {
        className: "cartlane-upgrade-faq",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
          className: "cartlane-upgrade-faq__number",
          children: String(index + 1).padStart(2, '0')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h3", {
            children: faq.question
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
            children: faq.answer
          })]
        })]
      }, faq.question))
    })]
  });
}

/***/ },

/***/ 22497
/*!*********************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeComparison.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeCompareSection: () => (/* binding */ UpgradeCompareSection)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 55645);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function ComparisonValue({
  included,
  children,
  emphasized = false
}) {
  const Icon = included ? lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"] : lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
    className: `cartlane-upgrade-comparison-value ${included ? 'is-included' : 'is-excluded'} ${emphasized ? 'is-emphasized' : ''}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Icon, {
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
      children: children
    })]
  });
}
function UpgradeCompareSection({
  action,
  context,
  isPro = false,
  isProInstalled = false,
  proPrice
}) {
  const freePlanLabel = isPro || isProInstalled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Included foundation', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Current plan · $0', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
    className: "cartlane-upgrade-section",
    "aria-labelledby": "cartlane-upgrade-compare-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeSectionHeader, {
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Free vs Pro', 'cartlane'),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Keep Free lean. Add Pro where revenue work gets deeper.', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('A shorter comparison focused on the workflows that change after activation.', 'cartlane'),
      id: "cartlane-upgrade-compare-title"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-upgrade-compare",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "cartlane-upgrade-compare__plans",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("article", {
          className: "cartlane-upgrade-plan",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
            className: "cartlane-upgrade-plan__header",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
              children: freePlanLabel
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane Free', 'cartlane')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("ul", {
            children: _config_js__WEBPACK_IMPORTED_MODULE_3__.COMPARISON_ROWS.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("li", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
                children: row.capability
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(ComparisonValue, {
                included: row.freeIncluded,
                children: row.free
              })]
            }, row.capability))
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("article", {
          className: "cartlane-upgrade-plan is-pro",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
            className: "cartlane-upgrade-plan__header",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
              children: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Active on this site', 'cartlane') : `${proPrice} · ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('one-time', 'cartlane')}`
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane Pro', 'cartlane')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("ul", {
            children: _config_js__WEBPACK_IMPORTED_MODULE_3__.COMPARISON_ROWS.map(row => {
              const focused = row.capability === context.comparisonCapability;
              return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("li", {
                className: focused ? 'is-context' : undefined,
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
                  children: [row.capability, focused ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("small", {
                    children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Current focus', 'cartlane')
                  }) : null]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(ComparisonValue, {
                  emphasized: true,
                  included: row.proIncluded,
                  children: row.pro
                })]
              }, row.capability);
            })
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("footer", {
        className: "cartlane-upgrade-compare__footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
            children: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane Pro is ready for this workflow.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Upgrade without rebuilding your setup.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
            children: isPro ? context.description : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Your current CartLane configuration remains available after Pro activation.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeLinkButton, {
          compact: true,
          action: action,
          children: action.label
        })]
      })]
    })]
  });
}

/***/ },

/***/ 22022
/*!***************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeHero.jsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeHeroSection: () => (/* binding */ UpgradeHeroSection)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 26005);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 19663);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function PlanState({
  isPro,
  isProInstalled
}) {
  if (isPro) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-upgrade-plan-state is-active",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Pro is active', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Premium workflows are available on this site.', 'cartlane')
        })]
      })]
    });
  }
  if (isProInstalled) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-upgrade-plan-state is-installed",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Pro is installed', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Activate the license to unlock premium workflows.', 'cartlane')
        })]
      })]
    });
  }
  return null;
}
function UpgradeHeroSection({
  action,
  context,
  isPro = false,
  isProInstalled = false,
  proPrice
}) {
  const priceLabel = isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Active on this site', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('one-time license', 'cartlane');
  const buttonLabel = action?.label || context.actionLabel;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: "cartlane-upgrade-hero",
    "aria-labelledby": "cartlane-upgrade-hero-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-upgrade-hero__content",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("p", {
        className: "cartlane-upgrade-hero__eyebrow",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: context.sourceLabel
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h1", {
        className: "cartlane-upgrade-hero__title",
        id: "cartlane-upgrade-hero-title",
        children: context.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        className: "cartlane-upgrade-hero__copy",
        children: context.description
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(PlanState, {
        isPro: isPro,
        isProInstalled: isProInstalled
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "cartlane-upgrade-hero__actions",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_6__.UpgradeLinkButton, {
          action: action,
          children: buttonLabel
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
        className: "cartlane-upgrade-hero__proof",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Upgrade assurances', 'cartlane'),
        children: _config_js__WEBPACK_IMPORTED_MODULE_5__.HERO_PROOF.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            children: item
          })]
        }, item))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("aside", {
      className: "cartlane-upgrade-price-card",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Pro pricing summary', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-upgrade-price-card__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
            children: isProInstalled ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Installed extension', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Single-site license', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Pro', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Active', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Pro', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-upgrade-price-card__price",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Ready', 'cartlane') : proPrice
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: priceLabel
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
        className: "cartlane-upgrade-price-card__features",
        children: _config_js__WEBPACK_IMPORTED_MODULE_5__.PRICE_ITEMS.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            children: item
          })]
        }, item))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_6__.UpgradeLinkButton, {
        className: "cartlane-upgrade-price-card__button",
        compact: true,
        action: action,
        children: buttonLabel
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        className: "cartlane-upgrade-price-card__note",
        children: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Return to the requested workspace and continue with Pro enabled.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Free remains installed and your current setup stays available.', 'cartlane')
      })]
    })]
  });
}

/***/ },

/***/ 50141
/*!*******************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeOutcomes.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeOutcomesSection: () => (/* binding */ UpgradeOutcomesSection)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function OutcomeItem({
  index,
  outcome,
  total
}) {
  const Icon = outcome.Icon;
  const step = String(index + 1).padStart(2, '0');
  const isLast = index === total - 1;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("li", {
    className: "cartlane-upgrade-outcome",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-upgrade-outcome__node",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-upgrade-outcome__step",
        children: step
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-upgrade-outcome__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Icon, {})
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-upgrade-outcome__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "cartlane-upgrade-outcome__label",
        children: outcome.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h3", {
        children: outcome.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        children: outcome.description
      })]
    }), !isLast ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      className: "cartlane-upgrade-outcome__connector",
      "aria-hidden": "true"
    }) : null]
  });
}
function UpgradeOutcomesSection() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("section", {
    className: "cartlane-upgrade-section cartlane-upgrade-outcomes-section",
    "aria-labelledby": "cartlane-upgrade-outcomes-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_2__.UpgradeSectionHeader, {
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('What Pro unlocks', 'cartlane'),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Four focused workflows. One connected system.', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Pro expands CartLane where advanced revenue strategy needs more control, testing, automation, and reporting.', 'cartlane'),
      id: "cartlane-upgrade-outcomes-title",
      compact: true
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("ol", {
      className: "cartlane-upgrade-outcomes",
      children: _config_js__WEBPACK_IMPORTED_MODULE_1__.OUTCOMES.map((outcome, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(OutcomeItem, {
        index: index,
        outcome: outcome,
        total: _config_js__WEBPACK_IMPORTED_MODULE_1__.OUTCOMES.length
      }, outcome.id))
    })]
  });
}

/***/ },

/***/ 90292
/*!*********************************************************!*\
  !*** ./src/js/components/upgrade/UpgradePrimitives.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeLinkButton: () => (/* binding */ UpgradeLinkButton),
/* harmony export */   UpgradeSectionHeader: () => (/* binding */ UpgradeSectionHeader)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 25279);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function UpgradeLinkButton({
  children,
  className = '',
  action,
  compact = false
}) {
  const accessibleLabel = action?.ariaLabel && action.ariaLabel !== children ? action.ariaLabel : undefined;
  const sharedProps = {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.buttonVariants)({
      variant: 'primary',
      size: compact ? 'md' : 'lg'
    }), 'cartlane-upgrade-link-button', className),
    'aria-label': accessibleLabel,
    title: accessibleLabel
  };
  const content = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      children: children
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
      "aria-hidden": "true"
    })]
  });
  if (action?.to) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Link, {
      ...sharedProps,
      to: action.to,
      children: content
    });
  }
  const openInNewTab = action?.openInNewTab !== false;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
    ...sharedProps,
    href: action?.href || '#',
    rel: openInNewTab ? 'noopener noreferrer' : undefined,
    target: openInNewTab ? '_blank' : undefined,
    children: content
  });
}
function UpgradeSectionHeader({
  eyebrow,
  title,
  description,
  id,
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-upgrade-section-header', compact && 'is-compact'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      className: "cartlane-upgrade-eyebrow",
      children: eyebrow
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
      className: "cartlane-upgrade-section-title",
      id: id,
      children: title
    }), description ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      className: "cartlane-upgrade-section-description",
      children: description
    }) : null]
  });
}

/***/ },

/***/ 6559
/*!*******************************************************!*\
  !*** ./src/js/components/upgrade/UpgradePurchase.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradePurchaseSection: () => (/* binding */ UpgradePurchaseSection)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 58945);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 8623);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 9294);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function UpgradePurchaseSection({
  codecanyonUrl,
  isPro = false,
  liveSiteUrl
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
    className: "cartlane-upgrade-purchase",
    "aria-labelledby": "cartlane-upgrade-purchase-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "cartlane-upgrade-purchase__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {})
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-upgrade-purchase__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        className: "cartlane-upgrade-eyebrow",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Buy and download', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h2", {
        id: "cartlane-upgrade-purchase-title",
        children: isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Pro is active on this store.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Get CartLane Pro from the source you prefer.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Use the live site for product details or CodeCanyon for marketplace purchase and downloads.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("ul", {
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Purchase steps', 'cartlane'),
        children: _config_js__WEBPACK_IMPORTED_MODULE_5__.PURCHASE_STEPS.map(step => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            children: step
          })]
        }, step))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-upgrade-purchase__action",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("a", {
        className: "cartlane-upgrade-purchase__button is-primary cartlane-type-button cartlane-focus-ring",
        href: liveSiteUrl,
        rel: "noopener noreferrer",
        target: "_blank",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Live site', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("a", {
        className: "cartlane-upgrade-purchase__button is-secondary cartlane-type-button cartlane-focus-ring",
        href: codecanyonUrl,
        rel: "noopener noreferrer",
        target: "_blank",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CodeCanyon', 'cartlane')
        })]
      })]
    })]
  });
}

/***/ },

/***/ 94874
/*!*******************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeSections.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeBeforeFaqSection: () => (/* reexport safe */ _UpgradeAssuranceFaq_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeBeforeFaqSection),
/* harmony export */   UpgradeCompareSection: () => (/* reexport safe */ _UpgradeComparison_jsx__WEBPACK_IMPORTED_MODULE_2__.UpgradeCompareSection),
/* harmony export */   UpgradeHeroSection: () => (/* reexport safe */ _UpgradeHero_jsx__WEBPACK_IMPORTED_MODULE_0__.UpgradeHeroSection),
/* harmony export */   UpgradeOutcomesSection: () => (/* reexport safe */ _UpgradeOutcomes_jsx__WEBPACK_IMPORTED_MODULE_1__.UpgradeOutcomesSection),
/* harmony export */   UpgradePurchaseSection: () => (/* reexport safe */ _UpgradePurchase_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradePurchaseSection)
/* harmony export */ });
/* harmony import */ var _UpgradeHero_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./UpgradeHero.jsx */ 22022);
/* harmony import */ var _UpgradeOutcomes_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./UpgradeOutcomes.jsx */ 50141);
/* harmony import */ var _UpgradeComparison_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UpgradeComparison.jsx */ 22497);
/* harmony import */ var _UpgradeAssuranceFaq_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./UpgradeAssuranceFaq.jsx */ 11875);
/* harmony import */ var _UpgradePurchase_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./UpgradePurchase.jsx */ 6559);






/***/ },

/***/ 40582
/*!*********************************************!*\
  !*** ./src/js/components/upgrade/config.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   COMPARISON_ROWS: () => (/* binding */ COMPARISON_ROWS),
/* harmony export */   FAQS: () => (/* binding */ FAQS),
/* harmony export */   HERO_PROOF: () => (/* binding */ HERO_PROOF),
/* harmony export */   OUTCOMES: () => (/* binding */ OUTCOMES),
/* harmony export */   PRICE_ITEMS: () => (/* binding */ PRICE_ITEMS),
/* harmony export */   PURCHASE_STEPS: () => (/* binding */ PURCHASE_STEPS)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 50168);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 9548);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 59798);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 72408);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);


const HERO_PROOF = [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Settings stay safe', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Choose only what you need', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Light storefront loading', 'cartlane')];
const PRICE_ITEMS = [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('All CartLane Pro workflows', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Existing configuration preserved', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Updates and support per license terms', 'cartlane')];
const OUTCOMES = [{
  id: 'build',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Build', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Funnels and post-purchase offers', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Build connected post-purchase paths without replacing WooCommerce checkout.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
}, {
  id: 'test',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Test', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Controlled A/B experiments', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Compare offers, copy, pricing, and layouts with cleaner winner visibility.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"]
}, {
  id: 'recover',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recover', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Automated cart recovery', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Run sequenced follow-ups for shoppers who leave before checkout completes.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"]
}, {
  id: 'measure',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Measure', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Extended revenue analytics', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Track which offers, workflows, and campaigns contribute revenue.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"]
}];
const COMPARISON_ROWS = [{
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Side cart and checkout', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Order bumps', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Starter campaign', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Unlimited', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Post-purchase funnels', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Not included', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  freeIncluded: false,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Smart offers and pricing', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Not included', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  freeIncluded: false,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('A/B testing', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Not included', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  freeIncluded: false,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Cart recovery automation', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Essential', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Advanced campaigns', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Analytics history and export', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Bounded preview', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Complete history', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Customer and event intelligence', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Latest activity', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Complete workspace', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Payment integrations', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Read-only overview', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Protected setup', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Updates and support', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Free updates', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('License terms', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}];
const FAQS = [{
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Will my existing settings remain?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Yes. CartLane Pro extends your current setup, so side cart, checkout, offers, and recovery settings remain available after activation.', 'cartlane')
}, {
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Is this a recurring subscription?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('No. This page presents a one-time, single-site license. Update and support terms follow the purchase page.', 'cartlane')
}, {
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Where do I buy and download Pro?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Use the CodeCanyon purchase link, then download CartLane Pro from your Envato account and activate it on this store.', 'cartlane')
}, {
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('What happens if Pro is deactivated?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Free keeps running and shared data stays stored. Pro-only workflows pause until the license is active again.', 'cartlane')
}];
const PURCHASE_STEPS = [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Buy the one-time license', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Download CartLane Pro', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Activate it on this store', 'cartlane')];

/***/ },

/***/ 31810
/*!************************************!*\
  !*** ./src/css/routes/upgrade.css ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);