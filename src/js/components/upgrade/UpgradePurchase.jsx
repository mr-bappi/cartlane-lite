import { Check, ExternalLink, Globe2, ShoppingCart } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { PURCHASE_STEPS } from './config.js';

export function UpgradePurchaseSection({ codecanyonUrl, isPro = false, liveSiteUrl }) {
  return (
    <section className="cartlane-upgrade-purchase" aria-labelledby="cartlane-upgrade-purchase-title">
      <div className="cartlane-upgrade-purchase__icon" aria-hidden="true">
        <ShoppingCart />
      </div>
      <div className="cartlane-upgrade-purchase__copy">
        <p className="cartlane-upgrade-eyebrow">{__('Buy and download', 'cartlane')}</p>
        <h2 id="cartlane-upgrade-purchase-title">{isPro ? __('CartLane Pro is active on this store.', 'cartlane') : __('Get CartLane Pro from the source you prefer.', 'cartlane')}</h2>
        <p>{__('Use the live site for product details or CodeCanyon for marketplace purchase and downloads.', 'cartlane')}</p>
        <ul aria-label={__('Purchase steps', 'cartlane')}>
          {PURCHASE_STEPS.map((step) => (
            <li key={step}>
              <Check aria-hidden="true" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="cartlane-upgrade-purchase__action">
        <a className="cartlane-upgrade-purchase__button is-primary cartlane-type-button cartlane-focus-ring" href={liveSiteUrl} rel="noopener noreferrer" target="_blank">
          <Globe2 aria-hidden="true" />
          <span>{__('Live site', 'cartlane')}</span>
        </a>
        <a className="cartlane-upgrade-purchase__button is-secondary cartlane-type-button cartlane-focus-ring" href={codecanyonUrl} rel="noopener noreferrer" target="_blank">
          <ExternalLink aria-hidden="true" />
          <span>{__('CodeCanyon', 'cartlane')}</span>
        </a>
      </div>
    </section>
  );
}
