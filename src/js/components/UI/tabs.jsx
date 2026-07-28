import React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils.js';

export function UITabs({ className, ...props }) {
  return <TabsPrimitive.Root className={cn('w-full', className)} {...props} />;
}

export function UITabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      className={cn(
        'inline-flex h-10 items-center rounded-xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] p-1 text-[color:var(--cartlane-color-text-muted)]',
        className
      )}
      {...props}
    />
  );
}

export function UITabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'cartlane-type-button inline-flex items-center justify-center whitespace-nowrap rounded-lg px-3 py-1.5 transition-colors cartlane-focus-ring',
        'data-[state=active]:bg-[color:var(--cartlane-color-surface)] data-[state=active]:text-[color:var(--cartlane-color-text)] data-[state=active]:shadow-sm',
        className
      )}
      {...props}
    />
  );
}

export function UITabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      className={cn('mt-4 cartlane-focus-ring', className)}
      {...props}
    />
  );
}
