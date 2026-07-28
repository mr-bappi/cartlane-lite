import { Edit3, Settings } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { Badge } from '../UI/index.jsx';

export default function RecoverySettingsSequence({
  capturePhoneEnabled,
  currencyCode,
  currencySymbol,
  formatMoney,
  marketingConsentRequired,
  minCartValue,
  onConfigure,
  recoveryEnabled,
  sequenceRows,
  settings,
  senderName,
  toDelay
}) {
  return (
    <>
      <section className="cartlane-ac-card">
        <div className="cartlane-ac-card__header">
          <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Recovery settings", "cartlane")}</div>
          <button
            type="button"
            className="cartlane-ac-button cartlane-ac-button--ghost cartlane-ac-button--sm cartlane-ac-configure-button cartlane-type-button"
            onClick={onConfigure}
          >
            <Settings className="h-3.5 w-3.5" />
            {__("Configure", "cartlane")}
          </button>
        </div>
        <div className="cartlane-ac-settings-summary">
          <SummaryItem label={__("Abandon after", "cartlane")} value={`${settings.cartlane_abandon_threshold || 30} ${__("min", "cartlane")}`} />
          <SummaryItem label={__("Sending as", "cartlane")} value={senderName} />
          <SummaryItem
            label={__("Min. cart value", "cartlane")}
            value={minCartValue > 0 ? formatMoney(minCartValue, currencyCode, currencySymbol) : __("No minimum", "cartlane")}
          />
        </div>
        <div className="cartlane-ac-settings-foot">
          <span>{marketingConsentRequired ? __("Subscribers only", "cartlane") : __("Consent not required", "cartlane")}</span>
          <span>{capturePhoneEnabled ? __("Phone capture on", "cartlane") : __("Phone capture off", "cartlane")}</span>
          <span>{recoveryEnabled ? __("Automation active", "cartlane") : __("Automation paused", "cartlane")}</span>
        </div>
      </section>

      <section className="cartlane-ac-card">
        <div className="cartlane-ac-card__header">
          <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Email sequence", "cartlane")}</div>
          <Badge variant="neutral" rounded="full">{__("3 steps", "cartlane")}</Badge>
        </div>
        <div className="cartlane-ac-sequence-list">
          {sequenceRows.map((row) => (
            <EmailDelayRow key={row.number} {...row} toDelay={toDelay} />
          ))}
        </div>
      </section>
    </>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div className="cartlane-ac-settings-summary__item">
      <div className="cartlane-ac-settings-summary__label cartlane-type-label">{label}</div>
      <div className="cartlane-ac-settings-summary__value cartlane-type-data-sm">{value}</div>
    </div>
  );
}

function EmailDelayRow({ number, label, subtitle, value, onChange, couponValue, onCouponChange, onEdit, toDelay }) {
  return (
    <div className="cartlane-ac-sequence">
      <div className="cartlane-ac-sequence__head">
        <div className="cartlane-ac-sequence__left">
          <div className="cartlane-ac-sequence__num cartlane-type-ordinal">{number}</div>
          <div>
            <div className="cartlane-ac-sequence__title cartlane-type-button">{label}</div>
            <div className="cartlane-ac-sequence__sub cartlane-type-meta-sm">{subtitle}</div>
          </div>
        </div>
        <Badge className="cartlane-ac-sequence__timing" variant="neutral" size="sm" uppercase={false}>
          {__("Sends at", "cartlane")} {toDelay(value)}
        </Badge>
      </div>
      <div className="cartlane-ac-sequence__fields">
        <FieldText label={__("Delay (minutes)", "cartlane")} value={value} onChange={onChange} type="number" />
        {typeof couponValue !== 'undefined' ? (
          <FieldText label={__("Coupon", "cartlane")} value={couponValue} onChange={onCouponChange} placeholder={__("SAVE10", "cartlane")} code />
        ) : (
          <div>
            <label className="cartlane-ac-label cartlane-type-label">{__("Coupon", "cartlane")}</label>
            <div className="cartlane-ac-field-disabled cartlane-type-meta-sm">{__("No coupon on this email", "cartlane")}</div>
          </div>
        )}
      </div>
      <button type="button" className="cartlane-ac-sequence__edit cartlane-type-button" onClick={onEdit}>
        <Edit3 className="h-3.5 w-3.5" />
        {__("Edit message", "cartlane")}
      </button>
    </div>
  );
}

function FieldText({ label, value, onChange, type = 'text', placeholder, code = false }) {
  return (
    <div>
      <label className="cartlane-ac-label cartlane-type-label">{label}</label>
      <input
        className={cn('cartlane-ac-field cartlane-type-body', code && 'cartlane-ac-field--code')}
        aria-label={label}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
