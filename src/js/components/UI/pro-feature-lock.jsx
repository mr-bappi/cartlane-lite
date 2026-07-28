import React from 'react';
import { LockKeyhole } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { UIButton } from './button.jsx';

export function ProFeatureLock({ title, description, actionLabel, onAction, className }) {
  return (
    <div className={cn('rounded-2xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] px-5 py-6 text-center shadow-sm', className)}>
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--cartlane-color-surface-subtle)] text-[color:var(--cartlane-color-text-secondary)] ring-1 ring-[color:var(--cartlane-color-border)]">
        <LockKeyhole className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]">{title || __("Pro feature", "cartlane")}</h3>
      {description && <p className="cartlane-type-body mt-1 text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
      {onAction && (
        <UIButton type="button" className="mt-4" onClick={onAction}>
          {actionLabel || __("Upgrade to Pro", "cartlane")}
        </UIButton>
      )}
    </div>
  );
}
