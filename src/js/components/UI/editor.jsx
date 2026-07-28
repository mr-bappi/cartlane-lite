import React from 'react';
import { cn } from '../../lib/utils.js';

export function EditorShell({ children, sidebar, preview, className, sidebarClassName, previewClassName }) {
  return (
    <div className={cn('grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)]', className)}>
      <div className={cn('min-w-0 space-y-5', sidebarClassName)}>
        {sidebar || children}
      </div>
      {preview && (
        <div className={cn('min-w-0', previewClassName)}>
          {preview}
        </div>
      )}
    </div>
  );
}

export function PreviewCanvas({ children, title, action, className, contentClassName }) {
  return (
    <section className={cn('overflow-hidden rounded-2xl bg-[color:var(--cartlane-color-surface-subtle)] p-4 ring-1 ring-[color:var(--cartlane-color-border)]', className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <h2 className="cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]">{title}</h2>}
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={cn('min-h-80 rounded-2xl bg-[color:var(--cartlane-color-surface)] shadow-sm ring-1 ring-[color:var(--cartlane-color-border)]', contentClassName)}>
        {children}
      </div>
    </section>
  );
}
