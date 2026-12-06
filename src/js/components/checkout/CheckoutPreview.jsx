import { CreditCard, Flame, Lock, Reply, Shield, ShoppingBag, Smartphone, Star, TimerReset } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { CHECKOUT_TRUST_ITEMS } from './config.js';
import { PreviewDeviceFrame } from '../UI/PreviewDeviceFrame.jsx';

const TRUST_PREVIEW_ICONS = {
  secure: Lock,
  ssl: Shield,
  payment: Star,
  returns: Reply,
};

const TRUST_PREVIEW_LABELS = {
  secure: __('Secure Checkout', 'cartlane'),
  ssl: __('SSL Encrypted', 'cartlane'),
  payment: __('Protected Payment', 'cartlane'),
  returns: __('Returns Policy', 'cartlane'),
};

export function CheckoutPreview({
  checkoutPreviewClassName,
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  optimized = true,
  previewState = 'default',
  selectedTrustItems = [],
  stockScarcityEnabled,
  stockThreshold = 5,
  trustBadgesEnabled,
  visibleFields = [],
}) {
  const showValidation = previewState === 'validation';
  const enhancementsEnabled = optimized !== false;
  const showOffer = previewState === 'offer';
  const showLowStock = enhancementsEnabled && previewState === 'low-stock' && stockScarcityEnabled;
  const trustItems = CHECKOUT_TRUST_ITEMS
    .filter((item) => selectedTrustItems.includes(item.value));

  return (
    <PreviewDeviceFrame
      className="cartlane-checkout-preview-wrap"
      ariaLabel={__('Checkout live preview', 'cartlane')}
      baseLabel={__('Live', 'cartlane')}
      label={null}>
      <div className="cartlane-checkout-storefront-preview">
        <CheckoutStorefrontBackdrop />
        <div className={cn(checkoutPreviewClassName, !enhancementsEnabled && 'is-optimization-off')}>
          <div className="cartlane-checkout-preview__topbar">
            <span className="cartlane-checkout-preview__brand">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              {__('Checkout', 'cartlane')}
            </span>
            <span className="cartlane-checkout-preview__total cartlane-type-number">$62.00</span>
          </div>

          {enhancementsEnabled ? (
            <div className="cartlane-checkout-preview__steps">
              <StepPreview title={__('Contact', 'cartlane')} index={1} active />
              <StepPreview title={__('Ship', 'cartlane')} index={2} active={multistepEnabled} />
              <StepPreview title={__('Pay', 'cartlane')} index={3} active={multistepEnabled} />
            </div>
          ) : null}

          <div className="cartlane-checkout-preview__body">
            <div className="cartlane-checkout-preview__form">
              {((enhancementsEnabled && visibleFields.length) ? visibleFields.slice(0, 5) : fallbackFields()).map((field, index) => (
                <div key={field.key || field.label} className={cn('cartlane-checkout-preview__field', showValidation && index === 1 && 'has-error')}>
                  <span className="cartlane-checkout-preview__field-label">
                    <span>{field.label}</span>
                    {field.required ? <strong aria-hidden="true">*</strong> : null}
                  </span>
                  <span className="cartlane-checkout-preview__field-control" aria-hidden="true" />
                  {showValidation && index === 1 ? <small>{__('This field is required.', 'cartlane')}</small> : null}
                </div>
              ))}
            </div>

            {enhancementsEnabled && countdownEnabled ? (
              <div className="cartlane-checkout-preview__timer">
                <TimerReset className="h-3.5 w-3.5" aria-hidden="true" />
                {__('Complete order in', 'cartlane')} <span className="cartlane-type-number">{countdownMinutes}</span> {__('minutes', 'cartlane')}
              </div>
            ) : null}

            {enhancementsEnabled && trustBadgesEnabled && trustItems.length > 0 ? (
              <div className="cartlane-checkout-preview__trust-badges" aria-label={__('Checkout trust signals preview', 'cartlane')}>
                {trustItems.map((item) => {
                  const TrustIcon = TRUST_PREVIEW_ICONS[item.value] || Lock;
                  return (
                    <span key={item.value} className={cn('cartlane-checkout-preview__trust-badge', `is-${item.value}`)}>
                      <TrustIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{TRUST_PREVIEW_LABELS[item.value] || item.label}</span>
                    </span>
                  );
                })}
              </div>
            ) : null}

            {showLowStock ? (
              <div className="cartlane-checkout-preview__stock">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {__('Basketball jacket', 'cartlane')} · {__('Only', 'cartlane')} <strong className="cartlane-type-number">{Math.min(3, stockThreshold)}</strong> {__('left', 'cartlane')}
                </span>
              </div>
            ) : null}

            {showOffer ? (
              <div className="cartlane-checkout-preview__offer">
                <div className="cartlane-checkout-preview__offer-head">
                  <span>{__('Offer', 'cartlane')}</span>
                  <strong className="cartlane-type-number">$22.00</strong>
                </div>
                <p>{__('One-Time Checkout Offer', 'cartlane')}</p>
                <small>{__('Checkout offers remain managed in Order Bumps.', 'cartlane')}</small>
                <button type="button">
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  {__('Add to my order', 'cartlane')}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </PreviewDeviceFrame>
  );
}

function CheckoutStorefrontBackdrop() {
  return (
    <div className="cartlane-checkout-storefront-preview__summary" aria-hidden="true">
      <div className="cartlane-checkout-storefront-preview__summary-head">
        <ShoppingBag className="h-4 w-4" />
        <span />
      </div>
      <div className="cartlane-checkout-storefront-preview__summary-item"><i /><span /></div>
      <div className="cartlane-checkout-storefront-preview__summary-item"><i /><span /></div>
      <div className="cartlane-checkout-storefront-preview__summary-lines"><span /><span /><span /></div>
    </div>
  );
}

function fallbackFields() {
  return [
    { key: 'billing_email', label: __('Email address', 'cartlane'), required: true },
    { key: 'billing_first_name', label: __('First name', 'cartlane'), required: true },
    { key: 'billing_address_1', label: __('Street address', 'cartlane'), required: true },
  ];
}

function StepPreview({ title, index, active }) {
  return (
    <div className={cn('cartlane-checkout-preview__step', active && 'is-active')}>
      <span className="cartlane-type-number">{index}</span>
      <strong>{title}</strong>
    </div>
  );
}
