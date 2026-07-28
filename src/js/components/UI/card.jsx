import React from 'react';
import { cn } from '../../lib/utils.js';

export function UICard({ className, children }) {
  return <div className={cn('rounded-2xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] shadow-sm', className)}>{children}</div>;
}

export function UICardHeader({ className, children }) {
  return <div className={cn('border-b border-[color:var(--cartlane-color-border-soft)] px-5 py-4', className)}>{children}</div>;
}

export function UICardTitle({ className, children }) {
  return <h3 className={cn('cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]', className)}>{children}</h3>;
}

export function UICardContent({ className, children }) {
  return <div className={cn('px-5 py-5', className)}>{children}</div>;
}
