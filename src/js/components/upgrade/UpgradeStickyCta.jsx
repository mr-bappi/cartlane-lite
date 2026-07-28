import { Sparkles } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { UpgradeLinkButton } from './UpgradePrimitives.jsx';

export function UpgradeStickyCta({ proPrice, proPriceLabel, upgradeUrl }) {
  return (
    <aside className="cartlane-upgrade-sticky" aria-label={__('Upgrade call to action', 'cartlane')}>
      <div className="cartlane-upgrade-sticky__icon" aria-hidden="true"><Sparkles /></div>
      <div className="cartlane-upgrade-sticky__copy">
        <strong>{__('Unlock funnels, testing, recovery, and analytics.', 'cartlane')}</strong>
        <span>{__('Keep every current CartLane Free setting.', 'cartlane')}</span>
      </div>
      <div className="cartlane-upgrade-sticky__price" aria-label={proPriceLabel}>
        <strong>{proPrice}</strong>
        <span>{__('one-time', 'cartlane')}</span>
      </div>
      <UpgradeLinkButton className="cartlane-upgrade-sticky__button" compact upgradeUrl={upgradeUrl}>
        {__('Upgrade to Pro', 'cartlane')}
      </UpgradeLinkButton>
    </aside>
  );
}
