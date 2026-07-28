"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[629],{

/***/ 95453
/*!*************************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsDisclosure.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsDisclosure: () => (/* binding */ AnalyticsDisclosure),
/* harmony export */   unavailableLabel: () => (/* binding */ unavailableLabel)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 16749);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function AnalyticsDisclosure({
  title,
  description = '',
  badge = '',
  icon: Icon = null,
  children,
  defaultOpen = false,
  className = '',
  summaryLabel = ''
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("details", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-analytics-disclosure', className),
    open: defaultOpen || undefined,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("summary", {
      "aria-label": summaryLabel || title,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
        className: "cartlane-analytics-disclosure__identity",
        children: [Icon ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Icon, {
          className: "h-4 w-4",
          "aria-hidden": "true"
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("strong", {
            children: title
          }), description ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("small", {
            children: description
          }) : null]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
        className: "cartlane-analytics-disclosure__meta",
        children: [badge ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("em", {
          children: badge
        }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "cartlane-analytics-disclosure__content",
      children: children
    })]
  });
}
function unavailableLabel(value) {
  return value || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Not collected', 'cartlane');
}

/***/ },

/***/ 94318
/*!*************************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsEventTable.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ActivityRow: () => (/* binding */ ActivityRow),
/* harmony export */   RecentEventsPanel: () => (/* binding */ RecentEventsPanel),
/* harmony export */   RecentEventsTable: () => (/* binding */ RecentEventsTable)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 47720);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 25279);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _eventConfig_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./eventConfig.jsx */ 9740);
/* harmony import */ var _eventDetails_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./eventDetails.js */ 37718);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);









function RecentEventsPanel({
  events,
  loading,
  onSelectEvent
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
    className: "cartlane-analytics-card",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-analytics-card__header",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("h2", {
        className: "cartlane-type-heading-sm",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Recent analytics events", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_2__.Link, {
        to: "/analytics/events",
        className: "cartlane-analytics-view-all cartlane-type-button",
        children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("View all events", "cartlane"), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(RecentEventsTable, {
      events: events,
      loading: loading,
      onSelectEvent: onSelectEvent
    })]
  });
}
function RecentEventsTable({
  events,
  loading,
  onSelectEvent,
  selectedEventId = null
}) {
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-analytics-loading is-panel",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Spinner, {})
    });
  }
  if (!events.length) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-analytics-empty cartlane-type-body",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("No analytics events recorded yet.", "cartlane")
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
    className: "cartlane-analytics-table-wrap",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("table", {
      className: "cartlane-analytics-table",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("thead", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("th", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Event", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("th", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Order", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("th", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Revenue", "cartlane")
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("th", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Recorded", "cartlane")
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("tbody", {
        children: events.map(event => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("tr", {
          tabIndex: 0,
          onClick: () => onSelectEvent(event),
          onKeyDown: keyboardEvent => {
            if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
              keyboardEvent.preventDefault();
              onSelectEvent(event);
            }
          },
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-table__event-row', Number(selectedEventId) === Number(event.id) && 'is-selected'),
          "aria-label": (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.sprintfSafe)(/* translators: %s is the analytics event type label. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Open details for %s", "cartlane"), (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.eventLabel)(event.event_type)),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
              className: "cartlane-analytics-event-cell",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
                className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-event-chip', (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_6__.eventToneClass)(event.event_type), (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_6__.eventFamilyClass)(event.event_type)),
                children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.eventShortLabel)(event.event_type)
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
                className: "cartlane-analytics-event-cell__meta cartlane-type-meta-xs",
                children: (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_6__.getEventConfig)(event.event_type).source
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            className: "cartlane-type-number",
            children: event.order_id ? `#${event.order_id}` : '-'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            className: "cartlane-type-number",
            children: (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_7__.eventTableValue)(event)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatDate)(event.created_at)
          })]
        }, event.id))
      })]
    })
  });
}
function ActivityRow({
  event
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
    className: "cartlane-analytics-activity-row",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        className: "cartlane-type-button",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.eventShortLabel)(event.event_type)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("small", {
        className: "cartlane-type-meta-xs",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatDate)(event.created_at)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("em", {
      className: "cartlane-type-data-sm cartlane-type-number",
      children: (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_7__.eventTableValue)(event)
    })]
  });
}

/***/ },

/***/ 86969
/*!*********************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsEvents.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ActivityRow: () => (/* reexport safe */ _AnalyticsEventTable_jsx__WEBPACK_IMPORTED_MODULE_0__.ActivityRow),
/* harmony export */   EventDrawer: () => (/* reexport safe */ _EventIntelligenceDrawer_jsx__WEBPACK_IMPORTED_MODULE_1__.EventDrawer),
/* harmony export */   RecentEventsPanel: () => (/* reexport safe */ _AnalyticsEventTable_jsx__WEBPACK_IMPORTED_MODULE_0__.RecentEventsPanel),
/* harmony export */   RecentEventsTable: () => (/* reexport safe */ _AnalyticsEventTable_jsx__WEBPACK_IMPORTED_MODULE_0__.RecentEventsTable),
/* harmony export */   analyticsEventInternals: () => (/* binding */ analyticsEventInternals)
/* harmony export */ });
/* harmony import */ var _AnalyticsEventTable_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AnalyticsEventTable.jsx */ 94318);
/* harmony import */ var _EventIntelligenceDrawer_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EventIntelligenceDrawer.jsx */ 15008);
/* harmony import */ var _eventDetails_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./eventDetails.js */ 37718);



const analyticsEventInternals = {
  eventMetadata: _eventDetails_js__WEBPACK_IMPORTED_MODULE_2__.eventMetadata,
  eventReference: _eventDetails_js__WEBPACK_IMPORTED_MODULE_2__.eventReference,
  eventContextRows: _eventDetails_js__WEBPACK_IMPORTED_MODULE_2__.eventContextRows,
  eventMetadataRows: _eventDetails_js__WEBPACK_IMPORTED_MODULE_2__.eventMetadataRows,
  getRelatedRecord: _eventDetails_js__WEBPACK_IMPORTED_MODULE_2__.getRelatedRecord,
  TOP_LEVEL_KEYS: _eventDetails_js__WEBPACK_IMPORTED_MODULE_2__.TOP_LEVEL_KEYS
};

/***/ },

/***/ 4727
/*!******************************************************!*\
  !*** ./src/js/components/analytics/AnalyticsNav.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsNav: () => (/* binding */ AnalyticsNav)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function AnalyticsNav() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("nav", {
    className: "cartlane-analytics-nav",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Analytics sections", "cartlane"),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.NavLink, {
      end: true,
      to: "/analytics",
      className: ({
        isActive
      }) => (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-analytics-nav__link cartlane-type-button', isActive && 'is-active'),
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Overview", "cartlane")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.NavLink, {
      to: "/analytics/events",
      className: ({
        isActive
      }) => (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-analytics-nav__link cartlane-type-button', isActive && 'is-active'),
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)("Events", "cartlane")
    })]
  });
}

/***/ },

/***/ 59868
/*!***************************************************************!*\
  !*** ./src/js/components/analytics/EventExecutiveSummary.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EventExecutiveSummary: () => (/* binding */ EventExecutiveSummary)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 90049);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 3614);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function EventExecutiveSummary({
  context
}) {
  const journey = context?.journey?.summary || {};
  const customer = context?.customer || {};
  const items = [{
    key: 'journey',
    icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Journey', 'cartlane'),
    value: journeySummaryValue(journey),
    tone: journey.completed ? 'success' : 'neutral'
  }, {
    key: 'customer',
    icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Customer', 'cartlane'),
    value: customerSummaryValue(customer),
    tone: 'neutral'
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("dl", {
    className: "cartlane-analytics-executive-summary",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Event executive summary', 'cartlane'),
    children: items.map(({
      key,
      icon: Icon,
      label,
      value,
      tone
    }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_3__.cn)('cartlane-analytics-executive-summary__item', `is-${key}`, `is-${tone}`),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("dt", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Icon, {
          className: "h-4 w-4",
          "aria-hidden": "true"
        }), label]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("dd", {
        children: value
      })]
    }, key))
  });
}
function journeySummaryValue(journey) {
  if (!journey.available) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Unavailable', 'cartlane');
  if (journey.completed) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Completed', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('In progress', 'cartlane');
}
function customerSummaryValue(customer) {
  if (!customer.available) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Anonymous', 'cartlane');
  return customer.segment || customer.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_2__.__)('Known customer', 'cartlane');
}

/***/ },

/***/ 42194
/*!******************************************************************!*\
  !*** ./src/js/components/analytics/EventIntelligenceContext.jsx ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EventIntelligenceContext: () => (/* binding */ EventIntelligenceContext)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 90049);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 8623);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 6770);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 41397);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 1813);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 82053);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 86090);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./AnalyticsDisclosure.jsx */ 95453);
/* harmony import */ var _EventExecutiveSummary_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./EventExecutiveSummary.jsx */ 59868);
/* harmony import */ var _JourneyPanel_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./JourneyPanel.jsx */ 23446);
/* harmony import */ var _InvestigationPanel_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./InvestigationPanel.jsx */ 16372);
/* harmony import */ var _SessionPanel_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./SessionPanel.jsx */ 79150);
/* harmony import */ var _eventDetails_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./eventDetails.js */ 37718);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! react/jsx-runtime */ 74848);










function EventIntelligenceContext({
  eventType = '',
  context,
  loading,
  error,
  onRetry,
  currentEventId,
  onSelectEvent
}) {
  if ((0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_14__.isOperationalEventType)(eventType)) {
    return null;
  }
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_JourneyPanel_jsx__WEBPACK_IMPORTED_MODULE_11__.JourneyPanel, {
      loading: true,
      loadingLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Loading customer, order and offer context…', 'cartlane')
    });
  }
  if (error) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_JourneyPanel_jsx__WEBPACK_IMPORTED_MODULE_11__.JourneyPanel, {
      error: error,
      onRetry: onRetry,
      errorTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Context could not be loaded', 'cartlane')
    });
  }
  if (!context) return null;
  const customer = context.customer || {};
  const order = context.order || {};
  const offer = context.offer || {};
  const session = context.session || {};
  const businessBadge = businessContextBadge(customer, order, offer);
  const sessionBadge = sessionContextBadge(session);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_EventExecutiveSummary_jsx__WEBPACK_IMPORTED_MODULE_10__.EventExecutiveSummary, {
      context: context
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_InvestigationPanel_jsx__WEBPACK_IMPORTED_MODULE_12__.InvestigationPanel, {
      investigation: context.investigation,
      onSelectEvent: onSelectEvent
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_JourneyPanel_jsx__WEBPACK_IMPORTED_MODULE_11__.JourneyPanel, {
      journey: context.journey,
      currentEventId: currentEventId,
      onSelectEvent: onSelectEvent
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-analytics-progressive-context",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Additional business context', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)(_AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_9__.AnalyticsDisclosure, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Business context', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Customer, order and offer details', 'cartlane'),
        badge: businessBadge,
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"],
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(CustomerSection, {
          customer: customer
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(OrderSection, {
          order: order
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(OfferSection, {
          offer: offer
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(QuickActions, {
          actions: context.actions
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_9__.AnalyticsDisclosure, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Session evidence', 'cartlane'),
        description: sessionDescription(session),
        badge: sessionBadge,
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(_SessionPanel_jsx__WEBPACK_IMPORTED_MODULE_13__.SessionPanel, {
          session: session,
          currentEventId: currentEventId
        })
      })]
    })]
  });
}
function CustomerSection({
  customer
}) {
  if (!customer?.available) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(EmptySection, {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Customer', 'cartlane'),
      text: customer?.label || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Customer details are unavailable for this anonymous event.', 'cartlane')
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
    className: "cartlane-analytics-context-group cartlane-analytics-intelligence-card is-customer",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(SectionTitle, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Customer', 'cartlane'),
      badge: customer.segment
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-analytics-customer-head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
        className: "cartlane-analytics-customer-avatar",
        "aria-hidden": "true",
        children: initials(customer.name)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
          children: customer.name
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("span", {
          children: [customer.label, customer.user_id ? ` · #${customer.user_id}` : '']
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-analytics-intelligence-list",
      children: [customer.email ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(InfoRow, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Email', 'cartlane'),
        value: customer.email
      }) : null, customer.phone ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(InfoRow, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Phone', 'cartlane'),
        value: customer.phone
      }) : null, customer.location ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(InfoRow, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Location', 'cartlane'),
        value: customer.location
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-analytics-intelligence-metrics",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Orders', 'cartlane'),
        value: customer.orders_count
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Lifetime spend', 'cartlane'),
        value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatMoney)(customer.total_spent)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Metric, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Average order', 'cartlane'),
        value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatMoney)(customer.average_order)
      })]
    })]
  });
}
function OrderSection({
  order
}) {
  if (!order?.available) return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(EmptySection, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Order', 'cartlane'),
    text: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('This event is not linked to a WooCommerce order.', 'cartlane')
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
    className: "cartlane-analytics-context-group cartlane-analytics-intelligence-card is-order",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(SectionTitle, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"],
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Order', 'cartlane'),
      badge: order.status_label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-analytics-order-summary",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Order', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("strong", {
          children: ["#", order.number]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Total', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatMoney)(order.total)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Payment', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
          children: order.payment_method_title || order.payment_method || '—'
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Coupons', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
          children: order.coupon_codes?.length ? order.coupon_codes.join(', ') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('None', 'cartlane')
        })]
      })]
    }), order.items?.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("details", {
      className: "cartlane-analytics-context-details",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("summary", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Line items', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(order.items.length === 1 ? /* translators: %s is the formatted line-item count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%s item', 'cartlane') : /* translators: %s is the formatted line-item count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%s items', 'cartlane'), order.items.length.toLocaleString())
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
        className: "cartlane-analytics-order-items",
        children: order.items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("span", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
              children: item.name
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("small", {
              children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: %s is the cart item quantity. */
              (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Quantity %s', 'cartlane'), item.quantity)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("em", {
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatMoney)(item.total)
          })]
        }, `${item.product_id}-${item.variation_id}-${item.name}`))
      })]
    }) : null]
  });
}
function OfferSection({
  offer
}) {
  if (!offer?.available) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
    className: "cartlane-analytics-context-group cartlane-analytics-intelligence-card is-offer",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(SectionTitle, {
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
      title: offerTypeLabel(offer.type),
      badge: outcomeLabel(offer.outcome)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
      className: "cartlane-analytics-offer-summary",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
        children: offer.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("span", {
        children: ["#", offer.id, offer.status ? ` · ${offer.status}` : '']
      })]
    })]
  });
}
function QuickActions({
  actions
}) {
  if (!Array.isArray(actions) || !actions.length) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
    className: "cartlane-analytics-context-group cartlane-analytics-intelligence-actions",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
      className: "cartlane-analytics-event-section__title cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Quick actions', 'cartlane')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("div", {
      children: actions.map(action => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("a", {
        href: action.url,
        className: "cartlane-analytics-event-button is-secondary",
        children: [action.label, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        })]
      }, action.key))
    })]
  });
}
function SectionTitle({
  icon: Icon,
  title,
  badge
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
    className: "cartlane-analytics-intelligence-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
        className: "cartlane-analytics-intelligence-title__icon",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Icon, {
          className: "h-4 w-4"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
        children: title
      })]
    }), badge ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("em", {
      children: badge
    }) : null]
  });
}
function sessionContextBadge(session) {
  if (!session?.summary?.available) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Historical', 'cartlane');
  if (session.summary.converted) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Converted', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Open', 'cartlane');
}
function InfoRow({
  icon: Icon,
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)(Icon, {
      className: "h-4 w-4",
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
      children: value
    })]
  });
}
function Metric({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
      children: value
    })]
  });
}
function EmptySection({
  title,
  text
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsxs)("section", {
    className: "cartlane-analytics-context-group cartlane-analytics-intelligence-empty",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("strong", {
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_15__.jsx)("p", {
      children: text
    })]
  });
}
function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase() || 'C';
}
function offerTypeLabel(type) {
  return {
    order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Order bump', 'cartlane'),
    upsell: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Upsell offer', 'cartlane'),
    recommendation: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Recommendation', 'cartlane'),
    funnel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Funnel', 'cartlane')
  }[type] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Offer', 'cartlane');
}
function outcomeLabel(outcome) {
  return {
    converted: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Converted', 'cartlane'),
    rejected: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Rejected', 'cartlane'),
    viewed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Viewed', 'cartlane')
  }[outcome] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Recorded', 'cartlane');
}
function businessContextBadge(customer, order, offer) {
  const count = [customer?.available, order?.available, offer?.available].filter(Boolean).length;
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(count === 1 ? /* translators: %s is the formatted number of connected business records. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%s record', 'cartlane') : /* translators: %s is the formatted number of connected business records. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%s records', 'cartlane'), count.toLocaleString());
}
function sessionDescription(session) {
  const summary = session?.summary || {};
  if (!summary.available) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Historical event context', 'cartlane');
  const device = {
    desktop: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Desktop', 'cartlane'),
    mobile: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Mobile', 'cartlane'),
    tablet: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Tablet', 'cartlane')
  }[summary.device_type] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Unknown device', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.sprintf)(/* translators: 1: device label, 2: number of events. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('%1$s · %2$s events', 'cartlane'), device, Number(summary.total_events || 0).toLocaleString());
}

/***/ },

/***/ 15008
/*!*****************************************************************!*\
  !*** ./src/js/components/analytics/EventIntelligenceDrawer.jsx ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EventDrawer: () => (/* binding */ EventDrawer)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 8623);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 69237);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-dom */ 75206);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./AnalyticsDisclosure.jsx */ 95453);
/* harmony import */ var _EventIntelligenceContext_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./EventIntelligenceContext.jsx */ 42194);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _eventConfig_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./eventConfig.jsx */ 9740);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var _eventDetails_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./eventDetails.js */ 37718);
/* harmony import */ var _useEventDrawerFocus_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./useEventDrawerFocus.js */ 72254);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ 74848);












function EventDrawer({
  event,
  onClose,
  intelligence,
  intelligenceLoading = false,
  intelligenceError = null,
  onRetryIntelligence,
  onSelectRelatedEvent
}) {
  const open = Boolean(event);
  const config = (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_8__.getEventConfig)(event?.event_type);
  const metadata = event ? (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.eventMetadata)(event) : {};
  const contextRows = event ? (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.eventContextRows)(event, config, metadata) : [];
  const metadataRows = event ? (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.eventMetadataRows)(event, metadata) : [];
  const reference = event ? (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.eventReference)(event, metadata) : {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Reference", "cartlane"),
    value: '-'
  };
  const relatedRecord = event ? (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.getRelatedRecord)(event, metadata, config) : null;
  const heroRevenue = event ? (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.eventValue)(event, metadata) : (0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.formatMoney)(0);
  const heroJourney = event ? (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.eventJourneyLabel)(event, intelligence) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Journey pending", "cartlane");
  const drawerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const previousEventIdRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const portalTarget = typeof document !== 'undefined' ? document.querySelector('.cartlane-admin-shell') : null;
  (0,_useEventDrawerFocus_js__WEBPACK_IMPORTED_MODULE_11__.useEventDrawerFocus)({
    open,
    drawerRef,
    eventId: event?.id,
    previousEventIdRef,
    onClose
  });
  const drawer = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(EventDrawerLayer, {
    drawerRef: drawerRef,
    open: open,
    event: event,
    config: config,
    reference: reference,
    relatedRecord: relatedRecord,
    heroRevenue: heroRevenue,
    heroJourney: heroJourney,
    contextRows: contextRows,
    metadataRows: metadataRows,
    intelligence: intelligence,
    intelligenceLoading: intelligenceLoading,
    intelligenceError: intelligenceError,
    onRetryIntelligence: onRetryIntelligence,
    onSelectRelatedEvent: onSelectRelatedEvent,
    onClose: onClose
  });
  return portalTarget ? /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_3__.createPortal)(drawer, portalTarget) : drawer;
}
function EventDrawerLayer({
  drawerRef,
  open,
  event,
  config,
  reference,
  relatedRecord,
  heroRevenue,
  heroJourney,
  contextRows,
  metadataRows,
  intelligence,
  intelligenceLoading,
  intelligenceError,
  onRetryIntelligence,
  onSelectRelatedEvent,
  onClose
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-ac-token-scope', 'cartlane-analytics-event-layer', open && 'is-open'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-analytics-event-backdrop', open && 'is-open'),
      onClick: onClose,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("aside", {
      ref: drawerRef,
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-analytics-event-drawer', open && 'is-open', `is-${config.tone}`, `is-${config.moduleKey}`),
      role: "dialog",
      "aria-modal": "true",
      "aria-hidden": !open,
      "aria-labelledby": "cartlaneAnalyticsEventTitle",
      children: event ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(EventDrawerContent, {
        event: event,
        config: config,
        reference: reference,
        relatedRecord: relatedRecord,
        heroRevenue: heroRevenue,
        heroJourney: heroJourney,
        contextRows: contextRows,
        metadataRows: metadataRows,
        intelligence: intelligence,
        intelligenceLoading: intelligenceLoading,
        intelligenceError: intelligenceError,
        onRetryIntelligence: onRetryIntelligence,
        onSelectRelatedEvent: onSelectRelatedEvent,
        onClose: onClose
      }) : null
    })]
  });
}
function EventDrawerContent({
  event,
  config,
  reference,
  relatedRecord,
  heroRevenue,
  heroJourney,
  contextRows,
  metadataRows,
  intelligence,
  intelligenceLoading,
  intelligenceError,
  onRetryIntelligence,
  onSelectRelatedEvent,
  onClose
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(EventDrawerHeader, {
      event: event,
      config: config,
      reference: reference,
      relatedRecord: relatedRecord,
      onClose: onClose
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-event-drawer__body",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(EventHero, {
        event: event,
        config: config,
        reference: reference,
        heroRevenue: heroRevenue,
        heroJourney: heroJourney
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(EventContextDisclosure, {
        config: config,
        reference: reference,
        rows: contextRows
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_EventIntelligenceContext_jsx__WEBPACK_IMPORTED_MODULE_5__.EventIntelligenceContext, {
        eventType: event.event_type,
        context: intelligence,
        loading: intelligenceLoading,
        error: intelligenceError,
        onRetry: onRetryIntelligence,
        currentEventId: event.id,
        onSelectEvent: onSelectRelatedEvent
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(TechnicalMetadataDisclosure, {
        rows: metadataRows
      })]
    })]
  });
}
function EventDrawerHeader({
  event,
  config,
  reference,
  relatedRecord,
  onClose
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: "cartlane-analytics-event-drawer__header",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-event-drawer__identity",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-analytics-event-drawer__eyebrow cartlane-type-label",
        children: config.eyebrow
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("h2", {
        id: "cartlaneAnalyticsEventTitle",
        className: "cartlane-analytics-event-drawer__title cartlane-type-heading-md",
        tabIndex: -1,
        children: config.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-analytics-event-drawer__sub cartlane-type-meta-xs",
        children: [(0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.formatDate)(event.created_at), " \xB7 ", reference.value]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-event-drawer__actions",
      children: [relatedRecord ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(RelatedRecordButton, {
        record: relatedRecord
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("button", {
        type: "button",
        className: "cartlane-analytics-event-drawer__close",
        onClick: onClose,
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Close event details", "cartlane"),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        })
      })]
    })]
  });
}
function RelatedRecordButton({
  record
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("button", {
    type: "button",
    className: "cartlane-analytics-event-icon-button",
    onClick: () => (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.openRelatedRecord)(record),
    "aria-label": record.label,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
      className: "h-4 w-4",
      "aria-hidden": "true"
    })
  });
}
function EventHero({
  event,
  config,
  reference,
  heroRevenue,
  heroJourney
}) {
  const Icon = config.icon;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("section", {
    className: "cartlane-analytics-event-hero is-v2",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
      className: "cartlane-analytics-event-hero__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(Icon, {
        className: "h-5 w-5"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-event-hero__content",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-analytics-event-hero__label cartlane-type-label",
        children: (0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.eventValueLabel)(event)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-analytics-event-hero__value cartlane-type-number",
        children: heroRevenue
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
        className: "cartlane-analytics-event-hero__note cartlane-type-meta-xs",
        children: config.note
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
        className: "cartlane-analytics-event-hero__evidence",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Event investigation signals", "cartlane"),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
          children: [reference.label, ": ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
            children: reference.value
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("span", {
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Journey", "cartlane"), ": ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
            children: heroJourney
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
      className: "cartlane-analytics-event-hero__status",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-analytics-event-chip', (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_8__.eventToneClass)(event.event_type), (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_8__.eventFamilyClass)(event.event_type)),
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.eventShortLabel)(event.event_type)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("small", {
        children: [config.source, " \xB7 ", config.status]
      })]
    })]
  });
}
function EventContextDisclosure({
  config,
  reference,
  rows
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_4__.AnalyticsDisclosure, {
    title: config.contextTitle,
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Event identity and source fields", "cartlane"),
    badge: reference.value,
    defaultOpen: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      className: "cartlane-analytics-event-context",
      children: rows.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(EventContextRow, {
        row: row
      }, row.key || row.label))
    })
  });
}
function TechnicalMetadataDisclosure({
  rows
}) {
  if (!rows.length) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_4__.AnalyticsDisclosure, {
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Technical metadata", "cartlane"),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)("Integration references for support", "cartlane"),
    badge: rows.length.toLocaleString(),
    className: "is-developer",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      className: "cartlane-analytics-event-context is-metadata",
      children: rows.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(EventContextRow, {
        row: row
      }, row.key))
    })
  });
}
function EventContextRow({
  row
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-analytics-event-context__row', row.priority && `is-${row.priority}`, row.key && `is-${(0,_eventDetails_js__WEBPACK_IMPORTED_MODULE_10__.classNameKey)(row.key)}`, row.isLong && 'has-long-value', 'cartlane-type-meta-sm'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("span", {
      children: row.label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("strong", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-type-code', row.isLong && 'is-long'),
      title: row.title || undefined,
      children: row.value
    })]
  });
}

/***/ },

/***/ 2175
/*!***************************************************************!*\
  !*** ./src/js/components/analytics/InvestigationInsights.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InvestigationInsights: () => (/* binding */ InvestigationInsights),
/* harmony export */   investigationInsightInternals: () => (/* binding */ investigationInsightInternals)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 63626);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 50643);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function InvestigationInsights({
  insights
}) {
  const items = Array.isArray(insights) ? insights : [];
  const actionableItems = items.filter(insight => ['warning', 'danger', 'critical', 'info'].includes(insight?.tone));
  const visibleItems = actionableItems.slice(0, 1);
  if (!visibleItems.length) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("section", {
    className: "cartlane-analytics-investigation-block",
    "aria-labelledby": "cartlaneInvestigationInsightsTitle",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "cartlane-analytics-investigation-block__title is-quiet",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
        id: "cartlaneInvestigationInsightsTitle",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Key finding', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("ul", {
      className: "cartlane-analytics-investigation-insights",
      children: visibleItems.map(insight => {
        const copy = insightCopy(insight);
        const Icon = insightIcon(insight.tone);
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("li", {
          className: `is-${insight.tone || 'info'}`,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(Icon, {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
              children: copy.title
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("small", {
              children: copy.description
            })]
          })]
        }, insight.key);
      })
    })]
  });
}
function insightIcon(tone) {
  if (tone === 'success') return lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"];
  if (tone === 'info') return lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"];
  return lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"];
}
function insightCopy(insight) {
  const value = Number(insight?.value || 0);
  const copy = {
    event_health_issue: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Event health needs review', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is an analytics event health score out of 100. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The context health score is %s out of 100. Resolve the flagged integrity signals before relying on this investigation.', 'cartlane'), value.toLocaleString())],
    cart_value_at_risk: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Cart value remains at risk', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is the current value of an unconverted cart. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The latest cart snapshot contains %s without a completed conversion signal.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.formatMoney)(value))],
    checkout_without_completion: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Checkout did not reach completion', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('This session reached checkout but has no connected completion event.', 'cartlane')],
    offer_viewed_without_conversion: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Offer stopped at the view stage', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The connected offer was viewed, but the journey contains no conversion signal.', 'cartlane')],
    duplicate_signals_suppressed: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Duplicate activity was removed', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is the number of duplicate signals removed from a journey. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%s duplicate signals were suppressed to keep the investigation readable.', 'cartlane'), value.toLocaleString())],
    similar_sessions_low_conversion: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Comparable sessions convert infrequently', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is the conversion rate for comparable sessions. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Only %s of the comparable sessions reached a completion signal.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.formatPercent)(value))],
    investigation_window_truncated: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The visible investigation is bounded', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The full journey or session contains more activity than the current investigation window.', 'cartlane')],
    revenue_realized: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Recorded value was realized', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is a recorded revenue amount. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('This event or its linked order contains %s in observed realized value.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.formatMoney)(value))],
    similar_sessions_convert_well: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Comparable sessions show a strong outcome', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s is the conversion rate for comparable sessions. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Comparable sessions reached completion at a %s rate.', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.formatPercent)(value))],
    journey_completed: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Journey reached completion', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('A terminal conversion signal is present in the connected journey.', 'cartlane')],
    session_context_missing: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Session evidence is limited', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('No complete session context is available for this historical event.', 'cartlane')]
  };
  const [title, description] = copy[insight?.key] || [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Investigation signal', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Review the connected context before making a decision.', 'cartlane')];
  return {
    title,
    description
  };
}
const investigationInsightInternals = {
  insightCopy
};

/***/ },

/***/ 94525
/*!***************************************************************!*\
  !*** ./src/js/components/analytics/InvestigationOverview.jsx ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InvestigationOverview: () => (/* binding */ InvestigationOverview),
/* harmony export */   investigationOverviewInternals: () => (/* binding */ investigationOverviewInternals)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 78);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 63626);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 3120);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 50643);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function InvestigationOverview({
  health,
  revenue
}) {
  const healthData = health || {};
  const revenueData = revenue || {};
  const signals = Array.isArray(healthData.signals) ? healthData.signals : [];
  const primarySignal = signals[0] ? [signals[0]] : [];
  const score = Math.max(0, Math.min(100, Number(healthData.score || 0)));
  const hasRevenueImpact = Boolean(revenueData.available) || Number(revenueData.primary_value || 0) > 0 || Number(revenueData.direct_revenue || 0) > 0 || Number(revenueData.incremental_revenue ?? revenueData.journey_revenue ?? 0) > 0 || Number(revenueData.order_total || 0) > 0 || Number(revenueData.cart_value || 0) > 0;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-analytics-investigation-overview",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("article", {
      className: "cartlane-analytics-investigation-card is-health",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-analytics-investigation-card__head",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Event health', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
            children: healthLabel(healthData.status)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
            children: healthConfidenceLabel(healthData.status, score)
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-analytics-health-score', scoreClass(score)),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
            children: score
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('of 100', 'cartlane')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("ul", {
        className: "cartlane-analytics-health-signals",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Event health signals', 'cartlane'),
        children: primarySignal.map(signal => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(HealthSignal, {
          signal: signal
        }, signal.key))
      })]
    }), hasRevenueImpact ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("article", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_6__.cn)('cartlane-analytics-investigation-card', 'is-revenue', `is-${revenueData.status || 'none'}`),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-analytics-investigation-card__head",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Observed revenue impact', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
            children: revenueStatusLabel(revenueData.status)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Observed records only', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
          className: "h-5 w-5",
          "aria-hidden": "true"
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-analytics-impact-value cartlane-type-number",
        children: [(0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(revenueData.primary_value || 0), revenueData.currency ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
          children: revenueData.currency
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("details", {
        className: "cartlane-analytics-impact-details",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("summary", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Revenue breakdown', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Observed records', 'cartlane')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("dl", {
          className: "cartlane-analytics-impact-metrics",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ImpactMetric, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Current event', 'cartlane'),
            value: revenueData.direct_revenue
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ImpactMetric, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Incremental offers', 'cartlane'),
            value: revenueData.incremental_revenue ?? revenueData.journey_revenue
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ImpactMetric, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Linked order total', 'cartlane'),
            value: revenueData.order_total
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ImpactMetric, {
            label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Cart snapshot', 'cartlane'),
            value: revenueData.cart_value
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Order totals and incremental offer revenue are reported separately and do not claim causal attribution.', 'cartlane')
      })]
    }) : null]
  });
}
function HealthSignal({
  signal
}) {
  const Icon = {
    success: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
    info: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
    warning: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
    critical: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"]
  }[signal.severity] || lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"];
  const copy = healthSignalCopy(signal.key, signal.value);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("li", {
    className: `is-${signal.severity || 'info'}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(Icon, {
      className: "h-4 w-4",
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        children: copy.title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
        children: copy.description
      })]
    })]
  });
}
function ImpactMetric({
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dt", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dd", {
      children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(value || 0)
    })]
  });
}
function scoreClass(score) {
  return `is-score-${Math.round(score / 10) * 10}`;
}
function healthLabel(status) {
  return {
    healthy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Context is complete', 'cartlane'),
    attention: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Review the flagged signals', 'cartlane'),
    issue: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Data integrity needs review', 'cartlane')
  }[status] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Data integrity needs review', 'cartlane');
}
function healthConfidenceLabel(status, score) {
  if (status === 'healthy' || Number(score || 0) >= 90) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('High confidence', 'cartlane');
  if (status === 'attention' || Number(score || 0) >= 70) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Medium confidence', 'cartlane');
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Low confidence', 'cartlane');
}
function revenueStatusLabel(status) {
  return {
    realized: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Realized value', 'cartlane'),
    at_risk: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Value at risk', 'cartlane'),
    observed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Observed value', 'cartlane'),
    none: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('No recorded value', 'cartlane')
  }[status] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('No recorded value', 'cartlane');
}
function healthSignalCopy(key, value) {
  const signals = {
    complete_context: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Complete context', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The event is connected to the available investigation data.', 'cartlane')],
    invalid_event_identity: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Invalid event identity', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The event ID or event type is missing.', 'cartlane')],
    invalid_timestamp: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Invalid timestamp', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The recorded time cannot be interpreted reliably.', 'cartlane')],
    missing_grouping_identifier: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('No journey identifier', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('No order, session or customer identifier is available.', 'cartlane')],
    missing_linked_order: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Linked order unavailable', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The event references an order that WooCommerce could not load.', 'cartlane')],
    completion_without_order: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Completion has no order', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The completion signal is missing its WooCommerce order reference.', 'cartlane')],
    negative_revenue: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Invalid revenue value', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The recorded event contains a negative revenue value.', 'cartlane')],
    journey_unavailable: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Journey unavailable', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('No connected timeline could be resolved for this event.', 'cartlane')],
    current_event_missing_from_journey: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Current event missing', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The current event was not present in the resolved timeline window.', 'cartlane')],
    duplicate_signals: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Duplicate signals suppressed', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.sprintf)(/* translators: %s is the number of duplicate analytics signals suppressed. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('%s duplicate signals were excluded from the visible journey.', 'cartlane'), Number(value || 0).toLocaleString())],
    journey_truncated: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Journey window limited', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The complete journey contains more events than the visible timeline limit.', 'cartlane')],
    session_context_unavailable: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Session context unavailable', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('A session ID exists, but no connected session context could be resolved.', 'cartlane')],
    session_truncated: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Session path limited', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('The complete session contains more events than the visible path limit.', 'cartlane')]
  };
  const [title, description] = signals[key] || [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Additional signal', 'cartlane'), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Review the event metadata for more context.', 'cartlane')];
  return {
    title,
    description
  };
}
const investigationOverviewInternals = {
  healthSignalCopy,
  healthConfidenceLabel,
  revenueStatusLabel,
  scoreClass
};

/***/ },

/***/ 16372
/*!************************************************************!*\
  !*** ./src/js/components/analytics/InvestigationPanel.jsx ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InvestigationPanel: () => (/* binding */ InvestigationPanel)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 82025);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 27490);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 62704);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./AnalyticsDisclosure.jsx */ 95453);
/* harmony import */ var _InvestigationInsights_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./InvestigationInsights.jsx */ 2175);
/* harmony import */ var _InvestigationOverview_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./InvestigationOverview.jsx */ 94525);
/* harmony import */ var _RelatedObjectsPanel_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./RelatedObjectsPanel.jsx */ 60553);
/* harmony import */ var _SimilarSessionsPanel_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./SimilarSessionsPanel.jsx */ 70734);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








function InvestigationPanel({
  investigation,
  onSelectEvent
}) {
  const summary = investigation?.summary || {};
  if (!summary.available) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
      className: "cartlane-analytics-event-section cartlane-analytics-investigation cartlane-analytics-intelligence-empty",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Investigation workspace', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Investigation signals are unavailable for this event.', 'cartlane')
      })]
    });
  }
  const similarCount = Number(summary.similar_sessions || 0);
  const objectCount = Array.isArray(investigation?.related_objects?.items) ? investigation.related_objects.items.length : 0;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
    className: "cartlane-analytics-event-section cartlane-analytics-investigation is-primary",
    "aria-labelledby": "cartlaneInvestigationTitle",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-analytics-event-section__head cartlane-analytics-investigation__head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
          id: "cartlaneInvestigationTitle",
          className: "cartlane-analytics-event-section__title cartlane-type-label",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Investigation workspace', 'cartlane')]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("p", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('What matters, why it matters and where to look next.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: `cartlane-analytics-investigation__status is-${summary.health_status || 'issue'}`,
        children: healthStatusLabel(summary.health_status)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_InvestigationOverview_jsx__WEBPACK_IMPORTED_MODULE_6__.InvestigationOverview, {
      health: investigation.event_health,
      revenue: investigation.revenue_impact
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_InvestigationInsights_jsx__WEBPACK_IMPORTED_MODULE_5__.InvestigationInsights, {
      insights: investigation.insights
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-analytics-investigation__secondary",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_4__.AnalyticsDisclosure, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Similar sessions', 'cartlane'),
        description: similarSessionsDescription(investigation.similar_sessions),
        badge: similarCount.toLocaleString(),
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_SimilarSessionsPanel_jsx__WEBPACK_IMPORTED_MODULE_8__.SimilarSessionsPanel, {
          sessions: investigation.similar_sessions,
          onSelectEvent: onSelectEvent,
          compact: true
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_AnalyticsDisclosure_jsx__WEBPACK_IMPORTED_MODULE_4__.AnalyticsDisclosure, {
        title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Related records', 'cartlane'),
        description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Orders, customers, offers and products', 'cartlane'),
        badge: objectCount.toLocaleString(),
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_RelatedObjectsPanel_jsx__WEBPACK_IMPORTED_MODULE_7__.RelatedObjectsPanel, {
          objects: investigation.related_objects,
          compact: true
        })
      })]
    })]
  });
}
function healthStatusLabel(status) {
  return {
    healthy: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Healthy', 'cartlane'),
    attention: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Needs attention', 'cartlane'),
    issue: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Investigation issue', 'cartlane')
  }[status] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Investigation issue', 'cartlane');
}
function similarSessionsDescription(sessions) {
  if (!sessions?.available) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('No recent comparison available', 'cartlane');
  const population = Number(sessions.population_count ?? sessions.count ?? 0);
  if (!sessions.sample_sufficient) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is the number of comparable analytics sessions. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%s comparable sessions · limited sample', 'cartlane'), population.toLocaleString());
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: comparable-session population, 2: completion percentage. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s sessions · %2$s completed', 'cartlane'), population.toLocaleString(), `${Number(sessions.population_conversion_rate ?? sessions.conversion_rate ?? 0).toLocaleString()}%`);
}

/***/ },

/***/ 23446
/*!******************************************************!*\
  !*** ./src/js/components/analytics/JourneyPanel.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JourneyPanel: () => (/* binding */ JourneyPanel),
/* harmony export */   journeyPanelInternals: () => (/* binding */ journeyPanelInternals)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 31571);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 27298);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _eventConfig_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./eventConfig.jsx */ 9740);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function JourneyPanel({
  journey,
  currentEventId,
  onSelectEvent,
  loading = false,
  error = null,
  onRetry,
  loadingLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Loading journey context…', 'cartlane'),
  errorTitle = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Journey could not be loaded', 'cartlane')
}) {
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "cartlane-analytics-event-section cartlane-analytics-journey",
      "aria-busy": "true",
      "aria-live": "polite",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SectionHeading, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-analytics-journey-skeleton",
        "aria-label": loadingLabel,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "screen-reader-text",
          children: loadingLabel
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {
          "aria-hidden": "true"
        })]
      })]
    });
  }
  if (error) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "cartlane-analytics-event-section cartlane-analytics-journey",
      role: "alert",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SectionHeading, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-analytics-journey-state is-error",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: errorTitle
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          children: error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Refresh the investigation context and try again.', 'cartlane')
        }), onRetry ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
          type: "button",
          onClick: onRetry,
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Retry', 'cartlane')
        }) : null]
      })]
    });
  }
  const summary = journey?.summary || {};
  const timeline = Array.isArray(journey?.timeline) ? journey.timeline : [];
  const relatedEvents = Array.isArray(journey?.related_events) ? journey.related_events : [];
  if (!summary.available || timeline.length === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "cartlane-analytics-event-section cartlane-analytics-journey",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SectionHeading, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-analytics-journey-state",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: "h-5 w-5",
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('No connected journey found', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('This event does not have an order, session, or customer identifier that can connect it to other events.', 'cartlane')
        })]
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: "cartlane-analytics-event-section cartlane-analytics-journey",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SectionHeading, {
      badge: journeyScopeLabel(summary.grouped_by)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(JourneySummary, {
      summary: summary
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ol", {
      className: "cartlane-analytics-journey-timeline",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Customer journey timeline', 'cartlane'),
      children: timeline.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(JourneyTimelineItem, {
        event: item,
        current: Boolean(item.is_current) || Number(item.id) === Number(currentEventId),
        onSelectEvent: onSelectEvent
      }, item.id))
    }), relatedEvents.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-analytics-related-events",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "cartlane-analytics-related-events__head",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Related events', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          children: relatedEventsLabel(relatedEvents.length)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
        className: "cartlane-analytics-related-events__list",
        children: relatedEvents.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(RelatedEventItem, {
          event: item,
          onSelectEvent: onSelectEvent
        }, item.id))
      })]
    }) : null]
  });
}
function SectionHeading({
  badge = ''
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "cartlane-analytics-event-section__head",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "cartlane-analytics-event-section__title cartlane-type-label",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Journey', 'cartlane')
    }), badge ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-analytics-journey__scope",
      children: badge
    }) : null]
  });
}
function JourneySummary({
  summary
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("dl", {
    className: "cartlane-analytics-journey-summary",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryMetric, {
      metricKey: "events",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Events', 'cartlane'),
      value: Number(summary.total_events || 0).toLocaleString()
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryMetric, {
      metricKey: "duration",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Duration', 'cartlane'),
      value: formatDuration(summary.duration_seconds)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryMetric, {
      metricKey: "started",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Started', 'cartlane'),
      value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatDate)(summary.started_at)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryMetric, {
      metricKey: "ended",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Ended', 'cartlane'),
      value: (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatDate)(summary.ended_at)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SummaryMetric, {
      metricKey: "status",
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Status', 'cartlane'),
      value: summary.completed ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Completed', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('In progress', 'cartlane'),
      tone: summary.completed ? 'success' : 'neutral'
    })]
  });
}
function SummaryMetric({
  metricKey,
  label,
  value,
  tone = ''
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-journey-summary__metric', metricKey && `is-${metricKey}`, tone && `is-${tone}`),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("dt", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("dd", {
      children: value
    })]
  });
}
function JourneyTimelineItem({
  event,
  current,
  onSelectEvent
}) {
  const config = (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_5__.getEventConfig)(event.event_type);
  const Icon = current ? lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"] : lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-journey-timeline__item', current && 'is-current'),
    "aria-current": current ? 'step' : undefined,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-analytics-journey-timeline__track",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-journey-timeline__dot', `is-${config.tone}`),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(Icon, {
          className: "h-3 w-3"
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
      type: "button",
      onClick: () => !current && onSelectEvent?.(event),
      disabled: current,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: config.title
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("small", {
          children: [config.source, " \xB7 ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("time", {
            dateTime: dateTimeValue(event.created_at),
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatDate)(event.created_at)
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("em", {
        children: current ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Current event', 'cartlane') : eventReference(event)
      })]
    })]
  });
}
function RelatedEventItem({
  event,
  onSelectEvent
}) {
  const config = (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_5__.getEventConfig)(event.event_type);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("li", {
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
      type: "button",
      onClick: () => onSelectEvent?.(event),
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is the analytics event title. */
      (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Investigate %s', 'cartlane'), config.title),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-related-events__marker', `is-${config.tone}`),
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: config.title
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("small", {
          children: [relationLabel(event.relation), " \xB7 ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("time", {
            dateTime: dateTimeValue(event.created_at),
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatDate)(event.created_at)
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("em", {
        children: eventReference(event)
      })]
    })
  });
}
function dateTimeValue(value) {
  return String(value || '').replace(' ', 'T');
}
function eventReference(event) {
  return Number(event.revenue || 0) > 0 ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.formatMoney)(event.revenue) : `#${event.id}`;
}
function relatedEventsLabel(count) {
  return Number(count) === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('1 nearby event', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is the nearby analytics event count. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%s nearby events', 'cartlane'), count);
}
function formatDuration(value) {
  const seconds = Math.max(0, Number(value || 0));
  if (seconds < 60) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is a duration in seconds. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%s sec', 'cartlane'), Math.round(seconds));
  if (seconds < 3600) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is a duration in minutes. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%s min', 'cartlane'), Math.max(1, Math.round(seconds / 60)));
  if (seconds < 86400) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is a duration in hours. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%s hr', 'cartlane'), Math.max(1, Math.round(seconds / 3600)));
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is a duration in days. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%s days', 'cartlane'), Math.max(1, Math.round(seconds / 86400)));
}
function journeyScopeLabel(value) {
  return {
    order_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Order journey', 'cartlane'),
    session_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Session journey', 'cartlane'),
    user_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Customer journey', 'cartlane')
  }[value] || '';
}
function relationLabel(value) {
  return value === 'before' ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Before', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('After', 'cartlane');
}
const journeyPanelInternals = {
  formatDuration,
  journeyScopeLabel,
  relationLabel,
  relatedEventsLabel,
  dateTimeValue
};

/***/ },

/***/ 60553
/*!*************************************************************!*\
  !*** ./src/js/components/analytics/RelatedObjectsPanel.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RelatedObjectsPanel: () => (/* binding */ RelatedObjectsPanel),
/* harmony export */   relatedObjectsInternals: () => (/* binding */ relatedObjectsInternals)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 82025);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 90049);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 8623);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 1813);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 3614);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 86090);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 43253);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function RelatedObjectsPanel({
  objects,
  compact = false
}) {
  const items = Array.isArray(objects?.items) ? objects.items : [];
  if (!items.length) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("section", {
    className: "cartlane-analytics-investigation-block",
    "aria-labelledby": compact ? undefined : "cartlaneRelatedObjectsTitle",
    children: [!compact ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-analytics-investigation-block__title",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: "h-4 w-4",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("h3", {
        id: "cartlaneRelatedObjectsTitle",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Related objects', 'cartlane')
      })]
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("ul", {
      className: "cartlane-analytics-related-objects",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Related investigation records', 'cartlane'),
      children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(RelatedObject, {
        item: item
      }, item.key))
    })]
  });
}
function RelatedObject({
  item
}) {
  const Icon = objectIcon(item.type);
  const content = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "cartlane-analytics-related-objects__icon",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(Icon, {
        className: "h-4 w-4",
        "aria-hidden": "true"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        children: item.label || objectTypeLabel(item.type)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
        children: item.secondary || objectTypeLabel(item.type)
      })]
    }), item.url ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
      className: "h-4 w-4",
      "aria-hidden": "true"
    }) : null]
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("li", {
    children: item.url ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("a", {
      href: item.url,
      children: content
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      children: content
    })
  });
}
function objectIcon(type) {
  return {
    order: lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"],
    customer: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
    product: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
    funnel: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
    order_bump: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"],
    upsell: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"],
    recommendation: lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"]
  }[type] || lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"];
}
function objectTypeLabel(type) {
  return {
    order: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Order', 'cartlane'),
    customer: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Customer', 'cartlane'),
    product: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Product', 'cartlane'),
    funnel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Funnel', 'cartlane'),
    order_bump: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Order bump', 'cartlane'),
    upsell: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Upsell', 'cartlane'),
    recommendation: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Recommendation', 'cartlane')
  }[type] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_7__.__)('Related record', 'cartlane');
}
const relatedObjectsInternals = {
  objectTypeLabel
};

/***/ },

/***/ 79150
/*!******************************************************!*\
  !*** ./src/js/components/analytics/SessionPanel.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SessionPanel: () => (/* binding */ SessionPanel),
/* harmony export */   sessionPanelInternals: () => (/* binding */ sessionPanelInternals)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 75293);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 65337);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 3614);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 9294);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var _eventConfig_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./eventConfig.jsx */ 9740);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function SessionPanel({
  session,
  currentEventId
}) {
  const summary = session?.summary || {};
  const acquisition = session?.acquisition || {};
  const cart = session?.cart_snapshot || {};
  const path = Array.isArray(session?.conversion_path) ? session.conversion_path : [];
  if (!summary.available) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("section", {
      className: "cartlane-analytics-event-section cartlane-analytics-session cartlane-analytics-intelligence-empty",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Session', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Session intelligence is unavailable because this event has no connected session history.', 'cartlane')
      })]
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("section", {
    className: "cartlane-analytics-event-section cartlane-analytics-session",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-analytics-event-section__head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
        className: "cartlane-analytics-event-section__title cartlane-type-label",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Session', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-analytics-session__status', summary.converted && 'is-converted'),
        children: summary.converted ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Converted', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Open journey', 'cartlane')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("dl", {
      className: "cartlane-analytics-session-summary",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SummaryMetric, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Device', 'cartlane'),
        value: deviceLabel(summary.device_type)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SummaryMetric, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Browser', 'cartlane'),
        value: browserLabel(summary.browser, summary.browser_version)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SummaryMetric, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Entry source', 'cartlane'),
        value: sourceLabel(summary.entry_source, summary.entry_medium)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SummaryMetric, {
        icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"],
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Events', 'cartlane'),
        value: Number(summary.total_events || 0).toLocaleString()
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-analytics-session-pages",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(PageCard, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Entry page', 'cartlane'),
        path: summary.entry_page
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(PageCard, {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Exit page', 'cartlane'),
        path: summary.exit_page
      })]
    }), acquisition.available ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(AcquisitionDetails, {
      acquisition: acquisition
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(CartSnapshot, {
      cart: cart
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ConversionPath, {
      path: path,
      currentEventId: currentEventId
    })]
  });
}
function SummaryMetric({
  icon: Icon,
  label,
  value
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-analytics-session-summary__metric",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("dt", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(Icon, {
        className: "h-4 w-4",
        "aria-hidden": "true"
      }), label]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dd", {
      children: value || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Unknown', 'cartlane')
    })]
  });
}
function PageCard({
  label,
  path
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      children: label
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
      title: path || undefined,
      children: path || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Not captured', 'cartlane')
    })]
  });
}
function AcquisitionDetails({
  acquisition
}) {
  const details = [acquisition.campaign ? [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Campaign', 'cartlane'), acquisition.campaign] : null, acquisition.referrer_host ? [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Referrer', 'cartlane'), acquisition.referrer_host] : null].filter(Boolean);
  if (!details.length) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dl", {
    className: "cartlane-analytics-session-acquisition",
    children: details.map(([label, value]) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dt", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dd", {
        children: value
      })]
    }, label))
  });
}
function CartSnapshot({
  cart
}) {
  if (!cart?.available) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
      className: "cartlane-analytics-session-subsection is-empty",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-analytics-session-subsection__head",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Cart snapshot', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('No cart state captured', 'cartlane')
        })]
      })
    });
  }
  const items = Array.isArray(cart.items) ? cart.items : [];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-analytics-session-subsection",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-analytics-session-subsection__head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Cart snapshot', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        children: cartSummary(cart)
      })]
    }), items.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("ul", {
      className: "cartlane-analytics-session-cart-list",
      children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("li", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
            children: item.name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s: product ID. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Product #%s', 'cartlane'), item.product_id)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(/* translators: %s: cart item quantity. */
            (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Quantity %s', 'cartlane'), item.quantity)
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("em", {
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(item.line_total, currencyConfig(item.currency || cart.currency))
        })]
      }, cartItemKey(item)))
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-analytics-session-cart-total",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
        children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Captured', 'cartlane'), " \xB7 ", /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("time", {
          dateTime: dateTimeValue(cart.captured_at),
          children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatDate)(cart.captured_at)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(cart.total, currencyConfig(cart.currency))
      })]
    })]
  });
}
function cartItemKey(item) {
  return [item.key, item.cart_item_key, item.line_item_id, item.product_id, item.variation_id, item.name, item.quantity, item.line_total].filter(part => part !== null && part !== undefined && part !== '').join('-');
}
function ConversionPath({
  path,
  currentEventId
}) {
  if (!path.length) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("details", {
    className: "cartlane-analytics-session-subsection cartlane-analytics-session-path-disclosure",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("summary", {
      className: "cartlane-analytics-session-subsection__head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Full conversion path', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        children: pathLabel(path.length)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("ol", {
      className: "cartlane-analytics-session-path",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Session conversion path', 'cartlane'),
      children: path.map(step => {
        const config = (0,_eventConfig_jsx__WEBPACK_IMPORTED_MODULE_6__.getEventConfig)(step.event_type);
        const current = Boolean(step.is_current) || Number(step.id) === Number(currentEventId);
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("li", {
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)(current && 'is-current', step.converted && 'is-converted'),
          "aria-current": current ? 'step' : undefined,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
            className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_5__.cn)('cartlane-analytics-session-path__marker', `is-${config.tone}`),
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
              children: config.title
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("small", {
              children: step.page_path || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Page not captured', 'cartlane')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("time", {
            dateTime: dateTimeValue(step.created_at),
            children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatDate)(step.created_at)
          })]
        }, step.id);
      })
    })]
  });
}
function deviceLabel(value) {
  return {
    desktop: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Desktop', 'cartlane'),
    mobile: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Mobile', 'cartlane'),
    tablet: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Tablet', 'cartlane'),
    bot: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Automated client', 'cartlane')
  }[value] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Unknown', 'cartlane');
}
function browserLabel(browser, version) {
  if (!browser) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Unknown', 'cartlane');
  return version ? `${browser} ${version}` : browser;
}
function sourceLabel(source, medium) {
  if (!source) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Unknown', 'cartlane');
  const normalized = {
    direct: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Direct', 'cartlane'),
    internal: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Internal navigation', 'cartlane')
  }[source] || source;
  return medium && medium !== 'none' ? `${normalized} · ${medium}` : normalized;
}
function cartSummary(cart) {
  const count = Number(cart.item_count || 0);
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(count === 1 ? /* translators: %s is the formatted line-item count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%s item', 'cartlane') : /* translators: %s is the formatted line-item count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%s items', 'cartlane'), count);
}
function pathLabel(count) {
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)(count === 1 ? /* translators: %s is the analytics journey step count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%s step', 'cartlane') : /* translators: %s is the analytics journey step count. */(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%s steps', 'cartlane'), count);
}
function currencyConfig(code) {
  if (!code) return null;
  return {
    symbol: code,
    position: 'left_space',
    decimals: 2,
    decimalSeparator: '.',
    thousandSeparator: ','
  };
}
function dateTimeValue(value) {
  return String(value || '').replace(' ', 'T');
}
const sessionPanelInternals = {
  browserLabel,
  cartSummary,
  dateTimeValue,
  deviceLabel,
  pathLabel,
  sourceLabel
};

/***/ },

/***/ 70734
/*!**************************************************************!*\
  !*** ./src/js/components/analytics/SimilarSessionsPanel.jsx ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SimilarSessionsPanel: () => (/* binding */ SimilarSessionsPanel),
/* harmony export */   similarSessionsInternals: () => (/* binding */ similarSessionsInternals)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 80210);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 25279);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 27490);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils.js */ 67959);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function SimilarSessionsPanel({
  sessions,
  onSelectEvent,
  compact = false
}) {
  const items = Array.isArray(sessions?.preview_items) ? sessions.preview_items : Array.isArray(sessions?.items) ? sessions.items : [];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
    className: "cartlane-analytics-investigation-block",
    "aria-labelledby": compact ? undefined : "cartlaneSimilarSessionsTitle",
    children: [!compact ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-analytics-investigation-block__title is-spread",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
          className: "h-4 w-4",
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
          id: "cartlaneSimilarSessionsTitle",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Similar sessions', 'cartlane')
        })]
      }), sessions?.available ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("em", {
        children: populationSummary(sessions)
      }) : null]
    }) : null, items.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("ul", {
      className: "cartlane-analytics-similar-sessions",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Comparable analytics sessions', 'cartlane'),
      children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("li", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("button", {
          type: "button",
          onClick: () => onSelectEvent?.(item.representative_event),
          "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is a shortened analytics session reference. */
          (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Investigate session %s', 'cartlane'), item.session_reference),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
            className: "cartlane-analytics-similar-sessions__icon",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
              className: "h-4 w-4",
              "aria-hidden": "true"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
            className: "cartlane-analytics-similar-sessions__body",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
              children: item.session_reference
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("small", {
              children: [(0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatDate)(item.started_at), " \xB7 ", Number(item.total_events || 0).toLocaleString(), " ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('events', 'cartlane')]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
              children: matchLabels(item.match_keys).join(' · ')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
            className: "cartlane-analytics-similar-sessions__result",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("em", {
              className: item.completed ? 'is-completed' : 'is-open',
              children: item.completed ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Completed', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Open', 'cartlane')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
              children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatMoney)(item.recorded_revenue || 0)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("small", {
              children: [Number(item.score || 0), "% ", (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('match', 'cartlane')]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            className: "h-4 w-4",
            "aria-hidden": "true"
          })]
        })
      }, item.session_id))
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-analytics-investigation-empty",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("strong", {
        children: sessions?.available ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Comparable-session preview unavailable', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('No comparable sessions found', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        children: sessions?.available ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Population metrics are available, but no recent session preview could be loaded.', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Comparable sessions appear after the same event type is recorded in other recent sessions.', 'cartlane')
      })]
    })]
  });
}
function populationSummary(sessions) {
  const count = Number(sessions?.population_count ?? sessions?.count ?? 0);
  const rate = Number(sessions?.population_conversion_rate ?? sessions?.conversion_rate ?? 0);
  if (!sessions?.sample_sufficient) {
    return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s is the number of comparable analytics sessions. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%s sessions · limited sample', 'cartlane'), count.toLocaleString());
  }
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: comparable-session completion percentage, 2: comparable-session population. */
  (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%1$s completed · %2$s sessions', 'cartlane'), (0,_utils_js__WEBPACK_IMPORTED_MODULE_4__.formatPercent)(rate), count.toLocaleString());
}
function matchLabels(keys) {
  const labels = {
    same_event_type: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Same event', 'cartlane'),
    same_outcome: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Same outcome', 'cartlane'),
    same_device: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Same device', 'cartlane'),
    same_source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Same source', 'cartlane')
  };
  return (Array.isArray(keys) ? keys : []).map(key => labels[key]).filter(Boolean);
}
const similarSessionsInternals = {
  matchLabels,
  populationSummary
};

/***/ },

/***/ 50094
/*!***********************************************!*\
  !*** ./src/js/components/analytics/config.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AXIS_TEXT: () => (/* binding */ AXIS_TEXT),
/* harmony export */   CUSTOMER_SEGMENT_KEYS: () => (/* binding */ CUSTOMER_SEGMENT_KEYS),
/* harmony export */   DAY_OPTIONS: () => (/* binding */ DAY_OPTIONS),
/* harmony export */   GRID_STROKE: () => (/* binding */ GRID_STROKE),
/* harmony export */   THEME_PRIMARY_200: () => (/* binding */ THEME_PRIMARY_200),
/* harmony export */   THEME_PRIMARY_500: () => (/* binding */ THEME_PRIMARY_500),
/* harmony export */   THEME_PRIMARY_600: () => (/* binding */ THEME_PRIMARY_600),
/* harmony export */   normalizeAnalyticsDays: () => (/* binding */ normalizeAnalyticsDays),
/* harmony export */   normalizeCustomerSegment: () => (/* binding */ normalizeCustomerSegment)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

const THEME_PRIMARY_200 = 'rgb(var(--cartlane-primary-200-rgb))';
const THEME_PRIMARY_500 = 'rgb(var(--cartlane-primary-500-rgb))';
const THEME_PRIMARY_600 = 'rgb(var(--cartlane-primary-600-rgb))';
const AXIS_TEXT = 'var(--cartlane-color-chart-axis)';
const GRID_STROKE = 'var(--cartlane-color-chart-grid)';
const DAY_OPTIONS = [{
  v: 7,
  l: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("7 days", "cartlane")
}, {
  v: 30,
  l: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("30 days", "cartlane")
}, {
  v: 90,
  l: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("90 days", "cartlane")
}, {
  v: 365,
  l: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("1 year", "cartlane")
}];
const CUSTOMER_SEGMENT_KEYS = ['new_customer', 'returning_customer', 'guest_customer', 'registered_customer', 'first_order', 'repeat_order', 'high_value_customer', 'discount_sensitive_customer', 'recovered_customer', 'high_cart_value_session', 'product_category_affinity'];
function normalizeAnalyticsDays(value, fallback = 7) {
  const days = Number(value);
  return DAY_OPTIONS.some(option => option.v === days) ? days : fallback;
}
function normalizeCustomerSegment(value) {
  const key = String(value || '');
  return CUSTOMER_SEGMENT_KEYS.includes(key) ? key : '';
}

/***/ },

/***/ 9740
/*!*****************************************************!*\
  !*** ./src/js/components/analytics/eventConfig.jsx ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   eventFamilyClass: () => (/* binding */ eventFamilyClass),
/* harmony export */   eventToneClass: () => (/* binding */ eventToneClass),
/* harmony export */   getEventConfig: () => (/* binding */ getEventConfig)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 85824);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 65654);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 63626);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 93979);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lucide-react */ 63609);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! lucide-react */ 80817);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-react */ 34917);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! lucide-react */ 42631);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lucide-react */ 47348);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! lucide-react */ 99493);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! lucide-react */ 9294);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! lucide-react */ 48333);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! lucide-react */ 43253);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! lucide-react */ 82);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./utils.js */ 67959);



function eventToneClass(value) {
  return `is-${getEventConfig(value).tone}`;
}
function eventFamilyClass(value) {
  return `is-${getEventConfig(value).moduleKey}`;
}
function getEventConfig(value) {
  const type = String(value || '').toLowerCase();
  const configs = {
    order_placed: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Placed order", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order placed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Checkout", "cartlane"),
      moduleKey: 'checkout',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Awaiting payment", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Checkout order created without completed revenue attribution", "cartlane"),
      tone: 'info',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
    }),
    order_completed: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Completed order", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order completed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Checkout", "cartlane"),
      moduleKey: 'checkout',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Completed", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Completed store order revenue", "cartlane"),
      tone: 'success',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"]
    }),
    checkout_view: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Checkout session", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Checkout viewed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Checkout", "cartlane"),
      moduleKey: 'checkout',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Session viewed", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Session context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Checkout session activity", "cartlane"),
      tone: 'info',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"]
    }),
    bump_impression: bumpConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order bump shown", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Impression", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("No revenue attributed yet", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]),
    bump_accepted: bumpConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order bump accepted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Accepted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Incremental bump signal", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"]),
    bump_converted: bumpConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order bump paid conversion", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Converted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Paid order-bump revenue", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"]),
    abandon_email_sent: recoveryConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovery email sent", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Email sent", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_6__["default"], 'success'),
    abandon_email_failed: recoveryConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovery email failed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Delivery failed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_7__["default"], 'warning'),
    cart_abandoned: recoveryConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Cart marked abandoned", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Abandoned", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_11__["default"], 'warning'),
    cart_recovered: recoveryConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Cart recovered", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovered", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"], 'success'),
    abandoned_cart_recovery_clicked: recoveryConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovery link clicked", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Cart restored", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], 'info'),
    abandon_recovery_clicked: recoveryConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovery link clicked", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Cart restored", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], 'info'),
    add_to_cart: storefrontConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Product added to cart", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Added", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_11__["default"]),
    remove_from_cart: storefrontConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Product removed from cart", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Removed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_14__["default"]),
    coupon_applied: storefrontConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Coupon applied", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Applied", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_13__["default"]),
    configuration_changed: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Configuration change", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("CartLane configuration changed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Configuration", "cartlane"),
      moduleKey: 'configuration',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recorded", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Change context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Privacy-safe configuration activity used to explain health score movement", "cartlane"),
      tone: 'neutral',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"]
    }),
    plugin_migration_completed: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Operations event", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("CartLane data migration completed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Operations", "cartlane"),
      moduleKey: 'analytics',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("System record", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Migration context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Internal migration record used for operational history and support", "cartlane"),
      tone: 'neutral',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"]
    }),
    plugin_release_completed: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Operations event", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("CartLane plugin update completed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Operations", "cartlane"),
      moduleKey: 'analytics',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("System record", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Release context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Internal update record used for operational history and support", "cartlane"),
      tone: 'neutral',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_10__["default"]
    }),
    revenue_opportunity_viewed: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity viewed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Viewed", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Opportunity context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Privacy-safe lifecycle telemetry used to reduce repeated recommendations", "cartlane"),
      tone: 'info',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]
    }),
    revenue_opportunity_actioned: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity action started", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Actioned", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Opportunity context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Privacy-safe lifecycle telemetry used by the deterministic cooldown policy", "cartlane"),
      tone: 'success',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"]
    }),
    revenue_opportunity_dismissed: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity dismissed", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Dismissed", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Opportunity context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Privacy-safe temporary dismissal recorded for lifecycle history", "cartlane"),
      tone: 'neutral',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_14__["default"]
    }),
    revenue_opportunity_restored: config({
      eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity", "cartlane"),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue opportunity restored", "cartlane"),
      source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Revenue Intelligence", "cartlane"),
      moduleKey: 'analytics',
      status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Restored", "cartlane"),
      contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Opportunity context", "cartlane"),
      note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Privacy-safe lifecycle restoration recorded by Revenue Intelligence", "cartlane"),
      tone: 'info',
      icon: lucide_react__WEBPACK_IMPORTED_MODULE_9__["default"]
    }),
    recommendation_impression: recommendationConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recommendation shown", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Impression", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]),
    recommendation_click: recommendationConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recommendation clicked", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Clicked", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"]),
    recommendation_accepted: recommendationConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recommendation accepted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Accepted", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"]),
    recommendation_revenue: recommendationConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recommendation converted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Converted", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], 'success'),
    funnel_view: funnelConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Funnel viewed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Viewed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]),
    funnel_step_view: funnelConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Funnel step viewed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Step viewed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_12__["default"]),
    funnel_completed: funnelConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Funnel completed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Completed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], 'success'),
    upsell_viewed: upsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell viewed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Viewed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]),
    upsell_impression: upsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell shown", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Impression", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]),
    upsell_accepted: upsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell accepted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Accepted", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], 'success'),
    upsell_declined: upsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell declined", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Declined", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], 'neutral'),
    upsell_rejected: upsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell declined", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Declined", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], 'neutral'),
    upsell_payment_failed: upsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell payment failed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Payment failed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], 'warning'),
    upsell_revenue: upsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell converted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Converted", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], 'success'),
    downsell_viewed: downsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell viewed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Viewed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]),
    downsell_impression: downsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell shown", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Impression", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"]),
    downsell_accepted: downsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell accepted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Accepted", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_5__["default"], 'success'),
    downsell_declined: downsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell declined", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Declined", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], 'neutral'),
    downsell_rejected: downsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell declined", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Declined", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"], 'neutral'),
    downsell_payment_failed: downsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell payment failed", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Payment failed", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], 'warning'),
    downsell_revenue: downsellConfig((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell converted", "cartlane"), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Converted", "cartlane"), lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], 'success')
  };
  return configs[type] || config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Analytics event", "cartlane"),
    title: (0,_utils_js__WEBPACK_IMPORTED_MODULE_16__.eventLabel)(type),
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Analytics", "cartlane"),
    moduleKey: 'analytics',
    status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recorded", "cartlane"),
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Event context", "cartlane"),
    note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Captured analytics signal", "cartlane"),
    tone: 'neutral',
    icon: lucide_react__WEBPACK_IMPORTED_MODULE_8__["default"]
  });
}
function config({
  eyebrow,
  title,
  source,
  moduleKey,
  status,
  contextTitle,
  note,
  tone,
  icon
}) {
  return {
    eyebrow,
    title,
    source,
    moduleKey,
    status,
    contextTitle,
    note,
    tone,
    icon
  };
}
function bumpConfig(title, status, note, icon) {
  return config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order bump", "cartlane"),
    title,
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Order Bump", "cartlane"),
    moduleKey: 'order_bump',
    status,
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Offer context", "cartlane"),
    note,
    tone: 'warning',
    icon
  });
}
function recoveryConfig(title, status, icon, tone) {
  return config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovery sequence", "cartlane"),
    title,
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovery", "cartlane"),
    moduleKey: 'recovery',
    status,
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recovery context", "cartlane"),
    note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Abandoned-cart recovery activity", "cartlane"),
    tone,
    icon
  });
}
function storefrontConfig(title, status, icon) {
  return config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Cart activity", "cartlane"),
    title,
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Storefront", "cartlane"),
    moduleKey: 'storefront',
    status,
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Cart context", "cartlane"),
    note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Storefront conversion activity", "cartlane"),
    tone: 'info',
    icon
  });
}
function recommendationConfig(title, status, icon, tone = 'info') {
  return config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Smart offer", "cartlane"),
    title,
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Smart Offers", "cartlane"),
    moduleKey: 'recommendations',
    status,
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Recommendation context", "cartlane"),
    note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Product recommendation activity", "cartlane"),
    tone,
    icon
  });
}
function funnelConfig(title, status, icon, tone = 'info') {
  return config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Funnel journey", "cartlane"),
    title,
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Funnels", "cartlane"),
    moduleKey: 'funnels',
    status,
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Funnel context", "cartlane"),
    note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Customer funnel activity", "cartlane"),
    tone,
    icon
  });
}
function upsellConfig(title, status, icon, tone = 'warning') {
  return config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Post-purchase upsell", "cartlane"),
    title,
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsells", "cartlane"),
    moduleKey: 'upsells',
    status,
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsell context", "cartlane"),
    note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Post-purchase offer activity", "cartlane"),
    tone,
    icon
  });
}
function downsellConfig(title, status, icon, tone = 'warning') {
  return config({
    eyebrow: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Post-purchase downsell", "cartlane"),
    title,
    source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Upsells", "cartlane"),
    moduleKey: 'upsells',
    status,
    contextTitle: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Downsell context", "cartlane"),
    note: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__.__)("Post-purchase fallback offer activity", "cartlane"),
    tone,
    icon
  });
}

/***/ },

/***/ 37718
/*!*****************************************************!*\
  !*** ./src/js/components/analytics/eventDetails.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TOP_LEVEL_KEYS: () => (/* binding */ TOP_LEVEL_KEYS),
/* harmony export */   classNameKey: () => (/* binding */ classNameKey),
/* harmony export */   eventContextRows: () => (/* binding */ eventContextRows),
/* harmony export */   eventJourneyLabel: () => (/* binding */ eventJourneyLabel),
/* harmony export */   eventMetadata: () => (/* binding */ eventMetadata),
/* harmony export */   eventMetadataRows: () => (/* binding */ eventMetadataRows),
/* harmony export */   eventReference: () => (/* binding */ eventReference),
/* harmony export */   eventTableValue: () => (/* binding */ eventTableValue),
/* harmony export */   eventValue: () => (/* binding */ eventValue),
/* harmony export */   eventValueLabel: () => (/* binding */ eventValueLabel),
/* harmony export */   getRelatedRecord: () => (/* binding */ getRelatedRecord),
/* harmony export */   isOperationalEventType: () => (/* binding */ isOperationalEventType),
/* harmony export */   openRelatedRecord: () => (/* binding */ openRelatedRecord)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ 67959);


const TOP_LEVEL_KEYS = new Set(['id', 'event_type', 'funnel_id', 'order_id', 'session_id', 'user_id', 'revenue', 'meta', 'created_at']);
const META_LABELS = {
  bump_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Bump ID", "cartlane"),
  campaign_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Campaign ID", "cartlane"),
  cart_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Cart ID", "cartlane"),
  change_type: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Change type", "cartlane"),
  coupon_code: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Coupon code", "cartlane"),
  currency: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Currency", "cartlane"),
  dimension: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Configuration area", "cartlane"),
  email_number: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Email number", "cartlane"),
  entity_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Entity ID", "cartlane"),
  entity_status: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Entity status", "cartlane"),
  funnel_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Funnel ID", "cartlane"),
  offer_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Offer ID", "cartlane"),
  order_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Order ID", "cartlane"),
  placement: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Placement", "cartlane"),
  product_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Product ID", "cartlane"),
  product_name: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Product", "cartlane"),
  quantity: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Quantity", "cartlane"),
  recommendation_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recommendation ID", "cartlane"),
  revenue: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Metadata revenue", "cartlane"),
  source: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Source", "cartlane"),
  step_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Step ID", "cartlane"),
  step_type: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Step type", "cartlane"),
  upsell_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Upsell ID", "cartlane"),
  variation_id: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Variation ID", "cartlane")
};
function eventMetadata(event) {
  if (!event?.meta) return {};
  if (typeof event.meta === 'object' && !Array.isArray(event.meta)) return event.meta;
  try {
    const parsed = JSON.parse(String(event.meta));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {
      value: parsed
    };
  } catch {
    return {
      raw_meta: String(event.meta)
    };
  }
}
function eventReference(event, metadata) {
  if (event?.event_type === 'configuration_changed') {
    if (hasIdentifier(metadata.entity_id)) {
      return {
        label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Configuration reference", "cartlane"),
        value: `#${metadata.entity_id}`
      };
    }
    return {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Change reference", "cartlane"),
      value: event?.id ? `#${event.id}` : '-'
    };
  }
  const references = [[event?.order_id || metadata.order_id, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Order reference", "cartlane"), '#'], [metadata.bump_id, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Bump reference", "cartlane"), '#'], [metadata.upsell_id || metadata.offer_id, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Upsell reference", "cartlane"), '#'], [metadata.recommendation_id || metadata.campaign_id, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Campaign reference", "cartlane"), '#'], [event?.funnel_id || metadata.funnel_id, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Funnel reference", "cartlane"), '#'], [metadata.product_id, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Product reference", "cartlane"), '#'], [event?.session_id, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Session reference", "cartlane"), '']];
  const match = references.find(([value]) => hasIdentifier(value));
  if (match) return {
    label: match[1],
    value: `${match[2]}${match[0]}`
  };
  return {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Event reference", "cartlane"),
    value: event?.id ? `#${event.id}` : '-'
  };
}
function eventContextRows(event, config, metadata = {}) {
  if (event?.event_type === 'configuration_changed') {
    return configurationContextRows(event, config, metadata);
  }
  const rows = [[event?.order_id, row('order_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Order reference", "cartlane"), event?.order_id ? `#${event.order_id}` : null, false, 'primary')], [true, row('revenue', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Revenue", "cartlane"), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(event?.revenue), false, 'primary')], [config.source, row('source_module', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Source module", "cartlane"), config.source, false, 'primary')], [event?.created_at, row('recorded_at', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recorded at", "cartlane"), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatDate)(event?.created_at), false, 'primary')], [event?.id, row('event_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Event ID", "cartlane"), event?.id, false, 'supporting')], [event?.user_id, row('user_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("User ID", "cartlane"), event?.user_id ? `#${event.user_id}` : null, false, 'supporting')], [event?.session_id, row('session_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Session ID", "cartlane"), event?.session_id, true, 'technical')]];
  return rows.reduce((items, [value, item]) => {
    if (hasValue(value)) items.push(item);
    return items;
  }, []);
}
function eventMetadataRows(event, metadata) {
  const duplicateValues = new Map([['order_id', event?.order_id], ['funnel_id', event?.funnel_id], ['revenue', Number(event?.revenue || 0)]]);
  return Object.entries(metadata).reduce((rows, [key, value]) => {
    if (hasValue(value) && !sameValue(value, duplicateValues.get(key))) {
      rows.push(row(key, metadataLabel(key), displayValue(value), isLongValue(value)));
    }
    return rows;
  }, []);
}
function eventValueLabel(event) {
  if (event?.event_type === 'configuration_changed') return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Configuration change", "cartlane");
  return Number(event?.revenue || 0) > 0 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Attributed revenue", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Event value", "cartlane");
}
function eventValue(event, metadata) {
  if (event?.event_type === 'configuration_changed') {
    return humanizeValue(metadata.change_type || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recorded", "cartlane"));
  }
  if (Number(event?.revenue || 0) > 0) return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(event.revenue);
  if (hasValue(metadata.quantity)) return metadata.quantity;
  return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(0);
}
function eventTableValue(event) {
  return Number(event?.revenue || 0) > 0 ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(event.revenue) : '—';
}
function isOperationalEventType(eventType) {
  const type = String(eventType || '');
  return type === 'configuration_changed' || type.startsWith('plugin_') || type.startsWith('revenue_opportunity_');
}
function eventJourneyLabel(event, context) {
  const journey = context?.journey?.summary || {};
  if (journey.available) {
    if (journey.completed) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Completed", "cartlane");
    const count = Number(journey.total_events || journey.visible_events || 0);
    return count > 0 ? (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of events in the resolved customer journey. */
    (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("%s events", "cartlane"), count.toLocaleString()) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("In progress", "cartlane");
  }
  if (hasIdentifier(event?.session_id)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Session linked", "cartlane");
  if (hasIdentifier(event?.order_id)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Order linked", "cartlane");
  if (hasIdentifier(event?.user_id)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Customer linked", "cartlane");
  return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Standalone event", "cartlane");
}
function getRelatedRecord(event, metadata, config) {
  const orderId = Number(event?.order_id || metadata.order_id || 0);
  if (orderId > 0) {
    return {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Open order", "cartlane"),
      url: wpAdminEditUrl(orderId)
    };
  }
  const productId = Number(metadata.product_id || metadata.variation_id || 0);
  if (productId > 0) {
    return {
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Open product", "cartlane"),
      url: wpAdminEditUrl(productId)
    };
  }
  const routes = {
    order_bump: metadata.bump_id ? `/order-bumps/${metadata.bump_id}` : '/order-bumps',
    recommendations: '/recommendations',
    funnels: event?.funnel_id || metadata.funnel_id ? `/funnels/${event?.funnel_id || metadata.funnel_id}` : '/funnels',
    upsells: '/upsells',
    recovery: '/abandoned-cart',
    checkout: '/checkout'
  };
  const route = routes[config.moduleKey];
  return route ? {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Open module", "cartlane"),
    url: cartlaneRouteUrl(route)
  } : null;
}
function openRelatedRecord(record) {
  if (!record?.url || typeof window === 'undefined') return;
  window.location.assign(record.url);
}
function classNameKey(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(?:^-|-$)/g, '');
}
function metadataLabel(key) {
  if (META_LABELS[key]) return META_LABELS[key];
  return humanizeValue(key);
}
function configurationContextRows(event, config, metadata) {
  const rows = [[metadata.dimension, row('dimension', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Configuration area", "cartlane"), humanizeValue(metadata.dimension), false, 'primary')], [metadata.change_type, row('change_type', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Change type", "cartlane"), humanizeValue(metadata.change_type), false, 'primary')], [metadata.source, row('change_source', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Change source", "cartlane"), humanizeValue(metadata.source), false, 'primary')], [config.source, row('source_module', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Source module", "cartlane"), config.source, false, 'supporting')], [metadata.entity_id, row('entity_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Entity ID", "cartlane"), metadata.entity_id ? `#${metadata.entity_id}` : null, false, 'supporting')], [metadata.entity_status, row('entity_status', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Entity status", "cartlane"), humanizeValue(metadata.entity_status), false, 'supporting')], [event?.created_at, row('recorded_at', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recorded at", "cartlane"), (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatDate)(event?.created_at), false, 'supporting')], [event?.id, row('event_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Event ID", "cartlane"), event?.id, false, 'supporting')], [event?.user_id, row('user_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("User ID", "cartlane"), event?.user_id ? `#${event.user_id}` : null, false, 'supporting')], [event?.session_id, row('session_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Session ID", "cartlane"), event?.session_id, true, 'technical')]];
  return rows.reduce((items, [value, item]) => {
    if (hasValue(value)) items.push(item);
    return items;
  }, []);
}
function humanizeValue(value) {
  return String(value || '').replace(/[_-]+/g, ' ').replace(/\b\w/g, character => character.toUpperCase());
}
function row(key, label, value, isLong = false, priority = '') {
  return {
    key,
    label,
    value: displayValue(value),
    isLong,
    priority,
    title: isLong ? displayValue(value) : ''
  };
}
function displayValue(value) {
  if (value === null || value === undefined || value === '') return '-';
  if (typeof value === 'boolean') return value ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Yes", "cartlane") : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("No", "cartlane");
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}
function isLongValue(value) {
  return typeof value === 'object' || String(value ?? '').length > 32;
}
function hasValue(value) {
  return value !== null && value !== undefined && value !== '';
}
function hasIdentifier(value) {
  return hasValue(value) && Number(value) !== 0;
}
function sameValue(left, right) {
  if (!hasValue(right)) return false;
  return String(left) === String(right);
}
function wpAdminEditUrl(id) {
  const adminUrl = window.cartlaneAdmin?.adminUrl || `${window.location.origin}/wp-admin/admin.php`;
  return adminUrl.replace(/admin\.php(?:\?.*)?$/, `post.php?post=${encodeURIComponent(String(id))}&action=edit`);
}
function cartlaneRouteUrl(route) {
  const url = new window.URL(window.location.href);
  url.hash = `#${route}`;
  return url.toString();
}

/***/ },

/***/ 72254
/*!************************************************************!*\
  !*** ./src/js/components/analytics/useEventDrawerFocus.js ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useEventDrawerFocus: () => (/* binding */ useEventDrawerFocus)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const FOCUSABLE_DRAWER_SELECTOR = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function useEventDrawerFocus({
  open,
  drawerRef,
  eventId,
  previousEventIdRef,
  onClose
}) {
  const onCloseRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(onClose);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!open || typeof document === 'undefined') return undefined;
    const drawerNode = drawerRef.current;
    const previouslyFocused = document.activeElement;
    const focusHandle = window.requestAnimationFrame(() => {
      focusWithoutScroll(firstFocusableElement(drawerNode));
    });
    const handleKeyDown = keyboardEvent => {
      handleDrawerKeyDown(keyboardEvent, drawerNode, onCloseRef.current);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusHandle);
      document.removeEventListener('keydown', handleKeyDown);
      restoreFocus(previouslyFocused);
    };
  }, [drawerRef, open]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const currentEventId = Number(eventId || 0);
    if (!open || !currentEventId) {
      previousEventIdRef.current = null;
      return undefined;
    }
    const previousEventId = previousEventIdRef.current;
    previousEventIdRef.current = currentEventId;
    if (!previousEventId || previousEventId === currentEventId) return undefined;
    const focusHandle = window.requestAnimationFrame(() => {
      focusWithoutScroll(drawerRef.current?.querySelector('#cartlaneAnalyticsEventTitle'));
    });
    return () => window.cancelAnimationFrame(focusHandle);
  }, [drawerRef, eventId, open, previousEventIdRef]);
}
function focusWithoutScroll(element) {
  if (!element || typeof element.focus !== 'function') return;
  try {
    element.focus({
      preventScroll: true
    });
  } catch {
    element.focus();
  }
}
function firstFocusableElement(drawerNode) {
  return drawerNode?.querySelector(FOCUSABLE_DRAWER_SELECTOR);
}
function focusableDrawerElements(drawerNode) {
  return Array.from(drawerNode?.querySelectorAll(FOCUSABLE_DRAWER_SELECTOR) || []);
}
function handleDrawerKeyDown(keyboardEvent, drawerNode, onClose) {
  if (keyboardEvent.key === 'Escape') {
    keyboardEvent.preventDefault();
    onClose?.();
    return;
  }
  if (keyboardEvent.key === 'Tab') {
    trapDrawerFocus(keyboardEvent, focusableDrawerElements(drawerNode));
  }
}
function trapDrawerFocus(keyboardEvent, focusable) {
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const nextElement = keyboardEvent.shiftKey ? last : first;
  const edgeElement = keyboardEvent.shiftKey ? first : last;
  if (document.activeElement !== edgeElement) return;
  keyboardEvent.preventDefault();
  focusWithoutScroll(nextElement);
}
function restoreFocus(element) {
  if (element?.isConnected && typeof element.focus === 'function') {
    focusWithoutScroll(element);
  }
}

/***/ },

/***/ 15046
/*!**************************************!*\
  !*** ./src/css/routes/analytics.css ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);