import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '../../css/globals.css';
import { registerProAdminRuntime } from './proRuntime.js';
import { registerUpgradeNoticeDismissal } from './upgradeNotice.js';

if (typeof window !== 'undefined' && typeof window.Alert === 'undefined') {
  window.Alert = function AlertFallback(props) {
    const type = (props && props.type) || 'info';
    const variants = {
      info: 'border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] text-[color:var(--cartlane-color-text-secondary)]',
      success: 'cartlane-theme-success-alert',
      warning: 'border-[color:var(--cartlane-color-warning)] bg-[color:var(--cartlane-color-warning-soft)] text-[color:var(--cartlane-color-warning)]',
      error: 'border-[color:var(--cartlane-color-danger)] bg-[color:var(--cartlane-color-danger-soft)] text-[color:var(--cartlane-color-danger)]',
    };
    const className = `rounded-lg border px-3.5 py-2.5 text-sm ${variants[type] || variants.info} ${(props && props.className) || ''}`;
    return React.createElement('div', { className }, props && props.children);
  };
}

registerUpgradeNoticeDismissal();
registerProAdminRuntime();

const container = document.getElementById('cartlane-admin-app');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
