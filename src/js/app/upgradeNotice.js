let isUpgradeNoticeDismissalRegistered = false;

function handleUpgradeNoticeDismissal(event) {
  const target = event.target;
  if (!target || typeof target.closest !== 'function') {
    return;
  }

  const dismissButton = target.closest('#cartlane-upgrade-notice .notice-dismiss');
  if (!dismissButton) {
    return;
  }

  const config = window.cartlaneAdmin || {};
  if (!config.ajaxUrl || !config.noticeNonce) {
    return;
  }

  const body = new window.URLSearchParams({
    action: 'cartlane_dismiss_notice',
    nonce: config.noticeNonce,
  });

  window.fetch(config.ajaxUrl, {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    },
    body: body.toString(),
  }).catch(() => null);
}

export function registerUpgradeNoticeDismissal() {
  if (typeof document === 'undefined' || isUpgradeNoticeDismissalRegistered) {
    return;
  }

  document.addEventListener('click', handleUpgradeNoticeDismissal);
  isUpgradeNoticeDismissalRegistered = true;
}
