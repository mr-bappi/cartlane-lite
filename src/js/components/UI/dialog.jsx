import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { __ } from "../../lib/i18n.js";

export const UIDialog = DialogPrimitive.Root;
export const UIDialogTrigger = DialogPrimitive.Trigger;
export const UIDialogClose = DialogPrimitive.Close;
export const UIDialogPortal = DialogPrimitive.Portal;

export function UIDialogOverlay({ className, ...props }) {
  return (
    <DialogPrimitive.Overlay
      className={cn('fixed inset-0 z-50 cartlane-overlay backdrop-blur-[1px]', className)}
      {...props} />);


}

export function UIDialogContent({ className, children, ...props }) {
  return (
    <UIDialogPortal>
      <UIDialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] p-6 cartlane-elevated cartlane-focus-ring',
          className
        )}
        {...props}>
        
        {children}
        <DialogPrimitive.Close
          className="absolute right-4 top-4 rounded-md p-1 text-[color:var(--cartlane-color-text-muted)] transition-colors hover:bg-[color:var(--cartlane-color-surface-subtle)] hover:text-[color:var(--cartlane-color-text)] cartlane-focus-ring"
          aria-label={__("Close", "cartlane")}>
          
          <X className="h-4 w-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </UIDialogPortal>);

}

export function UIDialogHeader({ className, ...props }) {
  return <div className={cn('mb-4 flex flex-col gap-1.5 text-left', className)} {...props} />;
}

export function UIDialogTitle({ className, ...props }) {
  return <DialogPrimitive.Title className={cn('cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]', className)} {...props} />;
}

export function UIDialogDescription({ className, ...props }) {
  return <DialogPrimitive.Description className={cn('cartlane-type-meta-sm text-[color:var(--cartlane-color-text-muted)]', className)} {...props} />;
}
