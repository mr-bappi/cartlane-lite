import { __ } from '../../lib/i18n.js';
import { OUTCOMES } from './config.js';
import { UpgradeSectionHeader } from './UpgradePrimitives.jsx';

function OutcomeItem({ index, outcome, total }) {
  const Icon = outcome.Icon;
  const step = String(index + 1).padStart(2, '0');
  const isLast = index === total - 1;

  return (
    <li className="cartlane-upgrade-outcome">
      <div className="cartlane-upgrade-outcome__node">
        <span className="cartlane-upgrade-outcome__step">{step}</span>
        <span className="cartlane-upgrade-outcome__icon" aria-hidden="true"><Icon /></span>
      </div>
      <div className="cartlane-upgrade-outcome__copy">
        <p className="cartlane-upgrade-outcome__label">{outcome.label}</p>
        <h3>{outcome.title}</h3>
        <p>{outcome.description}</p>
      </div>
      {!isLast ? <span className="cartlane-upgrade-outcome__connector" aria-hidden="true" /> : null}
    </li>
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
      <ol className="cartlane-upgrade-outcomes">
        {OUTCOMES.map((outcome, index) => (
          <OutcomeItem index={index} key={outcome.id} outcome={outcome} total={OUTCOMES.length} />
        ))}
      </ol>
    </section>
  );
}
