import { Check } from 'lucide-react';
import {
  UITabs,
  UITabsContent,
  UITabsList,
  UITabsTrigger,
} from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { FEATURE_KEYS, FEATURES } from './config.js';
import { UpgradeSectionHeader } from './UpgradePrimitives.jsx';
import { UpgradeFeatureVisual } from './UpgradeFeatureVisuals.jsx';

function FeaturePanel({ feature }) {
  return (
    <div className="cartlane-upgrade-feature-panel">
      <div className="cartlane-upgrade-feature-panel__content">
        <span className="cartlane-upgrade-feature-panel__badge">{feature.badge}</span>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
        <div className="cartlane-upgrade-feature-meta" aria-label={__('Feature highlights', 'cartlane')}>
          {feature.meta.map((item) => <span key={item}>{item}</span>)}
        </div>
        <ul className="cartlane-upgrade-feature-points">
          {feature.points.map((item) => (
            <li key={item}>
              <span aria-hidden="true"><Check /></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <UpgradeFeatureVisual feature={feature} />
    </div>
  );
}

export function UpgradeFeatureSection({ activeFeature, setActiveFeature }) {
  return (
    <section className="cartlane-upgrade-section" id="cartlane-upgrade-features" aria-labelledby="cartlane-upgrade-features-title">
      <div className="cartlane-upgrade-feature-shell">
        <UpgradeSectionHeader
          eyebrow={__('Pro capabilities', 'cartlane')}
          title={__('See how Pro works.', 'cartlane')}
          description={__('Explore the advanced workflows CartLane Pro adds through focused, realistic product previews.', 'cartlane')}
          id="cartlane-upgrade-features-title"
        />

        <UITabs value={activeFeature} onValueChange={setActiveFeature} activationMode="automatic">
          <UITabsList className="cartlane-upgrade-feature-tabs" aria-label={__('Pro capability previews', 'cartlane')}>
            {FEATURE_KEYS.map((key) => (
              <UITabsTrigger className="cartlane-upgrade-feature-tab" key={key} value={key}>
                {FEATURES[key].label}
              </UITabsTrigger>
            ))}
          </UITabsList>
          {FEATURE_KEYS.map((key) => (
            <UITabsContent className="cartlane-upgrade-feature-content" key={key} value={key}>
              <FeaturePanel feature={FEATURES[key]} />
            </UITabsContent>
          ))}
        </UITabs>
      </div>
    </section>
  );
}
