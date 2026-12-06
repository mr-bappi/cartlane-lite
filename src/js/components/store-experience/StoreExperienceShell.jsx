import { Monitor, Smartphone, Tablet } from 'lucide-react';
import { Select, Skeleton } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import '../../../css/components/store-experience-shell.css';

const VIEWPORT_OPTIONS = [
  { value: 'desktop', label: __('Desktop', 'cartlane') },
  { value: 'tablet', label: __('Tablet', 'cartlane') },
  { value: 'mobile', label: __('Mobile', 'cartlane') },
];

const VIEWPORT_ICONS = {
  desktop: Monitor,
  tablet: Tablet,
  mobile: Smartphone,
};

export function StoreExperienceShell({
  ariaLabel,
  children,
  onPreviewStateChange,
  onPreviewViewportChange,
  preview,
  previewState = 'default',
  previewStateOptions = [],
  previewTitle = __('Live storefront', 'cartlane'),
  previewViewport = 'desktop',
  status,
  tabs,
  title,
}) {
  return (
    <div className="cartlane-store-experience" aria-label={ariaLabel}>
      <header className="cartlane-store-experience__hero">
        <h1 className="cartlane-store-experience__title cartlane-type-heading-lg">{title}</h1>
        {status ? <div className="cartlane-store-experience__status">{status}</div> : null}
      </header>

      <section className="cartlane-store-experience__grid">
        <aside className="cartlane-store-experience__inspector" aria-label={__('Store experience controls', 'cartlane')}>
          <div className="cartlane-store-experience__tabs">{tabs}</div>
          <div className="cartlane-store-experience__inspector-body">{children}</div>
        </aside>

        <section className="cartlane-store-experience__canvas" aria-label={previewTitle}>
          <header className="cartlane-store-experience__canvas-toolbar">
            <h2 className="cartlane-store-experience__canvas-title cartlane-type-heading-sm">{previewTitle}</h2>

            <div className="cartlane-store-experience__canvas-tools">
              {previewStateOptions.length > 0 ? (
                <div className="cartlane-store-experience__state-select">
                  <Select
                    aria-label={__('Preview state', 'cartlane')}
                    value={previewState}
                    onChange={onPreviewStateChange}
                    options={previewStateOptions}
                  />
                </div>
              ) : null}

              <ViewportControl
                value={previewViewport}
                onChange={onPreviewViewportChange}
              />
            </div>
          </header>

          <div className={`cartlane-store-experience__canvas-surface is-${previewViewport}`}>
            <div className="cartlane-store-experience__canvas-stage">
              {preview}
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}

function ViewportControl({ value, onChange }) {
  return (
    <div className="cartlane-store-experience__viewport-control" role="group" aria-label={__('Preview viewport', 'cartlane')}>
      {VIEWPORT_OPTIONS.map((option) => {
        const Icon = VIEWPORT_ICONS[option.value];
        const active = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            className={active ? 'is-active' : undefined}
            aria-label={option.label}
            aria-pressed={active}
            onClick={() => onChange?.(option.value)}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

export function StoreExperienceLoading({ title }) {
  return (
    <div className="cartlane-store-experience" aria-busy="true" aria-label={__('Loading store experience editor', 'cartlane')}>
      <header className="cartlane-store-experience__hero">
        <h1 className="cartlane-store-experience__title cartlane-type-heading-lg">{title}</h1>
        <Skeleton className="cartlane-store-experience-skeleton__status motion-reduce:animate-none" />
      </header>

      <section className="cartlane-store-experience__grid" aria-hidden="true">
        <aside className="cartlane-store-experience__inspector">
          <Skeleton className="cartlane-store-experience-skeleton__tabs motion-reduce:animate-none" />
          <div className="cartlane-store-experience-skeleton__panel">
            <div className="cartlane-store-experience-skeleton__panel-header">
              <div>
                <Skeleton className="cartlane-store-experience-skeleton__heading motion-reduce:animate-none" />
                <Skeleton className="cartlane-store-experience-skeleton__description motion-reduce:animate-none" />
              </div>
            </div>
            <div className="cartlane-store-experience-skeleton__panel-body">
              <Skeleton className="cartlane-store-experience-skeleton__control motion-reduce:animate-none" />
              <div className="cartlane-store-experience-skeleton__pair">
                <Skeleton className="cartlane-store-experience-skeleton__option motion-reduce:animate-none" />
                <Skeleton className="cartlane-store-experience-skeleton__option motion-reduce:animate-none" />
              </div>
              <Skeleton className="cartlane-store-experience-skeleton__control is-short motion-reduce:animate-none" />
            </div>
          </div>
        </aside>

        <section className="cartlane-store-experience__canvas">
          <div className="cartlane-store-experience-skeleton__canvas-toolbar">
            <Skeleton className="cartlane-store-experience-skeleton__canvas-title motion-reduce:animate-none" />
            <div className="cartlane-store-experience-skeleton__canvas-actions">
              <Skeleton className="cartlane-store-experience-skeleton__state motion-reduce:animate-none" />
              <Skeleton className="cartlane-store-experience-skeleton__viewport motion-reduce:animate-none" />
            </div>
          </div>
          <div className="cartlane-store-experience__canvas-surface is-desktop">
            <div className="cartlane-store-experience-skeleton__browser">
              <Skeleton className="cartlane-store-experience-skeleton__browser-top motion-reduce:animate-none" />
              <Skeleton className="cartlane-store-experience-skeleton__browser-body motion-reduce:animate-none" />
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
