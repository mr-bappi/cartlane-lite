import { useState } from 'react';
import { PageShell } from './UI/index.jsx';
import { __, sprintf } from '../lib/i18n.js';
import {
  UpgradeBeforeFaqSection,
  UpgradeCompareSection,
  UpgradeFeatureSection,
  UpgradeHeroSection,
  UpgradeOutcomesSection,
  UpgradeStickyCta,
} from './upgrade/UpgradeSections.jsx';
import '../../css/routes/upgrade.css';


export default function UpgradePage() {
  const cfg = window.cartlaneAdmin || {};
  const upgradeUrl = cfg.upgradeUrl || 'https://cartlane.tophivetheme.com/';
  const proPrice = cfg.proPrice || '$59';
  const [activeFeature, setActiveFeature] = useState('funnels');
  const [openFaq, setOpenFaq] = useState(0);

  const proPriceLabel = sprintf(
    /* translators: %s is the CartLane Pro price label. */
    __('%s one-time license', 'cartlane'),
    proPrice
  );

  const handleExploreFeatures = () => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    document.getElementById('cartlane-upgrade-features')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <PageShell>
      <div className="cartlane-upgrade-page" data-cl-page="upgrade">
        <UpgradeHeroSection
          onExploreFeatures={handleExploreFeatures}
          proPrice={proPrice}
          upgradeUrl={upgradeUrl}
        />

        <UpgradeStickyCta
          proPrice={proPrice}
          proPriceLabel={proPriceLabel}
          upgradeUrl={upgradeUrl}
        />

        <UpgradeOutcomesSection />

        <UpgradeFeatureSection
          activeFeature={activeFeature}
          setActiveFeature={setActiveFeature}
        />

        <UpgradeCompareSection
          proPrice={proPrice}
          upgradeUrl={upgradeUrl}
        />

        <UpgradeBeforeFaqSection
          openFaq={openFaq}
          setOpenFaq={setOpenFaq}
        />
      </div>
    </PageShell>
  );
}
