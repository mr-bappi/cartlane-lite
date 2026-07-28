import React from 'react';
import { Button } from './index.jsx';
import { __ } from "../../lib/i18n.js";
import { setWindowAppRoute } from '../../app/routes.js';

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || __('Unknown error', 'cartlane') };
  }

  componentDidCatch(error) {
    if (window?.cartlaneAdmin) window.cartlaneAdmin.lastError = String(error?.message || '');
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
    setWindowAppRoute('/');
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="mx-auto mt-16 max-w-xl rounded-xl border border-[color:var(--cartlane-color-danger)] bg-[color:var(--cartlane-color-danger-soft)] p-6 text-center">
        <h2 className="mb-2 text-lg font-bold text-[color:var(--cartlane-color-danger)]">{__("CartLane page failed to load", "cartlane")}</h2>
        <p className="mb-4 text-sm text-[color:var(--cartlane-color-danger)]">{__("A rendering error occurred on this admin route. You can return to dashboard and retry.", "cartlane")}

        </p>
        <p className="mb-4 break-words rounded bg-[color:var(--cartlane-color-surface)] px-3 py-2 text-xs text-[color:var(--cartlane-color-danger)]">
          {this.state.errorMessage}
        </p>
        <div className="flex justify-center gap-2">
          <Button variant="danger" onClick={this.handleRecover}>{__("Go to Dashboard", "cartlane")}</Button>
          <Button variant="secondary" onClick={() => window.location.reload()}>{__("Reload Page", "cartlane")}</Button>
        </div>
      </div>);

  }
}
