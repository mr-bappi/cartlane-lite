"use strict";
(self["webpackChunkcartlane"] = self["webpackChunkcartlane"] || []).push([[952],{

/***/ 15904
/*!**************************************!*\
  !*** ./src/js/components/Orders.jsx ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Orders)
/* harmony export */ });
/* harmony import */ var _orders_OrdersWorkspace_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./orders/OrdersWorkspace.jsx */ 96651);
/* harmony import */ var _css_routes_orders_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../css/routes/orders.css */ 66927);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function Orders() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_orders_OrdersWorkspace_jsx__WEBPACK_IMPORTED_MODULE_0__.OrdersWorkspace, {});
}

/***/ },

/***/ 28859
/*!********************************************************!*\
  !*** ./src/js/components/orders/OrderActionDialog.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderActionDialog: () => (/* binding */ OrderActionDialog)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _ordersUtils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./ordersUtils.js */ 48729);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function dialogContent(actionKey, order) {
  const orderNumber = order?.number || order?.id || '';
  const total = (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_2__.formatOrderMoney)(order?.total, order?.currency);
  if (actionKey === 'confirm_payment') {
    return {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Confirm received payment?', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Confirm that you have received %1$s for order #%2$s. WooCommerce will record the payment and choose the correct paid status.', 'cartlane'), total, orderNumber),
      confirmLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Confirm received payment', 'cartlane')
    };
  }
  if (actionKey === 'mark_completed') {
    return {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Mark order completed?', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Mark order #%s completed only after fulfilment is finished.', 'cartlane'), orderNumber),
      confirmLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Mark completed', 'cartlane')
    };
  }
  return null;
}
function OrderActionDialog({
  action,
  error,
  loading,
  onConfirm,
  onOpenChange,
  order
}) {
  const actionKey = String(action?.key || '');
  if (!actionKey) return null;
  const content = dialogContent(actionKey, order);
  if (!content) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.ConfirmDialog, {
    open: true,
    title: content.title,
    description: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("span", {
      className: "cartlane-orders-action-dialog__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        children: content.description
      }), error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
        className: "cartlane-orders-action-dialog__error",
        role: "alert",
        children: error
      }) : null]
    }),
    confirmLabel: content.confirmLabel,
    confirmVariant: "primary",
    loading: loading,
    onConfirm: onConfirm,
    onOpenChange: onOpenChange
  });
}

/***/ },

/***/ 44432
/*!*********************************************************!*\
  !*** ./src/js/components/orders/OrderDetailsDrawer.jsx ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderDetailsDrawer: () => (/* binding */ OrderDetailsDrawer)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 8623);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 6770);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 41397);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lucide-react */ 82053);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _OrderStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./OrderStatusBadge.jsx */ 22602);
/* harmony import */ var _ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./ordersUtils.js */ 48729);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);






function DetailSection({
  children,
  title,
  variant = ''
}) {
  const className = `cartlane-orders-detail__section${variant ? ` is-${variant}` : ''}`;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("section", {
    className: className,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("h3", {
      className: "cartlane-orders-detail__section-title cartlane-type-heading-sm",
      children: title
    }), children]
  });
}
function ContactRow({
  icon: Icon,
  children
}) {
  if (!children) return null;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-orders-detail__contact-row cartlane-type-body",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(Icon, {
      width: 15,
      height: 15,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      children: children
    })]
  });
}
function AddressBlock({
  address
}) {
  const lines = (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderAddress)(address);
  if (!lines.length) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
      className: "cartlane-orders-detail__muted cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('No shipping address available.', 'cartlane')
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("address", {
    className: "cartlane-orders-detail__address cartlane-type-body",
    children: lines.map(line => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      children: line
    }, line))
  });
}
function OrderItems({
  currency,
  items = []
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("ul", {
    className: "cartlane-orders-detail__items",
    children: items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("li", {
      className: "cartlane-orders-detail__item",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-orders-detail__item-main",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
          className: "cartlane-type-label",
          children: item.name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Order item', 'cartlane')
        }), Array.isArray(item.meta) && item.meta.length ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
          className: "cartlane-orders-detail__item-meta cartlane-type-meta-xs",
          children: item.meta.map(entry => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
            className: "cartlane-orders-detail__item-option",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
              children: entry.key
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
              children: entry.value
            })]
          }, `${entry.key}-${entry.value}`))
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("span", {
        className: "cartlane-orders-detail__item-qty cartlane-type-meta-sm",
        children: ["\xD7 ", Number(item.quantity || 0)]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
        className: "cartlane-orders-detail__item-total cartlane-type-label",
        children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderMoney)(item.total, currency)
      })]
    }, item.id || `${item.product_id}-${item.name}`))
  });
}
function OrderTotals({
  currency,
  totals = {}
}) {
  const rows = [[(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Subtotal', 'cartlane'), totals.subtotal], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Discount', 'cartlane'), totals.discount_total ? -Number(totals.discount_total) : 0], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Shipping', 'cartlane'), totals.shipping_total], [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Tax', 'cartlane'), totals.tax_total]];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("dl", {
    className: "cartlane-orders-detail__totals",
    children: [rows.map(([label, value]) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-orders-detail__total-row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dt", {
        children: label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dd", {
        children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderMoney)(value, currency)
      })]
    }, label)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
      className: "cartlane-orders-detail__total-row is-grand-total",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dt", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Total', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("dd", {
        children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderMoney)(totals.total, currency)
      })]
    })]
  });
}
function ActivityList({
  activity = []
}) {
  if (!activity.length) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
      className: "cartlane-orders-detail__muted cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('No recent order activity.', 'cartlane')
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("ol", {
    className: "cartlane-orders-activity-timeline",
    children: activity.map((note, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("li", {
      className: `cartlane-orders-activity-timeline__item${index === 0 ? ' is-latest' : ''}`,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
        className: "cartlane-orders-activity-timeline__marker",
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-orders-activity-timeline__content",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
          className: "cartlane-type-body",
          children: note.content
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("time", {
          className: "cartlane-type-meta-xs",
          dateTime: note.date_created || undefined,
          children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderDate)(note.date_created)
        })]
      })]
    }, note.id || `${note.date_created}-${note.content}`))
  });
}
function DrawerLoadingState() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-orders-detail__loading",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
      className: "h-20 w-full"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
      className: "h-28 w-full"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
      className: "h-40 w-full"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
      className: "h-24 w-full"
    })]
  });
}
function OrderDetailsDrawer({
  data,
  error,
  isError,
  isLoading,
  isMutating,
  onClose,
  onPrimaryAction,
  onRetry,
  open,
  orderId,
  primaryAction,
  successMessage
}) {
  const orderNumber = data?.number || orderId || '';
  const primaryLabel = (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.orderActionLabel)(primaryAction?.key);
  const customer = data?.customer || {};
  const payment = data?.payment || {};
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.UIDialog, {
    open: open,
    onOpenChange: nextOpen => {
      if (!nextOpen && !isMutating) onClose();
    },
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.UIDrawerContent, {
      className: "cartlane-orders-drawer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.UIDialogHeader, {
        className: "cartlane-orders-drawer__header",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-orders-drawer__title-row",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.UIDialogTitle, {
            children: `Order #${orderNumber}`
          }), data ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OrderStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
            status: data.status,
            label: data.status_label
          }) : null]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.UIDialogDescription, {
          className: "screen-reader-text",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Order details', 'cartlane')
        }), data?.date_created ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("time", {
          className: "cartlane-orders-drawer__date cartlane-type-meta-xs",
          dateTime: data.date_created,
          children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderDate)(data.date_created)
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "cartlane-orders-drawer__body cartlane-scrollbar",
        children: [successMessage ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Alert, {
          type: "success",
          compact: true,
          children: successMessage
        }) : null, isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DrawerLoadingState, {}) : null, isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-orders-detail__error-state",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Alert, {
            type: "error",
            children: error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Order details could not be loaded.', 'cartlane')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Button, {
            variant: "outline",
            size: "sm",
            onClick: () => onRetry(),
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Try again', 'cartlane')
          })]
        }) : null, data && !isError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "cartlane-orders-detail",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailSection, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Customer', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
              className: "cartlane-orders-detail__customer",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
                className: "cartlane-type-label",
                children: customer.name || data.customer_name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Guest customer', 'cartlane')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ContactRow, {
                icon: lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"],
                children: customer.email || data.customer_email
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ContactRow, {
                icon: lucide_react__WEBPACK_IMPORTED_MODULE_4__["default"],
                children: customer.phone
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailSection, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Shipping', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
              className: "cartlane-orders-detail__location",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
                width: 15,
                height: 15,
                "aria-hidden": "true"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(AddressBlock, {
                address: data.shipping
              })]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailSection, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Items', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(OrderItems, {
              currency: data.currency,
              items: data.items
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailSection, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Order total', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(OrderTotals, {
              currency: data.currency,
              totals: data.totals
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailSection, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Payment', 'cartlane'),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
              className: "cartlane-orders-detail__payment",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
                  className: "cartlane-type-meta-xs",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Method', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
                  className: "cartlane-type-label",
                  children: payment.title || data.payment_title || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Payment method unavailable', 'cartlane')
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
                  className: "cartlane-type-meta-xs",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('State', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
                  className: "cartlane-type-label",
                  children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.paymentStateLabel)(data.action_state?.payment_state)
                })]
              }), payment.date_paid ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
                  className: "cartlane-type-meta-xs",
                  children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Paid', 'cartlane')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
                  className: "cartlane-type-label",
                  children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderDate)(payment.date_paid)
                })]
              }) : null]
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DetailSection, {
            title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Activity', 'cartlane'),
            variant: "activity",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(ActivityList, {
              activity: data.activity
            })
          })]
        }) : null]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("footer", {
        className: "cartlane-orders-drawer__footer",
        children: [data?.edit_url ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("a", {
          className: (0,_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.buttonVariants)({
            variant: 'outline',
            size: 'sm'
          }),
          href: data.edit_url,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Open in WooCommerce', 'cartlane'), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
            width: 14,
            height: 14,
            "aria-hidden": "true"
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {}), data && primaryLabel ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Button, {
          variant: "primary",
          size: "sm",
          disabled: isMutating,
          onClick: onPrimaryAction,
          children: primaryLabel
        }) : null]
      })]
    })
  });
}

/***/ },

/***/ 22602
/*!*******************************************************!*\
  !*** ./src/js/components/orders/OrderStatusBadge.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderStatusBadge: () => (/* binding */ OrderStatusBadge),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _ordersUtils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ordersUtils.js */ 48729);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function OrderStatusBadge({
  status,
  label
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.StatusBadge, {
    status: status,
    variant: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_1__.orderStatusVariant)(status),
    children: label || status
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OrderStatusBadge);

/***/ },

/***/ 99560
/*!*************************************************************!*\
  !*** ./src/js/components/orders/OrdersBulkActionDialog.jsx ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrdersBulkActionDialog: () => (/* binding */ OrdersBulkActionDialog),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



function OrdersBulkActionDialog({
  bulk
}) {
  if (!bulk.confirmOpen) return null;
  const count = bulk.selectedCount;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.ConfirmDialog, {
    open: true,
    title: count === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Mark selected order completed?', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Mark selected orders completed?', 'cartlane'),
    description: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("span", {
      className: "cartlane-orders-action-dialog__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Confirm fulfilment is finished for %d selected order(s).', 'cartlane'), count)
      }), bulk.error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "cartlane-orders-action-dialog__error",
        role: "alert",
        children: bulk.error
      }) : null]
    }),
    confirmLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Confirm completion', 'cartlane'),
    confirmVariant: "primary",
    loading: bulk.isCompleting,
    onConfirm: bulk.confirmComplete,
    onOpenChange: open => {
      if (!bulk.isCompleting) bulk.setConfirmOpen(open);
    }
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OrdersBulkActionDialog);

/***/ },

/***/ 65073
/*!********************************************************!*\
  !*** ./src/js/components/orders/OrdersBulkActions.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrdersBulkActions: () => (/* binding */ OrdersBulkActions),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 87379);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 69237);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);




function OrdersBulkActions({
  bulk
}) {
  if (!bulk.selectedCount) return null;
  const disabledReason = !bulk.canComplete ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Mark completed is available only when every selected order is eligible.', 'cartlane') : '';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-orders-bulk-bar",
    role: "region",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Bulk order actions', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-orders-bulk-bar__summary",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
        className: "cartlane-type-label",
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('%d selected', 'cartlane'), bulk.selectedCount)
      }), disabledReason ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        className: "cartlane-type-meta-xs",
        children: disabledReason
      }) : null]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "cartlane-orders-bulk-bar__actions",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Button, {
        variant: "outline",
        size: "sm",
        onClick: bulk.exportSelected,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
          width: 14,
          height: 14,
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Export selected', 'cartlane')]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Button, {
        variant: "primary",
        size: "sm",
        disabled: !bulk.canComplete || bulk.isCompleting,
        title: disabledReason,
        onClick: bulk.requestComplete,
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Mark completed', 'cartlane')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Button, {
        variant: "ghost",
        size: "sm",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Clear selection', 'cartlane'),
        onClick: bulk.clearSelection,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          width: 14,
          height: 14,
          "aria-hidden": "true"
        })
      })]
    })]
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OrdersBulkActions);

/***/ },

/***/ 7977
/*!****************************************************!*\
  !*** ./src/js/components/orders/OrdersFilters.jsx ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrdersFilters: () => (/* binding */ OrdersFilters),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 80268);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ 74848);





const EMPTY_FILTERS = {
  status: '',
  payment_method: '',
  date_from: '',
  date_to: '',
  min_total: '',
  max_total: ''
};
const STATUS_OPTIONS = [{
  value: '',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Any status', 'cartlane')
}, {
  value: 'pending',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Pending payment', 'cartlane')
}, {
  value: 'on-hold',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('On hold', 'cartlane')
}, {
  value: 'processing',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Processing', 'cartlane')
}, {
  value: 'completed',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Completed', 'cartlane')
}, {
  value: 'cancelled',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Cancelled', 'cartlane')
}, {
  value: 'refunded',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Refunded', 'cartlane')
}, {
  value: 'failed',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Failed', 'cartlane')
}];
function OrdersFilters({
  filters = EMPTY_FILTERS,
  hasActiveFilters = false,
  onApply,
  onReset,
  onSearchChange,
  paymentOptions = [],
  searchValue = '',
  view = 'all'
}) {
  const [open, setOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => ({
    ...EMPTY_FILTERS,
    ...filters
  }));
  const rootRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const activeCount = Object.values(filters || {}).filter(value => String(value || '').trim()).length;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (open) setDraft({
      ...EMPTY_FILTERS,
      ...filters
    });
  }, [filters, open]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!open) return undefined;
    const onPointerDown = event => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = event => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      rootRef.current?.querySelector('[aria-controls="cartlane-orders-filter-popover"]')?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);
  const updateDraft = (key, value) => setDraft(current => ({
    ...current,
    [key]: value
  }));
  const methods = [{
    value: '',
    label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Any payment method', 'cartlane')
  }, ...paymentOptions];
  const triggerLabel = activeCount ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Filters, %d active filters', 'cartlane'), activeCount) : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Filters', 'cartlane');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "cartlane-orders-filters",
    ref: rootRef,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.FilterToolbar, {
      search: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.SearchField, {
        ariaLabel: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Search orders', 'cartlane'),
        clearable: true,
        onChange: onSearchChange,
        placeholder: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Search by order, customer, or email…', 'cartlane'),
        value: searchValue
      }),
      action: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Button, {
        variant: hasActiveFilters || open ? 'secondary' : 'outline',
        size: "sm",
        "aria-expanded": open,
        "aria-haspopup": "dialog",
        "aria-controls": "cartlane-orders-filter-popover",
        "aria-label": triggerLabel,
        onClick: () => setOpen(current => !current),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
          width: 15,
          height: 15,
          "aria-hidden": "true"
        }), (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Filters', 'cartlane'), activeCount ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "cartlane-orders-filter-count",
          "aria-hidden": "true",
          children: activeCount
        }) : null]
      })
    }), open ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      id: "cartlane-orders-filter-popover",
      className: "cartlane-orders-filter-popover",
      role: "dialog",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Order filters', 'cartlane'),
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-orders-filter-popover__grid",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Select, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Order status', 'cartlane'),
          value: draft.status,
          onChange: value => updateDraft('status', value),
          options: STATUS_OPTIONS,
          disabled: view !== 'all'
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Select, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Payment method', 'cartlane'),
          value: draft.payment_method,
          onChange: value => updateDraft('payment_method', value),
          options: methods
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Input, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Date from', 'cartlane'),
          type: "date",
          value: draft.date_from,
          onChange: value => updateDraft('date_from', value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Input, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Date to', 'cartlane'),
          type: "date",
          value: draft.date_to,
          onChange: value => updateDraft('date_to', value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Input, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Minimum total', 'cartlane'),
          type: "number",
          min: "0",
          value: draft.min_total,
          onChange: value => updateDraft('min_total', value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Input, {
          label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Maximum total', 'cartlane'),
          type: "number",
          min: "0",
          value: draft.max_total,
          onChange: value => updateDraft('max_total', value)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "cartlane-orders-filter-popover__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Button, {
          variant: "ghost",
          size: "sm",
          onClick: () => {
            setDraft(EMPTY_FILTERS);
            onReset?.();
            setOpen(false);
          },
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Reset filters', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_2__.Button, {
          variant: "primary",
          size: "sm",
          onClick: () => {
            onApply?.(draft);
            setOpen(false);
          },
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_3__.__)('Apply filters', 'cartlane')
        })]
      })]
    }) : null]
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OrdersFilters);

/***/ },

/***/ 21740
/*!******************************************************!*\
  !*** ./src/js/components/orders/OrdersSkeletons.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrdersSkeleton: () => (/* binding */ OrdersSkeleton),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ 74848);


function OrdersSkeleton() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
    className: "cartlane-orders-skeleton",
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
      className: "cartlane-orders-skeleton__tabs",
      children: Array.from({
        length: 4
      }, (_, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: "cartlane-orders-skeleton__tab"
      }, index))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
      className: "cartlane-orders-skeleton__toolbar"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
      className: "cartlane-orders-skeleton__table",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: "cartlane-orders-skeleton__header"
      }), Array.from({
        length: 6
      }, (_, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_0__.Skeleton, {
        className: "cartlane-orders-skeleton__row"
      }, index))]
    })]
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OrdersSkeleton);

/***/ },

/***/ 81461
/*!******************************************************!*\
  !*** ./src/js/components/orders/OrdersStatusNav.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrdersStatusNav: () => (/* binding */ OrdersStatusNav)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _lib_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/utils.js */ 29629);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ 74848);



const VIEWS = [{
  key: 'all',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('All', 'cartlane')
}, {
  key: 'needs_action',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Needs action', 'cartlane')
}, {
  key: 'processing',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Processing', 'cartlane')
}, {
  key: 'completed',
  label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Completed', 'cartlane')
}];
function OrdersStatusNav({
  counts = {},
  value = 'all',
  onChange
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("nav", {
    className: "cartlane-orders-status-nav",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Order queue views', 'cartlane'),
    children: VIEWS.map(view => {
      const count = Number(counts?.[view.key] || 0);
      const active = value === view.key;
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("button", {
        type: "button",
        className: (0,_lib_utils_js__WEBPACK_IMPORTED_MODULE_1__.cn)('cartlane-orders-status-nav__item cartlane-focus-ring', active && 'is-active', view.key === 'needs_action' && count > 0 && 'has-attention'),
        "aria-pressed": active,
        "aria-label": `${view.label}, ${count} ${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('orders', 'cartlane')}`,
        onClick: () => onChange?.(view.key),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          children: view.label
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          className: "cartlane-orders-status-nav__count",
          children: count
        })]
      }, view.key);
    })
  });
}

/***/ },

/***/ 50956
/*!**************************************************!*\
  !*** ./src/js/components/orders/OrdersTable.jsx ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrdersTable: () => (/* binding */ OrdersTable),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 53729);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 15426);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lucide-react */ 55645);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _OrderStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./OrderStatusBadge.jsx */ 22602);
/* harmony import */ var _ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./ordersUtils.js */ 48729);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ 74848);







function SelectionCheckbox({
  checked,
  indeterminate = false,
  label,
  onChange
}) {
  const inputRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("label", {
    className: "cartlane-orders-check",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("input", {
      ref: inputRef,
      className: "sr-only",
      type: "checkbox",
      checked: checked,
      "aria-label": label,
      onChange: event => onChange?.(event.target.checked)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "cartlane-orders-check__box",
      "aria-hidden": "true",
      children: indeterminate ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_3__["default"], {
        width: 12,
        height: 12
      }) : checked ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        width: 12,
        height: 12
      }) : null
    })]
  });
}
function selectionColumn(selection) {
  return {
    key: 'selection',
    headerClassName: 'cartlane-orders-table__selection',
    cellClassName: 'cartlane-orders-table__selection',
    header: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SelectionCheckbox, {
      checked: selection.allVisibleSelected,
      indeterminate: selection.someVisibleSelected && !selection.allVisibleSelected,
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Select all orders on this page', 'cartlane'),
      onChange: () => selection.onToggleAll?.()
    }),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(SelectionCheckbox, {
      checked: selection.selectedIds.includes(Number(order.id)),
      label: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Select order #%s', 'cartlane'), order.number),
      onChange: () => selection.onToggleOrder?.(order.id)
    })
  };
}
function OrderIdentity({
  order,
  onOpen
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-orders-order-cell",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("button", {
      type: "button",
      className: "cartlane-orders-order-link cartlane-focus-ring",
      "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Open order #%s', 'cartlane'), order.number),
      onClick: () => onOpen?.(order.id),
      children: ["#", order.number]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "cartlane-orders-order-cell__meta cartlane-type-meta-xs",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.sprintf)(order.item_count === 1 ? (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('%d item', 'cartlane') : (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('%d items', 'cartlane'), order.item_count || 0)
    })]
  });
}
function CustomerCell({
  order
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
    className: "cartlane-orders-customer-cell",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "cartlane-orders-customer-cell__name cartlane-type-label",
      children: order.customer_name || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Guest', 'cartlane')
    }), order.customer_email ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "cartlane-type-meta-xs",
      children: order.customer_email
    }) : null]
  });
}
function PreviewOrderButton({
  order,
  onOpen
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.Button, {
    variant: "ghost",
    size: "sm",
    className: "cartlane-orders-preview-button",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Preview order #%s', 'cartlane'), order.number),
    onClick: () => onOpen?.(order.id),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
      width: 16,
      height: 16,
      "aria-hidden": "true"
    })
  });
}
function defaultColumns(onOpen, selection) {
  return [selectionColumn(selection), {
    key: 'order',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Order', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(OrderIdentity, {
      order: order,
      onOpen: onOpen
    })
  }, {
    key: 'customer',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Customer', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(CustomerCell, {
      order: order
    })
  }, {
    key: 'payment',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Payment', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      children: order.payment_title || order.payment_method || '—'
    })
  }, {
    key: 'total',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Total', 'cartlane'),
    cellClassName: 'cartlane-orders-table__total',
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderMoney)(order.total, order.currency)
    })
  }, {
    key: 'status',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Status', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OrderStatusBadge_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
      status: order.status,
      label: order.status_label
    })
  }, {
    key: 'date',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Date', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("time", {
      dateTime: order.date_created || undefined,
      title: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderDate)(order.date_created),
      children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatRelativeOrderDate)(order.date_created)
    })
  }, {
    key: 'action',
    header: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "sr-only",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Preview', 'cartlane')
    }),
    cellClassName: 'cartlane-orders-table__action',
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(PreviewOrderButton, {
      order: order,
      onOpen: onOpen
    })
  }];
}
function needsActionColumns(onOpen, selection) {
  return [selectionColumn(selection), {
    key: 'order',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Order', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(OrderIdentity, {
      order: order,
      onOpen: onOpen
    })
  }, {
    key: 'customer',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Customer', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(CustomerCell, {
      order: order
    })
  }, {
    key: 'reason',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Reason', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.attentionReasonLabel)(order.action_state?.attention_reason)
    })
  }, {
    key: 'total',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Total', 'cartlane'),
    cellClassName: 'cartlane-orders-table__total',
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderMoney)(order.total, order.currency)
    })
  }, {
    key: 'waiting',
    header: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Waiting', 'cartlane'),
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("time", {
      dateTime: order.date_created || undefined,
      title: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatOrderDate)(order.date_created),
      children: (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_7__.formatRelativeOrderDate)(order.date_created)
    })
  }, {
    key: 'action',
    header: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
      className: "sr-only",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_5__.__)('Preview', 'cartlane')
    }),
    cellClassName: 'cartlane-orders-table__action',
    render: order => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(PreviewOrderButton, {
      order: order,
      onOpen: onOpen
    })
  }];
}
function OrdersTable({
  emptyState,
  onOpenOrder,
  rows = [],
  selection,
  view = 'all'
}) {
  const safeSelection = selection || {
    selectedIds: [],
    allVisibleSelected: false,
    someVisibleSelected: false
  };
  const columns = view === 'needs_action' ? needsActionColumns(onOpenOrder, safeSelection) : defaultColumns(onOpenOrder, safeSelection);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_4__.DataTable, {
    className: "cartlane-orders-table",
    tableClassName: "cartlane-orders-table__table",
    columns: columns,
    rows: rows,
    getRowKey: order => order.id,
    emptyState: emptyState
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OrdersTable);

/***/ },

/***/ 96651
/*!******************************************************!*\
  !*** ./src/js/components/orders/OrdersWorkspace.jsx ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrdersWorkspace: () => (/* binding */ OrdersWorkspace),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide-react */ 60526);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-react */ 34413);
/* harmony import */ var lucide_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide-react */ 18820);
/* harmony import */ var _UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../UI/index.jsx */ 57692);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);
/* harmony import */ var _ordersUtils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ordersUtils.js */ 48729);
/* harmony import */ var _OrderActionDialog_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./OrderActionDialog.jsx */ 28859);
/* harmony import */ var _OrdersBulkActionDialog_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./OrdersBulkActionDialog.jsx */ 99560);
/* harmony import */ var _OrdersBulkActions_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./OrdersBulkActions.jsx */ 65073);
/* harmony import */ var _OrderDetailsDrawer_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./OrderDetailsDrawer.jsx */ 44432);
/* harmony import */ var _OrdersFilters_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./OrdersFilters.jsx */ 7977);
/* harmony import */ var _OrdersSkeletons_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./OrdersSkeletons.jsx */ 21740);
/* harmony import */ var _OrdersStatusNav_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./OrdersStatusNav.jsx */ 81461);
/* harmony import */ var _OrdersTable_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./OrdersTable.jsx */ 50956);
/* harmony import */ var _useOrderDetailController_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./useOrderDetailController.js */ 4087);
/* harmony import */ var _useOrdersBulkActions_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./useOrdersBulkActions.js */ 9274);
/* harmony import */ var _useOrdersController_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./useOrdersController.js */ 99225);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! react/jsx-runtime */ 74848);
















function emptyStateFor({
  counts,
  hasAdvancedFilters,
  hasSearch,
  view
}) {
  if (view === 'needs_action') {
    return {
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        width: 20,
        height: 20,
        "aria-hidden": "true"
      }),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('No orders need attention', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Manual-payment and on-hold review queues are clear.', 'cartlane')
    };
  }
  if (view === 'all' && !hasAdvancedFilters && !hasSearch && Number(counts?.all || 0) === 0) {
    return {
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_1__["default"], {
        width: 20,
        height: 20,
        "aria-hidden": "true"
      }),
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('No orders yet', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('New WooCommerce orders will appear here automatically.', 'cartlane')
    };
  }
  return {
    icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_2__["default"], {
      width: 20,
      height: 20,
      "aria-hidden": "true"
    }),
    title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('No orders match your filters', 'cartlane'),
    description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Adjust the current search or filters to widen the queue.', 'cartlane')
  };
}
function OrdersPagination({
  page,
  total,
  totalPages,
  onPageChange
}) {
  if (totalPages <= 1) return null;
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + 4);
  const pages = [];
  for (let current = start; current <= end; current += 1) pages.push(current);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
    className: "cartlane-orders-pagination",
    "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Orders pagination', 'cartlane'),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
      className: "cartlane-orders-pagination__summary cartlane-type-meta-sm",
      children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('%d orders', 'cartlane'), total)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
      className: "cartlane-orders-pagination__controls",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Button, {
        variant: "outline",
        size: "sm",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Previous page', 'cartlane'),
        disabled: page <= 1,
        onClick: () => onPageChange(page - 1),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Previous', 'cartlane')
      }), pages.map(pageNumber => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Button, {
        variant: pageNumber === page ? 'secondary' : 'ghost',
        size: "sm",
        "aria-current": pageNumber === page ? 'page' : undefined,
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.sprintf)((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Page %d', 'cartlane'), pageNumber),
        onClick: () => onPageChange(pageNumber),
        children: pageNumber
      }, pageNumber)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Button, {
        variant: "outline",
        size: "sm",
        "aria-label": (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Next page', 'cartlane'),
        disabled: page >= totalPages,
        onClick: () => onPageChange(page + 1),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Next', 'cartlane')
      })]
    })]
  });
}
function OrdersWorkspace() {
  const state = (0,_useOrdersController_js__WEBPACK_IMPORTED_MODULE_16__.useOrdersController)();
  const detail = (0,_useOrderDetailController_js__WEBPACK_IMPORTED_MODULE_14__.useOrderDetailController)();
  const data = state.data;
  const counts = data?.counts || {};
  const items = data?.items || [];
  const bulk = (0,_useOrdersBulkActions_js__WEBPACK_IMPORTED_MODULE_15__.useOrdersBulkActions)(items);
  const empty = emptyStateFor(state);
  const paymentOptions = (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_5__.buildPaymentOptions)(items);
  const initialLoading = state.isLoading && !data;
  const criticalError = state.isError && !data;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.PageShell, {
    className: "cartlane-orders-page",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.PageHeader, {
      title: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Orders', 'cartlane'),
      description: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Review and manage store orders without leaving CartLane.', 'cartlane')
    }), initialLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrdersSkeletons_jsx__WEBPACK_IMPORTED_MODULE_11__.OrdersSkeleton, {}) : null, criticalError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
      className: "cartlane-orders-error-state",
      role: "alert",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(lucide_react__WEBPACK_IMPORTED_MODULE_0__["default"], {
        width: 22,
        height: 22,
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("h2", {
          className: "cartlane-type-heading-sm",
          children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Orders could not be loaded', 'cartlane')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("p", {
          className: "cartlane-type-body",
          children: state.error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('WooCommerce order data is temporarily unavailable.', 'cartlane')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Button, {
        variant: "outline",
        size: "sm",
        onClick: () => state.refetch(),
        children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Try again', 'cartlane')
      })]
    }) : null, !initialLoading && !criticalError ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("section", {
      className: "cartlane-orders-workspace",
      "aria-busy": state.isFetching,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrdersStatusNav_jsx__WEBPACK_IMPORTED_MODULE_12__.OrdersStatusNav, {
        counts: counts,
        value: state.view,
        onChange: state.setView
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrdersFilters_jsx__WEBPACK_IMPORTED_MODULE_10__.OrdersFilters, {
        filters: state.filters,
        hasActiveFilters: state.hasAdvancedFilters,
        onApply: state.applyFilters,
        onReset: state.resetFilters,
        onSearchChange: state.setSearchInput,
        paymentOptions: paymentOptions,
        searchValue: state.searchInput,
        view: state.view
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrdersBulkActions_jsx__WEBPACK_IMPORTED_MODULE_8__.OrdersBulkActions, {
        bulk: bulk
      }), state.isError && data ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Alert, {
        type: "error",
        compact: true,
        children: state.error?.message || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('The order queue could not be refreshed. Existing rows are still shown.', 'cartlane')
      }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrdersTable_jsx__WEBPACK_IMPORTED_MODULE_13__.OrdersTable, {
        rows: items,
        view: state.view,
        onOpenOrder: state.openOrder,
        selection: {
          selectedIds: bulk.selectedIds,
          allVisibleSelected: bulk.allVisibleSelected,
          someVisibleSelected: bulk.someVisibleSelected,
          onToggleOrder: bulk.toggleOrder,
          onToggleAll: bulk.toggleAll
        },
        emptyState: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.EmptyState, {
          icon: empty.icon,
          title: empty.title,
          description: empty.description,
          action: state.hasAdvancedFilters ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_UI_index_jsx__WEBPACK_IMPORTED_MODULE_3__.Button, {
            variant: "outline",
            size: "sm",
            onClick: state.resetFilters,
            children: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_4__.__)('Reset filters', 'cartlane')
          }) : null
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(OrdersPagination, {
        page: Number(data?.page || state.page || 1),
        total: Number(data?.total || 0),
        totalPages: Number(data?.total_pages || 0),
        onPageChange: state.setPage
      })]
    }) : null, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrderDetailsDrawer_jsx__WEBPACK_IMPORTED_MODULE_9__.OrderDetailsDrawer, {
      data: detail.data,
      error: detail.error,
      isError: detail.isError,
      isLoading: detail.isLoading,
      isMutating: detail.isMutating,
      onClose: detail.closeDrawer,
      onPrimaryAction: detail.requestPrimaryAction,
      onRetry: detail.refetch,
      open: detail.open,
      orderId: detail.orderId,
      primaryAction: detail.primaryAction,
      successMessage: detail.successMessage
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrdersBulkActionDialog_jsx__WEBPACK_IMPORTED_MODULE_7__.OrdersBulkActionDialog, {
      bulk: bulk
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_OrderActionDialog_jsx__WEBPACK_IMPORTED_MODULE_6__.OrderActionDialog, {
      action: detail.requestedAction,
      error: detail.actionError,
      loading: detail.isMutating,
      onConfirm: detail.confirmAction,
      onOpenChange: open => {
        if (!open && !detail.isMutating) detail.setRequestedAction(null);
      },
      order: detail.data
    })]
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OrdersWorkspace);

/***/ },

/***/ 48729
/*!*************************************************!*\
  !*** ./src/js/components/orders/ordersUtils.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   attentionReasonLabel: () => (/* binding */ attentionReasonLabel),
/* harmony export */   buildOrdersCsv: () => (/* binding */ buildOrdersCsv),
/* harmony export */   buildPaymentOptions: () => (/* binding */ buildPaymentOptions),
/* harmony export */   formatOrderAddress: () => (/* binding */ formatOrderAddress),
/* harmony export */   formatOrderDate: () => (/* binding */ formatOrderDate),
/* harmony export */   formatOrderMoney: () => (/* binding */ formatOrderMoney),
/* harmony export */   formatRelativeOrderDate: () => (/* binding */ formatRelativeOrderDate),
/* harmony export */   orderActionLabel: () => (/* binding */ orderActionLabel),
/* harmony export */   orderStatusVariant: () => (/* binding */ orderStatusVariant),
/* harmony export */   paymentStateLabel: () => (/* binding */ paymentStateLabel)
/* harmony export */ });
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);

function formatOrderMoney(value, currency = 'USD') {
  const amount = Number(value || 0);
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 2
    }).format(amount);
  } catch {
    return `${currency || 'USD'} ${amount.toFixed(2)}`;
  }
}
function formatOrderDate(value) {
  if (!value) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Unknown date', 'cartlane');
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Unknown date', 'cartlane');
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(date);
}
function formatRelativeOrderDate(value, now = Date.now()) {
  if (!value) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Unknown', 'cartlane');
  const timestamp = new Date(value).getTime();
  if (Number.isNaN(timestamp)) return (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Unknown', 'cartlane');
  const minutes = Math.max(0, Math.round((now - timestamp) / 60_000));
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(hours / 24);
  return `${days}d`;
}
function orderStatusVariant(status) {
  const variants = {
    completed: 'success',
    processing: 'info',
    'on-hold': 'warning',
    pending: 'warning',
    failed: 'danger',
    cancelled: 'neutral',
    refunded: 'neutral'
  };
  return variants[String(status || '').toLowerCase()] || 'neutral';
}
function attentionReasonLabel(reason) {
  const labels = {
    manual_payment_confirmation: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Confirm received payment', 'cartlane'),
    on_hold_review: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review order', 'cartlane')
  };
  return labels[reason] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Review order', 'cartlane');
}
function buildPaymentOptions(items = []) {
  const options = new Map([['bacs', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Bank transfer', 'cartlane')], ['cheque', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Cheque', 'cartlane')], ['cod', (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Cash on delivery', 'cartlane')]]);
  items.forEach(order => {
    const value = String(order?.payment_method || '').trim();
    if (!value) return;
    options.set(value, order?.payment_title || value);
  });
  return [...options].map(([value, label]) => ({
    value,
    label
  }));
}
function orderActionLabel(actionKey) {
  const labels = {
    confirm_payment: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Confirm payment & process', 'cartlane'),
    mark_completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Mark order completed', 'cartlane')
  };
  return labels[actionKey] || '';
}
function formatOrderAddress(address = {}) {
  const name = [address.first_name, address.last_name].filter(Boolean).join(' ');
  const locality = [address.city, address.state, address.postcode].filter(Boolean).join(', ');
  return [name, address.company, address.address_1, address.address_2, locality, address.country].filter(Boolean);
}
function paymentStateLabel(state) {
  const labels = {
    paid: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Paid', 'cartlane'),
    awaiting_manual_confirmation: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Awaiting payment confirmation', 'cartlane'),
    pending: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Payment pending', 'cartlane'),
    failed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Payment failed', 'cartlane'),
    unpaid: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Unpaid', 'cartlane')
  };
  return labels[state] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Payment status unavailable', 'cartlane');
}
function csvValue(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}
function buildOrdersCsv(rows = []) {
  const header = ['Order', 'Customer', 'Email', 'Payment', 'Total', 'Currency', 'Status', 'Date'];
  const body = rows.map(order => [`#${order.number || order.id || ''}`, order.customer_name || '', order.customer_email || '', order.payment_title || order.payment_method || '', order.total ?? '', order.currency || '', order.status_label || order.status || '', order.date_created || '']);
  return [header, ...body].map(row => row.map(csvValue).join(',')).join('\n');
}

/***/ },

/***/ 4087
/*!**************************************************************!*\
  !*** ./src/js/components/orders/useOrderDetailController.js ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useOrderDetailController: () => (/* binding */ useOrderDetailController)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/i18n.js */ 13758);





const ALLOWED_ORDER_ACTIONS = new Set(['confirm_payment', 'mark_completed']);
const ACTION_SUCCESS_MESSAGES = {
  confirm_payment: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Payment confirmed in WooCommerce.', 'cartlane'),
  mark_completed: (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Order marked completed in WooCommerce.', 'cartlane')
};
function readOrderId(searchParams) {
  const value = Number.parseInt(searchParams.get('order') || '', 10);
  return Number.isFinite(value) && value > 0 ? value : 0;
}
function useOrderDetailController() {
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useQueryClient)();
  const [searchParams, setSearchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_4__.useSearchParams)();
  const [requestedAction, setRequestedAction] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [successMessage, setSuccessMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [actionStarting, setActionStarting] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const actionLockRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  const orderId = readOrderId(searchParams);
  const detailQuery = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['orders', 'detail', orderId],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.getOrder(orderId),
    enabled: orderId > 0,
    staleTime: 15_000
  });
  const primaryAction = detailQuery.data?.action_state?.primary_action || null;
  const rawPrimaryActionKey = String(primaryAction?.key || '');
  const primaryActionKey = ALLOWED_ORDER_ACTIONS.has(rawPrimaryActionKey) ? rawPrimaryActionKey : '';
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setRequestedAction(null);
    setSuccessMessage('');
  }, [orderId]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!requestedAction) return;
    if (requestedAction.key !== primaryActionKey) {
      setRequestedAction(null);
    }
  }, [primaryActionKey, requestedAction]);
  const mutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_3__.useMutation)({
    mutationFn: ({
      action
    }) => _api_index_js__WEBPACK_IMPORTED_MODULE_5__.api.runOrderAction(orderId, action),
    onSuccess: async (_result, variables) => {
      setRequestedAction(null);
      setSuccessMessage(ACTION_SUCCESS_MESSAGES[variables.action] || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_6__.__)('Order updated in WooCommerce.', 'cartlane'));
      await Promise.all([queryClient.invalidateQueries({
        queryKey: ['orders', 'detail', orderId]
      }), queryClient.invalidateQueries({
        queryKey: ['orders', 'list']
      })]);
    },
    onSettled: () => {
      actionLockRef.current = false;
      setActionStarting(false);
    }
  });
  const isMutating = actionStarting || mutation.isPending;
  const closeDrawer = () => {
    if (isMutating) return;
    setSearchParams(current => {
      const next = new window.URLSearchParams(current);
      next.delete('order');
      return next;
    });
  };
  const requestPrimaryAction = () => {
    if (!primaryActionKey || isMutating) return;
    setRequestedAction({
      ...primaryAction,
      key: primaryActionKey
    });
    mutation.reset();
  };
  const confirmAction = () => {
    if (!requestedAction?.key || isMutating || actionLockRef.current) return;
    actionLockRef.current = true;
    setActionStarting(true);
    mutation.mutate({
      action: requestedAction.key
    });
  };
  return {
    actionError: mutation.error?.message || '',
    confirmAction,
    closeDrawer,
    data: detailQuery.data || null,
    error: detailQuery.error,
    isError: detailQuery.isError,
    isLoading: detailQuery.isLoading,
    isMutating,
    open: orderId > 0,
    orderId,
    primaryAction: primaryActionKey ? primaryAction : null,
    refetch: detailQuery.refetch,
    requestPrimaryAction,
    requestedAction,
    setRequestedAction,
    successMessage
  };
}

/***/ },

/***/ 9274
/*!**********************************************************!*\
  !*** ./src/js/components/orders/useOrdersBulkActions.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useOrdersBulkActions: () => (/* binding */ useOrdersBulkActions)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97665);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tanstack/react-query */ 94747);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../api/index.js */ 60107);
/* harmony import */ var _ordersUtils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./ordersUtils.js */ 48729);




function downloadCsv(rows) {
  const csv = (0,_ordersUtils_js__WEBPACK_IMPORTED_MODULE_4__.buildOrdersCsv)(rows);
  const link = document.createElement('a');
  link.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
  link.download = 'cartlane-orders.csv';
  link.click();
}
function useOrdersBulkActions(rows = []) {
  const queryClient = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQueryClient)();
  const [selectedIds, setSelectedIds] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [confirmOpen, setConfirmOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const visibleIds = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => rows.map(row => Number(row.id)), [rows]);
  const selectedRows = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => rows.filter(row => selectedIds.includes(Number(row.id))), [rows, selectedIds]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setSelectedIds(current => {
      const next = current.filter(id => visibleIds.includes(id));
      return next.length === current.length ? current : next;
    });
  }, [visibleIds]);
  const allVisibleSelected = rows.length > 0 && visibleIds.every(id => selectedIds.includes(id));
  const someVisibleSelected = visibleIds.some(id => selectedIds.includes(id));
  const canComplete = selectedRows.length > 0 && selectedRows.every(row => row.action_state?.primary_action?.key === 'mark_completed');
  const mutation = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_2__.useMutation)({
    mutationFn: async ids => {
      const results = await Promise.allSettled(ids.map(id => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.runOrderAction(id, 'mark_completed')));
      const failures = results.filter(result => result.status === 'rejected');
      if (failures.length) {
        throw new Error(`${failures.length} selected order${failures.length === 1 ? '' : 's'} could not be completed.`);
      }
      return results;
    },
    onSuccess() {
      setSelectedIds([]);
      setConfirmOpen(false);
      setError('');
    },
    onError(err) {
      setError(err?.message || 'Selected orders could not be completed.');
    },
    onSettled() {
      queryClient.invalidateQueries({
        queryKey: ['orders', 'list']
      });
      queryClient.invalidateQueries({
        queryKey: ['dashboard', 'overview']
      });
    }
  });
  return {
    selectedIds,
    selectedRows,
    selectedCount: selectedRows.length,
    allVisibleSelected,
    someVisibleSelected,
    canComplete,
    confirmOpen,
    error,
    isCompleting: mutation.isPending,
    toggleOrder(orderId) {
      const id = Number(orderId);
      setSelectedIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
    },
    toggleAll() {
      setSelectedIds(current => {
        if (allVisibleSelected) return current.filter(id => !visibleIds.includes(id));
        return Array.from(new Set([...current, ...visibleIds]));
      });
    },
    clearSelection() {
      setSelectedIds([]);
      setError('');
    },
    exportSelected() {
      if (selectedRows.length) downloadCsv(selectedRows);
    },
    requestComplete() {
      if (!canComplete) return;
      setError('');
      setConfirmOpen(true);
    },
    setConfirmOpen,
    confirmComplete() {
      if (!canComplete || mutation.isPending) return;
      mutation.mutate(selectedRows.map(row => Number(row.id)));
    }
  };
}

/***/ },

/***/ 99225
/*!*********************************************************!*\
  !*** ./src/js/components/orders/useOrdersController.js ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FILTER_KEYS: () => (/* binding */ FILTER_KEYS),
/* harmony export */   SEARCH_DEBOUNCE_MS: () => (/* binding */ SEARCH_DEBOUNCE_MS),
/* harmony export */   useOrdersController: () => (/* binding */ useOrdersController)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 41594);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tanstack/react-query */ 97286);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ 84976);
/* harmony import */ var _api_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../api/index.js */ 60107);




const FILTER_KEYS = ['status', 'payment_method', 'date_from', 'date_to', 'min_total', 'max_total'];
const VALID_VIEWS = new Set(['all', 'needs_action', 'processing', 'completed']);
const SEARCH_DEBOUNCE_MS = 300;
function readView(params) {
  const rawView = params.get('view') || 'all';
  const view = rawView === 'needs-action' ? 'needs_action' : rawView;
  return VALID_VIEWS.has(view) ? view : 'all';
}
function readPage(params) {
  const page = Number.parseInt(params.get('page') || '1', 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}
function setOrDelete(params, key, value) {
  const nextValue = String(value ?? '').trim();
  if (nextValue) params.set(key, nextValue);else params.delete(key);
}
function useOrdersController() {
  const [searchParams, setSearchParams] = (0,react_router_dom__WEBPACK_IMPORTED_MODULE_2__.useSearchParams)();
  const [searchInput, setSearchInput] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => searchParams.get('search') || '');
  const view = readView(searchParams);
  const page = readPage(searchParams);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const currentSearch = searchParams.get('search') || '';
    if (searchInput === currentSearch) return undefined;
    const timer = window.setTimeout(() => {
      setSearchParams(current => {
        const next = new window.URLSearchParams(current);
        setOrDelete(next, 'search', searchInput);
        next.delete('page');
        return next;
      });
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [searchInput, searchParams, setSearchParams]);
  const filters = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const result = {};
    FILTER_KEYS.forEach(key => {
      const value = searchParams.get(key) || '';
      if (value) result[key] = value;
    });
    return result;
  }, [searchParams]);
  const queryParams = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    view,
    page,
    per_page: 20,
    search: searchParams.get('search') || '',
    ...filters
  }), [filters, page, searchParams, view]);
  const query = (0,_tanstack_react_query__WEBPACK_IMPORTED_MODULE_1__.useQuery)({
    queryKey: ['orders', 'list', queryParams],
    queryFn: () => _api_index_js__WEBPACK_IMPORTED_MODULE_3__.api.getOrders(queryParams),
    placeholderData: previous => previous,
    staleTime: 30_000
  });
  const updateParams = mutator => {
    setSearchParams(current => {
      const next = new window.URLSearchParams(current);
      mutator(next);
      return next;
    });
  };
  const setView = nextView => updateParams(next => {
    if (nextView && nextView !== 'all') next.set('view', nextView);else next.delete('view');
    next.delete('page');
  });
  const setPage = nextPage => updateParams(next => {
    const normalized = Math.max(1, Number(nextPage) || 1);
    if (normalized === 1) next.delete('page');else next.set('page', String(normalized));
  });
  const applyFilters = nextFilters => updateParams(next => {
    FILTER_KEYS.forEach(key => setOrDelete(next, key, nextFilters?.[key]));
    next.delete('page');
  });
  const resetFilters = () => updateParams(next => {
    FILTER_KEYS.forEach(key => next.delete(key));
    next.delete('page');
  });
  const openOrder = orderId => updateParams(next => {
    setOrDelete(next, 'order', orderId);
  });
  const hasAdvancedFilters = FILTER_KEYS.some(key => Boolean(filters[key]));
  const hasSearch = Boolean(searchParams.get('search'));
  return {
    ...query,
    data: query.data || null,
    view,
    page,
    filters,
    searchInput,
    setSearchInput,
    setView,
    setPage,
    applyFilters,
    resetFilters,
    openOrder,
    hasAdvancedFilters,
    hasSearch,
    selectedOrderId: searchParams.get('order') || ''
  };
}


/***/ },

/***/ 66927
/*!***********************************!*\
  !*** ./src/css/routes/orders.css ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

}]);