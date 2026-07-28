import { AlertTriangle, Eye, MailCheck, Send, Trash2 } from 'lucide-react';
import {
  Alert,
  Button,
  Spinner,
  UIDialog,
  UIDialogContent,
  UIDialogDescription,
  UIDialogHeader,
  UIDialogTitle
} from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

export function RecoverySettingsDrawer({
  capturePhoneEnabled,
  currencyCode,
  hasChanges,
  marketingConsentRequired,
  onOpenChange,
  onSave,
  open,
  recoveryEnabled,
  senderEmail,
  settings,
  setSetting,
  normalizeHexColor
}) {
  return (
    <UIDialog open={open} onOpenChange={onOpenChange}>
      <UIDialogContent className="cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-settings-drawer cartlane-scrollbar max-h-screen overflow-y-auto">
        <UIDialogHeader className="cartlane-ac-settings-drawer__header">
          <UIDialogDescription className="cartlane-ac-settings-drawer__eyebrow cartlane-type-label">
            {__("Recovery", "cartlane")}
          </UIDialogDescription>
          <UIDialogTitle className="cartlane-ac-settings-drawer__title cartlane-type-heading-sm">
            {__("Recovery settings", "cartlane")}
          </UIDialogTitle>
        </UIDialogHeader>

        <div className="cartlane-ac-settings-drawer__body">
          <DrawerSection title={__("Trigger", "cartlane")}>
            <UnitField
              label={__("Abandon threshold", "cartlane")}
              type="number"
              value={settings.cartlane_abandon_threshold || 30}
              onChange={(value) => setSetting('cartlane_abandon_threshold', Number.parseInt(value, 10) || 30)}
              suffix={__("minutes", "cartlane")}
              note={__("Cart is marked abandoned after this inactivity period.", "cartlane")}
            />
            <UnitField
              label={__("Minimum cart value", "cartlane")}
              type="number"
              value={settings.cartlane_abandon_min_cart_value || 0}
              onChange={(value) => setSetting('cartlane_abandon_min_cart_value', Math.max(0, Number.parseFloat(value) || 0))}
              prefix={currencyCode}
              note={__("Carts below this value are skipped.", "cartlane")}
            />
          </DrawerSection>

          <DrawerSection title={__("Sender identity", "cartlane")}>
            <div className="cartlane-ac-form-row">
              <FieldText
                label={__("From name", "cartlane")}
                value={settings.cartlane_abandon_email_from_name || ''}
                onChange={(value) => setSetting('cartlane_abandon_email_from_name', value)}
                placeholder={__("CartLane Store", "cartlane")}
              />
              <FieldText
                label={__("From email", "cartlane")}
                type="email"
                value={settings.cartlane_abandon_email_from_email || ''}
                onChange={(value) => setSetting('cartlane_abandon_email_from_email', value)}
                placeholder={__("hello@example.com", "cartlane")}
              />
            </div>
            <FieldText
              label={__("Reply-to email", "cartlane")}
              type="email"
              value={settings.cartlane_abandon_reply_to_email || ''}
              onChange={(value) => setSetting('cartlane_abandon_reply_to_email', value)}
              placeholder={senderEmail || __("support@example.com", "cartlane")}
              note={__("Customer replies land here.", "cartlane")}
            />
          </DrawerSection>

          <DrawerSection title={__("Branding", "cartlane")}>
            <FieldText
              label={__("Logo URL", "cartlane")}
              type="url"
              value={settings.cartlane_abandon_logo_url || ''}
              onChange={(value) => setSetting('cartlane_abandon_logo_url', value)}
              placeholder={__("https://yourstore.com/logo.png", "cartlane")}
            />
            <div className="cartlane-ac-color-field">
              <div>
                <label className="cartlane-ac-label cartlane-type-label">{__("Brand colour", "cartlane")}</label>
                <input
                  aria-label={__("Brand colour", "cartlane")}
                  className="cartlane-ac-field cartlane-type-body"
                  type="text"
                  value={settings.cartlane_abandon_brand_color || normalizeHexColor('')}
                  onChange={(event) => setSetting('cartlane_abandon_brand_color', event.target.value)}
                />
              </div>
              <input
                aria-label={__("Pick brand colour", "cartlane")}
                className="cartlane-ac-color-swatch"
                type="color"
                value={normalizeHexColor(settings.cartlane_abandon_brand_color || '#B85C28')}
                onChange={(event) => setSetting('cartlane_abandon_brand_color', event.target.value)}
              />
            </div>
            <FieldText
              label={__("Store URL", "cartlane")}
              type="url"
              value={settings.cartlane_abandon_store_url || ''}
              onChange={(value) => setSetting('cartlane_abandon_store_url', value)}
              placeholder={window.location.origin}
            />
          </DrawerSection>

          <DrawerSection title={__("Automation", "cartlane")}>
            <div className="cartlane-ac-toggle-list cartlane-ac-toggle-list--drawer">
              <SettingToggle
                checked={recoveryEnabled}
                onChange={(value) => setSetting('cartlane_abandon_enabled', value ? 'yes' : 'no')}
                label={__("Enable recovery", "cartlane")}
                description={__("Capture recoverable carts and send the fixed 3-step sequence.", "cartlane")}
              />
              <SettingToggle
                checked={capturePhoneEnabled}
                onChange={(value) => setSetting('cartlane_abandon_capture_phone', value ? 'yes' : 'no')}
                label={__("Capture phone number", "cartlane")}
                description={__("Store checkout phone when available for future reporting.", "cartlane")}
              />
              <SettingToggle
                checked={marketingConsentRequired}
                onChange={(value) => setSetting('cartlane_abandon_require_marketing_consent', value ? 'yes' : 'no')}
                label={__("Require marketing consent", "cartlane")}
                description={__("Only send recovery emails to contacts with accepted consent.", "cartlane")}
              />
            </div>
            {!marketingConsentRequired && (
              <Alert type="warning" compact>
                {__("Confirm your store's legal basis for recovery emails before sending without explicit marketing consent.", "cartlane")}
              </Alert>
            )}
          </DrawerSection>
        </div>

        <div className="cartlane-ac-settings-drawer__footer">
          <span className="cartlane-type-meta-xs text-(--cartlane-ac-ink-4)">
            {__("Changes apply to new carts only.", "cartlane")}
          </span>
          <div className="cartlane-ac-settings-drawer__actions">
            <button
              type="button"
              className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button"
              onClick={() => onOpenChange(false)}
            >
              {__("Discard", "cartlane")}
            </button>
            <button
              type="button"
              className="cartlane-ac-button cartlane-ac-button--primary cartlane-ac-button--sm cartlane-type-button"
              disabled={!hasChanges}
              onClick={() => {
                onSave().then(() => onOpenChange(false));
              }}
            >
              {__("Save settings", "cartlane")}
            </button>
          </div>
        </div>
      </UIDialogContent>
    </UIDialog>
  );
}

export function MessageEditorModal({
  appendEmailBodyToken,
  editingEmail,
  getEmailMessageValue,
  loadingPreview,
  onClose,
  onPreview,
  onSendTest,
  saveCurrentPage,
  sendingTest,
  setEmailMessageValue,
  testEmail
}) {
  return (
    <UIDialog open={Boolean(editingEmail)} onOpenChange={(open) => !open && onClose()}>
      <UIDialogContent className="cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-message-modal cartlane-scrollbar max-h-[90vh] max-w-3xl overflow-y-auto">
        {editingEmail && (
          <>
            <UIDialogHeader className="cartlane-ac-message-modal__header">
              <div className="cartlane-ac-message-modal__header-left">
                <div className="cartlane-ac-message-modal__num cartlane-type-ordinal">{editingEmail.number}</div>
                <div>
                  <UIDialogDescription className="cartlane-ac-message-modal__eyebrow cartlane-type-label">
                    {__("Editing message", "cartlane")}
                  </UIDialogDescription>
                  <UIDialogTitle className="cartlane-ac-message-modal__title cartlane-type-heading-sm">
                    {editingEmail.label}
                  </UIDialogTitle>
                </div>
              </div>
            </UIDialogHeader>

            <div className="cartlane-ac-message-modal__body">
              <div className="cartlane-ac-form-row">
                <MessageInput
                  label={__("Subject line", "cartlane")}
                  value={getEmailMessageValue(editingEmail.emailNumber, 'subject')}
                  onChange={(value) => setEmailMessageValue(editingEmail.emailNumber, 'subject', value)}
                  note={__("Keep it specific - vague subjects get skipped.", "cartlane")}
                />
                <MessageInput
                  label={__("Preview text", "cartlane")}
                  value={getEmailMessageValue(editingEmail.emailNumber, 'preheader')}
                  onChange={(value) => setEmailMessageValue(editingEmail.emailNumber, 'preheader', value)}
                  note={__("Shown after the subject line in inbox previews.", "cartlane")}
                />
              </div>

              <MessageInput
                label={__("Headline", "cartlane")}
                value={getEmailMessageValue(editingEmail.emailNumber, 'headline')}
                onChange={(value) => setEmailMessageValue(editingEmail.emailNumber, 'headline', value)}
              />

              <div className="cartlane-ac-editor">
                <div className="cartlane-ac-editor__toolbar">
                  {['[Customer Name]', '[Store Name]', '[Cart Items Summary]', '[Coupon Code]', '[Button: Return to checkout]'].map((token) => (
                    <button
                      key={token}
                      type="button"
                      className="cartlane-ac-editor__token cartlane-type-code"
                      onClick={() => appendEmailBodyToken(token)}
                    >
                      {token}
                    </button>
                  ))}
                </div>
                <textarea
                  aria-label={__("Message body", "cartlane")}
                  className="cartlane-ac-editor__area cartlane-type-body"
                  value={getEmailMessageValue(editingEmail.emailNumber, 'body')}
                  onChange={(event) => setEmailMessageValue(editingEmail.emailNumber, 'body', event.target.value)}
                />
              </div>

              <MessageInput
                label={__("CTA button text", "cartlane")}
                value={getEmailMessageValue(editingEmail.emailNumber, 'cta')}
                onChange={(value) => setEmailMessageValue(editingEmail.emailNumber, 'cta', value)}
              />
            </div>

            <div className="cartlane-ac-message-modal__footer">
              <div className="cartlane-ac-message-modal__footer-actions">
                <button
                  type="button"
                  className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button"
                  disabled={loadingPreview}
                  onClick={() => {
                    saveCurrentPage().then(() => onPreview(editingEmail.emailNumber));
                  }}
                >
                  <Eye className="h-3.5 w-3.5" />
                  {loadingPreview ? __("Loading...", "cartlane") : __("Preview", "cartlane")}
                </button>
                <button
                  type="button"
                  className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button"
                  disabled={!testEmail || sendingTest}
                  onClick={() => {
                    saveCurrentPage().then(() => onSendTest({ email: testEmail, num: editingEmail.emailNumber }));
                  }}
                >
                  <Send className="h-3.5 w-3.5" />
                  {sendingTest ? __("Sending...", "cartlane") : __("Send test", "cartlane")}
                </button>
              </div>
              <div className="cartlane-ac-message-modal__footer-actions">
                <button type="button" className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button" onClick={onClose}>
                  {__("Close", "cartlane")}
                </button>
                <button type="button" className="cartlane-ac-button cartlane-ac-button--primary cartlane-ac-button--sm cartlane-type-button" onClick={onClose}>
                  {__("Save message", "cartlane")}
                </button>
              </div>
            </div>
          </>
        )}
      </UIDialogContent>
    </UIDialog>
  );
}

export function EmailPreviewModal({ emailPreview, onClose }) {
  const subject = emailPreview?.subject || __("Preview the recovery message before sending.", "cartlane");

  return (
    <UIDialog open={Boolean(emailPreview)} onOpenChange={(open) => !open && onClose()}>
      <UIDialogContent className="cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-preview-modal cartlane-scrollbar max-h-[92vh] max-w-4xl overflow-y-auto">
        <UIDialogHeader className="cartlane-ac-modal__header">
          <UIDialogTitle className="cartlane-ac-modal__title">{__("Email preview", "cartlane")}</UIDialogTitle>
          <UIDialogDescription className="cartlane-ac-modal__description">
            {subject}
          </UIDialogDescription>
        </UIDialogHeader>

        <div className="cartlane-ac-email-preview">
          <div className="cartlane-ac-email-preview__meta" aria-label={__("Email metadata", "cartlane")}>
            <div className="cartlane-ac-email-preview__meta-row">
              <span>{__("From", "cartlane")}</span>
              <strong>{__("Your store", "cartlane")}</strong>
            </div>
            <div className="cartlane-ac-email-preview__meta-row">
              <span>{__("Subject", "cartlane")}</span>
              <strong>{subject}</strong>
            </div>
            <div className="cartlane-ac-email-preview__meta-row">
              <span>{__("Mode", "cartlane")}</span>
              <strong>{__("Rendered email", "cartlane")}</strong>
            </div>
          </div>

          <div className="cartlane-ac-email-preview__stage">
            <div className="cartlane-ac-email-preview__chrome" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <iframe title={__("Abandoned cart email preview", "cartlane")} srcDoc={emailPreview?.html || ''} sandbox="" />
          </div>
        </div>
      </UIDialogContent>
    </UIDialog>
  );
}


export function DeleteCartConfirmDialog({ cart, deleting, onCancel, onConfirm, open }) {
  const cartLabel = cart?.email || __('this abandoned cart', 'cartlane');

  return (
    <UIDialog open={open} onOpenChange={(nextOpen) => !nextOpen && onCancel()}>
      <UIDialogContent className="cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-confirm-modal">
        <UIDialogHeader className="cartlane-ac-confirm-modal__header">
          <span className="cartlane-ac-confirm-modal__icon" aria-hidden="true">
            <AlertTriangle className="h-4 w-4" />
          </span>
          <div>
            <UIDialogTitle className="cartlane-ac-confirm-modal__title">
              {__('Delete abandoned cart?', 'cartlane')}
            </UIDialogTitle>
            <UIDialogDescription className="cartlane-ac-confirm-modal__description">
              {__('This removes the recovery record from CartLane. Existing WooCommerce orders are not changed.', 'cartlane')}
            </UIDialogDescription>
          </div>
        </UIDialogHeader>

        <div className="cartlane-ac-confirm-modal__record cartlane-type-meta-sm">
          {cartLabel}
        </div>

        <div className="cartlane-ac-confirm-modal__actions">
          <Button type="button" variant="secondary" onClick={onCancel} disabled={deleting}>
            {__('Cancel', 'cartlane')}
          </Button>
          <Button type="button" variant="danger" loading={deleting} onClick={onConfirm}>
            <Trash2 className="h-3.5 w-3.5" />
            {__('Delete record', 'cartlane')}
          </Button>
        </div>
      </UIDialogContent>
    </UIDialog>
  );
}

export function CartDetailsModal({
  currencyCode,
  currencySymbol,
  deletingCart,
  formatDate,
  formatMoney,
  loadingSelectedCart,
  onClose,
  onDelete,
  onOpenChange,
  onResend,
  open,
  resendingEmail,
  selectedCart,
  StatusBadge
}) {
  let modalContent;

  if (loadingSelectedCart) {
    modalContent = (
      <div className="flex justify-center p-8">
        <Spinner />
      </div>
    );
  } else if (selectedCart) {
    modalContent = (
      <div className="cartlane-ac-modal__body">
        <div className="grid gap-3 sm:grid-cols-3">
          <DetailStat label={__("Status", "cartlane")} value={<StatusBadge status={selectedCart.status} />} />
          <DetailStat label={__("Cart Total", "cartlane")} value={formatMoney(selectedCart.cart_total, selectedCart.currency || currencyCode, currencySymbol)} />
          <DetailStat label={__("Emails Sent", "cartlane")} value={`${selectedCart.emails_sent || 0}/3`} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <DetailRow label={__("Email", "cartlane")} value={selectedCart.email} />
          <DetailRow label={__("Phone", "cartlane")} value={selectedCart.phone || '—'} />
          <DetailRow label={__("Source", "cartlane")} value={selectedCart.source || '—'} />
          <DetailRow label={__("Consent", "cartlane")} value={selectedCart.consent_status || 'unknown'} />
          <DetailRow label={__("Last Activity", "cartlane")} value={formatDate(selectedCart.last_activity)} />
          <DetailRow label={__("Recovered At", "cartlane")} value={formatDate(selectedCart.recovered_at)} />
          <DetailRow label={__("Order ID", "cartlane")} value={selectedCart.order_id ? `#${selectedCart.order_id}` : '—'} />
          <DetailRow label={__("Failed Attempts", "cartlane")} value={selectedCart.failed_email_attempts || 0} />
        </div>

        <div>
          <h4 className="cartlane-ac-modal__section-title cartlane-type-label">{__("Cart Items", "cartlane")}</h4>
          {selectedCart.items?.length ? (
            <div className="cartlane-ac-modal-table-wrap">
              <table className="cartlane-ac-modal-table">
                <thead>
                  <tr>
                    {[__("Product", "cartlane"), __("Qty", "cartlane"), __("Line Total", "cartlane")].map((header) => (
                      <th key={header} className="cartlane-type-label">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {selectedCart.items.map((item) => {
                    const itemKey = item.key || [item.product_id, item.variation_id, item.sku, item.quantity, item.line_total].join('-');

                    return (
                      <tr key={itemKey}>
                        <td>
                          <div className="cartlane-ac-modal-table__product cartlane-type-button">{item.name}</div>
                          {item.sku && <div className="cartlane-ac-modal-table__sku cartlane-type-meta-xs">{__("SKU", "cartlane")}: {item.sku}</div>}
                        </td>
                        <td className="cartlane-ac-modal-table__qty cartlane-type-data-sm">{item.quantity}</td>
                        <td className="cartlane-ac-modal-table__total cartlane-type-data-md">
                          {formatMoney(item.line_total, selectedCart.currency || currencyCode, currencySymbol)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="cartlane-ac-empty-note cartlane-type-meta-sm">{__("No item details available.", "cartlane")}</p>
          )}
        </div>

        {selectedCart.last_email_error && (
          <Alert type="warning" compact>
            {selectedCart.last_email_error}
          </Alert>
        )}

        <EmailDeliveryAudit cart={selectedCart} formatDate={formatDate} />

        <div className="cartlane-ac-modal__footer">
          <Button type="button" variant="secondary" onClick={onClose}>
            {__("Close", "cartlane")}
          </Button>
          <Button
            type="button"
            variant="secondary"
            loading={resendingEmail}
            disabled={['recovered', 'unsubscribed'].includes(String(selectedCart.status || ''))}
            onClick={() => onResend({ id: selectedCart.id, num: Math.min(3, Math.max(1, Number(selectedCart.emails_sent || 0) + 1)) })}
          >
            <MailCheck className="h-3.5 w-3.5" />
            {__("Resend email", "cartlane")}
          </Button>
          <Button
            type="button"
            variant="danger"
            loading={deletingCart}
            onClick={() => onDelete(selectedCart)}
          >
            <Trash2 className="h-3.5 w-3.5" />
            {__("Delete", "cartlane")}
          </Button>
        </div>
      </div>
    );
  } else {
    modalContent = (
      <p className="cartlane-type-meta-sm py-6 text-center text-[var(--cartlane-color-text-muted)]">
        {__("Cart details could not be loaded.", "cartlane")}
      </p>
    );
  }

  return (
    <UIDialog open={open} onOpenChange={onOpenChange}>
      <UIDialogContent className="cartlane-admin-theme cartlane-ac-token-scope cartlane-ac-modal cartlane-scrollbar max-h-[90vh] max-w-3xl overflow-y-auto">
        <UIDialogHeader className="cartlane-ac-modal__header">
          <UIDialogTitle className="cartlane-ac-modal__title">{__("Abandoned Cart Details", "cartlane")}</UIDialogTitle>
          <UIDialogDescription className="cartlane-ac-modal__description">
            {selectedCart?.email || __("Review captured cart data, recovery state, and email activity.", "cartlane")}
          </UIDialogDescription>
        </UIDialogHeader>

        {modalContent}
      </UIDialogContent>
    </UIDialog>
  );
}

function DrawerSection({ title, children }) {
  return (
    <section className="cartlane-ac-drawer-section">
      <div className="cartlane-ac-drawer-section__title cartlane-type-label">{title}</div>
      <div className="cartlane-ac-drawer-section__body">{children}</div>
    </section>
  );
}

function UnitField({ label, value, onChange, type = 'text', prefix, suffix, note }) {
  return (
    <div className="cartlane-ac-field-stack">
      <label className="cartlane-ac-label cartlane-type-label">{label}</label>
      <div className={cn('cartlane-ac-unit-field', prefix && 'has-prefix', suffix && 'has-suffix')}>
        {prefix && <span className="cartlane-ac-unit-field__addon cartlane-type-code">{prefix}</span>}
        <input
          className="cartlane-ac-unit-field__input cartlane-type-body"
          aria-label={label}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix && <span className="cartlane-ac-unit-field__addon cartlane-type-code">{suffix}</span>}
      </div>
      {note && <div className="cartlane-ac-field-note cartlane-type-meta-xs">{note}</div>}
    </div>
  );
}

function FieldText({ label, value, onChange, type = 'text', placeholder, code = false, note }) {
  return (
    <div className={note ? 'cartlane-ac-field-stack' : undefined}>
      <label className="cartlane-ac-label cartlane-type-label">{label}</label>
      <input
        className={cn('cartlane-ac-field cartlane-type-body', code && 'cartlane-ac-field--code')}
        aria-label={label}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      {note && <div className="cartlane-ac-field-note cartlane-type-meta-xs">{note}</div>}
    </div>
  );
}

function SettingToggle({ checked, onChange, label, description }) {
  return (
    <label className="cartlane-ac-toggle-row">
      <span className="cartlane-ac-toggle-label">
        <span className="cartlane-ac-toggle-title cartlane-type-button block">{label}</span>
        <span className="cartlane-ac-toggle-sub cartlane-type-meta-xs block">{description}</span>
      </span>
      <input
        className="sr-only"
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={cn('cartlane-ac-switch', checked && 'is-checked')}>
        <span className="cartlane-ac-switch__thumb" />
      </span>
    </label>
  );
}

function MessageInput({ label, value, onChange, note }) {
  return (
    <div>
      <label className="cartlane-ac-label cartlane-type-label">{label}</label>
      <input
        aria-label={label}
        className="cartlane-ac-field cartlane-type-body"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {note && <div className="cartlane-ac-field-note cartlane-type-meta-xs">{note}</div>}
    </div>
  );
}

function DetailStat({ label, value }) {
  return (
    <div className="cartlane-ac-detail-stat">
      <p className="cartlane-ac-detail-label cartlane-type-label">{label}</p>
      <div className="cartlane-ac-detail-stat__value cartlane-type-data-md">{value}</div>
    </div>
  );
}

function DetailRow({ label, value }) {
  const displayValue = value === undefined || value === null || value === '' ? '—' : value;

  return (
    <div className="cartlane-ac-detail-row">
      <p className="cartlane-ac-detail-label cartlane-type-label">{label}</p>
      <p className="cartlane-ac-detail-row__value cartlane-type-body">{displayValue}</p>
    </div>
  );
}

function EmailDeliveryAudit({ cart, formatDate }) {
  const timeline = cart?.timeline || {};
  const rows = [1, 2, 3].map((number) => ({
    number,
    sentAt: timeline[`email_${number}_sent_at`],
    sent: Number(cart?.emails_sent || 0) >= number
  }));

  return (
    <div className="cartlane-ac-delivery-audit">
      <div className="cartlane-ac-modal__section-title cartlane-type-label">{__("Delivery audit", "cartlane")}</div>
      <div className="cartlane-ac-delivery-audit__grid">
        {rows.map((row) => (
          <div key={row.number} className={cn('cartlane-ac-delivery-audit__item', row.sent && 'is-sent')}>
            <span className="cartlane-ac-delivery-audit__dot" />
            <div>
              <div className="cartlane-ac-delivery-audit__title cartlane-type-button">
                {__("Email", "cartlane")} {String(row.number).padStart(2, '0')}
              </div>
              <div className="cartlane-ac-delivery-audit__meta cartlane-type-meta-xs">
                {row.sentAt ? formatDate(row.sentAt) : __("Not sent yet", "cartlane")}
              </div>
            </div>
          </div>
        ))}
      </div>
      {Number(cart?.failed_email_attempts || 0) > 0 && (
        <div className="cartlane-ac-delivery-audit__warning cartlane-type-meta-sm">
          {__("Failed attempts", "cartlane")}: {Number(cart.failed_email_attempts || 0)}
        </div>
      )}
    </div>
  );
}
