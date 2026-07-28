import React from 'react';
import { cn } from '../../lib/utils.js';

export function EmptyState({ icon, title, description, action, className }) {
  return (
    <div className={cn('flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] px-6 py-10 text-center', className)}>
      {icon && (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--cartlane-color-surface-subtle)] text-[color:var(--cartlane-color-text-muted)] ring-1 ring-[color:var(--cartlane-color-border)]">
          {icon}
        </div>
      )}
      {title && <h3 className="cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]">{title}</h3>}
      {description && <p className="cartlane-type-body mt-1 max-w-md text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
