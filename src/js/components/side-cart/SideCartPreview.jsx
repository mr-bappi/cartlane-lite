import { PackageOpen, Plus, Sparkles, Truck, X } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { PreviewDeviceFrame } from '../UI/PreviewDeviceFrame.jsx';

export function SideCartPreview({
  currencySymbol,
  freeShippingGoal,
  previewClassName,
  previewState = 'cart',
  showCoupon = true,
  showReward = true,
  showViewCart = true
}) {
  const empty = previewState === 'empty';
  const recommendation = previewState === 'recommendation';
  const rewardUnlocked = previewState === 'reward';
  const previewTotal = rewardUnlocked && freeShippingGoal > 0
    ? Math.max(freeShippingGoal + 8, 110)
    : 110;
  const remaining = rewardUnlocked
    ? 0
    : Math.max(freeShippingGoal - 57.5, 0);
  const isQualified = freeShippingGoal > 0 && remaining === 0;

  return (
    <PreviewDeviceFrame
      className="cartlane-sidecart-preview-wrap"
      ariaLabel={__('Side cart live preview', 'cartlane')}
      baseLabel={__('Live', 'cartlane')}
      label={null}>
      <div className="cartlane-sidecart-storefront-preview">
        <StorefrontBackdrop />
        <div className={previewClassName}>
          <div className="cartlane-sidecart-preview__header">
            <div className="cartlane-sidecart-preview__title">
              <span>{__('Your Cart', 'cartlane')}</span>
              <span className="cartlane-sidecart-preview__count cartlane-type-number">{empty ? 0 : 4}</span>
            </div>
            <button type="button" className="cartlane-sidecart-preview__close" aria-label={__('Close cart preview', 'cartlane')}>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {!empty && showReward && freeShippingGoal > 0 ? (
            <div className="cartlane-sidecart-preview__reward">
              <div className="cartlane-sidecart-preview__reward-icon" aria-hidden="true"><Truck className="h-4 w-4" /></div>
              <div className="cartlane-sidecart-preview__reward-copy">
                <span>{__('Shipping reward', 'cartlane')}</span>
                <strong>{isQualified ? __('You qualify for free shipping', 'cartlane') : __('Add more to qualify for free shipping', 'cartlane')}</strong>
              </div>
              <span className="cartlane-sidecart-preview__reward-pill cartlane-type-number">
                {isQualified ? __('Qualified', 'cartlane') : `${currencySymbol}${remaining.toFixed(0)} ${__('left', 'cartlane')}`}
              </span>
              <div className="cartlane-sidecart-preview__bar" aria-hidden="true"><span className={isQualified ? 'is-complete' : undefined} /></div>
            </div>
          ) : null}

          {empty ? (
            <div className="cartlane-sidecart-preview__empty">
              <span aria-hidden="true"><PackageOpen className="h-6 w-6" /></span>
              <strong>{__('Your cart is empty', 'cartlane')}</strong>
              <small>{__('Products shoppers add will appear here.', 'cartlane')}</small>
              <button type="button">{__('Browse products', 'cartlane')}</button>
            </div>
          ) : (
            <>
              <div className="cartlane-sidecart-preview__items">
                <PreviewItem imageClass="is-dark" title={__('Basketball jacket', 'cartlane')} price={`${currencySymbol}39.00`} />
                <PreviewItem imageClass="is-pink" title={__('College Hoodie', 'cartlane')} price={`${currencySymbol}49.00`} />
                <PreviewItem
                  imageClass="is-cream"
                  title={__('Jean Jacket', 'cartlane')}
                  price={`${currencySymbol}22.00`}
                  meta={[__('Color: Beige', 'cartlane'), __('Size: Large', 'cartlane')]}
                />
              </div>

              {recommendation ? <RecommendationPreview currencySymbol={currencySymbol} /> : null}

              {showCoupon ? (
                <div className="cartlane-sidecart-preview__coupon">
                  <span>{__('Have a coupon?', 'cartlane')}</span>
                  <strong>{__('Apply code', 'cartlane')}</strong>
                </div>
              ) : null}

              <div className="cartlane-sidecart-preview__footer">
                <div className="cartlane-sidecart-preview__subtotal">
                  <span>{__('Subtotal', 'cartlane')}</span>
                  <strong className="cartlane-type-number">{`${currencySymbol}${previewTotal.toFixed(2)}`}</strong>
                </div>
                <div className="cartlane-sidecart-preview__summary-row">
                  <span>{__('Shipping', 'cartlane')}</span>
                  <span>{isQualified ? __('Free', 'cartlane') : __('Calculated at checkout', 'cartlane')}</span>
                </div>
                <button type="button" className="cartlane-sidecart-preview__checkout">
                  <span>{__('Proceed to Checkout', 'cartlane')}</span>
                  <strong className="cartlane-type-number">{`${currencySymbol}${previewTotal.toFixed(2)}`}</strong>
                </button>
                {showViewCart ? <span className="cartlane-sidecart-preview__cart-link">{__('View full cart', 'cartlane')}</span> : null}
              </div>
            </>
          )}
        </div>
      </div>
    </PreviewDeviceFrame>
  );
}

function StorefrontBackdrop() {
  return (
    <div className="cartlane-sidecart-storefront-preview__page" aria-hidden="true">
      <div className="cartlane-sidecart-storefront-preview__nav">
        <span />
        <div><i /><i /><i /></div>
      </div>
      <div className="cartlane-sidecart-storefront-preview__hero">
        <span />
        <span />
        <span />
      </div>
      <div className="cartlane-sidecart-storefront-preview__products">
        <span /><span /><span />
      </div>
    </div>
  );
}

function RecommendationPreview({ currencySymbol }) {
  return (
    <div className="cartlane-sidecart-preview__recommendation">
      <div className="cartlane-sidecart-preview__recommendation-head">
        <span aria-hidden="true"><Sparkles className="h-3.5 w-3.5" /></span>
        <div>
          <strong>{__('Recommended for you', 'cartlane')}</strong>
          <small>{__('Smart Offers can populate this placement.', 'cartlane')}</small>
        </div>
      </div>
      <div className="cartlane-sidecart-preview__recommendation-item">
        <span className="cartlane-sidecart-preview__recommendation-image" aria-hidden="true" />
        <div>
          <strong>{__('Everyday cap', 'cartlane')}</strong>
          <small className="cartlane-type-number">{`${currencySymbol}18.00`}</small>
        </div>
        <button type="button" aria-label={__('Add recommended product', 'cartlane')}>
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function PreviewItem({ imageClass, meta = [], title, price }) {
  return (
    <div className="cartlane-sidecart-preview__item">
      <span className={`cartlane-sidecart-preview__item-image ${imageClass}`} aria-hidden="true" />
      <div className="cartlane-sidecart-preview__item-main">
        <span className="cartlane-sidecart-preview__item-name">{title}</span>
        {meta.length > 0 ? (
          <span className="cartlane-sidecart-preview__item-meta">
            {meta.map((item) => <span key={item}>{item}</span>)}
          </span>
        ) : null}
        <span className="cartlane-sidecart-preview__qty" aria-hidden="true">
          <span>−</span><strong className="cartlane-type-number">1</strong><span>+</span>
        </span>
      </div>
      <strong className="cartlane-sidecart-preview__item-price cartlane-type-number">{price}</strong>
    </div>
  );
}
