"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[900],{

/***/ 83239
/*!*****************************************************!*\
  !*** ./src/js/components/UI/PreviewDeviceFrame.jsx ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PreviewDeviceFrame: () => (/* binding */ PreviewDeviceFrame)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function PreviewDeviceFrame({
  ariaLabel,
  baseLabel,
  children,
  className,
  label = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Live preview', 'cartlane')
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("aside", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-preview-device-frame', className),
    "aria-label": ariaLabel,
    children: [label && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-preview-device-frame__label cartlane-type-label",
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-preview-device-frame__device",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        className: "cartlane-preview-device-frame__notch",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        className: "cartlane-preview-device-frame__screen",
        children: children
      })]
    }), baseLabel && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-preview-device-frame__base cartlane-type-label",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        "aria-hidden": "true"
      }), baseLabel]
    })]
  });
}

/***/ },

/***/ 54347
/*!*********************************************************************!*\
  !*** ./src/js/components/store-experience/StoreExperienceShell.jsx ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StoreExperienceLoading: () => (/* binding */ StoreExperienceLoading),
/* harmony export */   StoreExperienceShell: () => (/* binding */ StoreExperienceShell)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 20647);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 51750);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 39239);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _css_components_store_experience_shell_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../css/components/store-experience-shell.css */ 98399);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





const VIEWPORT_OPTIONS = [{
  value: 'desktop',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Desktop', 'cartlane')
}, {
  value: 'tablet',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Tablet', 'cartlane')
}, {
  value: 'mobile',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Mobile', 'cartlane')
}];
const VIEWPORT_ICONS = {
  desktop: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
  tablet: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
  mobile: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"]
};
function StoreExperienceShell({
  ariaLabel,
  children,
  onPreviewStateChange,
  onPreviewViewportChange,
  preview,
  previewState = 'default',
  previewStateOptions = [],
  previewTitle = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Live storefront', 'cartlane'),
  previewViewport = 'desktop',
  status,
  tabs,
  title
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: "cartlane-store-experience",
    "aria-label": ariaLabel,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("header", {
      className: "cartlane-store-experience__hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h1", {
        className: "cartlane-store-experience__title cartlane-type-heading-lg",
        children: title
      }), status ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "cartlane-store-experience__status",
        children: status
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
      className: "cartlane-store-experience__grid",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("aside", {
        className: "cartlane-store-experience__inspector",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Store experience controls', 'cartlane'),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
          className: "cartlane-store-experience__tabs",
          children: tabs
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
          className: "cartlane-store-experience__inspector-body",
          children: children
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
        className: "cartlane-store-experience__canvas",
        "aria-label": previewTitle,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("header", {
          className: "cartlane-store-experience__canvas-toolbar",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h2", {
            className: "cartlane-store-experience__canvas-title cartlane-type-heading-sm",
            children: previewTitle
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
            className: "cartlane-store-experience__canvas-tools",
            children: [previewStateOptions.length > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
              className: "cartlane-store-experience__state-select",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Select, {
                "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Preview state', 'cartlane'),
                value: previewState,
                onChange: onPreviewStateChange,
                options: previewStateOptions
              })
            }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ViewportControl, {
              value: previewViewport,
              onChange: onPreviewViewportChange
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
          className: `cartlane-store-experience__canvas-surface is-${previewViewport}`,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
            className: "cartlane-store-experience__canvas-stage",
            children: preview
          })
        })]
      })]
    })]
  });
}
function ViewportControl({
  value,
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
    className: "cartlane-store-experience__viewport-control",
    role: "group",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Preview viewport', 'cartlane'),
    children: VIEWPORT_OPTIONS.map(option => {
      const Icon = VIEWPORT_ICONS[option.value];
      const active = value === option.value;
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("button", {
        type: "button",
        className: active ? 'is-active' : undefined,
        "aria-label": option.label,
        "aria-pressed": active,
        onClick: () => onChange?.(option.value),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(Icon, {
          className: "h-4 w-4",
          "aria-hidden": "true"
        })
      }, option.value);
    })
  });
}
function StoreExperienceLoading({
  title
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: "cartlane-store-experience",
    "aria-busy": "true",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Loading store experience editor', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("header", {
      className: "cartlane-store-experience__hero",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h1", {
        className: "cartlane-store-experience__title cartlane-type-heading-lg",
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
        className: "cartlane-store-experience-skeleton__status motion-reduce:animate-none"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
      className: "cartlane-store-experience__grid",
      "aria-hidden": "true",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("aside", {
        className: "cartlane-store-experience__inspector",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
          className: "cartlane-store-experience-skeleton__tabs motion-reduce:animate-none"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-store-experience-skeleton__panel",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
            className: "cartlane-store-experience-skeleton__panel-header",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
                className: "cartlane-store-experience-skeleton__heading motion-reduce:animate-none"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
                className: "cartlane-store-experience-skeleton__description motion-reduce:animate-none"
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
            className: "cartlane-store-experience-skeleton__panel-body",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
              className: "cartlane-store-experience-skeleton__control motion-reduce:animate-none"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
              className: "cartlane-store-experience-skeleton__pair",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
                className: "cartlane-store-experience-skeleton__option motion-reduce:animate-none"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
                className: "cartlane-store-experience-skeleton__option motion-reduce:animate-none"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
              className: "cartlane-store-experience-skeleton__control is-short motion-reduce:animate-none"
            })]
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
        className: "cartlane-store-experience__canvas",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          className: "cartlane-store-experience-skeleton__canvas-toolbar",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
            className: "cartlane-store-experience-skeleton__canvas-title motion-reduce:animate-none"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
            className: "cartlane-store-experience-skeleton__canvas-actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
              className: "cartlane-store-experience-skeleton__state motion-reduce:animate-none"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
              className: "cartlane-store-experience-skeleton__viewport motion-reduce:animate-none"
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
          className: "cartlane-store-experience__canvas-surface is-desktop",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
            className: "cartlane-store-experience-skeleton__browser",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
              className: "cartlane-store-experience-skeleton__browser-top motion-reduce:animate-none"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Skeleton, {
              className: "cartlane-store-experience-skeleton__browser-body motion-reduce:animate-none"
            })]
          })
        })]
      })]
    })]
  });
}

/***/ },

/***/ 66000
/*!***********************************************************************!*\
  !*** ./src/js/components/store-experience/StoreInspectorControls.jsx ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StoreChoiceGroup: () => (/* binding */ StoreChoiceGroup),
/* harmony export */   StoreControlGroup: () => (/* binding */ StoreControlGroup),
/* harmony export */   StoreInspectorPanel: () => (/* binding */ StoreInspectorPanel),
/* harmony export */   StoreMultiChoiceGroup: () => (/* binding */ StoreMultiChoiceGroup),
/* harmony export */   StoreSettingRow: () => (/* binding */ StoreSettingRow),
/* harmony export */   StoreSwitch: () => (/* binding */ StoreSwitch),
/* harmony export */   StoreUnitField: () => (/* binding */ StoreUnitField),
/* harmony export */   selectedOptionDescription: () => (/* binding */ selectedOptionDescription)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function StoreInspectorPanel({
  title,
  description,
  badge,
  badgeClassName,
  children,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("section", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-inspector-panel', className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("header", {
      className: "cartlane-store-inspector-panel__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("h2", {
          className: "cartlane-store-inspector-panel__title cartlane-type-heading-sm",
          children: title
        }), description ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("p", {
          className: "cartlane-store-inspector-panel__description cartlane-type-meta-xs",
          children: description
        }) : null]
      }), badge ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-inspector-panel__badge cartlane-type-label', badgeClassName),
        children: badge
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-store-inspector-panel__body",
      children: children
    })]
  });
}
function StoreSettingRow({
  icon: Icon,
  label,
  description,
  control,
  children,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-setting-row', children && 'has-children', className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "cartlane-store-setting-row__main",
      children: [Icon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-store-setting-row__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Icon, {
          className: "h-4 w-4"
        })
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
        className: "cartlane-store-setting-row__copy",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-store-setting-row__label cartlane-type-button",
          children: label
        }), description ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-store-setting-row__description cartlane-type-meta-xs",
          children: description
        }) : null]
      })]
    }), control ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-store-setting-row__control",
      children: control
    }) : null, children ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-store-setting-row__children",
      children: children
    }) : null]
  });
}
function StoreControlGroup({
  label,
  helper,
  icon: Icon,
  children,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-control-group', className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "cartlane-store-control-group__header",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
        className: "cartlane-store-control-group__label cartlane-type-label",
        children: [Icon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Icon, {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }) : null, label]
      })
    }), children, helper ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("p", {
      className: "cartlane-store-control-group__helper cartlane-type-meta-xs",
      children: helper
    }) : null]
  });
}
function StoreChoiceGroup({
  ariaLabel,
  value,
  onChange,
  options,
  columns = 'auto',
  compact = false,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-choice-group', columns === 2 && 'is-two', columns === 3 && 'is-three', compact && 'is-compact', className),
    role: "group",
    "aria-label": ariaLabel,
    children: options.map(option => {
      const Icon = option.icon;
      const active = value === option.value;
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("button", {
        type: "button",
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-choice', active && 'is-active'),
        "aria-pressed": active,
        onClick: () => onChange(option.value),
        children: [Icon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-store-choice__icon",
          "aria-hidden": "true",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Icon, {
            className: "h-3.5 w-3.5"
          })
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-store-choice__label cartlane-type-button",
          children: option.label
        }), active ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
          className: "cartlane-store-choice__check h-3.5 w-3.5",
          "aria-hidden": "true"
        }) : null]
      }, option.value);
    })
  });
}
function StoreMultiChoiceGroup({
  ariaLabel,
  values = [],
  onChange,
  options,
  columns = 2
}) {
  const selected = Array.isArray(values) ? values : [];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-multi-choice-group', columns === 2 && 'is-two'),
    role: "group",
    "aria-label": ariaLabel,
    children: options.map(option => {
      const Icon = option.icon;
      const active = selected.includes(option.value);
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("button", {
        type: "button",
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-multi-choice', active && 'is-active'),
        "aria-pressed": active,
        onClick: () => onChange(option.value, !active),
        children: [Icon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Icon, {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          children: option.label
        }), active ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
          className: "h-3.5 w-3.5",
          "aria-hidden": "true"
        }) : null]
      }, option.value);
    })
  });
}
function StoreSwitch({
  checked,
  onChange,
  ariaLabel
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("label", {
    className: "cartlane-store-switch",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("input", {
      className: "sr-only",
      type: "checkbox",
      checked: checked,
      "aria-label": ariaLabel,
      onChange: event => onChange(event.target.checked)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-store-switch__track', checked && 'is-checked'),
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {})
    })]
  });
}
function StoreUnitField({
  ariaLabel,
  value,
  onChange,
  prefix,
  suffix,
  min,
  max,
  placeholder,
  type = 'number'
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: "cartlane-store-unit-field",
    children: [prefix ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "cartlane-store-unit-field__addon cartlane-type-code",
      children: prefix
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("input", {
      "aria-label": ariaLabel,
      className: "cartlane-store-unit-field__input cartlane-type-body",
      type: type,
      value: value,
      min: min,
      max: max,
      placeholder: placeholder,
      onChange: event => onChange(event.target.value)
    }), suffix ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
      className: "cartlane-store-unit-field__addon cartlane-type-code",
      children: suffix
    }) : null]
  });
}
function selectedOptionDescription(options, value) {
  return options.find(option => option.value === value)?.description || '';
}

/***/ },

/***/ 98399
/*!*******************************************************!*\
  !*** ./src/css/components/store-experience-shell.css ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);