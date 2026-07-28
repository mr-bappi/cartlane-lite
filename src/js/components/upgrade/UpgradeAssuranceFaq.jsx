import { Check, ChevronDown, ShieldCheck } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { ASSURANCES, FAQS } from './config.js';
import { UpgradeSectionHeader } from './UpgradePrimitives.jsx';

export function UpgradeBeforeFaqSection({ openFaq, setOpenFaq }) {
  return (
    <section className="cartlane-upgrade-section" aria-labelledby="cartlane-upgrade-before-title">
      <UpgradeSectionHeader
        eyebrow={__('Before upgrading', 'cartlane')}
        title={__('Your setup stays under control.', 'cartlane')}
        description={__('Pro extends the current CartLane installation instead of replacing the workflows you already configured.', 'cartlane')}
        id="cartlane-upgrade-before-title"
      />

      <div className="cartlane-upgrade-assurance-grid">
        <aside className="cartlane-upgrade-assurance-card" aria-labelledby="cartlane-upgrade-assurance-title">
          <div className="cartlane-upgrade-assurance-card__icon" aria-hidden="true"><ShieldCheck /></div>
          <p className="cartlane-upgrade-assurance-card__eyebrow">{__('Safe upgrade path', 'cartlane')}</p>
          <h3 id="cartlane-upgrade-assurance-title">{__('Activate Pro without disrupting CartLane Free.', 'cartlane')}</h3>
          <p>{__('Install the Pro extension, activate the license, and unlock advanced workflows while preserving the current configuration.', 'cartlane')}</p>
          <ul>
            {ASSURANCES.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="cartlane-upgrade-faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            const triggerId = `cartlane-upgrade-faq-trigger-${index}`;
            const panelId = `cartlane-upgrade-faq-panel-${index}`;

            return (
              <article className={`cartlane-upgrade-faq ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span className="cartlane-upgrade-faq__number">{String(index + 1).padStart(2, '0')}</span>
                    <span>{faq.question}</span>
                    <ChevronDown aria-hidden="true" />
                  </button>
                </h3>
                {isOpen && (
                  <div className="cartlane-upgrade-faq__panel" id={panelId} role="region" aria-labelledby={triggerId}>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
