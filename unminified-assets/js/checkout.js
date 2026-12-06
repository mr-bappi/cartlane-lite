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
/*!*************************************!*\
  !*** ./src/js/frontend/checkout.js ***!
  \*************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../lib/i18n.js */ 13758);

(() => {
  const config = window.cartlaneCheckout;
  const checkoutTimerState = {
    expired: false,
    remaining: null
  };
  const postAjax = async (action, payload = {}) => {
    if (!config?.ajaxUrl || !config?.nonce) {
      throw new Error((0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Missing checkout AJAX config.', 'cartlane'));
    }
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
  const trackRecommendationEvent = (eventName, campaignId, productId, placement = 'checkout', recommendationType = 'checkout_addon') => {
    if (!campaignId || !productId) {
      return;
    }
    postAjax('cartlane_track_recommendation_event', {
      event: eventName,
      campaign_id: campaignId,
      product_id: productId,
      placement,
      recommendation_type: recommendationType,
      source: 'checkout'
    }).catch(() => {});
  };
  const replaceCheckoutFragment = (selector, markup) => {
    const el = document.querySelector(selector);
    if (!el || typeof markup !== 'string') return;
    if (window.jQuery) {
      window.jQuery(el).replaceWith(markup);
      return;
    }
    const template = document.createElement('template');
    template.insertAdjacentHTML('afterbegin', markup.trim());
    const replacement = template.content.firstElementChild;
    if (replacement) el.replaceWith(replacement);
  };
  const handleBumpToggle = async checkbox => {
    const bumpId = Number(checkbox.getAttribute('data-bump-id') || 0);
    const productId = Number(checkbox.getAttribute('data-product-id') || 0);
    if (!bumpId || !productId) return;
    if (checkbox.closest('.cartlane-order-bump')?.classList.contains('is-expired')) return;
    const wrapper = checkbox.closest('.cartlane-order-bump');
    const addingNode = wrapper?.querySelector('.cartlane-bump-adding');
    const addedNode = wrapper?.querySelector('.cartlane-bump-added');
    checkbox.disabled = true;
    if (addingNode) addingNode.hidden = false;
    if (addedNode) addedNode.hidden = true;
    try {
      const action = checkbox.checked ? 'cartlane_add_bump' : 'cartlane_remove_bump';
      const payload = checkbox.checked ? {
        bump_id: bumpId,
        product_id: productId
      } : {
        product_id: productId
      };
      const result = await postAjax(action, payload);
      if (!result?.success) {
        checkbox.checked = !checkbox.checked;
      } else {
        if (checkbox.checked && addedNode) addedNode.hidden = false;

        // UPDATE UI FRAGMENTS MANUALLY
        if (result?.data?.fragments) {
          Object.keys(result.data.fragments).forEach(selector => {
            replaceCheckoutFragment(selector, result.data.fragments[selector]);
            // Re-trigger jQuery event for WooCommerce
            if (window.jQuery) {
              window.jQuery(document.body).trigger('updated_checkout');
            }
          });
        }

        // TRIGGER WOOCOMMERCE REFRESH
        if (window.jQuery && typeof window.jQuery(document.body).trigger === 'function') {
          window.jQuery(document.body).trigger('update_checkout');
          window.jQuery(document.body).trigger('wc_fragment_refresh');
        } else {
          window.location.reload();
        }
      }
    } catch {
      checkbox.checked = !checkbox.checked;
    } finally {
      if (addingNode) addingNode.hidden = true;
      checkbox.disabled = false;
    }
  };
  const handleCheckoutAddonToggle = async checkbox => {
    const campaignId = Number(checkbox.getAttribute('data-campaign-id') || 0);
    const productId = Number(checkbox.getAttribute('data-product-id') || 0);
    if (!campaignId || !productId) return;
    const wrapper = checkbox.closest('.cartlane-checkout-addon');
    const addingNode = wrapper?.querySelector('.cartlane-checkout-addon__status--adding');
    const addedNode = wrapper?.querySelector('.cartlane-checkout-addon__status--added');
    checkbox.disabled = true;
    if (addingNode) addingNode.hidden = false;
    if (addedNode) addedNode.hidden = true;
    try {
      if (checkbox.checked) {
        trackRecommendationEvent('click', campaignId, productId);
      }
      const action = checkbox.checked ? 'cartlane_add_checkout_addon' : 'cartlane_remove_checkout_addon';
      const result = await postAjax(action, {
        campaign_id: campaignId,
        product_id: productId
      });
      if (!result?.success) {
        checkbox.checked = !checkbox.checked;
        return;
      }
      if (checkbox.checked && addedNode) addedNode.hidden = false;
      if (result?.data?.fragments) {
        Object.keys(result.data.fragments).forEach(selector => {
          replaceCheckoutFragment(selector, result.data.fragments[selector]);
        });
      }
      if (window.jQuery && typeof window.jQuery(document.body).trigger === 'function') {
        window.jQuery(document.body).trigger('update_checkout');
        window.jQuery(document.body).trigger('wc_fragment_refresh');
      }
    } catch {
      checkbox.checked = !checkbox.checked;
    } finally {
      if (addingNode) addingNode.hidden = true;
      checkbox.disabled = false;
    }
  };
  const triggerBumpCheckbox = target => {
    const trigger = target.closest('.cartlane-bump-cta-text, .cartlane-bump-image, .cartlane-bump-headline');
    if (!trigger) return;
    const wrapper = trigger.closest('.cartlane-order-bump');
    const checkbox = wrapper?.querySelector('.cartlane-bump-checkbox');
    if (wrapper?.classList.contains('is-expired')) return;
    if (!checkbox || checkbox.disabled) return;
    checkbox.checked = !checkbox.checked;
    checkbox.dispatchEvent(new window.Event('change', {
      bubbles: true
    }));
  };
  const initCheckoutCountdown = () => {
    const banner = document.querySelector('.cartlane-countdown-banner');
    if (!banner || banner.dataset.cartlaneTimerInit === '1') return;
    const minsNode = banner.querySelector('.cartlane-countdown-mins');
    const secsNode = banner.querySelector('.cartlane-countdown-secs');
    if (!minsNode || !secsNode) return;
    banner.dataset.cartlaneTimerInit = '1';
    const startMinutes = Number(config?.countdownMins || banner.getAttribute('data-minutes') || 15);
    let remaining = Math.max(0, startMinutes * 60);
    const render = () => {
      checkoutTimerState.remaining = remaining;
      minsNode.textContent = String(Math.floor(remaining / 60)).padStart(2, '0');
      secsNode.textContent = String(remaining % 60).padStart(2, '0');
      syncGlobalBumpTimers(remaining);
    };
    render();
    const timer = window.setInterval(() => {
      if (remaining <= 0) {
        window.clearInterval(timer);
        checkoutTimerState.expired = true;
        const countdownText = banner.querySelector('.cartlane-countdown-text');
        if (countdownText) {
          countdownText.textContent = `${(0,_lib_i18n_js__WEBPACK_IMPORTED_MODULE_0__.__)('Checkout timer expired.', 'cartlane')} `;
          banner.classList.add('is-expired');
        }
        expireGlobalBumps();
        return;
      }
      remaining -= 1;
      render();
    }, 1000);
  };
  const expireBump = wrapper => {
    const checkbox = wrapper.querySelector('.cartlane-bump-checkbox');
    const behavior = wrapper.getAttribute('data-timer-expiry-behavior') || 'hide';
    const timerNode = wrapper.querySelector('.cartlane-bump-timer');
    const expiredLabel = wrapper.querySelector('.cartlane-bump-expired-label');
    wrapper.classList.add('is-expired');
    if (timerNode) timerNode.hidden = true;
    if (expiredLabel) expiredLabel.hidden = false;
    if (checkbox?.checked) {
      wrapper.classList.add('is-expired-accepted');
      return;
    }
    if (checkbox) checkbox.disabled = true;
    if (behavior === 'hide') {
      wrapper.classList.add('is-expiring');
      window.setTimeout(() => {
        wrapper.hidden = true;
      }, 220);
      return;
    }
    if (behavior === 'disable') {
      wrapper.classList.add('is-expired-disabled');
    }
  };
  const renderBumpTimer = (wrapper, remaining) => {
    const minsNode = wrapper.querySelector('.cartlane-bump-timer-mins');
    const secsNode = wrapper.querySelector('.cartlane-bump-timer-secs');
    if (!minsNode || !secsNode) return;
    minsNode.textContent = String(Math.floor(remaining / 60)).padStart(2, '0');
    secsNode.textContent = String(remaining % 60).padStart(2, '0');
  };
  const syncGlobalBumpTimers = remaining => {
    document.querySelectorAll('.cartlane-order-bump[data-timer-enabled="1"][data-timer-mode="global"]').forEach(wrapper => {
      renderBumpTimer(wrapper, remaining);
    });
  };
  const expireGlobalBumps = () => {
    document.querySelectorAll('.cartlane-order-bump[data-timer-enabled="1"][data-timer-mode="global"]').forEach(wrapper => {
      expireBump(wrapper);
    });
  };
  const initBumpTimers = () => {
    document.querySelectorAll('.cartlane-order-bump[data-timer-enabled="1"]').forEach(wrapper => {
      if (wrapper.dataset.cartlaneBumpTimerInit === '1') return;
      const minsNode = wrapper.querySelector('.cartlane-bump-timer-mins');
      const secsNode = wrapper.querySelector('.cartlane-bump-timer-secs');
      if (!minsNode || !secsNode) return;
      const timerNode = wrapper.querySelector('.cartlane-bump-timer');
      const expiredLabel = wrapper.querySelector('.cartlane-bump-expired-label');
      if (timerNode) timerNode.hidden = false;
      if (expiredLabel) expiredLabel.hidden = true;
      wrapper.dataset.cartlaneBumpTimerInit = '1';
      if (wrapper.getAttribute('data-timer-mode') === 'global') {
        const fallbackMinutes = Math.max(1, Number(wrapper.getAttribute('data-timer-minutes') || 15));
        renderBumpTimer(wrapper, checkoutTimerState.remaining ?? fallbackMinutes * 60);
        if (checkoutTimerState.expired) expireBump(wrapper);
        return;
      }
      const startMinutes = Math.max(1, Math.min(120, Number(wrapper.getAttribute('data-timer-minutes') || 10)));
      let remaining = Math.max(0, startMinutes * 60);
      const render = () => {
        renderBumpTimer(wrapper, remaining);
      };
      render();
      const timer = window.setInterval(() => {
        if (!document.body.contains(wrapper)) {
          window.clearInterval(timer);
          return;
        }
        if (remaining <= 0) {
          window.clearInterval(timer);
          expireBump(wrapper);
          return;
        }
        remaining -= 1;
        render();
      }, 1000);
    });
  };
  const trackCheckoutView = async () => {
    if (!config?.trackCheckoutView) {
      return;
    }
    const dateKey = new Date().toISOString().slice(0, 10);
    const pageKey = `cartlaneCheckoutViewTracked:${window.location.pathname}:${dateKey}`;
    if (window.sessionStorage?.getItem(pageKey) === '1') {
      return;
    }
    try {
      await postAjax('cartlane_track_checkout_view', {
        source: config?.source === 'cart' ? 'cart' : 'checkout_block'
      });
      window.sessionStorage?.setItem(pageKey, '1');
    } catch {
      // Tracking failures must not interrupt checkout.
    }
  };
  const focusRecoveryNotice = () => {
    const url = new window.URL(window.location.href);
    if (url.searchParams.get('cartlane_recovery_result') !== '1') return;
    const notice = Array.from(document.querySelectorAll(['.woocommerce-notices-wrapper', '.woocommerce-message', '.woocommerce-error', '.woocommerce-info', '.wc-block-components-notice-banner'].join(','))).find(element => String(element.textContent || '').trim() !== '');
    if (!notice) return;
    if (!notice.hasAttribute('tabindex')) {
      notice.setAttribute('tabindex', '-1');
    }
    notice.focus({
      preventScroll: true
    });
    url.searchParams.delete('cartlane_recovery_result');
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  };
  const init = () => {
    focusRecoveryNotice();
    trackCheckoutView();

    // Checkout Blocks own bump/add-on mutations through extensionCartUpdate.
    // Do not bind the legacy DOM transport to the React-rendered storefront anatomy.
    if (document.querySelector('.wp-block-woocommerce-checkout')) {
      return;
    }

    // 1. Global checkout countdown
    initCheckoutCountdown();

    // 2. Per-bump timers
    initBumpTimers();
    if (window.jQuery) {
      window.jQuery(document.body).on('updated_checkout cartlane:checkout-updated', initBumpTimers);
    }

    // 3. Bump Events (Delegate to body)
    document.body.addEventListener('change', e => {
      if (e.target && e.target.classList.contains('cartlane-bump-checkbox')) {
        handleBumpToggle(e.target);
      }
      if (e.target && e.target.classList.contains('cartlane-checkout-addon-checkbox')) {
        handleCheckoutAddonToggle(e.target);
      }
    });
    document.body.addEventListener('click', e => {
      if (e.target && e.target.closest('.cartlane-order-bump')) {
        triggerBumpCheckbox(e.target);
      }
    });

    // 4. Abandoned Cart. Checkout Blocks use the Store API cart-store bridge.

    const emailField = document.querySelector(['#billing_email', 'input[name="billing_email"]', 'input[name="email"]', 'input[type="email"][autocomplete="email"]', 'input[type="email"][autocomplete="billing email"]'].join(','));
    const phoneField = document.querySelector(['#billing_phone', 'input[name="billing_phone"]', 'input[type="tel"][autocomplete="tel"]', 'input[type="tel"][autocomplete="billing tel"]'].join(','));
    const consentFieldNames = Array.isArray(config?.marketingConsentFieldNames) ? config.marketingConsentFieldNames : ['mailchimp_woocommerce_newsletter', 'kl_newsletter_checkbox', 'woocommerce_checkout_marketing_opt_in', 'cartlane_marketing_consent'];
    const findConsentField = () => {
      for (const fieldName of consentFieldNames) {
        const normalizedName = String(fieldName || '').trim();
        if (!normalizedName) continue;
        const byId = document.getElementById(normalizedName);
        if (byId?.matches?.('input[type="checkbox"]')) return byId;
        const byName = Array.from(document.getElementsByName(normalizedName)).find(field => field?.matches?.('input[type="checkbox"]'));
        if (byName) return byName;
      }
      return null;
    };
    const state = {
      lastCapturedKey: '',
      inFlight: false,
      timer: null
    };
    const isValidEmail = value => {
      const email = String(value || '').trim();
      if (!email || email.length > 254) return false;
      for (const character of email) {
        if (character.charCodeAt(0) <= 32) return false;
      }
      const atIndex = email.indexOf('@');
      if (atIndex <= 0 || atIndex !== email.lastIndexOf('@')) return false;
      const domain = email.slice(atIndex + 1);
      if (domain.length < 3 || domain.startsWith('.') || domain.endsWith('.')) return false;
      return domain.includes('.');
    };
    const readEmail = () => String(emailField?.value || config?.customerEmail || '').trim();
    const readPhone = () => String(phoneField?.value || '').trim();
    const readMarketingConsent = () => {
      const consentField = findConsentField();
      if (!consentField) return 'unknown';
      return consentField.checked ? 'accepted' : 'declined';
    };
    const capture = async () => {
      if (state.inFlight) return;
      const email = readEmail();
      if (!email || !isValidEmail(email)) return;
      const consent = readMarketingConsent();
      const captureKey = `${email.toLowerCase()}|${consent}`;
      if (captureKey === state.lastCapturedKey) return;
      state.inFlight = true;
      try {
        await postAjax('cartlane_capture_cart', {
          email,
          phone: readPhone(),
          source: config?.source || 'checkout',
          marketing_consent: consent
        });
        state.lastCapturedKey = captureKey;
      } catch {
        // Recovery capture failures must not interrupt checkout.
      } finally {
        state.inFlight = false;
      }
    };
    const queueCapture = () => {
      if (state.timer) window.clearTimeout(state.timer);
      state.timer = window.setTimeout(capture, 600);
    };
    if (emailField) {
      emailField.addEventListener('blur', capture);
      emailField.addEventListener('change', capture);
      emailField.addEventListener('input', queueCapture);
    } else if (config?.customerEmail) {
      queueCapture();
    }
    document.body.addEventListener('change', event => {
      const target = event.target;
      if (!target || target.nodeName !== 'INPUT' || target.type !== 'checkbox') return;
      const fieldName = target.name || target.id;
      if (consentFieldNames.includes(fieldName)) capture();
    });
  };

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
})();

/******/ })()
;