import { Truck, X } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { PreviewDeviceFrame } from '../UI/PreviewDeviceFrame.jsx';

export function SideCartPreview({ currencySymbol, freeShippingGoal, previewClassName }) {
  const remaining = Math.max(freeShippingGoal - 57.5, 0).toFixed(0);
  const isQualified = freeShippingGoal > 0 && Number(remaining) === 0;

  return (
    <PreviewDeviceFrame className="cartlane-sidecart-preview-wrap" ariaLabel={__("Side cart live preview", "cartlane")}>
      <div className={previewClassName}>
        <div className="cartlane-sidecart-preview__header">
          <div className="cartlane-sidecart-preview__title">
            <span>{__("Your Cart", "cartlane")}</span>
            <span className="cartlane-sidecart-preview__count cartlane-type-number">4</span>
          </div>
          <button type="button" className="cartlane-sidecart-preview__close" aria-label={__("Close cart preview", "cartlane")}>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {freeShippingGoal > 0 &&
          <div className="cartlane-sidecart-preview__reward">
            <div className="cartlane-sidecart-preview__reward-icon" aria-hidden="true"><Truck className="h-4 w-4" /></div>
            <div className="cartlane-sidecart-preview__reward-copy">
              <span>{__("Shipping reward", "cartlane")}</span>
              <strong>{isQualified ? __("You qualify for free shipping", "cartlane") : __("Add more to qualify for free shipping", "cartlane")}</strong>
            </div>
            <span className="cartlane-sidecart-preview__reward-pill cartlane-type-number">
              {isQualified ? __("Qualified", "cartlane") : `${currencySymbol}${remaining} ${__("left", "cartlane")}`}
            </span>
            <div className="cartlane-sidecart-preview__bar" aria-hidden="true"><span /></div>
          </div>
        }

        <div className="cartlane-sidecart-preview__items">
          <PreviewItem imageClass="is-dark" title={__("Basketball jacket", "cartlane")} price={`${currencySymbol}39.00`} />
          <PreviewItem imageClass="is-pink" title={__("College Hoodie", "cartlane")} price={`${currencySymbol}49.00`} />
          <PreviewItem
            imageClass="is-cream"
            title={__("Jean Jacket", "cartlane")}
            price={`${currencySymbol}22.00`}
            meta={[__("Color: Beige", "cartlane"), __("Size: Large", "cartlane")]}
          />
        </div>

        <div className="cartlane-sidecart-preview__coupon">
          <span>{__("Have a coupon?", "cartlane")}</span>
          <strong>{__("Apply code", "cartlane")}</strong>
        </div>

        <div className="cartlane-sidecart-preview__footer">
          <div className="cartlane-sidecart-preview__subtotal">
            <span>{__("Subtotal", "cartlane")}</span>
            <strong className="cartlane-type-number">{`${currencySymbol}110.00`}</strong>
          </div>
          <div className="cartlane-sidecart-preview__summary-row">
            <span>{__("Shipping", "cartlane")}</span>
            <span>{__("Calculated at checkout", "cartlane")}</span>
          </div>
          <button type="button" className="cartlane-sidecart-preview__checkout">
            <span>{__("Proceed to Checkout", "cartlane")}</span>
            <strong className="cartlane-type-number">{`${currencySymbol}110.00`}</strong>
          </button>
          <span className="cartlane-sidecart-preview__cart-link">{__("View full cart", "cartlane")}</span>
        </div>
      </div>
    </PreviewDeviceFrame>
  );
}

function PreviewItem({ imageClass, meta = [], title, price }) {
  return (
    <div className="cartlane-sidecart-preview__item">
      <span className={`cartlane-sidecart-preview__item-image ${imageClass}`} aria-hidden="true" />
      <div className="cartlane-sidecart-preview__item-main">
        <span className="cartlane-sidecart-preview__item-name">{title}</span>
        {meta.length > 0 &&
          <span className="cartlane-sidecart-preview__item-meta">
            {meta.map((item) => <span key={item}>{item}</span>)}
          </span>
        }
        <span className="cartlane-sidecart-preview__qty" aria-hidden="true">
          <span>−</span><strong className="cartlane-type-number">1</strong><span>+</span>
        </span>
      </div>
      <strong className="cartlane-sidecart-preview__item-price cartlane-type-number">{price}</strong>
    </div>
  );
}
