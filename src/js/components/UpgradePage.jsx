import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageShell } from './UI/index.jsx';
import { __, sprintf } from '../lib/i18n.js';
import {
  UpgradeBeforeFaqSection,
  UpgradeCompareSection,
  UpgradeHeroSection,
  UpgradeOutcomesSection,
  UpgradePurchaseSection,
} from './upgrade/UpgradeSections.jsx';
import { resolveUpgradeContext } from './upgrade/context.js';
import '../../css/routes/upgrade.css';

export default function UpgradePage() {
  const cfg = window.cartlaneAdmin || {};
  const [searchParams] = useSearchParams();
  const upgradeUrl = cfg.upgradeUrl || 'https://cartlane.tophive.dev/';
  const codecanyonUrl = cfg.codecanyonUrl || 'https://codecanyon.net/item/cartlane-woocommerce-upsells-order-bumps-funnels-cart-recovery/64398873';
  const proPrice = cfg.proPrice || '$39';
  const isPro = Boolean(cfg.isPro);
  const isProInstalled = Boolean(cfg.isProInstalled);
  const context = useMemo(
    () => resolveUpgradeContext(searchParams.get('feature'), searchParams.get('from')),
    [searchParams]
  );

  const action = useMemo(() => {
    if (isPro) {
      return {
        to: context.returnPath,
        label: __('Open workspace', 'cartlane'),
        ariaLabel: sprintf(
          /* translators: %s is the CartLane workspace name. */
          __('Open %s', 'cartlane'),
          context.sourceLabel
        ),
      };
    }

    if (isProInstalled) {
      return {
        href: cfg.proLicenseUrl,
        label: __('Activate Pro', 'cartlane'),
        ariaLabel: __('Activate CartLane Pro', 'cartlane'),
        openInNewTab: false,
      };
    }

    return {
      href: upgradeUrl,
      label: __('Upgrade to Pro', 'cartlane'),
      ariaLabel: context.actionLabel,
    };
  }, [context, isPro, isProInstalled, upgradeUrl, cfg.proLicenseUrl]);

  return (
    <PageShell>
      <div className="cartlane-upgrade-page" data-cl-page="upgrade" data-upgrade-feature={context.feature}>
        <UpgradeHeroSection
          action={action}
          context={context}
          isPro={isPro}
          isProInstalled={isProInstalled}
          proPrice={proPrice}
        />

        <UpgradeOutcomesSection />

        <UpgradeCompareSection
          action={action}
          context={context}
          isPro={isPro}
          isProInstalled={isProInstalled}
          proPrice={proPrice}
        />

        <UpgradeBeforeFaqSection />

        <UpgradePurchaseSection
          codecanyonUrl={codecanyonUrl}
          isPro={isPro}
          liveSiteUrl={upgradeUrl}
        />
      </div>
    </PageShell>
  );
}
