import { useState } from 'react';
import { Alert, Button, Icon, PageShell, Spinner } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { SettingsNavigation } from './SettingsNavigation.jsx';
import { SettingsPanels } from './SettingsPanels.jsx';
import { DEFAULT_SETTINGS_SECTION } from './settingsConfig.js';
import { useSettings } from './hooks/useSettings.js';
import '../../../css/routes/settings.css';

function SettingsStatus({ hasChanges, loadError, saveError, saving }) {
  let icon = null;
  let label = null;
  let state = null;

  if (loadError) {
    icon = 'x';
    label = __('Settings unavailable', 'cartlane');
    state = 'danger';
  } else if (saveError) {
    icon = 'x';
    label = __('Save failed', 'cartlane');
    state = 'danger';
  } else if (saving) {
    icon = 'settings';
    label = __('Saving changes', 'cartlane');
    state = 'progress';
  } else if (hasChanges) {
    icon = 'info';
    label = __('Pending changes', 'cartlane');
    state = 'warning';
  }

  if (!label) return null;

  return (
    <span className={cn('cartlane-settings-status', `is-${state}`)} role="status" aria-live="polite">
      <span className="cartlane-settings-status__icon" aria-hidden="true">
        <Icon name={icon} size={13} />
      </span>
      <span>{label}</span>
    </span>
  );
}

function OverviewItem({ icon, label, value, tone = 'neutral' }) {
  return (
    <div className={cn('cartlane-settings-overview__item', `is-${tone}`)}>
      <span className="cartlane-settings-overview__icon" aria-hidden="true">
        <Icon name={icon} size={15} />
      </span>
      <span>
        <small>{label}</small>
        <strong>{value}</strong>
      </span>
    </div>
  );
}

function SettingsLoading() {
  return (
    <PageShell className="cartlane-settings-page">
      <div className="cartlane-settings-loading" role="status">
        <Spinner />
        <span>{__('Loading settings…', 'cartlane')}</span>
      </div>
    </PageShell>
  );
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState(DEFAULT_SETTINGS_SECTION);
  const controller = useSettings();

  if (controller.isLoading || !controller.settings) {
    if (controller.loadError) {
      return (
        <PageShell className="cartlane-settings-page">
          <header className="cartlane-settings-hero">
            <div>
              <h1 className="cartlane-settings-title cartlane-type-heading-xl">{__('Settings', 'cartlane')}</h1>
              <p className="cartlane-settings-subtitle">{__('Appearance, modules, data, and support controls.', 'cartlane')}</p>
            </div>
            <SettingsStatus loadError={controller.loadError} />
          </header>
          <Alert type="error" className="cartlane-settings-load-error">
            <div>
              <strong>{__('CartLane settings could not be loaded.', 'cartlane')}</strong>
              <p>{controller.loadError.message || __('Try again or refresh the WordPress admin page.', 'cartlane')}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => controller.retry()}>
              {__('Try again', 'cartlane')}
            </Button>
          </Alert>
        </PageShell>
      );
    }

    return <SettingsLoading />;
  }

  return (
    <PageShell className="cartlane-settings-page">
      <header className="cartlane-settings-hero">
        <div>
          <span className="cartlane-settings-eyebrow">{__('Store configuration', 'cartlane')}</span>
          <h1 className="cartlane-settings-title cartlane-type-heading-xl">{__('Settings', 'cartlane')}</h1>
          <p className="cartlane-settings-subtitle">
            {__('Manage CartLane appearance, core modules, connected workflows, and plugin lifecycle behavior.', 'cartlane')}
          </p>
        </div>
        <SettingsStatus
          hasChanges={controller.hasChanges}
          loadError={controller.loadError}
          saveError={controller.saveError}
          saving={controller.saving}
        />
      </header>

      <section className="cartlane-settings-overview" aria-label={__('Current configuration', 'cartlane')}>
        <OverviewItem icon="star" label={__('Admin preset', 'cartlane')} value={controller.activePreset.label} tone="brand" />
        <OverviewItem
          icon="bolt"
          label={__('Active modules', 'cartlane')}
          value={sprintf(
            /* translators: %s is the number of enabled core modules out of two. */
            __('%s of 2 enabled', 'cartlane'),
            controller.moduleCount
          )}
        />
        <OverviewItem
          icon="cart"
          label={__('WooCommerce', 'cartlane')}
          value={controller.woocommerceConnected ? __('Connected', 'cartlane') : __('Unavailable', 'cartlane')}
          tone={controller.woocommerceConnected ? 'success' : 'warning'}
        />
        <OverviewItem
          icon="document"
          label={__('Uninstall policy', 'cartlane')}
          value={controller.keepData ? __('Retain data', 'cartlane') : __('Clean removal', 'cartlane')}
        />
      </section>

      <div className="cartlane-settings-workspace">
        <SettingsNavigation
          activeSection={activeSection}
          moduleCount={controller.moduleCount}
          onSectionChange={setActiveSection}
        />
        <SettingsPanels
          activePreset={controller.activePreset}
          activeSection={activeSection}
          config={controller.config}
          keepData={controller.keepData}
          presetChanged={controller.presetChanged}
          setSetting={controller.setSetting}
          settings={controller.settings}
          woocommerceConnected={controller.woocommerceConnected}
        />
      </div>

      {controller.saveError ? (
        <Alert type="error" className="cartlane-settings-save-error">
          <strong>{__('Settings were not saved.', 'cartlane')}</strong>{' '}
          <span>{controller.saveError.message || __('Review the connection and try again.', 'cartlane')}</span>
        </Alert>
      ) : null}

      <div
        className={cn('cartlane-settings-savebar', controller.hasChanges && 'is-visible')}
        role="status"
        aria-live="polite"
      >
        <div className="cartlane-settings-savebar__message">
          <span className="cartlane-settings-savebar__icon" aria-hidden="true">
            <Icon name="info" size={16} />
          </span>
          <span className="cartlane-settings-savebar__copy">
            <strong>{__('Unsaved settings', 'cartlane')}</strong>
            <span>{__('Save to keep this configuration across future admin sessions.', 'cartlane')}</span>
          </span>
        </div>
        <div className="cartlane-settings-savebar__actions">
          <Button
            variant="secondary"
            size="sm"
            onClick={controller.discardChanges}
            className="cartlane-settings-savebar__discard"
          >
            {__('Discard', 'cartlane')}
          </Button>
          <Button
            size="sm"
            onClick={controller.saveCurrentPage}
            disabled={!controller.hasChanges || controller.saving}
            loading={controller.saving}
          >
            <Icon name="check" size={14} />
            <span>{controller.saving ? __('Saving…', 'cartlane') : __('Save changes', 'cartlane')}</span>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
