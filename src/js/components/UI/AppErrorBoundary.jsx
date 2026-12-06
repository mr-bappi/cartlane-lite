import React from 'react';
import { Alert, Button, PageShell } from './index.jsx';
import { __ } from "../../lib/i18n.js";
import { setWindowAppRoute } from '../../app/routes.js';

const CHUNK_LOAD_ERROR_PATTERN = /(Loading (?:CSS )?chunk .* failed|ChunkLoadError|Failed to fetch dynamically imported module)/i;

function isChunkLoadError(message) {
  return CHUNK_LOAD_ERROR_PATTERN.test(String(message || ''));
}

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

    const chunkLoadError = isChunkLoadError(this.state.errorMessage);

    return (
      <PageShell className="cartlane-app-error-page">
        <Alert
          type={chunkLoadError ? 'warning' : 'error'}
          className="cartlane-app-error-boundary__alert"
        >
          <div className="cartlane-app-error-boundary__content">
            <div className="cartlane-app-error-boundary__copy">
              <span className="cartlane-type-label">
                {chunkLoadError ? __("Asset refresh required", "cartlane") : __("Route error", "cartlane")}
              </span>
              <h2 className="cartlane-type-heading-md">
                {chunkLoadError
                  ? __("CartLane needs to reload the latest admin assets", "cartlane")
                  : __("CartLane page failed to load", "cartlane")}
              </h2>
              <p className="cartlane-type-body">
                {chunkLoadError
                  ? __("This page is still referencing an older CartLane asset. Reload once to sync the current build.", "cartlane")
                  : __("A rendering error occurred on this admin route. You can return to the dashboard and retry.", "cartlane")}
              </p>
            </div>
            <div className="cartlane-app-error-boundary__details">
              <span className="cartlane-type-meta-xs">{__("Technical details", "cartlane")}</span>
              <code className="cartlane-app-error-boundary__message cartlane-type-meta-xs">
                {this.state.errorMessage}
              </code>
            </div>
            <div className="cartlane-app-error-boundary__actions">
              {chunkLoadError ? (
                <Button onClick={() => window.location.reload()}>
                  {__("Reload latest assets", "cartlane")}
                </Button>
              ) : (
                <Button variant="danger" onClick={this.handleRecover}>
                  {__("Go to Dashboard", "cartlane")}
                </Button>
              )}
              <Button
                variant="secondary"
                onClick={chunkLoadError ? this.handleRecover : () => window.location.reload()}
              >
                {chunkLoadError ? __("Go to Dashboard", "cartlane") : __("Reload Page", "cartlane")}
              </Button>
            </div>
          </div>
        </Alert>
      </PageShell>
    );

  }
}
