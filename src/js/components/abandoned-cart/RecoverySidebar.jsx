import { Send } from 'lucide-react';
import { Badge, SegmentedControl } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

const MAX_VISIBLE_ACTIVITY = 5;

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
  const visibleTimeline = timeline.slice(0, MAX_VISIBLE_ACTIVITY);

  return (
    <aside className="cartlane-ac-column cartlane-ac-sidebar" aria-label={__("Recovery utilities", "cartlane")}>
      <section className="cartlane-ac-card cartlane-ac-test-card">
        <div className="cartlane-ac-card__header">
          <div>
            <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Send a test", "cartlane")}</div>
            <p className="cartlane-ac-card__description cartlane-type-meta-sm">
              {__("Verify the selected recovery email before customers receive it.", "cartlane")}
            </p>
          </div>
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
            <SegmentedControl
              ariaLabel={__("Which email", "cartlane")}
              className="cartlane-ac-test-tabs"
              fullWidth
              onChange={onTestNumChange}
              options={[1, 2, 3].map((number) => ({
                value: number,
                label: String(number).padStart(2, '0'),
              }))}
              value={testNum}
            />
          </div>
          <button
            type="button"
            className="cartlane-ac-button cartlane-ac-button--copper cartlane-type-button w-full"
            onClick={() => onSendTest({ email: testEmail, num: testNum })}
            disabled={!testEmail || sendingTest}
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            {sendingTest ? __("Sending...", "cartlane") : formatSendLabel(testNum)}
          </button>
        </div>
      </section>

      <section className="cartlane-ac-card cartlane-ac-activity-card">
        <div className="cartlane-ac-card__header">
          <div>
            <div className="cartlane-ac-card__title cartlane-type-heading-sm">{__("Recent activity", "cartlane")}</div>
            <p className="cartlane-ac-card__description cartlane-type-meta-sm">
              {__("Latest recovery progress across captured carts.", "cartlane")}
            </p>
          </div>
          {timeline.length ? (
            <Badge variant="neutral" rounded="full">
              {Math.min(timeline.length, MAX_VISIBLE_ACTIVITY)}
            </Badge>
          ) : null}
        </div>
        {visibleTimeline.length === 0 ? (
          <p className="cartlane-ac-empty cartlane-type-meta-sm">{__("Timeline will appear once carts are captured.", "cartlane")}</p>
        ) : (
          <div className="cartlane-ac-timeline">
            {visibleTimeline.map((item, index) => (
              <div key={item.id} className="cartlane-ac-timeline__item">
                <div className="cartlane-ac-timeline__track">
                  <span className={cn('cartlane-ac-timeline__dot', item.status === 'recovered' && 'cartlane-ac-timeline__dot--recovered')} />
                  {index < visibleTimeline.length - 1 && <span className="cartlane-ac-timeline__line" />}
                </div>
                <div className="cartlane-ac-timeline__content">
                  <div className="cartlane-ac-timeline__head">
                    <div className="cartlane-ac-timeline__name cartlane-type-button">{item.email}</div>
                    <StatusBadge status={item.status} compact />
                  </div>
                  <div className="cartlane-ac-timeline__meta cartlane-type-meta-sm">
                    {Number(item.emails_sent || 0) > 0 ? (
                      <>
                        <span className="cartlane-type-number">{item.emails_sent}</span>{__(" emails sent", "cartlane")}
                        <span aria-hidden="true"> · </span>
                      </>
                    ) : (
                      <>
                        <span>{__("Captured cart", "cartlane")}</span>
                        <span aria-hidden="true"> · </span>
                      </>
                    )}
                    <span className="cartlane-type-number">{formatMoney(item.cart_total, item.currency || currencyCode, currencySymbol)}</span>
                  </div>
                  <div className="cartlane-ac-timeline__time cartlane-type-meta-xs">{formatDate(item.last_activity)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        {timeline.length > MAX_VISIBLE_ACTIVITY ? (
          <div className="cartlane-ac-activity-card__footer cartlane-type-meta-xs">
            {__("Showing the five most recent events.", "cartlane")}
          </div>
        ) : null}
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
