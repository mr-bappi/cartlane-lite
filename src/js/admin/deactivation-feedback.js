import '../../css/admin/deactivation-feedback.css';

(function () {
  'use strict';

  var config = window.cartlaneDeactivationFeedback || null;
  if (!config || !config.pluginBasename) return;

  var pluginBasename = String(config.pluginBasename);
  var row = document.querySelector('tr[data-plugin="' + pluginBasename + '"]');
  if (!row) return;
  var deactivateLink = row.querySelector('.deactivate a');
  if (!deactivateLink) return;

  var targetUrl = deactivateLink.href;
  var dialog = buildDialog(config);
  document.body.appendChild(dialog);
  var form = dialog.querySelector('form');
  var detailsWrap = dialog.querySelector('[data-cartlane-details]');
  var details = dialog.querySelector('textarea');
  var submit = dialog.querySelector('[data-cartlane-submit]');
  var skip = dialog.querySelector('[data-cartlane-skip]');

  function closeDialog() {
    if (typeof dialog.close === 'function') dialog.close();
  }

  function goDeactivate() {
    window.location.assign(targetUrl);
  }

  deactivateLink.addEventListener('click', function (event) {
    event.preventDefault();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else goDeactivate();
  });

  form.addEventListener('change', function () {
    var selected = form.querySelector('input[name="cartlane-reason"]:checked');
    var showDetails = Boolean(selected && selected.value === 'other');
    detailsWrap.hidden = !showDetails;
    if (showDetails) details.focus();
  });

  skip.addEventListener('click', goDeactivate);
  dialog.addEventListener('cancel', closeDialog);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var selected = form.querySelector('input[name="cartlane-reason"]:checked');
    if (!selected) return;
    submit.disabled = true;

    var body = new window.URLSearchParams();
    body.set('action', config.action);
    body.set('nonce', config.nonce);
    body.set('reason', selected.value);
    body.set('details', details.value || '');

    fetch(config.ajaxUrl, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
      body: body.toString(),
      keepalive: true
    }).finally(goDeactivate);
  });
})();

function buildDialog(config) {
  var dialog = document.createElement('dialog');
  dialog.className = 'cartlane-deactivation-dialog';

  var reasons = Object.keys(config.reasons || {}).map(function (key) {
    return '<label class="cartlane-deactivation-option"><input type="radio" name="cartlane-reason" value="' + escapeAttr(key) + '"><span>' + escapeHtml(config.reasons[key]) + '</span></label>';
  }).join('');

  dialog.innerHTML = '<form method="dialog" class="cartlane-deactivation-form">' +
    '<div class="cartlane-deactivation-head"><h2>' + escapeHtml(config.title) + '</h2><p>' + escapeHtml(config.description) + '</p></div>' +
    '<fieldset><legend class="screen-reader-text">' + escapeHtml(config.title) + '</legend><div class="cartlane-deactivation-options">' + reasons + '</div></fieldset>' +
    '<div class="cartlane-deactivation-details" data-cartlane-details hidden><label for="cartlane-deactivation-details">' + escapeHtml(config.otherLabel) + '</label><textarea id="cartlane-deactivation-details" maxlength="280" rows="3"></textarea><small>' + escapeHtml(config.otherHint) + '</small></div>' +
    '<div class="cartlane-deactivation-actions"><button type="button" class="button" data-cartlane-skip>' + escapeHtml(config.skipLabel) + '</button><button type="submit" class="button button-primary" data-cartlane-submit>' + escapeHtml(config.submitLabel) + '</button></div>' +
    '</form>';
  return dialog;
}

function escapeHtml(value) {
  var el = document.createElement('span');
  el.textContent = String(value || '');
  return el.innerHTML;
}

function escapeAttr(value) {
  return String(value || '').replace(/[&<>"']/g, function (char) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[char];
  });
}
