import { Send } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

export default function RecoverySidebar({
  currencyCode,
  currencySymbol,
  formatDate,
  formatMoney,
  formatSendLabel,
  onSendTest,
  onTestEmailChange,
  onTestNumChange,
  sendingTest,
  StatusBadge,
  testEmail,
  testNum,
  timeline
}) {
  return (
    <aside className="cartlane-ac-column">
      <section className="cartlane-ac-card">
        <div className="cartlane-ac-card__header">
          <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Activity", "cartlane")}</div>
        </div>
        {timeline.length === 0 ? (
          <p className="cartlane-ac-empty cartlane-type-meta-sm">{__("Timeline will appear once carts are captured.", "cartlane")}</p>
        ) : (
          <div className="cartlane-ac-timeline">
            {timeline.map((item, index) => (
              <div key={item.id} className="cartlane-ac-timeline__item">
                <div className="cartlane-ac-timeline__track">
                  <span className={cn('cartlane-ac-timeline__dot', item.status === 'recovered' && 'cartlane-ac-timeline__dot--recovered')} />
                  {index < timeline.length - 1 && <span className="cartlane-ac-timeline__line" />}
                </div>
                <div className="cartlane-ac-timeline__content">
                  <div className="cartlane-ac-timeline__head">
                    <div className="cartlane-ac-timeline__name cartlane-type-button">{item.email}</div>
                    <StatusBadge status={item.status} compact />
                  </div>
                  <div className="cartlane-ac-timeline__meta cartlane-type-meta-sm">
                    <span className="cartlane-type-number">{item.emails_sent}</span>{__("/3 emails sent - cart ", "cartlane")}<span className="cartlane-type-number">{formatMoney(item.cart_total, item.currency || currencyCode, currencySymbol)}</span>
                  </div>
                  <div className="cartlane-ac-timeline__time cartlane-type-meta-xs">{formatDate(item.last_activity)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="cartlane-ac-card">
        <div className="cartlane-ac-card__header">
          <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Send a test", "cartlane")}</div>
        </div>
        <div className="cartlane-ac-card__body cartlane-ac-form-gap">
          <FieldText
            label={__("Recipient", "cartlane")}
            type="email"
            value={testEmail}
            onChange={onTestEmailChange}
            placeholder={__("you@example.com", "cartlane")}
          />
          <div>
            <label className="cartlane-ac-label cartlane-type-label">{__("Which email", "cartlane")}</label>
            <div className="cartlane-ac-test-tabs">
              {[1, 2, 3].map((number) => (
                <button
                  key={number}
                  type="button"
                  className={cn('cartlane-ac-test-tab cartlane-type-data-md', testNum === number && 'is-active')}
                  onClick={() => onTestNumChange(number)}
                >
                  {String(number).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="cartlane-ac-button cartlane-ac-button--copper cartlane-type-button w-full"
            onClick={() => onSendTest({ email: testEmail, num: testNum })}
            disabled={!testEmail || sendingTest}
          >
            <Send className="h-3.5 w-3.5" />
            {sendingTest ? __("Sending...", "cartlane") : formatSendLabel(testNum)}
          </button>
        </div>
      </section>
    </aside>
  );
}

function FieldText({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div>
      <label className="cartlane-ac-label cartlane-type-label">{label}</label>
      <input
        className="cartlane-ac-field cartlane-type-body"
        aria-label={label}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
