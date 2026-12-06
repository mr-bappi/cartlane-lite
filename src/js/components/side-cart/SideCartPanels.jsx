import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import {
  AUTO_OPEN_OPTIONS,
  POSITION_OPTIONS,
  PREVIEW_ACCENTS,
  PREVIEW_LAYOUTS,
  PREVIEW_RADIUS,
  PREVIEW_THEMES,
  STOREFRONT_TOGGLES,
  VISIBILITY_OPTIONS,
  WIDTH_OPTIONS,
} from './config.js';
import { SegmentedControl } from '../UI/index.jsx';
import {
  StoreChoiceGroup,
  StoreSettingRow,
  selectedOptionDescription,
} from '../store-experience/StoreInspectorControls.jsx';
import { ControlGroup, Panel, ToggleRow, UnitInput } from './SideCartShared.jsx';

const EDITOR_TABS = [
  { value: 'behavior', label: __('Behavior', 'cartlane') },
  { value: 'design', label: __('Design', 'cartlane') },
  { value: 'reward', label: __('Reward', 'cartlane') },
];

export function SideCartEditorTabs({ activeSection, onChange }) {
  return (
    <SegmentedControl
      ariaLabel={__('Side cart settings sections', 'cartlane')}
      className="cartlane-sidecart-tabs"
      onChange={onChange}
      options={EDITOR_TABS}
      size="sm"
      value={activeSection}
      variant="nav"
    />
  );
}

export function SideCartBehaviorSection({ settings, setSetting }) {
  const enabled = settings.cartlane_side_cart_enabled === 'yes';
  const visibility = settings.cartlane_side_cart_visibility;
  const openMode = settings.cartlane_side_cart_open_mode;

  return (
    <Panel title={__('Behavior', 'cartlane')} description={__('Control when the drawer appears and where it is available.', 'cartlane')}>
      <ToggleRow
        checked={enabled}
        label={__('Enable side cart', 'cartlane')}
        description={__('Open the cart drawer without leaving the current page.', 'cartlane')}
        onChange={(checked) => setSetting('cartlane_side_cart_enabled', checked ? 'yes' : 'no')}
      />

      <ControlGroup
        label={__('Visibility', 'cartlane')}
        helper={selectedOptionDescription(VISIBILITY_OPTIONS, visibility)}
      >
        <StoreChoiceGroup
          ariaLabel={__('Side cart visibility', 'cartlane')}
          columns={2}
          value={visibility}
          options={VISIBILITY_OPTIONS}
          onChange={(value) => setSetting('cartlane_side_cart_visibility', value)}
        />
      </ControlGroup>

      <ControlGroup
        label={__('Auto open', 'cartlane')}
        helper={selectedOptionDescription(AUTO_OPEN_OPTIONS, openMode)}
      >
        <StoreChoiceGroup
          ariaLabel={__('Side cart auto-open behavior', 'cartlane')}
          columns={3}
          compact
          value={openMode}
          options={AUTO_OPEN_OPTIONS}
          onChange={(value) => setSetting('cartlane_side_cart_open_mode', value)}
        />
      </ControlGroup>
    </Panel>
  );
}

export function SideCartDesignSection({ accent, layout, position, radius, setSetting, theme, width }) {
  return (
    <Panel title={__('Design', 'cartlane')} description={__('Tune the drawer presentation without leaving the live preview.', 'cartlane')}>
      <ControlGroup label={__('Layout', 'cartlane')} helper={selectedOptionDescription(PREVIEW_LAYOUTS, layout)}>
        <StoreChoiceGroup
          ariaLabel={__('Side cart layout', 'cartlane')}
          columns={3}
          compact
          value={layout}
          options={PREVIEW_LAYOUTS}
          onChange={(value) => setSetting('cartlane_side_cart_layout', value)}
        />
      </ControlGroup>

      <ControlGroup label={__('Drawer side', 'cartlane')} helper={selectedOptionDescription(POSITION_OPTIONS, position)}>
        <StoreChoiceGroup
          ariaLabel={__('Side cart drawer side', 'cartlane')}
          columns={2}
          value={position}
          options={POSITION_OPTIONS}
          onChange={(value) => setSetting('cartlane_side_cart_position', value)}
        />
      </ControlGroup>

      <ControlGroup label={__('Width', 'cartlane')} helper={selectedOptionDescription(WIDTH_OPTIONS, width)}>
        <StoreChoiceGroup
          ariaLabel={__('Side cart width', 'cartlane')}
          columns={3}
          compact
          value={width}
          options={WIDTH_OPTIONS}
          onChange={(value) => setSetting('cartlane_side_cart_width', value)}
        />
      </ControlGroup>

      <ControlGroup label={__('Surface', 'cartlane')}>
        <StoreChoiceGroup
          ariaLabel={__('Side cart surface', 'cartlane')}
          columns={2}
          value={theme}
          options={PREVIEW_THEMES}
          onChange={(value) => setSetting('cartlane_side_cart_theme', value)}
        />
      </ControlGroup>

      <ControlGroup label={__('Corner radius', 'cartlane')}>
        <StoreChoiceGroup
          ariaLabel={__('Side cart corner radius', 'cartlane')}
          columns={3}
          compact
          value={radius}
          options={PREVIEW_RADIUS}
          onChange={(value) => setSetting('cartlane_side_cart_radius', value)}
        />
      </ControlGroup>

      <ControlGroup label={__('Checkout accent', 'cartlane')}>
        <div className="cartlane-sidecart-accent-grid is-compact">
          {PREVIEW_ACCENTS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => setSetting('cartlane_side_cart_accent', preset.value)}
              aria-pressed={accent === preset.value}
              className={cn('cartlane-sidecart-accent-option cartlane-type-button', preset.className, accent === preset.value && 'is-active')}
            >
              <span aria-hidden="true" />
              {preset.label}
            </button>
          ))}
        </div>
      </ControlGroup>
    </Panel>
  );
}

export function SideCartRewardSection({ currencySymbol, settings, setSetting }) {
  return (
    <Panel title={__('Reward', 'cartlane')} description={__('Keep conversion helpers useful without overcrowding the drawer.', 'cartlane')}>
      {STOREFRONT_TOGGLES.map((option) => (
        <ToggleRow
          key={option.key}
          checked={settings[option.key] !== 'no'}
          description={option.description}
          icon={option.icon}
          label={option.label}
          onChange={(checked) => setSetting(option.key, checked ? 'yes' : 'no')}
        />
      ))}

      <StoreSettingRow
        className="cartlane-sidecart-free-shipping-row"
        label={__('Free shipping goal', 'cartlane')}
        description={__('Leave empty to hide the reward progress bar.', 'cartlane')}
        control={(
          <UnitInput
            value={settings.cartlane_side_cart_free_shipping || ''}
            prefix={currencySymbol}
            placeholder="50"
            type="number"
            min="0"
            ariaLabel={__('Free shipping goal amount', 'cartlane')}
            onChange={(value) => setSetting('cartlane_side_cart_free_shipping', value)}
          />
        )}
      />
    </Panel>
  );
}
