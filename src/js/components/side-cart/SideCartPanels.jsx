import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import {
  AUTO_OPEN_OPTIONS,
  PREVIEW_ACCENTS,
  PREVIEW_LAYOUTS,
  PREVIEW_RADIUS,
  PREVIEW_THEMES,
  VISIBILITY_OPTIONS
} from './config.js';
import { ControlGroup, OptionCard, Panel, ToggleRow, UnitInput } from './SideCartShared.jsx';

export function SideCartBehaviorPanel({ currencySymbol, freeShippingGoal, settings, setSetting }) {
  const enabled = settings.cartlane_side_cart_enabled === 'yes';

  return (
    <Panel title={__("Behavior", "cartlane")} badge={enabled ? __("Enabled", "cartlane") : __("Disabled", "cartlane")}>
      <ToggleRow
        checked={enabled}
        label={__("Enable side cart", "cartlane")}
        description={__("Replace cart redirects with a focused drawer experience.", "cartlane")}
        onChange={(checked) => setSetting('cartlane_side_cart_enabled', checked ? 'yes' : 'no')}
      />

      <ControlGroup label={__("Visibility", "cartlane")}>
        <div className="cartlane-sidecart-option-grid">
          {VISIBILITY_OPTIONS.map((option) =>
            <OptionCard
              key={option.value}
              active={settings.cartlane_side_cart_visibility === option.value}
              description={option.description}
              icon={option.icon}
              label={option.label}
              onClick={() => setSetting('cartlane_side_cart_visibility', option.value)}
            />
          )}
        </div>
        <p className="cartlane-sidecart-note cartlane-type-meta-xs">
          {__("Cart, checkout, and account pages stay excluded to avoid duplicate cart experiences.", "cartlane")}
        </p>
      </ControlGroup>

      <ControlGroup label={__("Free Shipping Reward", "cartlane")}>
        <UnitInput
          value={settings.cartlane_side_cart_free_shipping || ''}
          prefix={currencySymbol}
          placeholder="50"
          type="number"
          onChange={(value) => setSetting('cartlane_side_cart_free_shipping', value)}
        />
        <p className="cartlane-sidecart-note cartlane-type-meta-xs">
          {__(
              "Match this amount with your WooCommerce Free Shipping minimum. CartLane does not change shipping methods.",
              "cartlane"
          )}
        </p>
      </ControlGroup>

      <ControlGroup label={__("Auto open mode", "cartlane")}>
        <div className="cartlane-sidecart-option-grid">
          {AUTO_OPEN_OPTIONS.map((option) =>
            <OptionCard
              key={option.value}
              active={settings.cartlane_side_cart_open_mode === option.value}
              description={option.description}
              icon={option.icon}
              label={option.label}
              onClick={() => setSetting('cartlane_side_cart_open_mode', option.value)}
            />
          )}
        </div>
      </ControlGroup>
    </Panel>
  );
}

export function SideCartVisualPanel({ accent, layout, radius, setSetting, theme }) {
  return (
    <Panel title={__("Appearance", "cartlane")} badge={__("Live", "cartlane")}>
      <ControlGroup label={__("Layout style", "cartlane")}>
        <div className="cartlane-sidecart-option-grid is-layouts">
          {PREVIEW_LAYOUTS.map((preset) =>
            <OptionCard
              key={preset.value}
              active={layout === preset.value}
              description={preset.description}
              icon={preset.icon}
              label={preset.label}
              onClick={() => setSetting('cartlane_side_cart_layout', preset.value)}
            />
          )}
        </div>
      </ControlGroup>

      <ControlGroup label={__("Surface", "cartlane")}>
        <div className="cartlane-sidecart-option-grid">
          {PREVIEW_THEMES.map((preset) =>
            <OptionCard
              key={preset.value}
              active={theme === preset.value}
              description={preset.description}
              icon={preset.icon}
              label={preset.label}
              onClick={() => setSetting('cartlane_side_cart_theme', preset.value)}
            />
          )}
        </div>
      </ControlGroup>

      <ControlGroup label={__("Corner radius", "cartlane")}>
        <div className="cartlane-sidecart-option-grid is-three">
          {PREVIEW_RADIUS.map((preset) =>
            <OptionCard
              key={preset.value}
              active={radius === preset.value}
              compact
              icon={preset.icon}
              label={preset.label}
              onClick={() => setSetting('cartlane_side_cart_radius', preset.value)}
            />
          )}
        </div>
      </ControlGroup>

      <ControlGroup label={__("Checkout button accent", "cartlane")}>
        <div className="cartlane-sidecart-accent-grid">
          {PREVIEW_ACCENTS.map((preset) =>
            <button
              key={preset.value}
              type="button"
              onClick={() => setSetting('cartlane_side_cart_accent', preset.value)}
              aria-pressed={accent === preset.value}
              className={cn('cartlane-sidecart-accent-option cartlane-type-button', preset.className, accent === preset.value && 'is-active')}>
              <span aria-hidden="true" />
              {preset.label}
            </button>
          )}
        </div>
      </ControlGroup>
    </Panel>
  );
}
