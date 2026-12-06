import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '../../css/globals.css';
import { Alert as CartLaneAlert } from '../components/UI/index.jsx';
import { registerProAdminRuntime } from './proRuntime.js';
import { registerUpgradeNoticeDismissal } from './upgradeNotice.js';
import { bootstrapSidebarCollapseState } from '../components/UI/Layout.jsx';

if (typeof window !== 'undefined' && typeof window.Alert === 'undefined') {
  window.Alert = CartLaneAlert;
}

registerUpgradeNoticeDismissal();
registerProAdminRuntime();
bootstrapSidebarCollapseState();

const container = document.getElementById('cartlane-admin-app');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
