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

export function UpgradeCompareSection({ action, context, isPro = false, isProInstalled = false, proPrice }) {
  const freePlanLabel = isPro || isProInstalled
    ? __('Included foundation', 'cartlane')
    : __('Current plan · $0', 'cartlane');

  return (
    <section className="cartlane-upgrade-section" aria-labelledby="cartlane-upgrade-compare-title">
      <UpgradeSectionHeader
        eyebrow={__('Free vs Pro', 'cartlane')}
        title={__('Keep Free lean. Add Pro where revenue work gets deeper.', 'cartlane')}
        description={__('A shorter comparison focused on the workflows that change after activation.', 'cartlane')}
        id="cartlane-upgrade-compare-title"
      />

      <div className="cartlane-upgrade-compare">
        <div className="cartlane-upgrade-compare__plans">
          <article className="cartlane-upgrade-plan">
            <div className="cartlane-upgrade-plan__header">
              <p>{freePlanLabel}</p>
              <h3>{__('CartLane Free', 'cartlane')}</h3>
            </div>
            <ul>
              {COMPARISON_ROWS.map((row) => (
                <li key={row.capability}>
                  <span>{row.capability}</span>
                  <ComparisonValue included={row.freeIncluded}>{row.free}</ComparisonValue>
                </li>
              ))}
            </ul>
          </article>

          <article className="cartlane-upgrade-plan is-pro">
            <div className="cartlane-upgrade-plan__header">
              <p>{isPro ? __('Active on this site', 'cartlane') : `${proPrice} · ${__('one-time', 'cartlane')}`}</p>
              <h3>{__('CartLane Pro', 'cartlane')}</h3>
            </div>
            <ul>
              {COMPARISON_ROWS.map((row) => {
                const focused = row.capability === context.comparisonCapability;

                return (
                  <li className={focused ? 'is-context' : undefined} key={row.capability}>
                    <span>
                      {row.capability}
                      {focused ? <small>{__('Current focus', 'cartlane')}</small> : null}
                    </span>
                    <ComparisonValue emphasized included={row.proIncluded}>{row.pro}</ComparisonValue>
                  </li>
                );
              })}
            </ul>
          </article>
        </div>
        <footer className="cartlane-upgrade-compare__footer">
          <div>
            <strong>{isPro ? __('CartLane Pro is ready for this workflow.', 'cartlane') : __('Upgrade without rebuilding your setup.', 'cartlane')}</strong>
            <span>{isPro ? context.description : __('Your current CartLane configuration remains available after Pro activation.', 'cartlane')}</span>
          </div>
          <UpgradeLinkButton compact action={action}>{action.label}</UpgradeLinkButton>
        </footer>
      </div>
    </section>
  );
}
