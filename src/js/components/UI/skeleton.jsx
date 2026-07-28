import React from 'react';
import { cn } from '../../lib/utils.js';

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-[color:var(--cartlane-color-surface-subtle)]', className)}
      aria-hidden="true"
      {...props}
    />
  );
}
