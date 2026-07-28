import React, { cloneElement, isValidElement, useId } from 'react';
import { cn } from '../../lib/utils.js';

function normalizeId(prefix, reactId) {
  return `${prefix}-${String(reactId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function FormSection({ title, description, action, children, className, contentClassName }) {
  return (
    <section className={cn('space-y-4', className)}>
      {(title || description || action) && (
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]">{title}</h2>}
            {description && <p className="cartlane-type-meta-md mt-1 text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={cn('space-y-4', contentClassName)}>{children}</div>
    </section>
  );
}

export function FormField({ label, description, error, children, id, className }) {
  const generatedId = useId();
  const fieldId = id || normalizeId('cartlane-field', generatedId);
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;
  const control = isValidElement(children)
    ? cloneElement(children, {
      id: children.props.id || fieldId,
      'aria-describedby': [children.props['aria-describedby'], describedBy].filter(Boolean).join(' ') || undefined,
      'aria-invalid': error ? true : children.props['aria-invalid'],
    })
    : children;

  return (
    <div className={cn('space-y-1.5', className)}>
      {label && <label htmlFor={fieldId} className="cartlane-type-label block text-[color:var(--cartlane-color-text-secondary)]">{label}</label>}
      {control}
      {description && <p id={descriptionId} className="cartlane-type-meta-xs text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
      {error && <p id={errorId} className="cartlane-type-meta-xs text-[color:var(--cartlane-color-danger)]">{error}</p>}
    </div>
  );
}

export function FilterBar({ children, action, className }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] px-4 py-3', className)}>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">{children}</div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
