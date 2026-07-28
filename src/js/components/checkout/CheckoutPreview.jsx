import { CreditCard, ShieldCheck, Smartphone, TimerReset } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { PreviewDeviceFrame } from '../UI/PreviewDeviceFrame.jsx';

export function CheckoutPreview({
  checkoutPreviewClassName,
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  trustBadgesEnabled
}) {
  return (
    <PreviewDeviceFrame className="cartlane-checkout-preview-wrap" ariaLabel={__('Checkout live preview', 'cartlane')}>
      <div className={checkoutPreviewClassName}>
        <div className="cartlane-checkout-preview__topbar">
          <span className="cartlane-checkout-preview__brand">
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            {__('Checkout', 'cartlane')}
          </span>
          <span className="cartlane-checkout-preview__total cartlane-type-number">$62.00</span>
        </div>

        <div className="cartlane-checkout-preview__steps">
          <StepPreview title={__('Contact', 'cartlane')} index={1} active />
          <StepPreview title={__('Ship', 'cartlane')} index={2} active={multistepEnabled} />
          <StepPreview title={__('Pay', 'cartlane')} index={3} active={multistepEnabled} />
        </div>

        <div className="cartlane-checkout-preview__body">
          <div className="cartlane-checkout-preview__form">
            <span />
            <span />
            <span />
          </div>

          {countdownEnabled && (
            <div className="cartlane-checkout-preview__timer">
              <TimerReset className="h-3.5 w-3.5" aria-hidden="true" />
              {__('Complete order in', 'cartlane')} <span className="cartlane-type-number">{countdownMinutes}</span> {__('minutes', 'cartlane')}
            </div>
          )}

          {trustBadgesEnabled && (
            <div className="cartlane-checkout-preview__trust">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {__('Secure checkout / SSL / Easy returns', 'cartlane')}
            </div>
          )}

          <div className="cartlane-checkout-preview__offer">
            <div className="cartlane-checkout-preview__offer-head">
              <span>{__('Offer', 'cartlane')}</span>
              <strong className="cartlane-type-number">$22.00</strong>
            </div>
            <p>{__('One-Time Checkout Offer', 'cartlane')}</p>
            <small>{__('Accent follows the selected checkout color preset.', 'cartlane')}</small>
            <button type="button">
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              {__('Add to my order', 'cartlane')}
            </button>
          </div>
        </div>
      </div>
    </PreviewDeviceFrame>
  );
}

function StepPreview({ title, index, active }) {
  return (
    <div className={cn('cartlane-checkout-preview__step', active && 'is-active')}>
      <span className="cartlane-type-number">{index}</span>
      <strong>{title}</strong>
    </div>
  );
}
