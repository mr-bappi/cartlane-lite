import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { SETTINGS_SECTIONS } from './settingsConfig.js';

function moveTabFocus(event, index, onSectionChange) {
  const keyOffset = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
  if (!(event.key in keyOffset) && event.key !== 'Home' && event.key !== 'End') return;

  event.preventDefault();
  let nextIndex = index;
  if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = SETTINGS_SECTIONS.length - 1;
  } else {
    nextIndex = (index + keyOffset[event.key] + SETTINGS_SECTIONS.length) % SETTINGS_SECTIONS.length;
  }

  const nextSection = SETTINGS_SECTIONS[nextIndex];
  onSectionChange(nextSection.id);
  window.requestAnimationFrame(() => {
    document.getElementById(`cartlane-settings-tab-${nextSection.id}`)?.focus();
  });
}

export function SettingsNavigation({ activeSection, moduleCount, onSectionChange }) {
  return (
    <aside className="cartlane-settings-navigation">
      <nav aria-label={__('Settings sections', 'cartlane')}>
        <div
          className="cartlane-settings-navigation__list"
          role="tablist"
          aria-orientation="vertical"
        >
          {SETTINGS_SECTIONS.map((section, index) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                id={`cartlane-settings-tab-${section.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`cartlane-settings-panel-${section.id}`}
                tabIndex={isActive ? 0 : -1}
                className={cn('cartlane-settings-navigation__item', isActive && 'is-active')}
                onClick={() => onSectionChange(section.id)}
                onKeyDown={(event) => moveTabFocus(event, index, onSectionChange)}
              >
                <span className="cartlane-settings-navigation__icon" aria-hidden="true">
                  <Icon name={section.icon} size={16} />
                </span>
                <span className="cartlane-settings-navigation__copy">
                  <strong>{section.label}</strong>
                  <span>{section.description}</span>
                </span>
                {section.id === 'modules' ? (
                  <span className="cartlane-settings-navigation__count">{moduleCount}/2</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
