import { useEffect, useRef, useState } from 'react';
import { Edit3, Send, Settings } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { Badge, Icon, Tooltip } from '../UI/index.jsx';

export default function RecoverySettingsSequence({
  currencyCode,
  currencySymbol,
  formatMoney,
  formatSendLabel,
  minCartValue,
  onConfigure,
  onSendTest,
  onTestEmailChange,
  onTestNumChange,
  recoveryEnabled,
  sendingTest,
  sequenceRows,
  settings,
  senderName,
  testEmail,
  testNum,
  toDelay
}) {
  const [testOpen, setTestOpen] = useState(false);

  return (
    <section className="cartlane-ac-card cartlane-ac-setup-card">
      <div className="cartlane-ac-setup-card__top">
        <div className="cartlane-ac-setup-card__heading">
          <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Recovery setup", "cartlane")}</div>
          <span className="cartlane-ac-setup-card__status cartlane-type-meta-sm">
            <span className={cn('cartlane-ac-status-dot', recoveryEnabled && 'is-active')} aria-hidden="true" />
            {recoveryEnabled ? __("Active", "cartlane") : __("Paused", "cartlane")}
          </span>
        </div>
        <div className="cartlane-ac-setup-card__actions">
          <button
            type="button"
            className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-type-button"
            aria-expanded={testOpen}
            aria-controls="cartlane-ac-test-panel"
            onClick={() => setTestOpen((open) => !open)}
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            {__("Send test", "cartlane")}
          </button>
          <button
            type="button"
            className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-ac-configure-button cartlane-type-button"
            onClick={onConfigure}
          >
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            {__("Configure", "cartlane")}
          </button>
        </div>
      </div>

      <div className="cartlane-ac-settings-summary">
        <SummaryItem label={__("Abandon after", "cartlane")} value={`${settings.cartlane_abandon_threshold || 30} ${__("min", "cartlane")}`} />
        <SummaryItem label={__("Sending as", "cartlane")} value={senderName} />
        <SummaryItem
          label={__("Min. cart value", "cartlane")}
          value={minCartValue > 0 ? formatMoney(minCartValue, currencyCode, currencySymbol) : __("No minimum", "cartlane")}
        />
      </div>

      {testOpen ? (
        <div id="cartlane-ac-test-panel" className="cartlane-ac-inline-test">
          <div className="cartlane-ac-inline-test__controls">
            <div className="cartlane-ac-inline-test__recipient">
              <input
                id="cartlane-ac-test-recipient"
                className="cartlane-ac-field cartlane-type-body"
                type="email"
                value={testEmail}
                aria-label={__("Test email recipient", "cartlane")}
                onChange={(event) => onTestEmailChange(event.target.value)}
                placeholder={__("Enter test email", "cartlane")}
                autoComplete="email"
              />
            </div>
            <div className="cartlane-ac-inline-test__step">
              <span className="sr-only">{__("Template", "cartlane")}</span>
              <div className="cartlane-ac-test-tabs" role="group" aria-label={__("Recovery email to test", "cartlane")}>
                {[1, 2, 3].map((number) => {
                  const selected = Number(testNum) === number;
                  return (
                    <button
                      key={number}
                      type="button"
                      className={cn('cartlane-ac-test-tabs__button cartlane-type-data-sm', selected && 'is-selected')}
                      aria-pressed={selected}
                      aria-label={formatSendLabel(number)}
                      onClick={() => onTestNumChange(number)}
                    >
                      {String(number).padStart(2, '0')}
                    </button>
                  );
                })}
              </div>
            </div>
            <button
              type="button"
              className="cartlane-ac-button cartlane-ac-button--copper cartlane-type-button cartlane-ac-inline-test__send"
              aria-label={formatSendLabel(testNum)}
              onClick={() => onSendTest({ email: testEmail, num: testNum })}
              disabled={!testEmail || sendingTest}
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {sendingTest ? __("Sending…", "cartlane") : __("Send test", "cartlane")}
            </button>
          </div>
        </div>
      ) : null}

      <div className="cartlane-ac-sequence-block">
        <div className="cartlane-ac-sequence-block__head">
          <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Email sequence", "cartlane")}</div>
        </div>
        <SequenceList sequenceRows={sequenceRows} toDelay={toDelay} />
      </div>
    </section>
  );
}

function SequenceList({ sequenceRows, toDelay }) {
  const [openSettingsNumber, setOpenSettingsNumber] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    if (openSettingsNumber === null) {
      return undefined;
    }

    const closeFromOutside = (event) => {
      const activeShell = rootRef.current?.querySelector('[data-sequence-settings-open="true"]');
      if (activeShell && !activeShell.contains(event.target)) {
        setOpenSettingsNumber(null);
      }
    };

    const closeFromKeyboard = (event) => {
      if (event.key !== 'Escape') {
        return;
      }

      const trigger = rootRef.current?.querySelector(`[data-sequence-settings-trigger="${openSettingsNumber}"]`);
      setOpenSettingsNumber(null);
      trigger?.focus();
    };

    document.addEventListener('pointerdown', closeFromOutside);
    document.addEventListener('keydown', closeFromKeyboard);

    return () => {
      document.removeEventListener('pointerdown', closeFromOutside);
      document.removeEventListener('keydown', closeFromKeyboard);
    };
  }, [openSettingsNumber]);

  return (
    <div ref={rootRef} className="cartlane-ac-sequence-list cartlane-ac-sequence-list--timeline">
      {sequenceRows.map((row) => {
        const settingsOpen = openSettingsNumber === row.number;
        const settingsId = getSequenceSettingsId(row.number);
        return (
          <div
            key={row.number}
            className="cartlane-ac-sequence-shell"
            data-sequence-settings-open={settingsOpen ? 'true' : undefined}
          >
            <EmailDelayRow
              {...row}
              settingsId={settingsId}
              settingsOpen={settingsOpen}
              onToggleSettings={() => setOpenSettingsNumber((current) => current === row.number ? null : row.number)}
              toDelay={toDelay}
            />
            {settingsOpen ? <StepSettingsPopover settingsId={settingsId} row={row} /> : null}
          </div>
        );
      })}
    </div>
  );
}

function getSequenceSettingsId(number) {
  return `cartlane-ac-sequence-settings-${String(number).replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

function SummaryItem({ label, value }) {
  return (
    <div className="cartlane-ac-settings-summary__item">
      <div className="cartlane-ac-settings-summary__label cartlane-type-label">{label}</div>
      <div className="cartlane-ac-settings-summary__value cartlane-type-data-sm">{value}</div>
    </div>
  );
}

function EmailDelayRow({ couponValue, label, number, onEdit, onToggleSettings, settingsId, settingsOpen, subtitle, toDelay, value }) {
  const hasCoupon = typeof couponValue !== 'undefined';
  const couponSummary = hasCoupon && String(couponValue || '').trim() ? String(couponValue).trim() : __("No coupon", "cartlane");
  const hasVisibleCoupon = hasCoupon && couponSummary !== __("No coupon", "cartlane");

  return (
    <article className={cn('cartlane-ac-sequence', settingsOpen && 'has-settings-open')}>
      <div className="cartlane-ac-sequence__head">
        <div className="cartlane-ac-sequence__left">
          <div className="cartlane-ac-sequence__num cartlane-type-ordinal">{number}</div>
          <div className="cartlane-ac-sequence__copy">
            <div className="cartlane-ac-sequence__title cartlane-type-button">{label}</div>
            <div className="cartlane-ac-sequence__sub cartlane-type-meta-sm">{subtitle}</div>
          </div>
        </div>
        <div className="cartlane-ac-sequence__summary-actions">
          <div className="cartlane-ac-sequence__summary" aria-label={__("Email step summary", "cartlane")}>
            <Badge className="cartlane-ac-sequence__timing" variant="neutral" size="sm" uppercase={false}>{toDelay(value)}</Badge>
            {hasVisibleCoupon ? (
              <Tooltip label={couponSummary}>
                <span tabIndex={0} className="cartlane-ac-sequence__coupon has-coupon cartlane-type-meta-xs">{couponSummary}</span>
              </Tooltip>
            ) : null}
          </div>
          <div className="cartlane-ac-sequence__controls">
            <button type="button" className="cartlane-ac-sequence__message-button cartlane-type-button" onClick={onEdit}>
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{__("Edit message", "cartlane")}</span>
            </button>
            <button
              type="button"
              className="cartlane-ac-sequence__settings-trigger"
              aria-controls={settingsId}
              aria-expanded={settingsOpen}
              aria-haspopup="dialog"
              aria-label={sprintf(__("Edit settings for %s", "cartlane"), label)}
              data-sequence-settings-trigger={number}
              onClick={onToggleSettings}
            >
              <Icon name="settings" size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function StepSettingsPopover({ settingsId, row }) {
  const hasCoupon = typeof row.couponValue !== 'undefined';
  const stepNumber = String(row.number).padStart(2, '0');
  const title = sprintf(__("Step %s settings", "cartlane"), stepNumber);

  return (
    <div id={settingsId} className="cartlane-ac-sequence__settings-popover" role="dialog" aria-label={title}>
      <div className="cartlane-ac-sequence__settings-popover-head">
        <div className="cartlane-ac-sequence__settings-popover-title cartlane-type-heading-sm">{title}</div>
        <div className="cartlane-ac-sequence__settings-popover-meta cartlane-type-meta-sm">{row.label}</div>
      </div>
      <div className="cartlane-ac-sequence__settings-fields">
        <FieldText label={__("Delay (minutes)", "cartlane")} value={row.value} onChange={row.onChange} type="number" />
        {hasCoupon ? (
          <FieldText label={__("Coupon", "cartlane")} value={row.couponValue} onChange={row.onCouponChange} placeholder={__("SAVE10", "cartlane")} code />
        ) : (
          <div>
            <label className="cartlane-ac-label cartlane-type-label">{__("Coupon", "cartlane")}</label>
            <div className="cartlane-ac-field-disabled cartlane-type-meta-sm">{__("No coupon on this email", "cartlane")}</div>
          </div>
        )}
      </div>
    </div>
  );
}

function FieldText({ label, value, onChange, type = 'text', placeholder, code = false }) {
  return (
    <div>
      <label className="cartlane-ac-label cartlane-type-label">{label}</label>
      <input className={cn('cartlane-ac-field cartlane-type-body', code && 'cartlane-ac-field--code')} aria-label={label} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </div>
  );
}
