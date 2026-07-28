import React from 'react';
import { cn } from '../../lib/utils.js';

export function PageShell({ children, className }) {
  return <div className={cn('cartlane-page-frame cartlane-ac-token-scope space-y-7', className)}>{children}</div>;
}

export function PageHeader({ title, description, action, eyebrow, className }) {
  return (
    <div className={cn('flex flex-wrap items-start justify-between gap-4', className)}>
      <div className="min-w-0">
        {eyebrow && <p className="cartlane-type-label mb-1 text-[color:var(--cartlane-color-text-muted)]">{eyebrow}</p>}
        {title && <h1 className="cartlane-type-heading-lg text-[color:var(--cartlane-color-text)]">{title}</h1>}
        {description && <p className="cartlane-type-meta-md mt-1.5 max-w-3xl text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function SectionCard({ title, description, action, children, className, contentClassName }) {
  return (
    <section className={cn('overflow-hidden rounded-2xl bg-[color:var(--cartlane-color-surface)] cartlane-elevated ring-1 ring-[color:var(--cartlane-color-border)]', className)}>
      {(title || description || action) && (
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-[color:var(--cartlane-color-border-soft)] px-5 py-4">
          <div className="min-w-0">
            {title && <h2 className="cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]">{title}</h2>}
            {description && <p className="cartlane-type-meta-sm mt-1 text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      <div className={cn('p-5', contentClassName)}>{children}</div>
    </section>
  );
}

export function ActionBar({ children, className }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-end gap-2 border-t border-[color:var(--cartlane-color-border-soft)] bg-[color:var(--cartlane-color-surface)] px-5 py-4', className)}>
      {children}
    </div>
  );
}
