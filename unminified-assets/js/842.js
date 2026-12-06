"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[842],{

/***/ 45533
/*!*********************************************************!*\
  !*** ./src/js/components/analytics/core/AccessGate.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsAccessGate: () => (/* binding */ AnalyticsAccessGate)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _UI_button_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../UI/button.jsx */ 70778);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../lib/utils.js */ 29629);
/* harmony import */ var _upgrade_context_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../upgrade/context.js */ 31929);
/* harmony import */ var _css_routes_analytics_access_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../css/routes/analytics/access.css */ 37741);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ 74848);








function AnalyticsAccessGate({
  title,
  description,
  items = [],
  compact = false,
  actionLabel = (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Explore CartLane Pro', 'cartlane'),
  feature = 'analytics_intelligence',
  returnTo = '/analytics',
  className = ''
}) {
  const headingId = `cartlane-analytics-access-${String(title || 'pro').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-access-gate', compact && 'is-compact', className),
    "aria-labelledby": headingId,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
      className: "cartlane-analytics-access-gate__icon",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        name: "lock",
        size: 18
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "cartlane-analytics-access-gate__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
        id: headingId,
        className: "cartlane-type-heading-sm",
        children: title
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        className: "cartlane-type-meta-sm",
        children: description
      }), items.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
        className: "cartlane-analytics-access-gate__features",
        children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.Icon, {
            name: "check",
            size: 14
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            children: item
          })]
        }, item))
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
      className: (0,_UI_button_jsx__WEBPACK_IMPORTED_MODULE_2__.buttonVariants)({
        variant: 'primary',
        size: 'sm'
      }),
      to: (0,_upgrade_context_js__WEBPACK_IMPORTED_MODULE_5__.buildUpgradePath)(feature, returnTo),
      children: actionLabel
    })]
  });
}

/***/ },

/***/ 63297
/*!*****************************************************!*\
  !*** ./src/js/components/analytics/core/Header.jsx ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsHeader: () => (/* binding */ AnalyticsHeader)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./config.js */ 93992);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function AnalyticsHeader({
  days,
  isPro = true,
  onDaysChange
}) {
  const periodControl = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.SegmentedControl, {
    ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Analytics period', 'cartlane'),
    className: "cartlane-analytics-period",
    onChange: onDaysChange,
    options: _config_js__WEBPACK_IMPORTED_MODULE_2__.DAY_OPTIONS.map(option => ({
      value: option.v,
      label: option.l,
      disabled: Boolean(option.pro && !isPro),
      count: option.pro && !isPro ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Pro', 'cartlane') : undefined
    })),
    value: days
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_1__.PageHeader, {
    className: "cartlane-analytics-header",
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Analytics', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Track revenue, orders, conversion, and customer activity.', 'cartlane'),
    action: periodControl
  });
}

/***/ },

/***/ 35619
/*!**************************************************!*\
  !*** ./src/js/components/analytics/core/Nav.jsx ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AnalyticsNav: () => (/* binding */ AnalyticsNav)
/* harmony export */ });
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ 47767);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _config_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./config.js */ 93992);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





function analyticsHref(section, sourceParams) {
  const params = new window.URLSearchParams();
  const days = sourceParams.get('days');
  const segment = sourceParams.get('segment');
  if (section !== 'overview') params.set('section', section);
  if (days) params.set('days', days);
  if (segment) params.set('segment', segment);
  const query = params.toString();
  return query ? `/analytics?${query}` : '/analytics';
}
function eventsHref(sourceParams) {
  const params = new window.URLSearchParams();
  const days = sourceParams.get('days');
  const segment = sourceParams.get('segment');
  if (days) params.set('days', days);
  if (segment) params.set('segment', segment);
  const query = params.toString();
  return query ? `/analytics/events?${query}` : '/analytics/events';
}
function preventPointerFocus(event) {
  if (event.button === 0) {
    event.preventDefault();
  }
}
function AnalyticsNav() {
  const location = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_1__.useLocation)();
  const params = new window.URLSearchParams(location.search);
  const onOverviewRoute = location.pathname === '/analytics';
  const activeSection = onOverviewRoute ? (0,_config_js__WEBPACK_IMPORTED_MODULE_4__.normalizeAnalyticsSection)(params.get('section')) : '';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("nav", {
    className: "cartlane-analytics-nav",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("Analytics sections", "cartlane"),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "cartlane-analytics-nav__track",
      children: [_config_js__WEBPACK_IMPORTED_MODULE_4__.ANALYTICS_SECTIONS.map(section => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        to: analyticsHref(section.key, params),
        onMouseDown: preventPointerFocus,
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-analytics-nav__link cartlane-type-button', activeSection === section.key && 'is-active'),
        "aria-current": activeSection === section.key ? 'page' : undefined,
        children: section.label
      }, section.key)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(react_router_dom__WEBPACK_IMPORTED_MODULE_0__.Link, {
        to: eventsHref(params),
        onMouseDown: preventPointerFocus,
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_2__.cn)('cartlane-analytics-nav__link cartlane-type-button', !onOverviewRoute && 'is-active'),
        "aria-current": !onOverviewRoute ? 'page' : undefined,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)("Events", "cartlane")
      })]
    })
  });
}

/***/ },

/***/ 93992
/*!****************************************************!*\
  !*** ./src/js/components/analytics/core/config.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ANALYTICS_SECTIONS: () => (/* binding */ ANALYTICS_SECTIONS),
/* harmony export */   AXIS_TEXT: () => (/* binding */ AXIS_TEXT),
/* harmony export */   DAY_OPTIONS: () => (/* binding */ DAY_OPTIONS),
/* harmony export */   GRID_STROKE: () => (/* binding */ GRID_STROKE),
/* harmony export */   THEME_PRIMARY_200: () => (/* binding */ THEME_PRIMARY_200),
/* harmony export */   THEME_PRIMARY_500: () => (/* binding */ THEME_PRIMARY_500),
/* harmony export */   THEME_PRIMARY_600: () => (/* binding */ THEME_PRIMARY_600),
/* harmony export */   normalizeAnalyticsDays: () => (/* binding */ normalizeAnalyticsDays),
/* harmony export */   normalizeAnalyticsSection: () => (/* binding */ normalizeAnalyticsSection)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);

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
  l: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("1 year", "cartlane"),
  pro: true
}];
const ANALYTICS_SECTIONS = [{
  key: 'overview',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Overview', 'cartlane')
}, {
  key: 'revenue',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Revenue', 'cartlane')
}, {
  key: 'offers',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Offers', 'cartlane')
}, {
  key: 'customers',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Customers', 'cartlane')
}, {
  key: 'activity',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Timeline', 'cartlane')
}];
function normalizeAnalyticsDays(value, fallback = 7, isPro = true) {
  const days = Number(value);
  const valid = DAY_OPTIONS.some(option => option.v === days);
  if (!valid) return fallback;
  return !isPro && days > 90 ? 90 : days;
}
function normalizeAnalyticsSection(value) {
  const section = String(value || 'overview');
  return ANALYTICS_SECTIONS.some(item => item.key === section) ? section : 'overview';
}

/***/ },

/***/ 76844
/*!***********************************************************!*\
  !*** ./src/js/components/analytics/events/EventTable.jsx ***!
  \***********************************************************/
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
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../UI/index.jsx */ 57692);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./config.jsx */ 18874);
/* harmony import */ var _details_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./details.js */ 35588);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../shared/utils.js */ 86523);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react/jsx-runtime */ 74848);









function RecentEventsPanel({
  events,
  loading,
  onSelectEvent,
  eventsRoute = '/analytics/events'
}) {
  const recentEvents = Array.isArray(events) ? events : [];
  if (!loading && recentEvents.length === 0) return null;
  const action = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(react_router_dom__WEBPACK_IMPORTED_MODULE_2__.Link, {
    to: eventsRoute,
    className: "cartlane-analytics-view-all cartlane-type-button",
    children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("View all events", "cartlane"), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
      className: "h-4 w-4",
      "aria-hidden": "true"
    })]
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("section", {
    className: "cartlane-ui-card cartlane-analytics-events-panel",
    "aria-labelledby": "cartlaneAnalyticsRecentEventsTitle",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.CardHeader, {
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Icon, {
        name: "analytics",
        size: 16
      }),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Recent analytics events", "cartlane"),
      titleId: "cartlaneAnalyticsRecentEventsTitle",
      action: action
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(RecentEventsTable, {
      events: recentEvents,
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
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("div", {
      className: "cartlane-analytics-loading is-panel",
      role: "status",
      "aria-live": "polite",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Spinner, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
        className: "sr-only",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Loading analytics events…", "cartlane")
      })]
    });
  }
  if (!events.length) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
      className: "cartlane-analytics-empty cartlane-type-body",
      role: "status",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("No analytics events recorded yet.", "cartlane")
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("div", {
    className: "cartlane-analytics-table-wrap",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("table", {
      className: "cartlane-analytics-table",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("caption", {
        className: "sr-only",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Analytics events. Open an event to review its details.", "cartlane")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("thead", {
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
          onClick: () => onSelectEvent(event),
          className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-table__event-row', Number(selectedEventId) === Number(event.id) && 'is-selected'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("button", {
              type: "button",
              className: "cartlane-analytics-table__event-trigger",
              onClick: pointerEvent => {
                pointerEvent.stopPropagation();
                onSelectEvent(event);
              },
              "aria-label": (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_8__.sprintfSafe)(/* translators: %s is the analytics event type label. */
              (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)("Open details for %s", "cartlane"), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_8__.eventLabel)(event.event_type)),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)("span", {
                className: "cartlane-analytics-event-cell",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
                  className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-event-chip', (0,_config_jsx__WEBPACK_IMPORTED_MODULE_6__.eventToneClass)(event.event_type), (0,_config_jsx__WEBPACK_IMPORTED_MODULE_6__.eventFamilyClass)(event.event_type)),
                  children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_8__.eventShortLabel)(event.event_type)
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("span", {
                  className: "cartlane-analytics-event-cell__meta cartlane-type-meta-xs",
                  children: (0,_config_jsx__WEBPACK_IMPORTED_MODULE_6__.getEventConfig)(event.event_type).source
                })]
              })
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            className: "cartlane-type-number",
            children: event.order_id ? `#${event.order_id}` : '-'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            className: "cartlane-type-number",
            children: (0,_details_js__WEBPACK_IMPORTED_MODULE_7__.eventTableValue)(event)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("td", {
            children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatDate)(event.created_at)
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
        children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_8__.eventShortLabel)(event.event_type)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("small", {
        className: "cartlane-type-meta-xs",
        children: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_8__.formatDate)(event.created_at)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)("em", {
      className: "cartlane-type-data-sm cartlane-type-number",
      children: (0,_details_js__WEBPACK_IMPORTED_MODULE_7__.eventTableValue)(event)
    })]
  });
}

/***/ },

/***/ 26271
/*!*******************************************************!*\
  !*** ./src/js/components/analytics/events/Events.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ActivityRow: () => (/* reexport safe */ _EventTable_jsx__WEBPACK_IMPORTED_MODULE_0__.ActivityRow),
/* harmony export */   EventDrawer: () => (/* reexport safe */ _IntelligenceDrawer_jsx__WEBPACK_IMPORTED_MODULE_1__.EventDrawer),
/* harmony export */   RecentEventsPanel: () => (/* reexport safe */ _EventTable_jsx__WEBPACK_IMPORTED_MODULE_0__.RecentEventsPanel),
/* harmony export */   RecentEventsTable: () => (/* reexport safe */ _EventTable_jsx__WEBPACK_IMPORTED_MODULE_0__.RecentEventsTable),
/* harmony export */   analyticsEventInternals: () => (/* binding */ analyticsEventInternals)
/* harmony export */ });
/* harmony import */ var _EventTable_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EventTable.jsx */ 76844);
/* harmony import */ var _IntelligenceDrawer_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./IntelligenceDrawer.jsx */ 91150);
/* harmony import */ var _details_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./details.js */ 35588);



const analyticsEventInternals = {
  eventMetadata: _details_js__WEBPACK_IMPORTED_MODULE_2__.eventMetadata,
  eventReference: _details_js__WEBPACK_IMPORTED_MODULE_2__.eventReference,
  eventContextRows: _details_js__WEBPACK_IMPORTED_MODULE_2__.eventContextRows,
  eventMetadataRows: _details_js__WEBPACK_IMPORTED_MODULE_2__.eventMetadataRows,
  getRelatedRecord: _details_js__WEBPACK_IMPORTED_MODULE_2__.getRelatedRecord,
  TOP_LEVEL_KEYS: _details_js__WEBPACK_IMPORTED_MODULE_2__.TOP_LEVEL_KEYS
};

/***/ },

/***/ 91150
/*!*******************************************************************!*\
  !*** ./src/js/components/analytics/events/IntelligenceDrawer.jsx ***!
  \*******************************************************************/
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
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../lib/utils.js */ 29629);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _config_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./config.jsx */ 18874);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../shared/utils.js */ 86523);
/* harmony import */ var _details_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./details.js */ 35588);
/* harmony import */ var _useDrawerFocus_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./useDrawerFocus.js */ 30666);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-runtime */ 74848);










function EventDrawer({
  event,
  onClose
}) {
  const open = Boolean(event);
  const drawerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const previousEventIdRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const config = (0,_config_jsx__WEBPACK_IMPORTED_MODULE_6__.getEventConfig)(event?.event_type);
  const EventIcon = config.icon;
  const metadata = event ? (0,_details_js__WEBPACK_IMPORTED_MODULE_8__.eventMetadata)(event) : {};
  const reference = event ? (0,_details_js__WEBPACK_IMPORTED_MODULE_8__.eventReference)(event, metadata) : {
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Reference', 'cartlane'),
    value: '-'
  };
  const rows = event ? (0,_details_js__WEBPACK_IMPORTED_MODULE_8__.eventContextRows)(event, config, metadata) : [];
  const relatedRecord = event ? (0,_details_js__WEBPACK_IMPORTED_MODULE_8__.getRelatedRecord)(event, metadata, config) : null;
  const portalTarget = typeof document !== 'undefined' ? document.querySelector('.cartlane-admin-shell') : null;
  (0,_useDrawerFocus_js__WEBPACK_IMPORTED_MODULE_9__.useEventDrawerFocus)({
    open,
    drawerRef,
    eventId: event?.id,
    previousEventIdRef,
    onClose
  });
  const layer = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
    className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-ac-token-scope', 'cartlane-analytics-event-layer', open && 'is-open'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("div", {
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-event-backdrop', open && 'is-open'),
      onClick: onClose,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("aside", {
      ref: drawerRef,
      className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_4__.cn)('cartlane-analytics-event-drawer', open && 'is-open', `is-${config.tone}`, `is-${config.moduleKey}`),
      role: "dialog",
      "aria-modal": "true",
      "aria-hidden": !open,
      "aria-labelledby": "cartlaneAnalyticsEventTitle",
      tabIndex: -1,
      children: event ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("header", {
          className: "cartlane-analytics-event-drawer__header",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
            className: "cartlane-analytics-event-drawer__identity",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
              className: "cartlane-type-label",
              children: config.eyebrow
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("h2", {
              id: "cartlaneAnalyticsEventTitle",
              className: "cartlane-type-heading-md",
              "data-drawer-initial-focus": true,
              tabIndex: -1,
              children: config.title
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("p", {
              className: "cartlane-type-meta-xs",
              children: [(0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatDate)(event.created_at), " \xB7 ", reference.value]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
            className: "cartlane-analytics-event-drawer__actions",
            children: [relatedRecord ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("button", {
              type: "button",
              className: "cartlane-analytics-event-icon-button",
              onClick: () => (0,_details_js__WEBPACK_IMPORTED_MODULE_8__.openRelatedRecord)(relatedRecord),
              "aria-label": relatedRecord.label,
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
              })
            }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("button", {
              type: "button",
              className: "cartlane-analytics-event-drawer__close",
              onClick: onClose,
              "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Close event details', 'cartlane'),
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
                className: "h-4 w-4",
                "aria-hidden": "true"
              })
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
          className: "cartlane-analytics-event-drawer__body",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("section", {
            className: "cartlane-analytics-event-hero is-compact",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("span", {
              className: "cartlane-analytics-event-hero__icon",
              "aria-hidden": "true",
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(EventIcon, {
                className: "h-5 w-5"
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
              className: "cartlane-analytics-event-hero__content",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("strong", {
                children: config.note
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("small", {
                children: [config.source, " \xB7 ", config.status]
              })]
            }), Number(event.revenue || metadata.revenue || 0) > 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("b", {
              children: (0,_details_js__WEBPACK_IMPORTED_MODULE_8__.eventValue)(event, metadata) || (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_7__.formatMoney)(event.revenue)
            }) : null]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("section", {
            className: "cartlane-analytics-event-basic-context",
            "aria-labelledby": "cartlane-event-context-title",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("h3", {
              id: "cartlane-event-context-title",
              className: "cartlane-type-heading-sm",
              children: config.contextTitle
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("dl", {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dt", {
                  children: reference.label
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dd", {
                  children: reference.value
                })]
              }), rows.map(row => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dt", {
                  children: row.label
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("dd", {
                  children: row.value
                })]
              }, `${row.label}-${row.value}`))]
            })]
          })]
        })]
      }) : null
    })]
  });
  return portalTarget ? /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_3__.createPortal)(layer, portalTarget) : layer;
}

/***/ },

/***/ 18874
/*!*******************************************************!*\
  !*** ./src/js/components/analytics/events/config.jsx ***!
  \*******************************************************/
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
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../shared/utils.js */ 86523);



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
    title: (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_16__.eventLabel)(type),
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

/***/ 35588
/*!*******************************************************!*\
  !*** ./src/js/components/analytics/events/details.js ***!
  \*******************************************************/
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
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../lib/i18n.js */ 13758);
/* harmony import */ var _shared_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../shared/utils.js */ 86523);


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
  const rows = [[event?.order_id, row('order_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Order reference", "cartlane"), event?.order_id ? `#${event.order_id}` : null, false, 'primary')], [true, row('revenue', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Revenue", "cartlane"), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(event?.revenue), false, 'primary')], [config.source, row('source_module', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Source module", "cartlane"), config.source, false, 'primary')], [event?.created_at, row('recorded_at', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recorded at", "cartlane"), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatDate)(event?.created_at), false, 'primary')], [event?.id, row('event_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Event ID", "cartlane"), event?.id, false, 'supporting')], [event?.user_id, row('user_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("User ID", "cartlane"), event?.user_id ? `#${event.user_id}` : null, false, 'supporting')], [event?.session_id, row('session_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Session ID", "cartlane"), event?.session_id, true, 'technical')]];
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
  if (Number(event?.revenue || 0) > 0) return (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(event.revenue);
  if (hasValue(metadata.quantity)) return metadata.quantity;
  return (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(0);
}
function eventTableValue(event) {
  return Number(event?.revenue || 0) > 0 ? (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatMoney)(event.revenue) : '—';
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
    return count > 0 ? (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_1__.sprintfSafe)(/* translators: %s is the number of events in the resolved customer journey. */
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
  const rows = [[metadata.dimension, row('dimension', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Configuration area", "cartlane"), humanizeValue(metadata.dimension), false, 'primary')], [metadata.change_type, row('change_type', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Change type", "cartlane"), humanizeValue(metadata.change_type), false, 'primary')], [metadata.source, row('change_source', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Change source", "cartlane"), humanizeValue(metadata.source), false, 'primary')], [config.source, row('source_module', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Source module", "cartlane"), config.source, false, 'supporting')], [metadata.entity_id, row('entity_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Entity ID", "cartlane"), metadata.entity_id ? `#${metadata.entity_id}` : null, false, 'supporting')], [metadata.entity_status, row('entity_status', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Entity status", "cartlane"), humanizeValue(metadata.entity_status), false, 'supporting')], [event?.created_at, row('recorded_at', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Recorded at", "cartlane"), (0,_shared_utils_js__WEBPACK_IMPORTED_MODULE_1__.formatDate)(event?.created_at), false, 'supporting')], [event?.id, row('event_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Event ID", "cartlane"), event?.id, false, 'supporting')], [event?.user_id, row('user_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("User ID", "cartlane"), event?.user_id ? `#${event.user_id}` : null, false, 'supporting')], [event?.session_id, row('session_id', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)("Session ID", "cartlane"), event?.session_id, true, 'technical')]];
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

/***/ 30666
/*!**************************************************************!*\
  !*** ./src/js/components/analytics/events/useDrawerFocus.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useEventDrawerFocus: () => (/* binding */ useEventDrawerFocus)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const FOCUSABLE_DRAWER_SELECTOR = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const DRAWER_OPEN_CLASS = 'has-analytics-event-drawer';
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
    const shellNode = drawerNode?.closest('.cartlane-admin-shell');
    const previouslyFocused = document.activeElement;
    shellNode?.classList.add(DRAWER_OPEN_CLASS);
    const focusHandle = window.requestAnimationFrame(() => {
      focusWithoutScroll(initialFocusElement(drawerNode));
    });
    const handleKeyDown = keyboardEvent => {
      handleDrawerKeyDown(keyboardEvent, drawerNode, onCloseRef.current);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusHandle);
      document.removeEventListener('keydown', handleKeyDown);
      shellNode?.classList.remove(DRAWER_OPEN_CLASS);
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
      focusWithoutScroll(initialFocusElement(drawerRef.current));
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
function initialFocusElement(drawerNode) {
  return drawerNode?.querySelector('[data-drawer-initial-focus]') || drawerNode;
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
    trapDrawerFocus(keyboardEvent, drawerNode);
  }
}
function trapDrawerFocus(keyboardEvent, drawerNode) {
  const focusable = focusableDrawerElements(drawerNode);
  const initial = initialFocusElement(drawerNode);
  const active = document.activeElement;
  if (!focusable.length) {
    keyboardEvent.preventDefault();
    focusWithoutScroll(initial);
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (!drawerNode?.contains(active) || active === initial) {
    keyboardEvent.preventDefault();
    focusWithoutScroll(keyboardEvent.shiftKey ? last : first);
    return;
  }
  const nextElement = keyboardEvent.shiftKey ? last : first;
  const edgeElement = keyboardEvent.shiftKey ? first : last;
  if (active !== edgeElement) return;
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


/***/ },

/***/ 37741
/*!*********************************************!*\
  !*** ./src/css/routes/analytics/access.css ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);