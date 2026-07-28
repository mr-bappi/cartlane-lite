import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';

const STATUS_ORDER = {
  issue: 0,
  unavailable: 1,
  healthy: 2,
};

export function DashboardSystemStatus({ health, loading = false }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const panelId = useId();
  const status = normalizeHealthStatus(health?.status);
  const presentation = healthPresentation(status);
  const checks = normalizeHealthChecks(health?.checks);

  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(event) {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (loading) {
    return (
      <div className="cartlane-dashboard-health-trigger is-loading" role="status">
        <span className="cartlane-dashboard-health-trigger__icon" aria-hidden="true">
          <Icon name="settings" size={14} />
        </span>
        <span className="cartlane-type-label">{__('Checking systems', 'cartlane')}</span>
      </div>
    );
  }

  return (
    <div className={`cartlane-dashboard-health is-${status}`} ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="cartlane-dashboard-health-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="cartlane-dashboard-health-trigger__icon" aria-hidden="true">
          <Icon name={presentation.icon} size={14} />
        </span>
        <span className="cartlane-type-label">{presentation.label}</span>
      </button>

      {open ? (
        <section
          id={panelId}
          className="cartlane-dashboard-health-panel"
          role="region"
          aria-label={__('System status', 'cartlane')}
        >
          <div className="cartlane-dashboard-health-panel__header">
            <div>
              <h2 className="cartlane-type-heading-sm">{__('System status', 'cartlane')}</h2>
              <p className="cartlane-type-meta-xs">{presentation.description}</p>
            </div>
            <span className={`cartlane-dashboard-health-panel__state is-${status} cartlane-type-label`}>
              {presentation.shortLabel}
            </span>
          </div>

          <div className="cartlane-dashboard-health-panel__checks">
            {checks.length > 0 ? checks.map((check) => (
              <div className="cartlane-dashboard-health-panel__check" key={check.key}>
                <span className="cartlane-type-meta-sm">{healthCheckLabel(check.key)}</span>
                <strong className={`is-${check.status} cartlane-type-label`}>
                  {healthCheckStatusLabel(check.status, check.reason_code)}
                </strong>
              </div>
            )) : (
              <p className="cartlane-dashboard-health-panel__empty cartlane-type-meta-sm">
                {__('No system checks are available.', 'cartlane')}
              </p>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function normalizeHealthStatus(status) {
  return ['healthy', 'issue', 'unavailable'].includes(status) ? status : 'unavailable';
}

function normalizeHealthChecks(checks) {
  if (!Array.isArray(checks)) return [];

  return checks
    .map((check) => ({
      ...check,
      status: normalizeHealthStatus(check?.status),
    }))
    .sort((left, right) => STATUS_ORDER[left.status] - STATUS_ORDER[right.status]);
}

function healthPresentation(status) {
  if (status === 'healthy') {
    return {
      icon: 'check',
      label: __('Systems healthy', 'cartlane'),
      shortLabel: __('Healthy', 'cartlane'),
      description: __('All monitored CartLane services are operational.', 'cartlane'),
    };
  }

  if (status === 'issue') {
    return {
      icon: 'bolt',
      label: __('System needs attention', 'cartlane'),
      shortLabel: __('Attention', 'cartlane'),
      description: __('Review the checks that need attention.', 'cartlane'),
    };
  }

  return {
    icon: 'info',
    label: __('Status unavailable', 'cartlane'),
    shortLabel: __('Unavailable', 'cartlane'),
    description: __('Some system checks could not be verified.', 'cartlane'),
  };
}

function healthCheckLabel(key) {
  return {
    abandoned_cart_processing: __('Recovery processing', 'cartlane'),
    analytics_cleanup: __('Analytics cleanup', 'cartlane'),
    abandoned_cart_cleanup: __('Cart cleanup', 'cartlane'),
    recovery_email_delivery: __('Recovery email delivery', 'cartlane'),
  }[key] || __('System check', 'cartlane');
}

function healthCheckStatusLabel(status, reasonCode) {
  if (status === 'healthy') return __('Healthy', 'cartlane');
  if (status === 'issue') {
    return reasonCode === 'recovery_email_failures_detected'
      ? __('Failures detected', 'cartlane')
      : __('Needs attention', 'cartlane');
  }
  return __('Unavailable', 'cartlane');
}
