import { Check, CircleCheckBig, KeyRound, ShieldCheck } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { HERO_PROOF, PRICE_ITEMS } from './config.js';
import { UpgradeLinkButton } from './UpgradePrimitives.jsx';

function PlanState({ isPro, isProInstalled }) {
  if (isPro) {
    return (
      <div className="cartlane-upgrade-plan-state is-active" role="status">
        <CircleCheckBig aria-hidden="true" />
        <div>
          <strong>{__('CartLane Pro is active', 'cartlane')}</strong>
          <span>{__('Premium workflows are available on this site.', 'cartlane')}</span>
        </div>
      </div>
    );
  }

  if (isProInstalled) {
    return (
      <div className="cartlane-upgrade-plan-state is-installed" role="status">
        <KeyRound aria-hidden="true" />
        <div>
          <strong>{__('CartLane Pro is installed', 'cartlane')}</strong>
          <span>{__('Activate the license to unlock premium workflows.', 'cartlane')}</span>
        </div>
      </div>
    );
  }

  return null;
}

export function UpgradeHeroSection({
  action,
  context,
  isPro = false,
  isProInstalled = false,
  proPrice,
}) {
  const priceLabel = isPro
    ? __('Active on this site', 'cartlane')
    : __('one-time license', 'cartlane');
  const buttonLabel = action?.label || context.actionLabel;

  return (
    <section className="cartlane-upgrade-hero" aria-labelledby="cartlane-upgrade-hero-title">
      <div className="cartlane-upgrade-hero__content">
        <p className="cartlane-upgrade-hero__eyebrow">
          <ShieldCheck aria-hidden="true" />
          <span>{context.sourceLabel}</span>
        </p>
        <h1 className="cartlane-upgrade-hero__title" id="cartlane-upgrade-hero-title">
          {context.title}
        </h1>
        <p className="cartlane-upgrade-hero__copy">{context.description}</p>
        <PlanState isPro={isPro} isProInstalled={isProInstalled} />
        <div className="cartlane-upgrade-hero__actions">
          <UpgradeLinkButton action={action}>{buttonLabel}</UpgradeLinkButton>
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
            <p>{isProInstalled ? __('Installed extension', 'cartlane') : __('Single-site license', 'cartlane')}</p>
            <h2>{__('CartLane Pro', 'cartlane')}</h2>
          </div>
          <span>{isPro ? __('Active', 'cartlane') : __('Pro', 'cartlane')}</span>
        </div>
        <div className="cartlane-upgrade-price-card__price">
          <strong>{isPro ? __('Ready', 'cartlane') : proPrice}</strong>
          <span>{priceLabel}</span>
        </div>
        <ul className="cartlane-upgrade-price-card__features">
          {PRICE_ITEMS.map((item) => (
            <li key={item}>
              <Check aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <UpgradeLinkButton className="cartlane-upgrade-price-card__button" compact action={action}>
          {buttonLabel}
        </UpgradeLinkButton>
        <p className="cartlane-upgrade-price-card__note">
          {isPro
            ? __('Return to the requested workspace and continue with Pro enabled.', 'cartlane')
            : __('CartLane Free remains installed and your current setup stays available.', 'cartlane')}
        </p>
      </aside>
    </section>
  );
}
