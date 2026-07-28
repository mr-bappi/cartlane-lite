import { Check, Minus } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { COMPARISON_ROWS } from './config.js';
import { UpgradeLinkButton, UpgradeSectionHeader } from './UpgradePrimitives.jsx';

function ComparisonValue({ included, children, emphasized = false }) {
  const Icon = included ? Check : Minus;

  return (
    <span className={`cartlane-upgrade-comparison-value ${included ? 'is-included' : 'is-excluded'} ${emphasized ? 'is-emphasized' : ''}`}>
      <Icon aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

export function UpgradeCompareSection({ proPrice, upgradeUrl }) {
  return (
    <section className="cartlane-upgrade-section" aria-labelledby="cartlane-upgrade-compare-title">
      <UpgradeSectionHeader
        eyebrow={__('Free vs Pro', 'cartlane')}
        title={__('Compare the workflows that matter.', 'cartlane')}
        description={__('Keep the essential cart experience free. Upgrade when you need advanced funnels, testing, automation, and reporting.', 'cartlane')}
        id="cartlane-upgrade-compare-title"
      />

      <div className="cartlane-upgrade-comparison-card">
        <div className="cartlane-upgrade-comparison-scroll">
          <table className="cartlane-upgrade-comparison-table">
            <thead>
              <tr>
                <th scope="col">{__('Capability', 'cartlane')}</th>
                <th scope="col">
                  <span>{__('CartLane Free', 'cartlane')}</span>
                  <small>{__('Current plan · $0', 'cartlane')}</small>
                </th>
                <th className="is-pro" scope="col">
                  <span>{__('CartLane Pro', 'cartlane')}</span>
                  <small>{proPrice} · {__('one-time', 'cartlane')}</small>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.capability}>
                  <th scope="row">{row.capability}</th>
                  <td><ComparisonValue included={row.freeIncluded}>{row.free}</ComparisonValue></td>
                  <td className="is-pro"><ComparisonValue emphasized included={row.proIncluded}>{row.pro}</ComparisonValue></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <footer className="cartlane-upgrade-comparison-footer">
          <div>
            <strong>{__('Upgrade without rebuilding your setup.', 'cartlane')}</strong>
            <span>{__('Your current CartLane configuration remains available after Pro activation.', 'cartlane')}</span>
          </div>
          <UpgradeLinkButton compact upgradeUrl={upgradeUrl}>{__('Upgrade to Pro', 'cartlane')}</UpgradeLinkButton>
        </footer>
      </div>
    </section>
  );
}
