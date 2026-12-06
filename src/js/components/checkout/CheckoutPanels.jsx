import { useEffect, useRef, useState } from 'react';
import { Check, CreditCard, Flame, Lock, LockKeyhole, Palette, RotateCcw, Rows3, ShieldCheck, Sparkles, TimerReset } from 'lucide-react';
import { setWindowAppRoute } from '../../app/routes.js';
import { buildUpgradePath } from '../upgrade/context.js';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { CHECKOUT_COLOR_PRESETS, CHECKOUT_TRUST_ITEMS } from './config.js';
import { SegmentedControl } from '../UI/index.jsx';
import {
  StoreControlGroup,
  StoreMultiChoiceGroup,
  StoreSettingRow,
  StoreSwitch,
} from '../store-experience/StoreInspectorControls.jsx';
import { CheckoutPanel, ToggleRow, UnitField } from './CheckoutShared.jsx';

const CHECKOUT_EDITOR_TABS = [
  { value: 'setup', label: __('Setup', 'cartlane') },
  { value: 'fields', label: __('Fields', 'cartlane') },
  { value: 'signals', label: __('Signals', 'cartlane') }
];

export function CheckoutEditorTabs({ activeSection, onChange }) {
  return (
    <SegmentedControl
      ariaLabel={__('Checkout editor sections', 'cartlane')}
      className="cartlane-checkout-tabs"
      onChange={onChange}
      options={CHECKOUT_EDITOR_TABS}
      size="sm"
      value={activeSection}
      variant="nav"
    />
  );
}


export function CheckoutSetupSection({
  checkoutColorPreset,
  isPro,
  multistepEnabled,
  optimized,
  setSetting,
}) {
  return (
    <CheckoutPanel
      title={__('Setup', 'cartlane')}
      description={__('Control checkout behavior and appearance.', 'cartlane')}
      badge={checkoutColorPreset.label}
      badgeClassName={checkoutColorPreset.className}
    >
      <StoreControlGroup label={__('Experience', 'cartlane')}>
        <ToggleRow
          icon={Sparkles}
          label={__('Checkout optimization', 'cartlane')}
          description={__('Enable CartLane checkout enhancements.', 'cartlane')}
          checked={optimized}
          onChange={(value) => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no')}
        />
        <ToggleRow
          icon={Rows3}
          label={__('Step preview', 'cartlane')}
          description={__('Show contact, shipping, and payment stages.', 'cartlane')}
          checked={multistepEnabled}
          onChange={(value) => setSetting('cartlane_checkout_multistep', value ? 'yes' : 'no')}
        />
      </StoreControlGroup>

      <CheckoutAccentControls
        checkoutColorPreset={checkoutColorPreset}
        isPro={isPro}
        setSetting={setSetting}
      />
    </CheckoutPanel>
  );
}

export function CheckoutFlowSection({
  multistepEnabled,
  optimized,
  setSetting
}) {
  return (
    <CheckoutPanel
      title={__('Flow', 'cartlane')}
      description={__('Keep the checkout path focused and guided.', 'cartlane')}>
      <ToggleRow
        icon={Sparkles}
        label={__('Checkout optimization', 'cartlane')}
        description={__('Enable CartLane checkout enhancements.', 'cartlane')}
        checked={optimized}
        onChange={(value) => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no')}
      />
      <ToggleRow
        icon={Rows3}
        label={__('Step preview', 'cartlane')}
        description={__('Show contact, shipping, and payment stages.', 'cartlane')}
        checked={multistepEnabled}
        onChange={(value) => setSetting('cartlane_checkout_multistep', value ? 'yes' : 'no')}
      />
    </CheckoutPanel>
  );
}

export function CheckoutSignalsSection({
  countdownEnabled,
  countdownMinutes,
  selectedTrustItems,
  setSetting,
  onPreviewStateChange,
  stockScarcityEnabled,
  stockThreshold,
  trustBadgesEnabled
}) {
  const trustIcons = {
    secure: LockKeyhole,
    ssl: ShieldCheck,
    payment: CreditCard,
    returns: RotateCcw,
  };
  const selected = Array.isArray(selectedTrustItems) ? selectedTrustItems : [];
  const trustOptions = CHECKOUT_TRUST_ITEMS.map((item) => ({
    ...item,
    icon: trustIcons[item.value] || ShieldCheck,
  }));

  const setTrustItem = (value, enabled) => {
    const next = enabled
      ? Array.from(new Set([...selected, value]))
      : selected.filter((item) => item !== value);
    setSetting('cartlane_checkout_trust_items', next);
  };

  return (
    <CheckoutPanel
      title={__('Signals', 'cartlane')}
      description={__('Use only truthful reassurance, urgency, and inventory cues.', 'cartlane')}>
      <ToggleRow
        icon={ShieldCheck}
        label={__('Trust signals', 'cartlane')}
        description={__('Show selected reassurance cues near order submission.', 'cartlane')}
        checked={trustBadgesEnabled}
        onChange={(value) => setSetting('cartlane_checkout_trust_badges', value ? 'yes' : 'no')}
      />

      {trustBadgesEnabled ? (
        <StoreControlGroup
          label={__('Trust items', 'cartlane')}
          helper={__('Select only claims your store can support.', 'cartlane')}
        >
          <StoreMultiChoiceGroup
            ariaLabel={__('Checkout trust items', 'cartlane')}
            values={selected}
            options={trustOptions}
            onChange={setTrustItem}
          />
        </StoreControlGroup>
      ) : null}

      <StoreSettingRow
        className="cartlane-checkout-signal-row"
        icon={TimerReset}
        label={__('Countdown timer', 'cartlane')}
        description={__('Use a restrained reminder tied to a real deadline.', 'cartlane')}
        control={(
          <StoreSwitch
            checked={countdownEnabled}
            ariaLabel={__('Countdown timer', 'cartlane')}
            onChange={(value) => setSetting('cartlane_checkout_countdown', value ? 'yes' : 'no')}
          />
        )}
      >
        {countdownEnabled ? (
          <div className="cartlane-checkout-inline-control">
            <span className="cartlane-checkout-inline-control__label cartlane-type-label">{__('Duration', 'cartlane')}</span>
            <UnitField
              value={countdownMinutes}
              suffix={__('minutes', 'cartlane')}
              min="1"
              max="180"
              ariaLabel={__('Timer duration', 'cartlane')}
              onChange={(value) => setSetting('cartlane_checkout_countdown_mins', Number.parseInt(value, 10) || 15)}
            />
          </div>
        ) : null}
      </StoreSettingRow>

      <StoreSettingRow
        className="cartlane-checkout-signal-row"
        icon={Flame}
        label={__('Low-stock cue', 'cartlane')}
        description={__('Show only when WooCommerce tracks a genuinely low quantity.', 'cartlane')}
        control={(
          <StoreSwitch
            checked={stockScarcityEnabled}
            ariaLabel={__('Low-stock cue', 'cartlane')}
            onChange={(value) => {
              setSetting('cartlane_checkout_stock_scarcity', value ? 'yes' : 'no');
              if (value) onPreviewStateChange?.('low-stock');
            }}
          />
        )}
      >
        {stockScarcityEnabled ? (
          <div className="cartlane-checkout-inline-control">
            <span className="cartlane-checkout-inline-control__label cartlane-type-label">{__('Threshold', 'cartlane')}</span>
            <UnitField
              value={stockThreshold}
              suffix={__('items', 'cartlane')}
              min="1"
              max="50"
              ariaLabel={__('Low-stock threshold', 'cartlane')}
              onChange={(value) => {
                setSetting('cartlane_checkout_stock_threshold', Math.min(50, Math.max(1, Number.parseInt(value, 10) || 5)));
                onPreviewStateChange?.('low-stock');
              }}
            />
          </div>
        ) : null}
      </StoreSettingRow>
    </CheckoutPanel>
  );
}

export function CheckoutModulesPanel({
  countdownEnabled,
  countdownMinutes,
  multistepEnabled,
  optimized,
  selectedTrustItems = [],
  setSetting,
  stockScarcityEnabled = true,
  stockThreshold = 5,
  trustBadgesEnabled
}) {
  return (
    <>
      <CheckoutFlowSection
        multistepEnabled={multistepEnabled}
        optimized={optimized}
        setSetting={setSetting}
      />
      <CheckoutSignalsSection
        countdownEnabled={countdownEnabled}
        countdownMinutes={countdownMinutes}
        selectedTrustItems={selectedTrustItems}
        setSetting={setSetting}
        stockScarcityEnabled={stockScarcityEnabled}
        stockThreshold={stockThreshold}
        trustBadgesEnabled={trustBadgesEnabled}
      />
    </>
  );
}

export function CheckoutStylePanel({ checkoutColorPreset, isPro, setSetting }) {
  return (
    <CheckoutPanel
      title={__('Style', 'cartlane')}
      description={__('Choose the accent used by checkout cues and actions.', 'cartlane')}
      badge={checkoutColorPreset.label}
      badgeClassName={checkoutColorPreset.className}
    >
      <CheckoutAccentControls
        checkoutColorPreset={checkoutColorPreset}
        isPro={isPro}
        setSetting={setSetting}
      />
    </CheckoutPanel>
  );
}

function CheckoutAccentControls({ checkoutColorPreset, isPro, setSetting }) {
  const [lockedPreset, setLockedPreset] = useState(null);
  const proHintRef = useRef(null);

  useEffect(() => {
    if (!lockedPreset) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (proHintRef.current?.contains(event.target)) {
        return;
      }

      if (event.target.closest?.('.cartlane-checkout-preset.is-locked')) {
        return;
      }

      setLockedPreset(null);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLockedPreset(null);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [lockedPreset]);

  return (
    <StoreControlGroup label={__('Accent preset', 'cartlane')} icon={Palette}>
      <div className="cartlane-checkout-preset-grid">
        {CHECKOUT_COLOR_PRESETS.map((preset) => {
          const selected = checkoutColorPreset.value === preset.value;
          const locked = Boolean(preset.pro && !isPro);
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
                locked && 'is-locked'
              )}
              aria-label={locked ? `${preset.label}. ${preset.description} ${__('Pro preset', 'cartlane')}` : `${preset.label}. ${preset.description}`}
              aria-pressed={selected}
              aria-describedby={locked && lockedPreset?.value === preset.value ? 'cartlane-checkout-pro-preset-hint' : undefined}
              onClick={() => {
                if (locked) {
                  setLockedPreset(preset);
                  return;
                }
                setLockedPreset(null);
                setSetting('cartlane_checkout_color_preset', preset.value);
              }}
            >
              <span className="cartlane-checkout-preset__swatch" aria-hidden="true" />
              <span className="cartlane-checkout-preset__copy">
                <span className="cartlane-checkout-preset__label cartlane-type-button">{preset.label}</span>
              </span>
              {statusIndicator}
            </button>
          );
        })}
      </div>
      {lockedPreset ? (
        <div
          id="cartlane-checkout-pro-preset-hint"
          ref={proHintRef}
          className="cartlane-checkout-pro-hint"
          role="status"
        >
          <span className="cartlane-checkout-pro-hint__icon" aria-hidden="true">
            <Lock className="h-3 w-3" />
          </span>
          <span className="cartlane-checkout-pro-hint__message">
            {sprintf(__('%s is available in CartLane Pro.', 'cartlane'), lockedPreset.label)}
          </span>
          <button
            type="button"
            className="cartlane-checkout-pro-hint__action cartlane-type-button"
            onClick={() => setWindowAppRoute(buildUpgradePath('checkout', '/checkout'))}
          >
            {__('View Pro', 'cartlane')}
          </button>
        </div>
      ) : null}
    </StoreControlGroup>
  );
}
