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
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);
/* harmony import */ var _upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./upgrade/UpgradeSections.jsx */ 94874);
/* harmony import */ var _css_routes_upgrade_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../css/routes/upgrade.css */ 31810);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function UpgradePage() {
  const cfg = window.cartlaneAdmin || {};
  const upgradeUrl = cfg.upgradeUrl || 'https://cartlane.tophivetheme.com/';
  const proPrice = cfg.proPrice || '$59';
  const [activeFeature, setActiveFeature] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('funnels');
  const [openFaq, setOpenFaq] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const proPriceLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: %s is the CartLane Pro price label. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%s one-time license', 'cartlane'), proPrice);
  const handleExploreFeatures = () => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('cartlane-upgrade-features')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-upgrade-page",
      "data-cl-page": "upgrade",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeHeroSection, {
        onExploreFeatures: handleExploreFeatures,
        proPrice: proPrice,
        upgradeUrl: upgradeUrl
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeStickyCta, {
        proPrice: proPrice,
        proPriceLabel: proPriceLabel,
        upgradeUrl: upgradeUrl
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeOutcomesSection, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeFeatureSection, {
        activeFeature: activeFeature,
        setActiveFeature: setActiveFeature
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeCompareSection, {
        proPrice: proPrice,
        upgradeUrl: upgradeUrl
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_upgrade_UpgradeSections_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeBeforeFaqSection, {
        openFaq: openFaq,
        setOpenFaq: setOpenFaq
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 16749);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function UpgradeBeforeFaqSection({
  openFaq,
  setOpenFaq
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
    className: "cartlane-upgrade-section",
    "aria-labelledby": "cartlane-upgrade-before-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_5__.UpgradeSectionHeader, {
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Before upgrading', 'cartlane'),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Your setup stays under control.', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Pro extends the current CartLane installation instead of replacing the workflows you already configured.', 'cartlane'),
      id: "cartlane-upgrade-before-title"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-upgrade-assurance-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("aside", {
        className: "cartlane-upgrade-assurance-card",
        "aria-labelledby": "cartlane-upgrade-assurance-title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
          className: "cartlane-upgrade-assurance-card__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {})
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
          className: "cartlane-upgrade-assurance-card__eyebrow",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Safe upgrade path', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
          id: "cartlane-upgrade-assurance-title",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Activate Pro without disrupting CartLane Free.', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Install the Pro extension, activate the license, and unlock advanced workflows while preserving the current configuration.', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("ul", {
          children: _config_js__WEBPACK_IMPORTED_MODULE_4__.ASSURANCES.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("li", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
              children: item
            })]
          }, item))
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "cartlane-upgrade-faq-list",
        children: _config_js__WEBPACK_IMPORTED_MODULE_4__.FAQS.map((faq, index) => {
          const isOpen = openFaq === index;
          const triggerId = `cartlane-upgrade-faq-trigger-${index}`;
          const panelId = `cartlane-upgrade-faq-panel-${index}`;
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("article", {
            className: `cartlane-upgrade-faq ${isOpen ? 'is-open' : ''}`,
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
                type: "button",
                id: triggerId,
                "aria-expanded": isOpen,
                "aria-controls": panelId,
                onClick: () => setOpenFaq(isOpen ? -1 : index),
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
                  className: "cartlane-upgrade-faq__number",
                  children: String(index + 1).padStart(2, '0')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
                  children: faq.question
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
                  "aria-hidden": "true"
                })]
              })
            }), isOpen && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
              className: "cartlane-upgrade-faq__panel",
              id: panelId,
              role: "region",
              "aria-labelledby": triggerId,
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
                children: faq.answer
              })
            })]
          }, faq.question);
        })
      })]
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
  proPrice,
  upgradeUrl
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
    className: "cartlane-upgrade-section",
    "aria-labelledby": "cartlane-upgrade-compare-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeSectionHeader, {
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Free vs Pro', 'cartlane'),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Compare the workflows that matter.', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Keep the essential cart experience free. Upgrade when you need advanced funnels, testing, automation, and reporting.', 'cartlane'),
      id: "cartlane-upgrade-compare-title"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-upgrade-comparison-card",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "cartlane-upgrade-comparison-scroll",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("table", {
          className: "cartlane-upgrade-comparison-table",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("thead", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tr", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
                scope: "col",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Capability', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("th", {
                scope: "col",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane Free', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("small", {
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Current plan · $0', 'cartlane')
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("th", {
                className: "is-pro",
                scope: "col",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane Pro', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("small", {
                  children: [proPrice, " \xB7 ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('one-time', 'cartlane')]
                })]
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("tbody", {
            children: _config_js__WEBPACK_IMPORTED_MODULE_3__.COMPARISON_ROWS.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tr", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
                scope: "row",
                children: row.capability
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(ComparisonValue, {
                  included: row.freeIncluded,
                  children: row.free
                })
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
                className: "is-pro",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(ComparisonValue, {
                  emphasized: true,
                  included: row.proIncluded,
                  children: row.pro
                })
              })]
            }, row.capability))
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("footer", {
        className: "cartlane-upgrade-comparison-footer",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Upgrade without rebuilding your setup.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Your current CartLane configuration remains available after Pro activation.', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeLinkButton, {
          compact: true,
          upgradeUrl: upgradeUrl,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Upgrade to Pro', 'cartlane')
        })]
      })]
    })]
  });
}

/***/ },

/***/ 64173
/*!**************************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeFeatureShowcase.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeFeatureSection: () => (/* binding */ UpgradeFeatureSection)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var _UpgradeFeatureVisuals_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UpgradeFeatureVisuals.jsx */ 59827);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function FeaturePanel({
  feature
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: "cartlane-upgrade-feature-panel",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-upgrade-feature-panel__content",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-upgrade-feature-panel__badge",
        children: feature.badge
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
        children: feature.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        children: feature.description
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "cartlane-upgrade-feature-meta",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Feature highlights', 'cartlane'),
        children: feature.meta.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          children: item
        }, item))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("ul", {
        className: "cartlane-upgrade-feature-points",
        children: feature.points.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {})
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            children: item
          })]
        }, item))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UpgradeFeatureVisuals_jsx__WEBPACK_IMPORTED_MODULE_5__.UpgradeFeatureVisual, {
      feature: feature
    })]
  });
}
function UpgradeFeatureSection({
  activeFeature,
  setActiveFeature
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("section", {
    className: "cartlane-upgrade-section",
    id: "cartlane-upgrade-features",
    "aria-labelledby": "cartlane-upgrade-features-title",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-upgrade-feature-shell",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeSectionHeader, {
        eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Pro capabilities', 'cartlane'),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('See how Pro works.', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Explore the advanced workflows CartLane Pro adds through focused, realistic product previews.', 'cartlane'),
        id: "cartlane-upgrade-features-title"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.UITabs, {
        value: activeFeature,
        onValueChange: setActiveFeature,
        activationMode: "automatic",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.UITabsList, {
          className: "cartlane-upgrade-feature-tabs",
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Pro capability previews', 'cartlane'),
          children: _config_js__WEBPACK_IMPORTED_MODULE_3__.FEATURE_KEYS.map(key => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.UITabsTrigger, {
            className: "cartlane-upgrade-feature-tab",
            value: key,
            children: _config_js__WEBPACK_IMPORTED_MODULE_3__.FEATURES[key].label
          }, key))
        }), _config_js__WEBPACK_IMPORTED_MODULE_3__.FEATURE_KEYS.map(key => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.UITabsContent, {
          className: "cartlane-upgrade-feature-content",
          value: key,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(FeaturePanel, {
            feature: _config_js__WEBPACK_IMPORTED_MODULE_3__.FEATURES[key]
          })
        }, key))]
      })]
    })
  });
}

/***/ },

/***/ 59827
/*!*************************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeFeatureVisuals.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeFeatureVisual: () => (/* binding */ UpgradeFeatureVisual)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ 74848);


function PreviewCard({
  eyebrow,
  title,
  copy,
  tone = 'brand'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
    className: `cartlane-upgrade-preview-card is-${tone}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      children: eyebrow
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("strong", {
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("small", {
      children: copy
    })]
  });
}
function FunnelPreview() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
    className: "cartlane-upgrade-preview-flow",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
      className: "cartlane-upgrade-preview-flow__column",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PreviewCard, {
        eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Primary offer', 'cartlane'),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Premium warranty', 'cartlane'),
        copy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Shown after checkout', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
        className: "cartlane-upgrade-preview-connector",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PreviewCard, {
        eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Accepted path', 'cartlane'),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Care bundle', 'cartlane'),
        copy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Add a second relevant offer', 'cartlane'),
        tone: "success"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
      className: "cartlane-upgrade-preview-flow__column",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PreviewCard, {
        eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Declined path', 'cartlane'),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Lite protection', 'cartlane'),
        copy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('A lower-friction fallback', 'cartlane'),
        tone: "warning"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
        className: "cartlane-upgrade-preview-connector",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PreviewCard, {
        eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Complete', 'cartlane'),
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order updated', 'cartlane'),
        copy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Keep WooCommerce connected', 'cartlane'),
        tone: "success"
      })]
    })]
  });
}
function TestingPreview() {
  const variants = [{
    name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Variant A', 'cartlane'),
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Baseline offer', 'cartlane'),
    score: '6.4%',
    bars: ['is-42', 'is-54', 'is-48', 'is-60']
  }, {
    name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Variant B', 'cartlane'),
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Focused offer', 'cartlane'),
    score: '8.9%',
    bars: ['is-52', 'is-68', 'is-74', 'is-86'],
    active: true
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
    className: "cartlane-upgrade-preview-variants",
    children: variants.map(variant => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("article", {
      className: `cartlane-upgrade-preview-variant ${variant.active ? 'is-active' : ''}`,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
          children: variant.name
        }), variant.active && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("em", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Leading', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("strong", {
        children: variant.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("p", {
        children: [variant.score, " ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('acceptance', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
        className: "cartlane-upgrade-preview-bars",
        "aria-hidden": "true",
        children: variant.bars.map(height => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("i", {
          className: height
        }, `${variant.name}-${height}`))
      })]
    }, variant.name))
  });
}
function RecoveryPreview() {
  const steps = [{
    index: '01',
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Reminder', 'cartlane'),
    copy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('After checkout abandonment', 'cartlane'),
    tag: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Email', 'cartlane')
  }, {
    index: '02',
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Value check', 'cartlane'),
    copy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Prioritize higher-value carts', 'cartlane'),
    tag: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Rule', 'cartlane')
  }, {
    index: '03',
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Final follow-up', 'cartlane'),
    copy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Return shoppers to the saved cart', 'cartlane'),
    tag: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Restore', 'cartlane')
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
    className: "cartlane-upgrade-preview-sequence",
    children: steps.map(step => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("article", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
        children: step.index
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("strong", {
          children: step.title
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("small", {
          children: step.copy
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("em", {
        children: step.tag
      })]
    }, step.index))
  });
}
function AnalyticsPreview() {
  const metrics = [{
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Funnels', 'cartlane'),
    value: '$12.4k'
  }, {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Recovery', 'cartlane'),
    value: '$7.9k'
  }, {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Tests won', 'cartlane'),
    value: '6'
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
    className: "cartlane-upgrade-preview-analytics",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
      className: "cartlane-upgrade-preview-metrics",
      children: metrics.map(metric => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("article", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
          children: metric.label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("strong", {
          children: metric.value
        })]
      }, metric.label))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
      className: "cartlane-upgrade-preview-chart",
      "aria-hidden": "true",
      children: ['is-38', 'is-52', 'is-46', 'is-66', 'is-78', 'is-90'].map(height => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("i", {
        className: height
      }, height))
    })]
  });
}
function UpgradeFeatureVisual({
  feature
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
    className: "cartlane-upgrade-feature-visual",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Illustrative product preview', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
      className: "cartlane-upgrade-feature-visual__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
          children: feature.visualTitle
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("small", {
          children: feature.path
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("em", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Illustrative preview', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
      className: "cartlane-upgrade-feature-visual__canvas",
      children: [feature.visual === 'funnel' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(FunnelPreview, {}), feature.visual === 'testing' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(TestingPreview, {}), feature.visual === 'recovery' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(RecoveryPreview, {}), feature.visual === 'analytics' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(AnalyticsPreview, {})]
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
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 22819);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config.js */ 40582);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function UpgradeHeroSection({
  onExploreFeatures,
  proPrice,
  upgradeUrl
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
    className: "cartlane-upgrade-hero",
    "aria-labelledby": "cartlane-upgrade-hero-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-upgrade-hero__content",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("p", {
        className: "cartlane-upgrade-hero__eyebrow",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('CartLane Pro', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h1", {
        className: "cartlane-upgrade-hero__title",
        id: "cartlane-upgrade-hero-title",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Unlock the complete revenue workflow.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        className: "cartlane-upgrade-hero__copy",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Build post-purchase funnels, test offers, recover abandoned carts, and understand what converts without replacing your current CartLane setup.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-upgrade-hero__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_5__.UpgradeLinkButton, {
          upgradeUrl: upgradeUrl,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Upgrade to CartLane Pro', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.UIButton, {
          variant: "secondary",
          size: "lg",
          onClick: onExploreFeatures,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Explore Pro features', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("ul", {
        className: "cartlane-upgrade-hero__proof",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Upgrade assurances', 'cartlane'),
        children: _config_js__WEBPACK_IMPORTED_MODULE_4__.HERO_PROOF.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            children: item
          })]
        }, item))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("aside", {
      className: "cartlane-upgrade-price-card",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('CartLane Pro pricing summary', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-upgrade-price-card__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Single-site license', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h2", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('CartLane Pro', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Pro', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-upgrade-price-card__price",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
          children: proPrice
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('one-time license', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("ul", {
        className: "cartlane-upgrade-price-card__features",
        children: _config_js__WEBPACK_IMPORTED_MODULE_4__.PRICE_ITEMS.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            children: item
          })]
        }, item))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_5__.UpgradeLinkButton, {
        className: "cartlane-upgrade-price-card__button",
        compact: true,
        upgradeUrl: upgradeUrl,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Upgrade now', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        className: "cartlane-upgrade-price-card__note",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('CartLane Free remains installed and your current setup stays available.', 'cartlane')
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
  outcome
}) {
  const Icon = outcome.Icon;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("article", {
    className: "cartlane-upgrade-outcome",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-upgrade-outcome__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Icon, {})
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "cartlane-upgrade-outcome__label",
        children: outcome.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h3", {
        children: outcome.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        children: outcome.description
      })]
    })]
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
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-upgrade-outcomes",
      children: _config_js__WEBPACK_IMPORTED_MODULE_1__.OUTCOMES.map(outcome => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(OutcomeItem, {
        outcome: outcome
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
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function UpgradeLinkButton({
  children,
  className = '',
  upgradeUrl,
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("a", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)((0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.buttonVariants)({
      variant: 'primary',
      size: compact ? 'md' : 'lg'
    }), 'cartlane-upgrade-link-button', className),
    href: upgradeUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
      children: children
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
      "aria-hidden": "true"
    })]
  });
}
function UpgradeSectionHeader({
  eyebrow,
  title,
  description,
  id,
  compact = false
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("header", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-upgrade-section-header', compact && 'is-compact'),
    children: [eyebrow && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "cartlane-upgrade-eyebrow",
      children: eyebrow
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
      className: "cartlane-upgrade-section-title",
      id: id,
      children: title
    }), description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "cartlane-upgrade-section-description",
      children: description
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
/* harmony export */   UpgradeBeforeFaqSection: () => (/* reexport safe */ _UpgradeAssuranceFaq_jsx__WEBPACK_IMPORTED_MODULE_4__.UpgradeBeforeFaqSection),
/* harmony export */   UpgradeCompareSection: () => (/* reexport safe */ _UpgradeComparison_jsx__WEBPACK_IMPORTED_MODULE_3__.UpgradeCompareSection),
/* harmony export */   UpgradeFeatureSection: () => (/* reexport safe */ _UpgradeFeatureShowcase_jsx__WEBPACK_IMPORTED_MODULE_2__.UpgradeFeatureSection),
/* harmony export */   UpgradeHeroSection: () => (/* reexport safe */ _UpgradeHero_jsx__WEBPACK_IMPORTED_MODULE_0__.UpgradeHeroSection),
/* harmony export */   UpgradeOutcomesSection: () => (/* reexport safe */ _UpgradeOutcomes_jsx__WEBPACK_IMPORTED_MODULE_1__.UpgradeOutcomesSection),
/* harmony export */   UpgradeStickyCta: () => (/* reexport safe */ _UpgradeStickyCta_jsx__WEBPACK_IMPORTED_MODULE_5__.UpgradeStickyCta)
/* harmony export */ });
/* harmony import */ var _UpgradeHero_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./UpgradeHero.jsx */ 22022);
/* harmony import */ var _UpgradeOutcomes_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./UpgradeOutcomes.jsx */ 50141);
/* harmony import */ var _UpgradeFeatureShowcase_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UpgradeFeatureShowcase.jsx */ 64173);
/* harmony import */ var _UpgradeComparison_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./UpgradeComparison.jsx */ 22497);
/* harmony import */ var _UpgradeAssuranceFaq_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./UpgradeAssuranceFaq.jsx */ 11875);
/* harmony import */ var _UpgradeStickyCta_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UpgradeStickyCta.jsx */ 10665);







/***/ },

/***/ 10665
/*!********************************************************!*\
  !*** ./src/js/components/upgrade/UpgradeStickyCta.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UpgradeStickyCta: () => (/* binding */ UpgradeStickyCta)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UpgradePrimitives.jsx */ 90292);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function UpgradeStickyCta({
  proPrice,
  proPriceLabel,
  upgradeUrl
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("aside", {
    className: "cartlane-upgrade-sticky",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Upgrade call to action', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-upgrade-sticky__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {})
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-upgrade-sticky__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Unlock funnels, testing, recovery, and analytics.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Keep every current CartLane Free setting.', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "cartlane-upgrade-sticky__price",
      "aria-label": proPriceLabel,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
        children: proPrice
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('one-time', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UpgradePrimitives_jsx__WEBPACK_IMPORTED_MODULE_2__.UpgradeLinkButton, {
      className: "cartlane-upgrade-sticky__button",
      compact: true,
      upgradeUrl: upgradeUrl,
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Upgrade to Pro', 'cartlane')
    })]
  });
}

/***/ },

/***/ 40582
/*!*********************************************!*\
  !*** ./src/js/components/upgrade/config.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ASSURANCES: () => (/* binding */ ASSURANCES),
/* harmony export */   COMPARISON_ROWS: () => (/* binding */ COMPARISON_ROWS),
/* harmony export */   FAQS: () => (/* binding */ FAQS),
/* harmony export */   FEATURES: () => (/* binding */ FEATURES),
/* harmony export */   FEATURE_KEYS: () => (/* binding */ FEATURE_KEYS),
/* harmony export */   HERO_PROOF: () => (/* binding */ HERO_PROOF),
/* harmony export */   OUTCOMES: () => (/* binding */ OUTCOMES),
/* harmony export */   PRICE_ITEMS: () => (/* binding */ PRICE_ITEMS)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 50168);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 9548);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 59798);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 72408);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);


const HERO_PROOF = [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Existing settings stay intact', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Activate only the workflows you need', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Modular storefront loading', 'cartlane')];
const PRICE_ITEMS = [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('All CartLane Pro workflows', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Existing configuration preserved', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Updates and support per license terms', 'cartlane')];
const OUTCOMES = [{
  id: 'build',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Build', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Funnels and post-purchase offers', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Connect checkout, upsell, and downsell steps into focused revenue journeys.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
}, {
  id: 'test',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Test', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Controlled A/B experiments', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Compare offers, pricing, and layouts with clear performance signals.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"]
}, {
  id: 'recover',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recover', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Automated cart recovery', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Run sequenced follow-ups and bring high-intent shoppers back to checkout.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"]
}, {
  id: 'measure',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Measure', 'cartlane'),
  title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Extended revenue analytics', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Understand which offers, workflows, and campaigns create measurable value.', 'cartlane'),
  Icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"]
}];
const FEATURES = {
  funnels: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Funnels', 'cartlane'),
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Build post-purchase journeys visually.', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Connect accepted and declined offer paths, apply targeting rules, and keep the complete workflow inside CartLane.', 'cartlane'),
    badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Visual builder', 'cartlane'),
    visualTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Post-purchase funnel', 'cartlane'),
    path: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('cartlane / funnels / premium-warranty', 'cartlane'),
    meta: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Branching paths', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Targeting rules', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('One-click offers', 'cartlane')],
    points: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Sequence primary offers, accepted paths, and decline fallbacks.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Target journeys by product, order value, or customer context.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Keep the original WooCommerce order workflow connected.', 'cartlane')],
    visual: 'funnel'
  },
  testing: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('A/B Tests', 'cartlane'),
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Test offers with clear winner visibility.', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Compare offer layouts, messages, products, and pricing before making permanent campaign decisions.', 'cartlane'),
    badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Experiment view', 'cartlane'),
    visualTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Offer experiment', 'cartlane'),
    path: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('cartlane / tests / upsell-layout', 'cartlane'),
    meta: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Variant testing', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Conversion signals', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Winner rollout', 'cartlane')],
    points: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Split traffic between controlled offer variations.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Review acceptance and attributed revenue by variant.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Promote the stronger experience when the signal is clear.', 'cartlane')],
    visual: 'testing'
  },
  recovery: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery', 'cartlane'),
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recover carts with structured follow-up flows.', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Create sequenced recovery campaigns with timing, incentives, and customer-value rules from one workflow.', 'cartlane'),
    badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Automation flow', 'cartlane'),
    visualTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery sequence', 'cartlane'),
    path: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('cartlane / recovery / campaign-04', 'cartlane'),
    meta: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Multi-step sequence', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Value rules', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery attribution', 'cartlane')],
    points: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Send reminder, incentive, and final follow-up messages in sequence.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Prioritize recovery paths by cart value and customer context.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('See which step returns the shopper to checkout.', 'cartlane')],
    visual: 'recovery'
  },
  analytics: {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Analytics', 'cartlane'),
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('See where Pro contributes revenue.', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Review module-level performance, campaign trends, and the workflows that create measurable outcomes.', 'cartlane'),
    badge: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Revenue view', 'cartlane'),
    visualTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Revenue analytics', 'cartlane'),
    path: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('cartlane / analytics / revenue', 'cartlane'),
    meta: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Attribution', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Trend analysis', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Module breakdown', 'cartlane')],
    points: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Separate bump, funnel, upsell, and recovery contribution.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Identify the campaigns creating the strongest results.', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Use extended reporting ranges for better decisions.', 'cartlane')],
    visual: 'analytics'
  }
};
const FEATURE_KEYS = Object.keys(FEATURES);
const COMPARISON_ROWS = [{
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Side cart and checkout tools', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Active order bumps', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('1 campaign', 'cartlane'),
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
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('A/B testing', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Not included', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Included', 'cartlane'),
  freeIncluded: false,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recovery workflows', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Essential', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Advanced', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Analytics range', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Core', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Extended', 'cartlane'),
  freeIncluded: true,
  proIncluded: true
}, {
  capability: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Priority support', 'cartlane'),
  free: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Not included', 'cartlane'),
  pro: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Per license terms', 'cartlane'),
  freeIncluded: false,
  proIncluded: true
}];
const ASSURANCES = [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Current CartLane settings remain in place', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Free modules continue working', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Pro workflows unlock after activation', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Shared data is not removed by deactivation', 'cartlane')];
const FAQS = [{
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Will my existing settings remain?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Yes. CartLane Pro extends the Free plugin, so your current side cart, checkout, offer, and campaign configuration remains available after activation.', 'cartlane')
}, {
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Is this a recurring subscription?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('This page presents a one-time, single-site license. Final update and support terms follow the terms shown on the purchase page.', 'cartlane')
}, {
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('What happens if Pro is deactivated?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane Free continues working and shared data remains stored. Pro-only execution and editing pause until Pro is activated again.', 'cartlane')
}, {
  question: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Will upgrading slow down the storefront?', 'cartlane'),
  answer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('CartLane uses modular loading patterns so feature assets can be limited to the storefront surfaces where they are required.', 'cartlane')
}];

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