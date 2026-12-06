import React from 'react';
import { cn } from '../../lib/utils.js';

export function UIInput({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn('cartlane-ui-input-control cartlane-type-body cartlane-focus-ring', className)}
      {...props}
    />
  );
}
