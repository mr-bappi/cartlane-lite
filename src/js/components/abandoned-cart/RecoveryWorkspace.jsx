import { cloneElement, isValidElement, useId, useRef, useState } from 'react';
import { __ } from '../../lib/i18n.js';

export default function RecoveryWorkspace({ campaignWorkspace, performanceWorkspace, recentCarts }) {
  const [activeView, setActiveView] = useState('campaigns');
  const tabsId = useId();
  const tabRefs = useRef([]);
  const workspaceHeaderTargetId = `${tabsId}-actions`;

  if (!campaignWorkspace) {
    return recentCarts;
  }

  const tabs = [
    { key: 'campaigns', label: __('Campaigns', 'cartlane'), content: campaignWorkspace },
    { key: 'recent', label: __('Recent carts', 'cartlane'), content: recentCarts },
    ...(performanceWorkspace
      ? [{ key: 'performance', label: __('Performance', 'cartlane'), content: performanceWorkspace }]
      : []),
  ];
  const activeIndex = Math.max(0, tabs.findIndex((tab) => tab.key === activeView));
  const activeTab = tabs[activeIndex] || tabs[0];
  const activeContent = isValidElement(activeTab.content)
    ? cloneElement(activeTab.content, { workspaceHeaderTargetId })
    : activeTab.content;

  const selectTab = (index, focus = false) => {
    const nextIndex = Math.max(0, Math.min(tabs.length - 1, index));
    setActiveView(tabs[nextIndex].key);
    if (focus) {
      window.requestAnimationFrame(() => tabRefs.current[nextIndex]?.focus());
    }
  };

  const handleTabKeyDown = (event, index) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    if (event.key === 'Home') {
      selectTab(0, true);
      return;
    }
    if (event.key === 'End') {
      selectTab(tabs.length - 1, true);
      return;
    }

    const direction = event.key === 'ArrowRight' ? 1 : -1;
    selectTab((index + direction + tabs.length) % tabs.length, true);
  };

  return (
    <section className="cartlane-ac-workspace" aria-labelledby={`${tabsId}-title`}>
      <h2 id={`${tabsId}-title`} className="screen-reader-text">
        {__('Recovery workspace', 'cartlane')}
      </h2>
      <div className="cartlane-ac-workspace__nav">
        <div className="cartlane-ac-workspace__tab-list" role="tablist" aria-label={__('Recovery workspace', 'cartlane')}>
          {tabs.map((tab, index) => {
            const selected = activeTab.key === tab.key;
            return (
              <button
                key={tab.key}
                ref={(node) => { tabRefs.current[index] = node; }}
                id={`${tabsId}-tab-${tab.key}`}
                type="button"
                role="tab"
                className={`cartlane-ac-workspace__tab cartlane-type-button ${selected ? 'is-active' : ''}`}
                aria-controls={`${tabsId}-panel-${tab.key}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div id={workspaceHeaderTargetId} className="cartlane-ac-workspace__actions" />
      </div>
      <div
        id={`${tabsId}-panel-${activeTab.key}`}
        className="cartlane-ac-workspace__content"
        role="tabpanel"
        aria-labelledby={`${tabsId}-tab-${activeTab.key}`}
        tabIndex={0}
      >
        {activeContent}
      </div>
    </section>
  );
}
