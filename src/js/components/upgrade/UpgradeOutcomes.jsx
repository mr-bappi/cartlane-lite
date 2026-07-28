import { __ } from '../../lib/i18n.js';
import { OUTCOMES } from './config.js';
import { UpgradeSectionHeader } from './UpgradePrimitives.jsx';

function OutcomeItem({ outcome }) {
  const Icon = outcome.Icon;

  return (
    <article className="cartlane-upgrade-outcome">
      <div className="cartlane-upgrade-outcome__icon" aria-hidden="true"><Icon /></div>
      <div>
        <p className="cartlane-upgrade-outcome__label">{outcome.label}</p>
        <h3>{outcome.title}</h3>
        <p>{outcome.description}</p>
      </div>
    </article>
  );
}

export function UpgradeOutcomesSection() {
  return (
    <section className="cartlane-upgrade-section cartlane-upgrade-outcomes-section" aria-labelledby="cartlane-upgrade-outcomes-title">
      <UpgradeSectionHeader
        eyebrow={__('What Pro unlocks', 'cartlane')}
        title={__('Four focused workflows. One connected system.', 'cartlane')}
        description={__('Pro expands CartLane where advanced revenue strategy needs more control, testing, automation, and reporting.', 'cartlane')}
        id="cartlane-upgrade-outcomes-title"
        compact
      />
      <div className="cartlane-upgrade-outcomes">
        {OUTCOMES.map((outcome) => <OutcomeItem key={outcome.id} outcome={outcome} />)}
      </div>
    </section>
  );
}
