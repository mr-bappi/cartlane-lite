import React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils.js';

export function UITabs({ className, ...props }) {
  return <TabsPrimitive.Root className={cn('cartlane-ui-tabs', className)} {...props} />;
}

export function UITabsList({ className, ...props }) {
  return <TabsPrimitive.List className={cn('cartlane-ui-tabs__list', className)} {...props} />;
}

export function UITabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={cn('cartlane-ui-tabs__trigger cartlane-type-button cartlane-focus-ring', className)}
      {...props}
    />
  );
}

export function UITabsContent({ className, ...props }) {
  return <TabsPrimitive.Content className={cn('cartlane-ui-tabs__content cartlane-focus-ring', className)} {...props} />;
}
