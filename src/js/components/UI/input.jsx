import React from 'react';
import { cn } from '../../lib/utils.js';

export function UIInput({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'cartlane-type-body h-10 w-full rounded-xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] px-3 text-[color:var(--cartlane-color-text)] placeholder:text-[color:var(--cartlane-color-text-muted)] cartlane-focus-ring',
        className
      )}
      {...props}
    />
  );
}
