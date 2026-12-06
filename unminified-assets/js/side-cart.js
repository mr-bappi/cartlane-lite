/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 13758
/*!****************************!*\
  !*** ./src/js/lib/i18n.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __: () => (/* binding */ __),
/* harmony export */   _x: () => (/* binding */ _x),
/* harmony export */   sprintf: () => (/* binding */ sprintf)
/* harmony export */ });
function __(text, domain = 'cartlane') {
  const i18n = typeof window !== 'undefined' ? window.wp?.i18n : null;
  if (i18n && typeof i18n.__ === 'function') {
    return i18n.__(text, domain);
  }
  return text;
}
function _x(text, context, domain = 'cartlane') {
  const i18n = typeof window !== 'undefined' ? window.wp?.i18n : null;
  if (i18n && typeof i18n._x === 'function') {
    return i18n._x(text, context, domain);
  }
  return text;
}
function sprintf(format, ...args) {
  const i18n = typeof window !== 'undefined' ? window.wp?.i18n : null;
  if (i18n && typeof i18n.sprintf === 'function') {
    return i18n.sprintf(format, ...args);
  }
  let index = 0;
  return String(format).replace(/%(?:(\d+)\$)?[sd]/g, (_match, position) => {
    if (position) {
      return String(args[Number(position) - 1] ?? '');
    }
    return String(args[index++] ?? '');
  });
}

/***/ },

/***/ 85804
/*!************************************!*\
  !*** ./src/js/lib/numberFormat.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   groupIntegerDigits: () => (/* binding */ groupIntegerDigits)
/* harmony export */ });
function groupIntegerDigits(value, separator = ',') {
  const digits = String(value ?? '');
  if (digits.length <= 3) {
    return digits;
  }
  const firstGroupLength = digits.length % 3 || 3;
  const groups = [digits.slice(0, firstGroupLength)];
  for (let index = firstGroupLength; index < digits.length; index += 3) {
    groups.push(digits.slice(index, index + 3));
  }
  return groups.join(separator);
}

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**************************************!*\
  !*** ./src/js/frontend/side-cart.js ***!
  \**************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _lib_numberFormat_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../lib/numberFormat.js */ 85804);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);


(() => {
  const config = window.cartlaneCart;
  if (!config || !config.ajaxUrl || !config.nonce) {
    return;
  }
  const overlay = document.getElementById('cartlane-cart-overlay');
  const drawer = document.getElementById('cartlane-cart-drawer');
  const trigger = document.getElementById('cartlane-cart-trigger');
  const cartItemsWrapper = document.getElementById('cartlane-cart-items-wrapper');
  const recommendationsWrapper = document.getElementById('cartlane-cart-recommendations');
  const couponMessage = document.getElementById('cartlane-coupon-msg');
  const couponInput = document.getElementById('cartlane-coupon-input');
  const couponToggle = document.getElementById('cartlane-coupon-toggle');
  const couponPanel = document.getElementById('cartlane-coupon-panel');
  const couponToggleAction = couponToggle?.querySelector('.cartlane-coupon-toggle__action');
  const liveRegion = document.getElementById('cartlane-cart-live');
  const couponSection = document.getElementById('cartlane-cart-coupon-section');
  const footerSection = document.getElementById('cartlane-cart-footer-section');
  const appliedCoupons = document.getElementById('cartlane-applied-coupons');
  const checkoutButton = document.querySelector('.cartlane-checkout-btn .cartlane-btn-total');
  const subtotalLabel = document.getElementById('cartlane-subtotal');
  const shippingRow = document.getElementById('cartlane-shipping-row');
  const shippingValue = document.getElementById('cartlane-shipping-value');
  const discountRow = document.getElementById('cartlane-discount-row');
  const discountValue = document.getElementById('cartlane-discount-value');
  const shippingBar = document.querySelector('.cartlane-shipping-bar');
  const shippingFill = document.querySelector('.cartlane-shipping-bar__fill');
  const shippingText = document.querySelector('.cartlane-shipping-bar__text');
  const shippingPill = document.querySelector('.cartlane-shipping-bar__pill');
  const openMode = ['smart', 'manual'].includes(config?.openMode) ? config.openMode : 'always';
  const smartStateKey = 'cartlane_side_cart_auto_open_suppressed';
  const focusableSelector = ['a[href]', 'button:not([disabled])', 'input:not([disabled])', 'select:not([disabled])', 'textarea:not([disabled])', '[tabindex]:not([tabindex="-1"])'].join(',');
  let lastFocusedElement = null;
  let wooCommerceEvents = null;
  const trackedRecommendationImpressions = new Set();
  let onboardingSideCartOpenTracked = false;
  let liveSideCartOpenTracked = false;
  let hideCartTimer = null;
  if (!overlay || !drawer || !trigger || !cartItemsWrapper) {
    return;
  }
  if (typeof window.cartlaneSideCartTeardown === 'function') {
    window.cartlaneSideCartTeardown();
  }
  const eventController = typeof window.AbortController === 'function' ? new window.AbortController() : null;
  const managedEventOptions = eventController ? {
    signal: eventController.signal
  } : undefined;
  const decodeHtmlEntities = value => {
    const raw = String(value ?? '');
    if (!raw.includes('&')) {
      return raw.replace(/\u00a0/g, ' ').trim();
    }
    const doc = window.document;
    const el = doc.createElement('textarea');
    el.innerHTML = raw;
    return String(el.value || raw).replace(/\u00a0/g, ' ').trim();
  };
  const resolveAjaxErrorMessage = (result, fallbackMessage) => {
    const fallback = decodeHtmlEntities(fallbackMessage || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Something went wrong.', 'cartlane'));
    const data = result && typeof result === 'object' ? result.data : null;
    if (typeof data === 'string' && data.trim() !== '') {
      return decodeHtmlEntities(data);
    }
    if (data && typeof data === 'object') {
      for (const candidate of [data.message, data.error, data.detail]) {
        if (typeof candidate === 'string' && candidate.trim() !== '') {
          return decodeHtmlEntities(candidate);
        }
      }
    }
    if (result && typeof result === 'object' && typeof result.message === 'string' && result.message.trim() !== '') {
      return decodeHtmlEntities(result.message);
    }
    return fallback;
  };
  const resolveCurrency = () => {
    if (config && typeof config.currency === 'object' && config.currency) {
      return {
        symbol: decodeHtmlEntities(config.currency.symbol || '$'),
        code: String(config.currency.code || ''),
        position: String(config.currency.position || 'left'),
        decimals: Number.isFinite(Number(config.currency.decimals)) ? Math.max(0, Number(config.currency.decimals)) : 2,
        decimalSeparator: String(config.currency.decimalSeparator || '.'),
        thousandSeparator: String(config.currency.thousandSeparator || ',')
      };
    }
    return {
      symbol: decodeHtmlEntities(config?.currency || '$'),
      code: '',
      position: 'left',
      decimals: 2,
      decimalSeparator: '.',
      thousandSeparator: ','
    };
  };
  const currency = resolveCurrency();
  const formatNumber = value => {
    const amount = Number(value || 0);
    const fixed = Math.max(0, amount).toFixed(currency.decimals);
    const parts = fixed.split('.');
    parts[0] = (0,_lib_numberFormat_js__WEBPACK_IMPORTED_MODULE_0__.groupIntegerDigits)(parts[0], currency.thousandSeparator);
    return parts.length > 1 ? `${parts[0]}${currency.decimalSeparator}${parts[1]}` : parts[0];
  };
  const formatCurrency = value => {
    const fixed = formatNumber(value);
    switch (currency.position) {
      case 'left_space':
        return `${currency.symbol} ${fixed}`;
      case 'right':
        return `${fixed}${currency.symbol}`;
      case 'right_space':
        return `${fixed} ${currency.symbol}`;
      case 'left':
      default:
        return `${currency.symbol}${fixed}`;
    }
  };
  const escapeHtml = value => {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  };
  const readSmartSuppressed = () => {
    if (openMode !== 'smart') {
      return false;
    }
    try {
      return window.sessionStorage.getItem(smartStateKey) === '1';
    } catch (error) {
      return false;
    }
  };
  const writeSmartSuppressed = suppressed => {
    if (openMode !== 'smart') {
      return;
    }
    try {
      if (suppressed) {
        window.sessionStorage.setItem(smartStateKey, '1');
      } else {
        window.sessionStorage.removeItem(smartStateKey);
      }
    } catch (error) {
      // Ignore storage access errors.
    }
  };
  const setBodyLock = open => {
    const body = document.body;
    const docEl = document.documentElement;
    const hasStableScrollbarGutter = window.CSS && typeof window.CSS.supports === 'function' && window.CSS.supports('scrollbar-gutter: stable');
    if (open && !hasStableScrollbarGutter) {
      const scrollbarGap = Math.max(0, window.innerWidth - docEl.clientWidth);
      if (!body.dataset.cartlaneOriginalPaddingRight) {
        body.dataset.cartlaneOriginalPaddingRight = window.getComputedStyle(body).paddingRight || '0px';
      }
      body.style.paddingRight = `${scrollbarGap}px`;
    } else if (!open && body.dataset.cartlaneOriginalPaddingRight) {
      body.style.paddingRight = body.dataset.cartlaneOriginalPaddingRight;
      delete body.dataset.cartlaneOriginalPaddingRight;
    } else if (!open) {
      body.style.paddingRight = '';
    }
    document.body.classList.toggle('cartlane-cart-open', open);
    document.documentElement.classList.toggle('cartlane-cart-open', open);
  };
  const isCartOpen = () => drawer.classList.contains('is-open');
  const getFocusableElements = () => {
    return Array.from(drawer.querySelectorAll(focusableSelector)).filter(element => {
      return element instanceof window.HTMLElement && element.offsetParent !== null;
    });
  };
  const focusDrawer = () => {
    window.requestAnimationFrame(() => {
      const closeButton = drawer.querySelector('.cartlane-cart-close');
      const focusable = getFocusableElements();
      const target = closeButton instanceof window.HTMLElement ? closeButton : focusable[0];
      if (target) {
        target.focus({
          preventScroll: true
        });
      }
    });
  };
  const restoreFocus = () => {
    const target = lastFocusedElement instanceof window.HTMLElement && document.contains(lastFocusedElement) ? lastFocusedElement : trigger;
    target.focus({
      preventScroll: true
    });
    lastFocusedElement = null;
  };
  const announceCartUpdate = (data, fallbackMessage) => {
    if (!liveRegion) {
      return;
    }
    const count = Number(data?.item_count || 0);
    const countLabel = count === 1 ? config.i18n?.itemInCart || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('item in cart', 'cartlane') : config.i18n?.itemsInCart || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('items in cart', 'cartlane');
    const message = fallbackMessage || config.i18n?.cartUpdated || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Cart updated.', 'cartlane');
    liveRegion.textContent = `${message} ${count} ${countLabel}.`;
  };
  const trapFocus = event => {
    if (event.key !== 'Tab' || !isCartOpen()) {
      return;
    }
    const focusable = getFocusableElements();
    if (focusable.length === 0) {
      event.preventDefault();
      drawer.focus({
        preventScroll: true
      });
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (!drawer.contains(active)) {
      event.preventDefault();
      first.focus({
        preventScroll: true
      });
      return;
    }
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus({
        preventScroll: true
      });
      return;
    }
    if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus({
        preventScroll: true
      });
    }
  };
  const openCart = (source = 'manual') => {
    if (!isCartOpen()) {
      lastFocusedElement = document.activeElement instanceof window.HTMLElement ? document.activeElement : trigger;
    }
    if (hideCartTimer) {
      window.clearTimeout(hideCartTimer);
      hideCartTimer = null;
    }
    overlay.hidden = false;
    drawer.hidden = false;
    overlay.classList.add('is-open');
    drawer.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    drawer.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');
    setBodyLock(true);
    focusDrawer();
    trackSideCartOpen();
    if (source === 'manual') {
      writeSmartSuppressed(false);
    }
  };
  const closeCart = (source = 'manual') => {
    overlay.classList.remove('is-open');
    drawer.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-hidden', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    setBodyLock(false);
    restoreFocus();
    hideCartTimer = window.setTimeout(() => {
      if (!isCartOpen()) {
        overlay.hidden = true;
        drawer.hidden = true;
      }
      hideCartTimer = null;
    }, 300);
    if (source === 'manual') {
      writeSmartSuppressed(true);
    }
  };
  const isBusyElement = element => {
    return element instanceof window.Element && Boolean(element.closest('[data-cartlane-busy="true"]'));
  };
  const setBusyState = (container, isBusy) => {
    if (!(container instanceof window.HTMLElement)) {
      return;
    }
    container.classList.toggle('is-loading', isBusy);
    if (isBusy) {
      container.dataset.cartlaneBusy = 'true';
      container.setAttribute('aria-busy', 'true');
    } else {
      delete container.dataset.cartlaneBusy;
      container.removeAttribute('aria-busy');
    }
    const controls = container.matches('button, input, select, textarea') ? [container] : Array.from(container.querySelectorAll('button, input, select, textarea'));
    controls.forEach(control => {
      if (!(control instanceof window.HTMLButtonElement) && !(control instanceof window.HTMLInputElement) && !(control instanceof window.HTMLSelectElement) && !(control instanceof window.HTMLTextAreaElement)) {
        return;
      }
      if (isBusy) {
        if (!control.dataset.cartlaneWasDisabled) {
          control.dataset.cartlaneWasDisabled = control.disabled ? 'true' : 'false';
        }
        control.disabled = true;
        control.setAttribute('aria-disabled', 'true');
      } else {
        control.disabled = control.dataset.cartlaneWasDisabled === 'true';
        control.removeAttribute('aria-disabled');
        delete control.dataset.cartlaneWasDisabled;
      }
    });
  };
  const setCouponMessage = (message, type) => {
    if (!couponMessage) {
      return;
    }
    couponMessage.textContent = decodeHtmlEntities(message || '');
    couponMessage.classList.remove('is-error', 'is-success');
    if (type === 'error') {
      couponMessage.classList.add('is-error');
    }
    if (type === 'success') {
      couponMessage.classList.add('is-success');
    }
  };
  const setCouponPanelOpen = (isOpen, shouldFocusInput = false) => {
    if (!couponToggle || !couponPanel) {
      return;
    }
    couponToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    couponPanel.hidden = !isOpen;
    couponPanel.classList.toggle('is-open', isOpen);
    if (couponToggleAction) {
      couponToggleAction.textContent = isOpen ? config.i18n?.hideCouponForm || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Hide', 'cartlane') : config.i18n?.applyCode || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Apply code', 'cartlane');
    }
    if (isOpen && shouldFocusInput) {
      window.requestAnimationFrame(() => {
        couponInput?.focus({
          preventScroll: true
        });
      });
    }
  };
  const postAjax = async (action, payload = {}) => {
    const body = new window.URLSearchParams({
      action,
      nonce: config.nonce,
      ...payload
    });
    const response = await fetch(config.ajaxUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
      },
      body: body.toString(),
      credentials: 'same-origin'
    });
    return response.json();
  };
  const trackSideCartOpen = () => {
    if (config?.onboardingTest?.active) {
      trackOnboardingSideCartOpen();
      return;
    }
    if (liveSideCartOpenTracked) {
      return;
    }
    const storageKey = 'cartlaneLiveSideCartOpen';
    try {
      if (window.sessionStorage?.getItem(storageKey) === '1') {
        liveSideCartOpenTracked = true;
        return;
      }
    } catch {
      // Storage can be unavailable in privacy-restricted browsers.
    }
    liveSideCartOpenTracked = true;
    postAjax('cartlane_track_side_cart_open').then(result => {
      if (!result?.success) {
        liveSideCartOpenTracked = false;
        return;
      }
      try {
        window.sessionStorage?.setItem(storageKey, '1');
      } catch {
        // WooCommerce session deduplication remains authoritative.
      }
    }).catch(() => {
      liveSideCartOpenTracked = false;
    });
  };
  const trackOnboardingSideCartOpen = () => {
    const session = config?.onboardingTest;
    if (!session?.active || !session?.sessionId || onboardingSideCartOpenTracked) {
      return;
    }
    const storageKey = `cartlaneOnboardingSideCartOpen:${session.sessionId}`;
    try {
      if (window.sessionStorage?.getItem(storageKey) === '1') {
        onboardingSideCartOpenTracked = true;
        return;
      }
    } catch {
      // Storage can be unavailable in privacy-restricted browsers.
    }
    onboardingSideCartOpenTracked = true;
    postAjax('cartlane_track_onboarding_test_event', {
      event: 'side_cart_open'
    }).then(result => {
      if (!result?.success) {
        onboardingSideCartOpenTracked = false;
        return;
      }
      try {
        window.sessionStorage?.setItem(storageKey, '1');
      } catch {
        // The server-side session remains authoritative.
      }
    }).catch(() => {
      onboardingSideCartOpenTracked = false;
    });
  };
  const trackRecommendationEvent = (eventName, item) => {
    const campaignId = Number(item?.campaign_id || item?.campaignId || 0);
    const productId = Number(item?.id || item?.product_id || item?.productId || 0);
    if (!campaignId || !productId) {
      return;
    }
    postAjax('cartlane_track_recommendation_event', {
      event: eventName,
      campaign_id: campaignId,
      product_id: productId,
      placement: item?.placement || 'side_cart',
      recommendation_type: item?.recommendation_type || item?.recommendationType || 'cart_recommendation',
      source: 'side_cart'
    }).catch(() => {});
  };
  const trackRecommendationImpressions = items => {
    items.forEach(item => {
      const key = `${item?.campaign_id || item?.campaignId || 0}:${item?.id || item?.product_id || item?.productId || 0}`;
      if (trackedRecommendationImpressions.has(key)) {
        return;
      }
      trackedRecommendationImpressions.add(key);
      trackRecommendationEvent('impression', item);
    });
  };
  const renderItems = items => {
    const hasItems = Array.isArray(items) && items.length > 0;
    if (couponSection) {
      couponSection.classList.toggle('cartlane-cart-section--hidden', !hasItems);
    }
    if (footerSection) {
      footerSection.classList.toggle('cartlane-cart-section--hidden', !hasItems);
    }
    if (shippingBar) {
      shippingBar.classList.toggle('cartlane-cart-section--hidden', !hasItems);
    }
    if (!hasItems) {
      setCouponPanelOpen(false);
    }
    if (!Array.isArray(items) || items.length === 0) {
      const emptyText = config.i18n?.emptyCart || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Your cart is empty', 'cartlane');
      const browseText = config.i18n?.browseProducts || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Browse products', 'cartlane');
      const shopUrl = config.shopUrl || config.cartUrl || '/';
      cartItemsWrapper.innerHTML = `
        <div class="cartlane-cart-empty">
          <div class="cartlane-cart-empty__art" aria-hidden="true">
            <svg class="cartlane-cart-empty__svg" width="112" height="112" viewBox="0 0 112 112" fill="none" focusable="false">
              <circle class="cartlane-cart-empty__halo" cx="56" cy="56" r="48"/>
              <path class="cartlane-cart-empty__shadow" d="M35 82.5C35 79.5 39.8 77 46 77H68C74.2 77 79 79.5 79 82.5C79 85.5 74.2 88 68 88H46C39.8 88 35 85.5 35 82.5Z"/>
              <path class="cartlane-cart-empty__basket" d="M33.5 41H82.5L77.8 70.5C77.1 75.1 73.2 78.5 68.6 78.5H47.4C42.8 78.5 38.9 75.1 38.2 70.5L33.5 41Z"/>
              <path class="cartlane-cart-empty__basket-lip" d="M31 41H85"/>
              <path class="cartlane-cart-empty__handle" d="M43.5 41C45.8 31.8 50.1 27 56 27C61.9 27 66.2 31.8 68.5 41"/>
              <path class="cartlane-cart-empty__line" d="M47 52H69"/>
              <path class="cartlane-cart-empty__line cartlane-cart-empty__line--short" d="M49 62H63"/>
              <circle class="cartlane-cart-empty__dot" cx="39" cy="31" r="3.5"/>
              <circle class="cartlane-cart-empty__dot cartlane-cart-empty__dot--muted" cx="77" cy="30" r="2.5"/>
              <path class="cartlane-cart-empty__spark" d="M82 54L85 57L82 60L79 57L82 54Z"/>
            </svg>
          </div>
          <p>${escapeHtml(emptyText)}</p>
          <a class="cartlane-btn cartlane-btn--outline cartlane-cart-browse-btn" href="${escapeHtml(shopUrl)}">${escapeHtml(browseText)}</a>
        </div>
      `;
      return;
    }
    const rows = items.map(item => {
      const variation = Array.isArray(item.variation) ? item.variation.map(entry => `<span>${escapeHtml(entry.label || '')}: ${escapeHtml(entry.value || '')}</span>`).join('') : '';
      const displayName = item.name || item.full_name || '';
      const priceValue = Number(item.line_total_value ?? 0);
      const regularLineValue = Number(item.line_regular_value || 0);
      const priceText = formatCurrency(priceValue);
      const regularPriceText = regularLineValue > priceValue ? formatCurrency(regularLineValue) : '';
      const priceHtml = `
          <span class="cartlane-cart-item__price-current">${escapeHtml(priceText)}</span>
          ${regularPriceText ? `<del class="cartlane-cart-item__price-regular">${escapeHtml(regularPriceText)}</del>` : ''}
        `;
      return `
          <li class="cartlane-cart-item" data-key="${escapeHtml(item.key || '')}">
            <div class="cartlane-cart-item__image">
              <a href="${escapeHtml(item.permalink || '#')}">
                <img src="${escapeHtml(item.image || '')}" alt="${escapeHtml(displayName)}" width="80" height="80" loading="lazy">
              </a>
            </div>
            <div class="cartlane-cart-item__details">
              <div class="cartlane-cart-item__top">
                <a class="cartlane-cart-item__name" href="${escapeHtml(item.permalink || '#')}">${escapeHtml(displayName)}</a>
                <button class="cartlane-cart-item__remove" data-key="${escapeHtml(item.key || '')}" aria-label="${escapeHtml(`${config.i18n?.removeItem || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Remove item', 'cartlane')}: ${displayName}`)}">×</button>
              </div>
              ${variation ? `<div class="cartlane-cart-item__variation">${variation}</div>` : ''}
              <div class="cartlane-cart-item__bottom">
                <div class="cartlane-qty-control" data-key="${escapeHtml(item.key || '')}" data-max="${escapeHtml(item.max_qty || 99)}">
                  <button class="cartlane-qty-btn cartlane-qty-minus" aria-label="${escapeHtml(config.i18n?.decreaseQuantity || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Decrease quantity', 'cartlane'))}">−</button>
                  <span class="cartlane-qty-value">${Number(item.quantity || 0)}</span>
                  <button class="cartlane-qty-btn cartlane-qty-plus" aria-label="${escapeHtml(config.i18n?.increaseQuantity || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Increase quantity', 'cartlane'))}">+</button>
                </div>
                <span class="cartlane-cart-item__price">${priceHtml}</span>
              </div>
            </div>
          </li>
        `;
    }).join('');
    cartItemsWrapper.innerHTML = `<ul class="cartlane-cart-items" role="list">${rows}</ul>`;
  };
  const renderRecommendations = recommendations => {
    if (!recommendationsWrapper) {
      return;
    }
    const items = Array.isArray(recommendations) ? recommendations : [];
    recommendationsWrapper.classList.toggle('cartlane-cart-section--hidden', items.length === 0);
    if (items.length === 0) {
      recommendationsWrapper.innerHTML = '';
      return;
    }
    const rows = items.map(item => {
      const name = item.name || '';
      const priceValue = Number(item.price_value || 0);
      const regularPriceValue = Number(item.regular_price_value || 0);
      const priceText = String(item.price_text || formatCurrency(priceValue));
      const regularPrice = String(item.regular_price_text || (regularPriceValue > priceValue ? formatCurrency(regularPriceValue) : ''));
      const campaignId = item.campaign_id || item.campaignId || '';
      const placement = item.placement || 'side_cart';
      const recommendationType = item.recommendation_type || item.recommendationType || 'cart_recommendation';
      return `
          <li class="cartlane-recommendation" data-product-id="${escapeHtml(item.id || '')}" data-campaign-id="${escapeHtml(campaignId)}" data-placement="${escapeHtml(placement)}" data-recommendation-type="${escapeHtml(recommendationType)}">
            <a class="cartlane-recommendation__image" href="${escapeHtml(item.permalink || '#')}">
              <img src="${escapeHtml(item.image || '')}" alt="${escapeHtml(name)}" width="52" height="52" loading="lazy">
            </a>
            <div class="cartlane-recommendation__content">
              <a class="cartlane-recommendation__name" href="${escapeHtml(item.permalink || '#')}">${escapeHtml(name)}</a>
              <span class="cartlane-recommendation__price">
                <span>${escapeHtml(priceText)}</span>
                ${regularPrice ? `<del>${escapeHtml(regularPrice)}</del>` : ''}
              </span>
            </div>
            <button class="cartlane-recommendation-add" type="button" data-product-id="${escapeHtml(item.id || '')}" data-campaign-id="${escapeHtml(campaignId)}" data-placement="${escapeHtml(placement)}" data-recommendation-type="${escapeHtml(recommendationType)}">
              ${escapeHtml(config.i18n?.addRecommendation || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Add', 'cartlane'))}
            </button>
          </li>
        `;
    }).join('');
    trackRecommendationImpressions(items);
    recommendationsWrapper.innerHTML = `
      <section class="cartlane-recommendations" aria-label="${escapeHtml(config.i18n?.recommendedForYou || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recommended for you', 'cartlane'))}">
        <div class="cartlane-recommendations__header">
          <div>
            <p class="cartlane-recommendations__eyebrow">${escapeHtml(config.i18n?.recommendedForYou || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recommended for you', 'cartlane'))}</p>
            <p class="cartlane-recommendations__subtitle">${escapeHtml(config.i18n?.recommendedSubtitle || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Add a relevant product before checkout.', 'cartlane'))}</p>
          </div>
        </div>
        <ul class="cartlane-recommendations__list" role="list">${rows}</ul>
      </section>
    `;
  };
  const renderCounters = data => {
    const count = Number(data.item_count || 0);
    const countBadge = document.querySelector('.cartlane-cart-count-badge');
    let floatingCount = trigger.querySelector('.cartlane-cart-count');
    if (countBadge) {
      countBadge.textContent = String(count);
    }
    if (count > 0 && !floatingCount) {
      floatingCount = document.createElement('span');
      floatingCount.className = 'cartlane-cart-count';
      trigger.appendChild(floatingCount);
    }
    if (count > 0 && floatingCount) {
      floatingCount.textContent = String(count);
    } else if (count === 0 && floatingCount) {
      floatingCount.remove();
      writeSmartSuppressed(false);
    }
    if (checkoutButton) {
      checkoutButton.textContent = formatCurrency(data.total_value ?? 0);
    }
    if (subtotalLabel) {
      subtotalLabel.textContent = formatCurrency(data.subtotal_value ?? 0);
    }
    if (shippingRow && shippingValue) {
      const shippingNeeded = data.shipping_needed ? true : false;
      const shippingTotal = Number(data.shipping_total_value || 0);
      shippingRow.classList.toggle('cartlane-cart-section--hidden', !shippingNeeded);
      shippingValue.textContent = shippingTotal > 0 ? formatCurrency(shippingTotal) : config.i18n?.shippingCalculated || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Calculated at checkout', 'cartlane');
    }
    if (discountRow && discountValue) {
      const discount = Number(data.discount_value || 0);
      discountRow.classList.toggle('cartlane-cart-section--hidden', discount <= 0);
      discountValue.textContent = `−${formatCurrency(discount)}`;
    }
    if (appliedCoupons) {
      const coupons = Array.isArray(data.coupons) ? data.coupons : [];
      appliedCoupons.classList.toggle('cartlane-cart-section--hidden', coupons.length === 0);
      appliedCoupons.innerHTML = coupons.map(coupon => `
            <span class="cartlane-coupon-tag">
              ${escapeHtml(coupon)}
              <button class="cartlane-coupon-remove" data-coupon="${escapeHtml(coupon)}" aria-label="${escapeHtml(`${config.i18n?.removeCoupon || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Remove coupon', 'cartlane')} ${coupon}`)}">×</button>
            </span>
          `).join('');
    }
    if (shippingFill && typeof data.free_shipping_progress !== 'undefined') {
      const progress = Number(data.free_shipping_progress || 0);
      shippingFill.style.width = `${Math.max(0, Math.min(100, progress))}%`;
      shippingFill.setAttribute('data-progress', String(progress));
    }
    if (shippingBar && typeof data.free_shipping_unlocked !== 'undefined') {
      const isUnlocked = data.free_shipping_unlocked ? true : false;
      shippingBar.classList.toggle('cartlane-shipping-bar--unlocked', isUnlocked);
    }
    if (shippingText && typeof data.free_shipping_unlocked !== 'undefined') {
      const isUnlocked = data.free_shipping_unlocked ? true : false;
      shippingText.textContent = isUnlocked ? config.i18n?.freeShippingUnlocked || config.i18n?.freeShipping || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('You qualify for free shipping', 'cartlane') : config.i18n?.freeShippingPending || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Add more to qualify for free shipping', 'cartlane');
    }
    if (shippingPill) {
      const isUnlocked = data.free_shipping_unlocked ? true : false;
      shippingPill.classList.toggle('is-unlocked', isUnlocked);
      if (isUnlocked) {
        shippingPill.textContent = config.i18n?.freeShippingUnlockedShort || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Qualified', 'cartlane');
      } else {
        const remaining = Number(data.free_shipping_remaining_value || 0);
        shippingPill.innerHTML = `
          <span class="cartlane-shipping-bar__remaining" data-cartlane-shipping-remaining>${escapeHtml(formatCurrency(remaining))}</span>
          <span class="cartlane-shipping-bar__pill-label">${escapeHtml(config.i18n?.leftLabel || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('left', 'cartlane'))}</span>
        `;
      }
    }
  };
  let cartRefreshRequest = 0;
  let cartRefreshTimer = null;
  const renderCartData = data => {
    const normalized = data && typeof data === 'object' ? data : {};
    renderItems(normalized.items || []);
    renderCounters(normalized);
    renderRecommendations(normalized.recommendations || []);
  };
  const refreshCartData = async () => {
    const requestId = ++cartRefreshRequest;
    const result = await postAjax('cartlane_get_cart');
    if (!result?.success) {
      throw new Error(resolveAjaxErrorMessage(result, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Could not refresh cart.', 'cartlane')));
    }
    if (requestId !== cartRefreshRequest) {
      return null;
    }
    const data = result.data || {};
    renderCartData(data);
    return data;
  };
  const applyMutationData = data => {
    cartRefreshRequest += 1;
    renderCartData(data || {});
  };
  const requestWooCommerceFragmentRefresh = () => {
    if (typeof window.jQuery !== 'function') {
      return;
    }
    const body = window.jQuery(document.body);
    if (body && typeof body.trigger === 'function') {
      body.trigger('wc_fragment_refresh');
    }
  };
  const queueCartRefresh = ({
    openAfter = false,
    delay = 80
  } = {}) => {
    if (cartRefreshTimer) {
      window.clearTimeout(cartRefreshTimer);
    }
    cartRefreshTimer = window.setTimeout(() => {
      cartRefreshTimer = null;
      refreshCartData().then(() => {
        if (!openAfter || openMode === 'manual' || openMode === 'smart' && readSmartSuppressed()) {
          return;
        }
        openCart('auto');
      }).catch(() => {
        if (!openAfter || openMode === 'manual' || openMode === 'smart' && readSmartSuppressed()) {
          return;
        }
        openCart('auto');
      });
    }, Math.max(0, Number(delay) || 0));
  };
  const queueOpenAfterAddToCart = (delay = 450) => {
    queueCartRefresh({
      openAfter: true,
      delay
    });
  };
  const updateQuantity = async (key, quantity) => {
    const result = await postAjax('cartlane_update_item', {
      cart_item_key: key,
      quantity
    });
    if (!result?.success) {
      throw new Error(resolveAjaxErrorMessage(result, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Could not update cart item.', 'cartlane')));
    }
    applyMutationData(result.data || {});
    announceCartUpdate(result.data || {});
    requestWooCommerceFragmentRefresh();
  };
  const removeItem = async key => {
    const result = await postAjax('cartlane_remove_item', {
      cart_item_key: key
    });
    if (!result?.success) {
      throw new Error(resolveAjaxErrorMessage(result, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Could not remove cart item.', 'cartlane')));
    }
    applyMutationData(result.data || {});
    announceCartUpdate(result.data || {}, config.i18n?.itemRemoved || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Item removed.', 'cartlane'));
    requestWooCommerceFragmentRefresh();
  };
  const applyCoupon = async couponCode => {
    const result = await postAjax('cartlane_apply_coupon', {
      coupon_code: couponCode
    });
    if (!result?.success) {
      throw new Error(resolveAjaxErrorMessage(result, config.i18n?.couponError || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Invalid coupon code.', 'cartlane')));
    }
    applyMutationData(result.data || {});
    announceCartUpdate(result.data || {}, result.data?.message || config.i18n?.couponApplied || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Coupon applied!', 'cartlane'));
    setCouponMessage(result.data?.message || config.i18n?.couponApplied || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Coupon applied!', 'cartlane'), 'success');
    requestWooCommerceFragmentRefresh();
  };
  const removeCoupon = async couponCode => {
    const result = await postAjax('cartlane_remove_coupon', {
      coupon_code: couponCode
    });
    if (!result?.success) {
      throw new Error(resolveAjaxErrorMessage(result, (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Could not remove coupon.', 'cartlane')));
    }
    applyMutationData(result.data || {});
    announceCartUpdate(result.data || {});
    setCouponMessage('', null);
    requestWooCommerceFragmentRefresh();
  };
  const addRecommendation = async (productId, campaignId = 0) => {
    const result = await postAjax('cartlane_add_recommendation', {
      product_id: productId,
      campaign_id: campaignId
    });
    if (!result?.success) {
      throw new Error(resolveAjaxErrorMessage(result, config.i18n?.recommendationError || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Could not add recommended product.', 'cartlane')));
    }
    applyMutationData(result.data || {});
    announceCartUpdate(result.data || {}, result.data?.message || config.i18n?.recommendationAdded || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recommended product added to cart.', 'cartlane'));
    setCouponMessage(result.data?.message || config.i18n?.recommendationAdded || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Recommended product added to cart.', 'cartlane'), 'success');
    requestWooCommerceFragmentRefresh();
  };
  trigger.addEventListener('click', event => {
    event.preventDefault();
    openCart('manual');
  }, managedEventOptions);
  overlay.addEventListener('click', () => closeCart('manual'), managedEventOptions);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isCartOpen()) {
      closeCart('manual');
      return;
    }
    trapFocus(event);
  }, managedEventOptions);
  document.addEventListener('click', async event => {
    const addToCartButton = event.target.closest('.add_to_cart_button, .single_add_to_cart_button');
    if (addToCartButton) {
      queueOpenAfterAddToCart();
    }
    const couponToggleButton = event.target.closest('#cartlane-coupon-toggle');
    if (couponToggleButton) {
      event.preventDefault();
      if (isBusyElement(couponToggleButton)) {
        return;
      }
      const isOpen = couponToggleButton.getAttribute('aria-expanded') === 'true';
      setCouponPanelOpen(!isOpen, !isOpen);
      return;
    }
    const closeButton = event.target.closest('.cartlane-cart-close, .cartlane-cart-close-btn');
    if (closeButton) {
      event.preventDefault();
      closeCart('manual');
      return;
    }
    const recommendationButton = event.target.closest('.cartlane-recommendation-add');
    if (recommendationButton) {
      event.preventDefault();
      if (isBusyElement(recommendationButton)) {
        return;
      }
      const productId = Number(recommendationButton.getAttribute('data-product-id') || '0');
      const campaignId = Number(recommendationButton.getAttribute('data-campaign-id') || '0');
      if (!productId) {
        setCouponMessage(config.i18n?.recommendationError || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Could not add recommended product.', 'cartlane'), 'error');
        return;
      }
      const item = recommendationButton.closest('.cartlane-recommendation') || recommendationButton;
      const originalLabel = recommendationButton.textContent || config.i18n?.addRecommendation || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Add', 'cartlane');
      setBusyState(item, true);
      recommendationButton.classList.add('is-loading');
      recommendationButton.textContent = config.i18n?.addingRecommendation || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Adding...', 'cartlane');
      try {
        trackRecommendationEvent('click', {
          id: productId,
          campaign_id: campaignId,
          placement: recommendationButton.getAttribute('data-placement') || 'side_cart',
          recommendation_type: recommendationButton.getAttribute('data-recommendation-type') || 'cart_recommendation'
        });
        await addRecommendation(productId, campaignId);
      } catch (error) {
        setCouponMessage(error.message, 'error');
      } finally {
        setBusyState(item, false);
        recommendationButton.classList.remove('is-loading');
        recommendationButton.textContent = originalLabel;
      }
      return;
    }
    const removeButton = event.target.closest('.cartlane-cart-item__remove');
    if (removeButton) {
      event.preventDefault();
      if (isBusyElement(removeButton)) {
        return;
      }
      const key = removeButton.getAttribute('data-key');
      if (!key) {
        setCouponMessage(config.i18n?.invalidCartItem || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Invalid cart item.', 'cartlane'), 'error');
        return;
      }
      const item = removeButton.closest('.cartlane-cart-item') || removeButton;
      setBusyState(item, true);
      try {
        await removeItem(key);
      } catch (error) {
        setCouponMessage(error.message, 'error');
      } finally {
        setBusyState(item, false);
      }
      return;
    }
    const couponApply = event.target.closest('#cartlane-coupon-apply');
    if (couponApply) {
      event.preventDefault();
      if (isBusyElement(couponApply)) {
        return;
      }
      const input = couponInput || document.getElementById('cartlane-coupon-input');
      const code = input?.value?.trim() || '';
      if (!code) {
        setCouponMessage(config.i18n?.couponRequired || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Please enter a coupon code.', 'cartlane'), 'error');
        input?.focus({
          preventScroll: true
        });
        return;
      }
      const form = couponApply.closest('.cartlane-coupon-form') || couponApply;
      setBusyState(form, true);
      couponApply.classList.add('is-loading');
      couponApply.setAttribute('aria-label', config.i18n?.couponApplying || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Applying...', 'cartlane'));
      try {
        await applyCoupon(code);
        if (input) {
          input.value = '';
        }
        setCouponPanelOpen(false);
      } catch (error) {
        setCouponMessage(error.message, 'error');
      } finally {
        setBusyState(form, false);
        couponApply.classList.remove('is-loading');
        couponApply.removeAttribute('aria-label');
      }
      return;
    }
    const removeCouponButton = event.target.closest('.cartlane-coupon-remove');
    if (removeCouponButton) {
      event.preventDefault();
      if (isBusyElement(removeCouponButton)) {
        return;
      }
      const code = removeCouponButton.getAttribute('data-coupon')?.trim() || '';
      if (!code) {
        setCouponMessage(config.i18n?.couponError || (0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_1__.__)('Invalid coupon code.', 'cartlane'), 'error');
        return;
      }
      const tag = removeCouponButton.closest('.cartlane-coupon-tag') || removeCouponButton;
      setBusyState(tag, true);
      try {
        await removeCoupon(code);
      } catch (error) {
        setCouponMessage(error.message, 'error');
      } finally {
        setBusyState(tag, false);
      }
      return;
    }
    const qtyButton = event.target.closest('.cartlane-qty-minus, .cartlane-qty-plus');
    if (qtyButton) {
      event.preventDefault();
      if (isBusyElement(qtyButton)) {
        return;
      }
      const control = qtyButton.closest('.cartlane-qty-control');
      const valueNode = control?.querySelector('.cartlane-qty-value');
      const key = control?.getAttribute('data-key') || '';
      const maxQty = Number(control?.getAttribute('data-max') || '99');
      const current = Number(valueNode?.textContent || '0');
      const nextQty = qtyButton.classList.contains('cartlane-qty-plus') ? Math.min(current + 1, maxQty) : Math.max(current - 1, 0);
      if (!key || nextQty === current || !control) {
        return;
      }
      setBusyState(control, true);
      try {
        await updateQuantity(key, nextQty);
      } catch (error) {
        setCouponMessage(error.message, 'error');
      } finally {
        setBusyState(control, false);
      }
    }
  }, managedEventOptions);
  document.addEventListener('submit', event => {
    const cartForm = event.target.closest('form.cart');
    if (cartForm) {
      queueOpenAfterAddToCart();
    }
  }, managedEventOptions);
  window.addEventListener('cartlane:open-cart', () => openCart('manual'), managedEventOptions);
  if (typeof window.jQuery === 'function') {
    wooCommerceEvents = window.jQuery(document.body);
    if (wooCommerceEvents && typeof wooCommerceEvents.on === 'function') {
      wooCommerceEvents.on('added_to_cart.cartlane', () => queueOpenAfterAddToCart(0));
      wooCommerceEvents.on('removed_from_cart.cartlane wc_fragments_refreshed.cartlane updated_wc_div.cartlane updated_cart_totals.cartlane', () => queueCartRefresh());
    }
  }
  const addButtonObserver = new window.MutationObserver(mutations => {
    for (const mutation of mutations) {
      if (mutation.type !== 'attributes' || mutation.attributeName !== 'class') {
        continue;
      }
      const target = mutation.target;
      if (target && target.nodeType === 1 && target.classList && target.classList.contains('add_to_cart_button') && target.classList.contains('added')) {
        queueOpenAfterAddToCart();
      }
    }
  });
  document.querySelectorAll('.add_to_cart_button').forEach(button => {
    addButtonObserver.observe(button, {
      attributes: true,
      attributeFilter: ['class']
    });
  });
  if (shippingFill) {
    const initialProgress = Number(shippingFill.getAttribute('data-progress') || '0');
    shippingFill.style.width = `${Math.max(0, Math.min(100, initialProgress))}%`;
  }
  window.cartlaneSideCartTeardown = () => {
    eventController?.abort();
    addButtonObserver.disconnect();
    if (wooCommerceEvents && typeof wooCommerceEvents.off === 'function') {
      wooCommerceEvents.off('added_to_cart.cartlane removed_from_cart.cartlane wc_fragments_refreshed.cartlane updated_wc_div.cartlane updated_cart_totals.cartlane');
    }
    if (cartRefreshTimer) {
      window.clearTimeout(cartRefreshTimer);
      cartRefreshTimer = null;
    }
    if (hideCartTimer) {
      window.clearTimeout(hideCartTimer);
      hideCartTimer = null;
    }
  };
  refreshCartData().catch(() => {
    // Keep server-rendered state if refresh fails.
  });
})();
})();

/******/ })()
;