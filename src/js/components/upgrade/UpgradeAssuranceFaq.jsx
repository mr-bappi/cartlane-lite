import { __ } from '../../lib/i18n.js';
import { FAQS } from './config.js';
import { UpgradeSectionHeader } from './UpgradePrimitives.jsx';

export function UpgradeBeforeFaqSection() {
  return (
    <section className="cartlane-upgrade-section" aria-labelledby="cartlane-upgrade-before-title">
      <UpgradeSectionHeader
        eyebrow={__('FAQ', 'cartlane')}
        title={__('Questions before upgrading.', 'cartlane')}
        description={__('Short answers about activation, billing, and what happens to your existing setup.', 'cartlane')}
        id="cartlane-upgrade-before-title"
      />

      <div className="cartlane-upgrade-faq-list">
        {FAQS.map((faq, index) => (
          <article className="cartlane-upgrade-faq" key={faq.question}>
            <span className="cartlane-upgrade-faq__number">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
