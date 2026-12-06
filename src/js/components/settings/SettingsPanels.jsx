import { Link } from 'react-router-dom';
import { CardHeader, Icon, Switch } from '../UI/index.jsx';
import { ADMIN_COLOR_PRESETS, ADMIN_FONT_PRESETS } from '../../lib/adminTheme.js';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { SETTINGS_SECTIONS } from './settingsConfig.js';

function PanelHeader({ icon, title, badge }) {
  return (
    <CardHeader
      className="cartlane-settings-panel__header"
      divider
      headingLevel="h2"
      icon={<Icon name={icon} size={17} />}
      title={title}
      action={badge ? <span className="cartlane-settings-panel__badge">{badge}</span> : null}
    />
  );
}

function PresetPreview({ fontPreset, preset }) {
  return (
    <div
      className="cartlane-settings-preview cartlane-admin-theme cartlane-ac-token-scope"
      data-cartlane-preset={preset.value}
      data-cartlane-font-preset={fontPreset.value}
      role="img"
      aria-label={sprintf(
        /* translators: 1: admin color preset label, 2: admin font preset label. */
        __('%1$s color with %2$s typography interface preview', 'cartlane'),
        preset.label,
        fontPreset.label
      )}
    >
      <div className="cartlane-settings-preview__sidebar" aria-hidden="true">
        <span className="cartlane-settings-preview__brand" />
        <span className="cartlane-settings-preview__nav is-active" />
        <span className="cartlane-settings-preview__nav" />
        <span className="cartlane-settings-preview__nav" />
        <span className="cartlane-settings-preview__nav is-short" />
      </div>
      <div className="cartlane-settings-preview__canvas">
        <div className="cartlane-settings-preview__topbar" aria-hidden="true">
          <span className="cartlane-settings-preview__crumb" />
          <span className="cartlane-settings-preview__sync" />
        </div>
        <div className="cartlane-settings-preview__pagehead">
          <div className="cartlane-settings-preview__heading">
            <strong>{fontPreset.headingSample}</strong>
            <span>{fontPreset.bodySample}</span>
          </div>
          <div className="cartlane-settings-preview__periods" aria-hidden="true">
            <span className="is-active" />
            <span />
            <span />
          </div>
        </div>
        <div className="cartlane-settings-preview__metrics" aria-hidden="true">
          <span className="is-featured has-type"><i>{__('Revenue', 'cartlane')}</i><b>{fontPreset.dataSample}</b></span>
          <span><i /><b /></span>
          <span><i /><b /></span>
          <span><i /><b /></span>
        </div>
        <div className="cartlane-settings-preview__chart" aria-hidden="true">
          <div className="cartlane-settings-preview__chart-head">
            <span />
            <span />
          </div>
          <div className="cartlane-settings-preview__chart-plot">
            <span className="bar-1" />
            <span className="bar-2" />
            <span className="bar-3" />
            <span className="bar-4" />
            <span className="bar-5" />
            <svg viewBox="0 0 280 90" preserveAspectRatio="none" focusable="false">
              <path className="cartlane-settings-preview__chart-fill" d="M0 76 L48 62 L92 66 L138 40 L182 51 L228 20 L280 30 L280 90 L0 90 Z" />
              <path className="cartlane-settings-preview__chart-line" d="M0 76 L48 62 L92 66 L138 40 L182 51 L228 20 L280 30" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function PresetOption({ preset, selected, onSelect }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={cn('cartlane-settings-preset-option cartlane-admin-theme cartlane-ac-token-scope', selected && 'is-selected')}
      data-cartlane-preset={preset.value}
      onClick={onSelect}
    >
      <span className="cartlane-settings-preset-option__indicator" aria-hidden="true">
        {selected ? <Icon name="check" size={12} /> : null}
      </span>
      <span className="cartlane-settings-preset-option__copy">
        <strong>{preset.label}</strong>
        <span>{preset.description}</span>
      </span>
      <span className="cartlane-settings-preset-option__swatches" aria-hidden="true">
        <span className="is-primary" />
        <span className="is-medium" />
        <span className="is-soft" />
      </span>
    </button>
  );
}

function FontPresetOption({ preset, selected, onSelect }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={cn('cartlane-settings-font-option cartlane-admin-theme cartlane-ac-token-scope', selected && 'is-selected')}
      data-cartlane-font-preset={preset.value}
      onClick={onSelect}
    >
      <span className="cartlane-settings-font-option__indicator" aria-hidden="true">
        {selected ? <Icon name="check" size={12} /> : null}
      </span>
      <span className="cartlane-settings-font-option__sample" aria-hidden="true">
        <strong>Aa</strong>
        <b>12,480</b>
      </span>
      <span className="cartlane-settings-font-option__copy">
        <strong>{preset.label}</strong>
        <span>{preset.description}</span>
      </span>
    </button>
  );
}

function ModuleRow({ checked, description, icon, label, onChange, to }) {
  return (
    <article className={cn('cartlane-settings-module-row', checked && 'is-enabled')}>
      <span className="cartlane-settings-module-row__icon" aria-hidden="true">
        <Icon name={icon} size={18} />
      </span>
      <div className="cartlane-settings-module-row__copy">
        <div className="cartlane-settings-module-row__title">
          <h3>{label}</h3>
          <span className={cn('cartlane-settings-state', checked ? 'is-success' : 'is-neutral')}>
            {checked ? __('Enabled', 'cartlane') : __('Disabled', 'cartlane')}
          </span>
        </div>
        <p>{description}</p>
      </div>
      <div className="cartlane-settings-module-row__actions">
        <Link to={to} className="cartlane-settings-text-link">
          {__('Open editor', 'cartlane')}
        </Link>
        <Switch checked={checked} onCheckedChange={onChange} aria-label={label} />
      </div>
    </article>
  );
}

function ServiceCard({ description, icon, label, status, to }) {
  return (
    <Link className="cartlane-settings-service-card" to={to}>
      <span className="cartlane-settings-service-card__icon" aria-hidden="true">
        <Icon name={icon} size={18} />
      </span>
      <span className="cartlane-settings-service-card__copy">
        <strong>{label}</strong>
        <span>{description}</span>
      </span>
      <span className="cartlane-settings-service-card__status">{status}</span>
    </Link>
  );
}

function DataPolicyOption({ checked, description, icon, label, onSelect, tone = 'neutral' }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      className={cn('cartlane-settings-data-option', checked && 'is-selected', `is-${tone}`)}
      onClick={onSelect}
    >
      <span className="cartlane-settings-data-option__radio" aria-hidden="true">
        {checked ? <span /> : null}
      </span>
      <span className="cartlane-settings-data-option__icon" aria-hidden="true">
        <Icon name={icon} size={18} />
      </span>
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
    </button>
  );
}

function ResourceLink({ description, href, icon, label }) {
  return (
    <a className="cartlane-settings-resource-link" href={href} target="_blank" rel="noreferrer">
      <span className="cartlane-settings-resource-link__icon" aria-hidden="true">
        <Icon name={icon} size={18} />
      </span>
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <span className="cartlane-settings-resource-link__action">{__('Open', 'cartlane')}</span>
    </a>
  );
}

function AppearancePanel({ activeFontPreset, activePreset, appearanceChanged, setSetting }) {
  return (
    <>
      <PanelHeader
        icon="star"
        title={__('Admin appearance', 'cartlane')}
      />
      <div className="cartlane-settings-appearance-layout">
        <div className="cartlane-settings-appearance-controls">
          <section className="cartlane-settings-control-group" aria-labelledby="cartlane-settings-color-title">
            <header className="cartlane-settings-control-group__header">
              <div>
                <h3 id="cartlane-settings-color-title">{__('Color preset', 'cartlane')}</h3>
                <p>{__('Changes accents, active states, charts, and focus rings while keeping neutral surfaces fixed.', 'cartlane')}</p>
              </div>
              <span>{activePreset.label}</span>
            </header>
            <div className="cartlane-settings-preset-list" role="radiogroup" aria-label={__('Admin color preset', 'cartlane')}>
              {ADMIN_COLOR_PRESETS.map((preset) => (
                <PresetOption
                  key={preset.value}
                  preset={preset}
                  selected={preset.value === activePreset.value}
                  onSelect={() => setSetting('cartlane_admin_color_preset', preset.value)}
                />
              ))}
            </div>
          </section>

          <section className="cartlane-settings-control-group" aria-labelledby="cartlane-settings-font-title">
            <header className="cartlane-settings-control-group__header">
              <div>
                <h3 id="cartlane-settings-font-title">{__('Typography preset', 'cartlane')}</h3>
                <p>{__('Changes heading, interface, and data font families without affecting spacing or color.', 'cartlane')}</p>
              </div>
              <span>{activeFontPreset.label}</span>
            </header>
            <div className="cartlane-settings-font-list" role="radiogroup" aria-label={__('Admin typography preset', 'cartlane')}>
              {ADMIN_FONT_PRESETS.map((preset) => (
                <FontPresetOption
                  key={preset.value}
                  preset={preset}
                  selected={preset.value === activeFontPreset.value}
                  onSelect={() => setSetting('cartlane_admin_font_preset', preset.value)}
                />
              ))}
            </div>
          </section>
        </div>

        <div className="cartlane-settings-preview-wrap">
          <div className="cartlane-settings-preview-wrap__header">
            <div>
              <span>{__('Interface preview', 'cartlane')}</span>
              <strong>{sprintf(
                /* translators: 1: admin color preset label, 2: admin font preset label. */
                __('%1$s · %2$s', 'cartlane'),
                activePreset.label,
                activeFontPreset.label
              )}</strong>
            </div>
            <span className={cn('cartlane-settings-state', appearanceChanged ? 'is-warning' : 'is-success')}>
              {appearanceChanged ? __('Previewing changes', 'cartlane') : __('Current appearance', 'cartlane')}
            </span>
          </div>
          <PresetPreview fontPreset={activeFontPreset} preset={activePreset} />
          <p className="cartlane-settings-preview-note">
            {appearanceChanged
              ? __('This appearance is active for the current admin session. Save changes to keep it for future visits.', 'cartlane')
              : __('Choose another color or typography preset to preview it instantly without changing the saved configuration.', 'cartlane')}
          </p>
        </div>
      </div>
    </>
  );
}

function ModulesPanel({ settings, setSetting }) {
  return (
    <>
      <PanelHeader
        icon="bolt"
        title={__('Global modules', 'cartlane')}
      />
      <div className="cartlane-settings-module-list">
        <ModuleRow
          icon="cart"
          label={__('AJAX Side Cart', 'cartlane')}
          description={__('Show the slide-out cart drawer across configured store pages.', 'cartlane')}
          checked={settings.cartlane_side_cart_enabled === 'yes'}
          onChange={(value) => setSetting('cartlane_side_cart_enabled', value ? 'yes' : 'no')}
          to="/side-cart"
        />
        <ModuleRow
          icon="checkout"
          label={__('Checkout Optimization', 'cartlane')}
          description={__('Run the configured trust, urgency, layout, and checkout-flow improvements.', 'cartlane')}
          checked={settings.cartlane_checkout_optimized === 'yes'}
          onChange={(value) => setSetting('cartlane_checkout_optimized', value ? 'yes' : 'no')}
          to="/checkout"
        />
      </div>
      <div className="cartlane-settings-inline-note">
        <span aria-hidden="true"><Icon name="info" size={15} /></span>
        <p>{__('Disabling a module pauses its storefront output. Your design and behavior settings remain saved.', 'cartlane')}</p>
      </div>
    </>
  );
}

function ServicesPanel() {
  return (
    <>
      <PanelHeader
        icon="checkout"
        title={__('Services and readiness', 'cartlane')}
      />
      <div className="cartlane-settings-service-grid">
        <ServiceCard
          icon="checkout"
          label={__('Payment integrations', 'cartlane')}
          description={__('Review Stripe, PayPal, WooCommerce gateways, and connection readiness.', 'cartlane')}
          status={__('Review status', 'cartlane')}
          to="/integrations"
        />
        <ServiceCard
          icon="analytics"
          label={__('Automation health', 'cartlane')}
          description={__('Inspect recorded events, processing health, and recovery delivery signals.', 'cartlane')}
          status={__('Open analytics', 'cartlane')}
          to="/analytics"
        />
      </div>
      <div className="cartlane-settings-service-callout">
        <span aria-hidden="true"><Icon name="lock" size={18} /></span>
        <div>
          <strong>{__('Credentials stay outside this screen', 'cartlane')}</strong>
          <p>{__('Sensitive provider configuration and readiness checks are managed from Integrations with the existing permission and encryption flow.', 'cartlane')}</p>
        </div>
        <Link to="/integrations" className="cartlane-settings-text-link">{__('Manage integrations', 'cartlane')}</Link>
      </div>
    </>
  );
}

function DataPanel({ keepData, setSetting }) {
  return (
    <>
      <PanelHeader
        icon="document"
        title={__('Data and cleanup', 'cartlane')}
        badge={keepData ? __('Retain data', 'cartlane') : __('Clean removal', 'cartlane')}
      />
      <div className="cartlane-settings-data-options" role="radiogroup" aria-label={__('Plugin uninstall data policy', 'cartlane')}>
        <DataPolicyOption
          checked={keepData}
          icon="document"
          label={__('Keep CartLane data', 'cartlane')}
          description={__('Preserve plugin tables and saved options so configuration can be restored after reinstalling.', 'cartlane')}
          onSelect={() => setSetting('cartlane_keep_data_on_uninstall', 'yes')}
        />
        <DataPolicyOption
          checked={!keepData}
          icon="x"
          label={__('Remove CartLane data', 'cartlane')}
          description={__('Delete CartLane-owned tables and options when the plugin is uninstalled.', 'cartlane')}
          onSelect={() => setSetting('cartlane_keep_data_on_uninstall', 'no')}
          tone="danger"
        />
      </div>
      {!keepData ? (
        <div className="cartlane-settings-warning" role="note">
          <span aria-hidden="true"><Icon name="info" size={17} /></span>
          <div>
            <strong>{__('Clean removal is selected', 'cartlane')}</strong>
            <p>{__('This setting only takes effect during plugin uninstall. Deactivation alone does not remove saved data.', 'cartlane')}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}

function SupportPanel({ activeFontPreset, activePreset, config, woocommerceConnected }) {
  return (
    <>
      <PanelHeader
        icon="support"
        title={__('Support and system', 'cartlane')}
      />
      <div className="cartlane-settings-support-grid">
        <ResourceLink
          href="https://cartlane.tophive.dev/docs/"
          icon="document"
          label={__('Documentation', 'cartlane')}
          description={__('Setup guides and module walkthroughs.', 'cartlane')}
        />
        <ResourceLink
          href="https://wordpress.org/support/plugin/cartlane/"
          icon="support"
          label={__('WordPress.org support', 'cartlane')}
          description={__('Community support for CartLane Free.', 'cartlane')}
        />
        <ResourceLink
          href="https://cartlane.tophive.dev/docs/#support"
          icon="star"
          label={__('CartLane Pro support', 'cartlane')}
          description={__('Commercial support and product assistance.', 'cartlane')}
        />
      </div>
      <section className="cartlane-settings-system-card" aria-labelledby="cartlane-settings-system-title">
        <header>
          <span aria-hidden="true"><Icon name="settings" size={17} /></span>
          <div>
            <h3 id="cartlane-settings-system-title">{__('System snapshot', 'cartlane')}</h3>
            <p>{__('Use these details when reporting an environment-specific issue.', 'cartlane')}</p>
          </div>
        </header>
        <dl>
          <div>
            <dt>{__('CartLane version', 'cartlane')}</dt>
            <dd>{config.version ? `v${config.version}` : __('Installed', 'cartlane')}</dd>
          </div>
          <div>
            <dt>{__('WooCommerce', 'cartlane')}</dt>
            <dd>{woocommerceConnected ? __('Connected', 'cartlane') : __('Unavailable', 'cartlane')}</dd>
          </div>
          <div>
            <dt>{__('Accent preset', 'cartlane')}</dt>
            <dd>{activePreset.label}</dd>
          </div>
          <div>
            <dt>{__('Typography preset', 'cartlane')}</dt>
            <dd>{activeFontPreset.label}</dd>
          </div>
        </dl>
      </section>
    </>
  );
}

export function SettingsPanels({
  activeFontPreset,
  activePreset,
  activeSection,
  config,
  appearanceChanged,
  keepData,
  setSetting,
  settings,
  woocommerceConnected,
}) {
  return (
    <div className="cartlane-settings-panels">
      {SETTINGS_SECTIONS.map((section) => (
        <section
          key={section.id}
          id={`cartlane-settings-panel-${section.id}`}
          role="tabpanel"
          aria-labelledby={`cartlane-settings-tab-${section.id}`}
          hidden={activeSection !== section.id}
          tabIndex={0}
          className="cartlane-settings-panel"
        >
          {section.id === 'appearance' ? (
            <AppearancePanel
              activeFontPreset={activeFontPreset}
              activePreset={activePreset}
              appearanceChanged={appearanceChanged}
              setSetting={setSetting}
            />
          ) : null}
          {section.id === 'modules' ? (
            <ModulesPanel settings={settings} setSetting={setSetting} />
          ) : null}
          {section.id === 'services' ? <ServicesPanel /> : null}
          {section.id === 'data' ? (
            <DataPanel keepData={keepData} setSetting={setSetting} />
          ) : null}
          {section.id === 'support' ? (
            <SupportPanel
              activeFontPreset={activeFontPreset}
              activePreset={activePreset}
              config={config}
              woocommerceConnected={woocommerceConnected}
            />
          ) : null}
        </section>
      ))}
    </div>
  );
}
