import { Check, ShieldCheck } from 'lucide-react';
import { UIButton } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { HERO_PROOF, PRICE_ITEMS } from './config.js';
import { UpgradeLinkButton } from './UpgradePrimitives.jsx';

export function UpgradeHeroSection({ onExploreFeatures, proPrice, upgradeUrl }) {
  return (
    <section className="cartlane-upgrade-hero" aria-labelledby="cartlane-upgrade-hero-title">
      <div className="cartlane-upgrade-hero__content">
        <p className="cartlane-upgrade-hero__eyebrow">
          <ShieldCheck aria-hidden="true" />
          <span>{__('CartLane Pro', 'cartlane')}</span>
        </p>
        <h1 className="cartlane-upgrade-hero__title" id="cartlane-upgrade-hero-title">
          {__('Unlock the complete revenue workflow.', 'cartlane')}
        </h1>
        <p className="cartlane-upgrade-hero__copy">
          {__('Build post-purchase funnels, test offers, recover abandoned carts, and understand what converts without replacing your current CartLane setup.', 'cartlane')}
        </p>
        <div className="cartlane-upgrade-hero__actions">
          <UpgradeLinkButton upgradeUrl={upgradeUrl}>{__('Upgrade to CartLane Pro', 'cartlane')}</UpgradeLinkButton>
          <UIButton variant="secondary" size="lg" onClick={onExploreFeatures}>
            {__('Explore Pro features', 'cartlane')}
          </UIButton>
        </div>
        <ul className="cartlane-upgrade-hero__proof" aria-label={__('Upgrade assurances', 'cartlane')}>
          {HERO_PROOF.map((item) => (
            <li key={item}>
              <Check aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <aside className="cartlane-upgrade-price-card" aria-label={__('CartLane Pro pricing summary', 'cartlane')}>
        <div className="cartlane-upgrade-price-card__header">
          <div>
            <p>{__('Single-site license', 'cartlane')}</p>
            <h2>{__('CartLane Pro', 'cartlane')}</h2>
          </div>
          <span>{__('Pro', 'cartlane')}</span>
        </div>
        <div className="cartlane-upgrade-price-card__price">
          <strong>{proPrice}</strong>
          <span>{__('one-time license', 'cartlane')}</span>
        </div>
        <ul className="cartlane-upgrade-price-card__features">
          {PRICE_ITEMS.map((item) => (
            <li key={item}>
              <Check aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <UpgradeLinkButton className="cartlane-upgrade-price-card__button" compact upgradeUrl={upgradeUrl}>
          {__('Upgrade now', 'cartlane')}
        </UpgradeLinkButton>
        <p className="cartlane-upgrade-price-card__note">
          {__('CartLane Free remains installed and your current setup stays available.', 'cartlane')}
        </p>
      </aside>
    </section>
  );
}
