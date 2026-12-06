"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[396],{

/***/ 85244
/*!****************************************!*\
  !*** ./src/js/components/Settings.jsx ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _settings_SettingsPage_jsx__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _settings_SettingsPage_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./settings/SettingsPage.jsx */ 67451);


/***/ },

/***/ 26512
/*!***********************************************************!*\
  !*** ./src/js/components/settings/SettingsNavigation.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsNavigation: () => (/* binding */ SettingsNavigation)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _settingsConfig_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./settingsConfig.js */ 81748);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function moveTabFocus(event, index, onSectionChange) {
  const keyOffset = {
    ArrowDown: 1,
    ArrowRight: 1,
    ArrowUp: -1,
    ArrowLeft: -1
  };
  if (!(event.key in keyOffset) && event.key !== 'Home' && event.key !== 'End') return;
  event.preventDefault();
  let nextIndex = index;
  if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = _settingsConfig_js__WEBPACK_IMPORTED_MODULE_3__.SETTINGS_SECTIONS.length - 1;
  } else {
    nextIndex = (index + keyOffset[event.key] + _settingsConfig_js__WEBPACK_IMPORTED_MODULE_3__.SETTINGS_SECTIONS.length) % _settingsConfig_js__WEBPACK_IMPORTED_MODULE_3__.SETTINGS_SECTIONS.length;
  }
  const nextSection = _settingsConfig_js__WEBPACK_IMPORTED_MODULE_3__.SETTINGS_SECTIONS[nextIndex];
  onSectionChange(nextSection.id);
  window.requestAnimationFrame(() => {
    document.getElementById(`cartlane-settings-tab-${nextSection.id}`)?.focus();
  });
}
function SettingsNavigation({
  activeSection,
  moduleCount,
  onSectionChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("aside", {
    className: "cartlane-settings-navigation",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("nav", {
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Settings sections', 'cartlane'),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "cartlane-settings-navigation__list",
        role: "tablist",
        "aria-orientation": "vertical",
        children: _settingsConfig_js__WEBPACK_IMPORTED_MODULE_3__.SETTINGS_SECTIONS.map((section, index) => {
          const isActive = activeSection === section.id;
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("button", {
            id: `cartlane-settings-tab-${section.id}`,
            type: "button",
            role: "tab",
            "aria-selected": isActive,
            "aria-controls": `cartlane-settings-panel-${section.id}`,
            tabIndex: isActive ? 0 : -1,
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-settings-navigation__item', isActive && 'is-active'),
            onClick: () => onSectionChange(section.id),
            onKeyDown: event => moveTabFocus(event, index, onSectionChange),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
              className: "cartlane-settings-navigation__icon",
              "aria-hidden": "true",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Icon, {
                name: section.icon,
                size: 16
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
              className: "cartlane-settings-navigation__copy",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
                children: section.label
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
                children: section.description
              })]
            }), section.id === 'modules' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
              className: "cartlane-settings-navigation__count",
              children: [moduleCount, "/2"]
            }) : null]
          }, section.id);
        })
      })
    })
  });
}

/***/ },

/***/ 67451
/*!*****************************************************!*\
  !*** ./src/js/components/settings/SettingsPage.jsx ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SettingsPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _SettingsNavigation_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./SettingsNavigation.jsx */ 26512);
/* harmony import */ var _SettingsPanels_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./SettingsPanels.jsx */ 42911);
/* harmony import */ var _settingsConfig_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./settingsConfig.js */ 81748);
/* harmony import */ var _hooks_useSettings_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./hooks/useSettings.js */ 99006);
/* harmony import */ var _css_routes_settings_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../css/routes/settings.css */ 64219);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);










function SettingsStatus({
  hasChanges,
  loadError,
  saveError,
  saving
}) {
  let icon = null;
  let label = null;
  let state = null;
  if (loadError) {
    icon = 'x';
    label = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Settings unavailable', 'cartlane');
    state = 'danger';
  } else if (saveError) {
    icon = 'x';
    label = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Save failed', 'cartlane');
    state = 'danger';
  } else if (saving) {
    icon = 'settings';
    label = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Saving changes', 'cartlane');
    state = 'progress';
  } else if (hasChanges) {
    icon = 'info';
    label = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Pending changes', 'cartlane');
    state = 'warning';
  }
  if (!label) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-settings-status', `is-${state}`),
    role: "status",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      className: "cartlane-settings-status__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: icon,
        size: 13
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      children: label
    })]
  });
}
function OverviewItem({
  icon,
  label,
  value,
  tone = 'neutral'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-settings-overview__item', `is-${tone}`),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      className: "cartlane-settings-overview__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: icon,
        size: 15
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("small", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        children: value
      })]
    })]
  });
}
function SettingsLoading() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
    className: "cartlane-settings-page",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-settings-loading",
      role: "status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Spinner, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Loading settings…', 'cartlane')
      })]
    })
  });
}
function SettingsPage() {
  const [activeSection, setActiveSection] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_settingsConfig_js__WEBPACK_IMPORTED_MODULE_6__.DEFAULT_SETTINGS_SECTION);
  const controller = (0,_hooks_useSettings_js__WEBPACK_IMPORTED_MODULE_7__.useSettings)();
  if (controller.isLoading || !controller.settings) {
    if (controller.loadError) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
        className: "cartlane-settings-page",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageHeader, {
          title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Settings', 'cartlane'),
          description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Appearance, modules, data, and support controls.', 'cartlane'),
          action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SettingsStatus, {
            loadError: controller.loadError
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Alert, {
          type: "error",
          className: "cartlane-settings-load-error",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('CartLane settings could not be loaded.', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
              children: controller.loadError.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Try again or refresh the WordPress admin page.', 'cartlane')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
            variant: "secondary",
            size: "sm",
            onClick: () => controller.retry(),
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Try again', 'cartlane')
          })]
        })]
      });
    }
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SettingsLoading, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageShell, {
    className: "cartlane-settings-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageHeader, {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Settings', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Manage CartLane appearance, core modules, connected workflows, and plugin lifecycle behavior.', 'cartlane'),
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(SettingsStatus, {
        hasChanges: controller.hasChanges,
        loadError: controller.loadError,
        saveError: controller.saveError,
        saving: controller.saving
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
      className: "cartlane-settings-overview",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Current configuration', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(OverviewItem, {
        icon: "star",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Appearance', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: 1: admin color preset label, 2: admin font preset label. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%1$s · %2$s', 'cartlane'), controller.activePreset.label, controller.activeFontPreset.label),
        tone: "brand"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(OverviewItem, {
        icon: "bolt",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Active modules', 'cartlane'),
        value: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: %s is the number of enabled core modules out of two. */
        (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('%s of 2 enabled', 'cartlane'), controller.moduleCount)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(OverviewItem, {
        icon: "cart",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('WooCommerce', 'cartlane'),
        value: controller.woocommerceConnected ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Connected', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Unavailable', 'cartlane'),
        tone: controller.woocommerceConnected ? 'success' : 'warning'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(OverviewItem, {
        icon: "document",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Uninstall policy', 'cartlane'),
        value: controller.keepData ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Retain data', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Clean removal', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-settings-workspace",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_SettingsNavigation_jsx__WEBPACK_IMPORTED_MODULE_4__.SettingsNavigation, {
        activeSection: activeSection,
        moduleCount: controller.moduleCount,
        onSectionChange: setActiveSection
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_SettingsPanels_jsx__WEBPACK_IMPORTED_MODULE_5__.SettingsPanels, {
        activeFontPreset: controller.activeFontPreset,
        activePreset: controller.activePreset,
        activeSection: activeSection,
        config: controller.config,
        appearanceChanged: controller.appearanceChanged,
        keepData: controller.keepData,
        setSetting: controller.setSetting,
        settings: controller.settings,
        woocommerceConnected: controller.woocommerceConnected
      })]
    }), controller.saveError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Alert, {
      type: "error",
      className: "cartlane-settings-save-error",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Settings were not saved.', 'cartlane')
      }), ' ', /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        children: controller.saveError.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Review the connection and try again.', 'cartlane')
      })]
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-settings-savebar', controller.hasChanges && 'is-visible'),
      role: "status",
      "aria-live": "polite",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-settings-savebar__message",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
          className: "cartlane-settings-savebar__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
            name: "info",
            size: 16
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
          className: "cartlane-settings-savebar__copy",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Unsaved settings', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Save to keep this configuration across future admin sessions.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        className: "cartlane-settings-savebar__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
          variant: "secondary",
          size: "sm",
          onClick: controller.discardChanges,
          className: "cartlane-settings-savebar__discard",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Discard', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Button, {
          size: "sm",
          onClick: controller.saveCurrentPage,
          disabled: !controller.hasChanges || controller.saving,
          loading: controller.saving,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
            name: "check",
            size: 14
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
            children: controller.saving ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Saving…', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Save changes', 'cartlane')
          })]
        })]
      })]
    })]
  });
}

/***/ },

/***/ 42911
/*!*******************************************************!*\
  !*** ./src/js/components/settings/SettingsPanels.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsPanels: () => (/* binding */ SettingsPanels)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/adminTheme.js */ 92286);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _settingsConfig_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./settingsConfig.js */ 81748);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function PanelHeader({
  icon,
  title,
  badge
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.CardHeader, {
    className: "cartlane-settings-panel__header",
    divider: true,
    headingLevel: "h2",
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
      name: icon,
      size: 17
    }),
    title: title,
    action: badge ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-panel__badge",
      children: badge
    }) : null
  });
}
function PresetPreview({
  fontPreset,
  preset
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: "cartlane-settings-preview cartlane-admin-theme cartlane-ac-token-scope",
    "data-cartlane-preset": preset.value,
    "data-cartlane-font-preset": fontPreset.value,
    role: "img",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: admin color preset label, 2: admin font preset label. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s color with %2$s typography interface preview', 'cartlane'), preset.label, fontPreset.label),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-preview__sidebar",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-settings-preview__brand"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-settings-preview__nav is-active"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-settings-preview__nav"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-settings-preview__nav"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "cartlane-settings-preview__nav is-short"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-preview__canvas",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-settings-preview__topbar",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          className: "cartlane-settings-preview__crumb"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          className: "cartlane-settings-preview__sync"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-settings-preview__pagehead",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-settings-preview__heading",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
            children: fontPreset.headingSample
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            children: fontPreset.bodySample
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-settings-preview__periods",
          "aria-hidden": "true",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "is-active"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {})]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-settings-preview__metrics",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
          className: "is-featured has-type",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("i", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Revenue', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("b", {
            children: fontPreset.dataSample
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("i", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("b", {})]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("i", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("b", {})]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("i", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("b", {})]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-settings-preview__chart",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-settings-preview__chart-head",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {})]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-settings-preview__chart-plot",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "bar-1"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "bar-2"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "bar-3"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "bar-4"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "bar-5"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("svg", {
            viewBox: "0 0 280 90",
            preserveAspectRatio: "none",
            focusable: "false",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("path", {
              className: "cartlane-settings-preview__chart-fill",
              d: "M0 76 L48 62 L92 66 L138 40 L182 51 L228 20 L280 30 L280 90 L0 90 Z"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("path", {
              className: "cartlane-settings-preview__chart-line",
              d: "M0 76 L48 62 L92 66 L138 40 L182 51 L228 20 L280 30"
            })]
          })]
        })]
      })]
    })]
  });
}
function PresetOption({
  preset,
  selected,
  onSelect
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
    type: "button",
    role: "radio",
    "aria-checked": selected,
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-settings-preset-option cartlane-admin-theme cartlane-ac-token-scope', selected && 'is-selected'),
    "data-cartlane-preset": preset.value,
    onClick: onSelect,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-preset-option__indicator",
      "aria-hidden": "true",
      children: selected ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "check",
        size: 12
      }) : null
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      className: "cartlane-settings-preset-option__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
        children: preset.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        children: preset.description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      className: "cartlane-settings-preset-option__swatches",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "is-primary"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "is-medium"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        className: "is-soft"
      })]
    })]
  });
}
function FontPresetOption({
  preset,
  selected,
  onSelect
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
    type: "button",
    role: "radio",
    "aria-checked": selected,
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-settings-font-option cartlane-admin-theme cartlane-ac-token-scope', selected && 'is-selected'),
    "data-cartlane-font-preset": preset.value,
    onClick: onSelect,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-font-option__indicator",
      "aria-hidden": "true",
      children: selected ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "check",
        size: 12
      }) : null
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      className: "cartlane-settings-font-option__sample",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
        children: "Aa"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("b", {
        children: "12,480"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      className: "cartlane-settings-font-option__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
        children: preset.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        children: preset.description
      })]
    })]
  });
}
function ModuleRow({
  checked,
  description,
  icon,
  label,
  onChange,
  to
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("article", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-settings-module-row', checked && 'is-enabled'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-module-row__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: icon,
        size: 18
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-module-row__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-settings-module-row__title",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
          children: label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-settings-state', checked ? 'is-success' : 'is-neutral'),
          children: checked ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Enabled', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Disabled', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-module-row__actions",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        to: to,
        className: "cartlane-settings-text-link",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Open editor', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Switch, {
        checked: checked,
        onCheckedChange: onChange,
        "aria-label": label
      })]
    })]
  });
}
function ServiceCard({
  description,
  icon,
  label,
  status,
  to
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
    className: "cartlane-settings-service-card",
    to: to,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-service-card__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: icon,
        size: 18
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      className: "cartlane-settings-service-card__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-service-card__status",
      children: status
    })]
  });
}
function DataPolicyOption({
  checked,
  description,
  icon,
  label,
  onSelect,
  tone = 'neutral'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("button", {
    type: "button",
    role: "radio",
    "aria-checked": checked,
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-settings-data-option', checked && 'is-selected', `is-${tone}`),
    onClick: onSelect,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-data-option__radio",
      "aria-hidden": "true",
      children: checked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {}) : null
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-data-option__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: icon,
        size: 18
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("small", {
        children: description
      })]
    })]
  });
}
function ResourceLink({
  description,
  href,
  icon,
  label
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("a", {
    className: "cartlane-settings-resource-link",
    href: href,
    target: "_blank",
    rel: "noreferrer",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-resource-link__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: icon,
        size: 18
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("small", {
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "cartlane-settings-resource-link__action",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Open', 'cartlane')
    })]
  });
}
function AppearancePanel({
  activeFontPreset,
  activePreset,
  appearanceChanged,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(PanelHeader, {
      icon: "star",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Admin appearance', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-appearance-layout",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-settings-appearance-controls",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
          className: "cartlane-settings-control-group",
          "aria-labelledby": "cartlane-settings-color-title",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("header", {
            className: "cartlane-settings-control-group__header",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
                id: "cartlane-settings-color-title",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Color preset', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Changes accents, active states, charts, and focus rings while keeping neutral surfaces fixed.', 'cartlane')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
              children: activePreset.label
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
            className: "cartlane-settings-preset-list",
            role: "radiogroup",
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Admin color preset', 'cartlane'),
            children: _lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_2__.ADMIN_COLOR_PRESETS.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(PresetOption, {
              preset: preset,
              selected: preset.value === activePreset.value,
              onSelect: () => setSetting('cartlane_admin_color_preset', preset.value)
            }, preset.value))
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
          className: "cartlane-settings-control-group",
          "aria-labelledby": "cartlane-settings-font-title",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("header", {
            className: "cartlane-settings-control-group__header",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
                id: "cartlane-settings-font-title",
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Typography preset', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
                children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Changes heading, interface, and data font families without affecting spacing or color.', 'cartlane')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
              children: activeFontPreset.label
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
            className: "cartlane-settings-font-list",
            role: "radiogroup",
            "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Admin typography preset', 'cartlane'),
            children: _lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_2__.ADMIN_FONT_PRESETS.map(preset => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(FontPresetOption, {
              preset: preset,
              selected: preset.value === activeFontPreset.value,
              onSelect: () => setSetting('cartlane_admin_font_preset', preset.value)
            }, preset.value))
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "cartlane-settings-preview-wrap",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-settings-preview-wrap__header",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Interface preview', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: admin color preset label, 2: admin font preset label. */
              (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s · %2$s', 'cartlane'), activePreset.label, activeFontPreset.label)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-settings-state', appearanceChanged ? 'is-warning' : 'is-success'),
            children: appearanceChanged ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Previewing changes', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Current appearance', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(PresetPreview, {
          fontPreset: activeFontPreset,
          preset: activePreset
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
          className: "cartlane-settings-preview-note",
          children: appearanceChanged ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('This appearance is active for the current admin session. Save changes to keep it for future visits.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Choose another color or typography preset to preview it instantly without changing the saved configuration.', 'cartlane')
        })]
      })]
    })]
  });
}
function ModulesPanel({
  settings,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(PanelHeader, {
      icon: "bolt",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Global modules', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-module-list",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ModuleRow, {
        icon: "cart",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('AJAX Side Cart', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Show the slide-out cart drawer across configured store pages.', 'cartlane'),
        checked: settings.cartlane_side_cart_enabled === 'yes',
        onChange: value => setSetting('cartlane_side_cart_enabled', value ? 'yes' : 'no'),
        to: "/side-cart"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ModuleRow, {
        icon: "checkout",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Checkout Optimization', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Run the configured trust, urgency, layout, and checkout-flow improvements.', 'cartlane'),
        checked: settings.cartlane_checkout_optimized === 'yes',
        onChange: value => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no'),
        to: "/checkout"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-inline-note",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "info",
          size: 15
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Disabling a module pauses its storefront output. Your design and behavior settings remain saved.', 'cartlane')
      })]
    })]
  });
}
function ServicesPanel() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(PanelHeader, {
      icon: "checkout",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Services and readiness', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-service-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ServiceCard, {
        icon: "checkout",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Payment integrations', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Review Stripe, PayPal, WooCommerce gateways, and connection readiness.', 'cartlane'),
        status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Review status', 'cartlane'),
        to: "/integrations"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ServiceCard, {
        icon: "analytics",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Automation health', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Inspect recorded events, processing health, and recovery delivery signals.', 'cartlane'),
        status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Open analytics', 'cartlane'),
        to: "/analytics"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-service-callout",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "lock",
          size: 18
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Credentials stay outside this screen', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Sensitive provider configuration and readiness checks are managed from Integrations with the existing permission and encryption flow.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        to: "/integrations",
        className: "cartlane-settings-text-link",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Manage integrations', 'cartlane')
      })]
    })]
  });
}
function DataPanel({
  keepData,
  setSetting
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(PanelHeader, {
      icon: "document",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Data and cleanup', 'cartlane'),
      badge: keepData ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Retain data', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Clean removal', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-data-options",
      role: "radiogroup",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Plugin uninstall data policy', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DataPolicyOption, {
        checked: keepData,
        icon: "document",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Keep CartLane data', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Preserve plugin tables and saved options so configuration can be restored after reinstalling.', 'cartlane'),
        onSelect: () => setSetting('cartlane_keep_data_on_uninstall', 'yes')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DataPolicyOption, {
        checked: !keepData,
        icon: "x",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Remove CartLane data', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Delete CartLane-owned tables and options when the plugin is uninstalled.', 'cartlane'),
        onSelect: () => setSetting('cartlane_keep_data_on_uninstall', 'no'),
        tone: "danger"
      })]
    }), !keepData ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-warning",
      role: "note",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
          name: "info",
          size: 17
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Clean removal is selected', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('This setting only takes effect during plugin uninstall. Deactivation alone does not remove saved data.', 'cartlane')
        })]
      })]
    }) : null]
  });
}
function SupportPanel({
  activeFontPreset,
  activePreset,
  config,
  woocommerceConnected
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(PanelHeader, {
      icon: "support",
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Support and system', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-settings-support-grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ResourceLink, {
        href: "https://cartlane.tophive.dev/docs/",
        icon: "document",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Documentation', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Setup guides and module walkthroughs.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ResourceLink, {
        href: "https://wordpress.org/support/plugin/cartlane/",
        icon: "support",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('WordPress.org support', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Community support for CartLane Free.', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ResourceLink, {
        href: "https://cartlane.tophive.dev/docs/#support",
        icon: "star",
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('CartLane Pro support', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Commercial support and product assistance.', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
      className: "cartlane-settings-system-card",
      "aria-labelledby": "cartlane-settings-system-title",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("header", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
            name: "settings",
            size: 17
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
            id: "cartlane-settings-system-title",
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('System snapshot', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Use these details when reporting an environment-specific issue.', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("dl", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dt", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('CartLane version', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dd", {
            children: config.version ? `v${config.version}` : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Installed', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dt", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('WooCommerce', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dd", {
            children: woocommerceConnected ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Connected', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Unavailable', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dt", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Accent preset', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dd", {
            children: activePreset.label
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dt", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Typography preset', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("dd", {
            children: activeFontPreset.label
          })]
        })]
      })]
    })]
  });
}
function SettingsPanels({
  activeFontPreset,
  activePreset,
  activeSection,
  config,
  appearanceChanged,
  keepData,
  setSetting,
  settings,
  woocommerceConnected
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
    className: "cartlane-settings-panels",
    children: _settingsConfig_js__WEBPACK_IMPORTED_MODULE_5__.SETTINGS_SECTIONS.map(section => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
      id: `cartlane-settings-panel-${section.id}`,
      role: "tabpanel",
      "aria-labelledby": `cartlane-settings-tab-${section.id}`,
      hidden: activeSection !== section.id,
      tabIndex: 0,
      className: "cartlane-settings-panel",
      children: [section.id === 'appearance' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(AppearancePanel, {
        activeFontPreset: activeFontPreset,
        activePreset: activePreset,
        appearanceChanged: appearanceChanged,
        setSetting: setSetting
      }) : null, section.id === 'modules' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ModulesPanel, {
        settings: settings,
        setSetting: setSetting
      }) : null, section.id === 'services' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ServicesPanel, {}) : null, section.id === 'data' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DataPanel, {
        keepData: keepData,
        setSetting: setSetting
      }) : null, section.id === 'support' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(SupportPanel, {
        activeFontPreset: activeFontPreset,
        activePreset: activePreset,
        config: config,
        woocommerceConnected: woocommerceConnected
      }) : null]
    }, section.id))
  });
}

/***/ },

/***/ 99006
/*!*********************************************************!*\
  !*** ./src/js/components/settings/hooks/useSettings.js ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useSettings: () => (/* binding */ useSettings)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var _app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../app/adminActions.jsx */ 64768);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../api/index.js */ 60107);
/* harmony import */ var _lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../lib/adminTheme.js */ 92286);





function getAdminConfig() {
  return window.cartlaneAdmin || {};
}
function getAdminThemeRoots() {
  const roots = [document.getElementById('cartlane-admin-app'), document.querySelector('.cartlane-admin-shell')].filter(Boolean);
  if (roots.length > 0) {
    return [...new Set(roots)];
  }
  const fallback = document.querySelector('.cartlane-admin-theme');
  return fallback ? [fallback] : [];
}
function applyAdminAppearance(colorPreset, fontPreset) {
  const normalizedColorPreset = (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminColorPreset)(colorPreset);
  const normalizedFontPreset = (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminFontPreset)(fontPreset);
  document.documentElement.dataset.cartlaneFontPreset = normalizedFontPreset;
  getAdminThemeRoots().forEach(themeRoot => {
    themeRoot.dataset.cartlanePreset = normalizedColorPreset;
    themeRoot.dataset.cartlaneFontPreset = normalizedFontPreset;
  });
}
function useSettings() {
  const {
    registerSaveHandler,
    setDirtyState
  } = (0,_app_adminActions_jsx__WEBPACK_IMPORTED_MODULE_4__.useAdminPageActions)();
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [settings, setSettings] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [original, setOriginal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const config = getAdminConfig();
  const persistedColorPresetRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)((0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminColorPreset)(config.adminColorPreset));
  const persistedFontPresetRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)((0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminFontPreset)(config.adminFontPreset));
  const settingsQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['settings'],
    queryFn: _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.getSettings,
    staleTime: 30_000,
    gcTime: 5 * 60_000
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!settingsQuery.data) return;
    const nextSettings = settingsQuery.data;
    persistedColorPresetRef.current = (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminColorPreset)(nextSettings.cartlane_admin_color_preset);
    persistedFontPresetRef.current = (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminFontPreset)(nextSettings.cartlane_admin_font_preset);
    setSettings(nextSettings);
    setOriginal(JSON.stringify(nextSettings));
  }, [settingsQuery.data]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!settings) return;
    applyAdminAppearance(settings.cartlane_admin_color_preset, settings.cartlane_admin_font_preset);
  }, [settings]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => () => {
    applyAdminAppearance(persistedColorPresetRef.current, persistedFontPresetRef.current);
  }, []);
  const saveMutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.saveSettings,
    onSuccess(_response, savedSettings) {
      persistedColorPresetRef.current = (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminColorPreset)(savedSettings.cartlane_admin_color_preset);
      persistedFontPresetRef.current = (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminFontPreset)(savedSettings.cartlane_admin_font_preset);
      setSettings(savedSettings);
      setOriginal(JSON.stringify(savedSettings));
      queryClient.invalidateQueries({
        queryKey: ['settings']
      });
    }
  });
  const setSetting = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((key, value) => {
    setSettings(current => ({
      ...current,
      [key]: value
    }));
  }, []);
  const hasChanges = Boolean(settings && JSON.stringify(settings) !== original);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setDirtyState(hasChanges);
    return () => setDirtyState(false);
  }, [hasChanges, setDirtyState]);
  const saveCurrentPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async () => {
    if (!hasChanges || !settings) return;
    await saveMutation.mutateAsync(settings);
  }, [hasChanges, saveMutation, settings]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!hasChanges) return undefined;
    return registerSaveHandler(saveCurrentPage);
  }, [hasChanges, registerSaveHandler, saveCurrentPage]);
  const discardChanges = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (!settingsQuery.data) return;
    setSettings(settingsQuery.data);
    setOriginal(JSON.stringify(settingsQuery.data));
    saveMutation.reset();
  }, [saveMutation, settingsQuery.data]);
  const activePreset = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.getAdminColorPreset)(settings?.cartlane_admin_color_preset), [settings?.cartlane_admin_color_preset]);
  const activeFontPreset = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.getAdminFontPreset)(settings?.cartlane_admin_font_preset), [settings?.cartlane_admin_font_preset]);
  const persistedColorPreset = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminColorPreset)(settingsQuery.data?.cartlane_admin_color_preset ?? persistedColorPresetRef.current), [settingsQuery.data?.cartlane_admin_color_preset]);
  const persistedFontPreset = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminFontPreset)(settingsQuery.data?.cartlane_admin_font_preset ?? persistedFontPresetRef.current), [settingsQuery.data?.cartlane_admin_font_preset]);
  const presetChanged = Boolean(settings && (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminColorPreset)(settings.cartlane_admin_color_preset) !== persistedColorPreset);
  const fontPresetChanged = Boolean(settings && (0,_lib_adminTheme_js__WEBPACK_IMPORTED_MODULE_6__.normalizeAdminFontPreset)(settings.cartlane_admin_font_preset) !== persistedFontPreset);
  const moduleCount = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => [settings?.cartlane_side_cart_enabled === 'yes', settings?.cartlane_checkout_optimized === 'yes'].filter(Boolean).length, [settings?.cartlane_checkout_optimized, settings?.cartlane_side_cart_enabled]);
  const woocommerceConnected = Boolean(config.woocommerce?.active ?? config.wc?.active ?? config.wc?.version);
  return {
    activeFontPreset,
    activePreset,
    appearanceChanged: presetChanged || fontPresetChanged,
    config,
    discardChanges,
    fontPresetChanged,
    hasChanges,
    isLoading: settingsQuery.isLoading,
    keepData: settings?.cartlane_keep_data_on_uninstall === 'yes',
    loadError: settingsQuery.error,
    moduleCount,
    presetChanged,
    retry: settingsQuery.refetch,
    saveCurrentPage,
    saveError: saveMutation.error,
    saving: saveMutation.isPending,
    setSetting,
    settings,
    woocommerceConnected
  };
}

/***/ },

/***/ 81748
/*!******************************************************!*\
  !*** ./src/js/components/settings/settingsConfig.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_SETTINGS_SECTION: () => (/* binding */ DEFAULT_SETTINGS_SECTION),
/* harmony export */   SETTINGS_SECTIONS: () => (/* binding */ SETTINGS_SECTIONS),
/* harmony export */   isSettingsSection: () => (/* binding */ isSettingsSection)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

const SETTINGS_SECTIONS = [{
  id: 'appearance',
  icon: 'star',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Appearance', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Admin color and interface preview', 'cartlane')
}, {
  id: 'modules',
  icon: 'bolt',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Modules', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Core store experiences', 'cartlane')
}, {
  id: 'services',
  icon: 'checkout',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Connected services', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Payments and automation readiness', 'cartlane')
}, {
  id: 'data',
  icon: 'document',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Data and cleanup', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Uninstall and retention policy', 'cartlane')
}, {
  id: 'support',
  icon: 'support',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Support and system', 'cartlane'),
  description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Guides and environment details', 'cartlane')
}];
const DEFAULT_SETTINGS_SECTION = SETTINGS_SECTIONS[0].id;
function isSettingsSection(value) {
  return SETTINGS_SECTIONS.some(section => section.id === value);
}

/***/ },

/***/ 64219
/*!*************************************!*\
  !*** ./src/css/routes/settings.css ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);