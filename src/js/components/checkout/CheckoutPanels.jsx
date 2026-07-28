import { Check, Lock, Palette, Rows3, ShieldCheck, Sparkles, TimerReset } from 'lucide-react';
import { setWindowAppRoute } from '../../app/routes.js';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { CHECKOUT_COLOR_PRESETS } from './config.js';
import { CheckoutPanel, ControlBlock, ToggleRow, UnitField } from './CheckoutShared.jsx';

export function CheckoutModulesPanel({
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  optimized,
  setSetting,
  trustBadgesEnabled
}) {
  return (
    <CheckoutPanel title={__('Core modules', 'cartlane')} badge={optimized ? __('Active', 'cartlane') : __('Paused', 'cartlane')}>
      <ToggleRow
        icon={Sparkles}
        label={__('Enable checkout optimization', 'cartlane')}
        description={__('Activates checkout enhancements and customer-facing refinements.', 'cartlane')}
        checked={optimized}
        onChange={(value) => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no')}
      />
      <ToggleRow
        icon={ShieldCheck}
        label={__('Show trust badges', 'cartlane')}
        description={__('Displays secure checkout signals near payment and submit actions.', 'cartlane')}
        checked={trustBadgesEnabled}
        onChange={(value) => setSetting('cartlane_checkout_trust_badges', value ? 'yes' : 'no')}
      />
      <ToggleRow
        icon={TimerReset}
        label={__('Enable countdown timer', 'cartlane')}
        description={__('Adds a concise urgency cue above the checkout totals.', 'cartlane')}
        checked={countdownEnabled}
        onChange={(value) => setSetting('cartlane_checkout_countdown', value ? 'yes' : 'no')}
      />
      {countdownEnabled && (
        <ControlBlock label={__('Timer duration', 'cartlane')}>
          <UnitField
            value={countdownMinutes}
            suffix={__('minutes', 'cartlane')}
            min="1"
            onChange={(value) => setSetting('cartlane_checkout_countdown_mins', Number.parseInt(value, 10) || 15)}
          />
          <p className="cartlane-checkout-note cartlane-type-meta-xs">
            {__('Short windows between 10-20 minutes usually feel urgent without looking noisy.', 'cartlane')}
          </p>
        </ControlBlock>
      )}
      <ToggleRow
        icon={Rows3}
        label={__('Use multi-step checkout preview', 'cartlane')}
        description={__('Shows contact, shipping, and payment as a guided sequence.', 'cartlane')}
        checked={multistepEnabled}
        onChange={(value) => setSetting('cartlane_checkout_multistep', value ? 'yes' : 'no')}
      />
    </CheckoutPanel>
  );
}

export function CheckoutStylePanel({ checkoutColorPreset, isPro, setSetting }) {
  return (
    <CheckoutPanel title={__('Checkout style', 'cartlane')} badge={checkoutColorPreset.label} badgeClassName={checkoutColorPreset.className}>
      <ControlBlock label={__('Color preset', 'cartlane')} icon={Palette}>
        <div className="cartlane-checkout-preset-grid">
          {CHECKOUT_COLOR_PRESETS.map((preset, index) => {
            const selected = checkoutColorPreset.value === preset.value;
            const locked = Boolean(preset.pro && !isPro);
            const wide = CHECKOUT_COLOR_PRESETS.length % 2 === 1 && index === CHECKOUT_COLOR_PRESETS.length - 1;
            let statusIndicator = null;

            if (locked) {
              statusIndicator = (
                <span className="cartlane-checkout-preset__lock cartlane-type-label">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  {__('Pro', 'cartlane')}
                </span>
              );
            } else if (selected) {
              statusIndicator = <Check className="cartlane-checkout-preset__check h-4 w-4" aria-hidden="true" />;
            }

            return (
              <button
                key={preset.value}
                type="button"
                className={cn(
                  'cartlane-checkout-preset',
                  preset.className,
                  selected && 'is-active',
                  locked && 'is-locked',
                  wide && 'is-wide'
                )}
                aria-pressed={selected}
                onClick={() => {
                  if (locked) {
                    setWindowAppRoute('/upgrade');
                    return;
                  }
                  setSetting('cartlane_checkout_color_preset', preset.value);
                }}
              >
                <span className="cartlane-checkout-preset__swatch" aria-hidden="true" />
                <span className="cartlane-checkout-preset__copy">
                  <span className="cartlane-checkout-preset__label cartlane-type-button">{preset.label}</span>
                  <span className="cartlane-checkout-preset__description cartlane-type-meta-xs">{preset.description}</span>
                </span>
                {statusIndicator}
              </button>
            );
          })}
        </div>
      </ControlBlock>
    </CheckoutPanel>
  );
}
