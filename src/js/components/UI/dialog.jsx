import React, { useEffect, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import {
  normalizeAdminColorPreset,
  normalizeAdminFontPreset,
} from '../../lib/adminTheme.js';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export const UIDialog = DialogPrimitive.Root;
export const UIDialogTrigger = DialogPrimitive.Trigger;
export const UIDialogClose = DialogPrimitive.Close;

function getAdminThemeCarrier() {
  if (typeof document === 'undefined') return null;

  return document.querySelector('.cartlane-admin-shell.cartlane-admin-theme')
    || document.querySelector('.cartlane-admin-theme[data-cartlane-preset]');
}

export function getAdminDialogTheme() {
  if (typeof document === 'undefined') {
    return {
      colorPreset: normalizeAdminColorPreset(),
      fontPreset: normalizeAdminFontPreset(),
    };
  }

  const carrier = getAdminThemeCarrier();
  const config = typeof window !== 'undefined' ? (window.cartlaneAdmin || {}) : {};

  return {
    colorPreset: normalizeAdminColorPreset(
      carrier?.dataset.cartlanePreset || config.adminColorPreset
    ),
    fontPreset: normalizeAdminFontPreset(
      carrier?.dataset.cartlaneFontPreset
        || document.documentElement.dataset.cartlaneFontPreset
        || config.adminFontPreset
    ),
  };
}

function useAdminDialogTheme() {
  const [theme, setTheme] = useState(getAdminDialogTheme);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.MutationObserver === 'undefined') return undefined;

    const carrier = getAdminThemeCarrier();
    const syncTheme = () => setTheme(getAdminDialogTheme());
    const observer = new window.MutationObserver(syncTheme);

    if (carrier) {
      observer.observe(carrier, {
        attributes: true,
        attributeFilter: ['data-cartlane-preset', 'data-cartlane-font-preset'],
      });
    }

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-cartlane-font-preset'],
    });

    syncTheme();
    return () => observer.disconnect();
  }, []);

  return theme;
}

export function UIDialogPortal({ children, ...props }) {
  const theme = useAdminDialogTheme();

  return (
    <DialogPrimitive.Portal {...props}>
      <div
        className="cartlane-admin-theme cartlane-ac-token-scope contents"
        data-cartlane-preset={theme.colorPreset}
        data-cartlane-font-preset={theme.fontPreset}
      >
        {children}
      </div>
    </DialogPrimitive.Portal>
  );
}

export function UIDialogOverlay({ className, ...props }) {
  return (
    <DialogPrimitive.Overlay
      className={cn('cartlane-ui-dialog-overlay', className)}
      {...props}
    />
  );
}

export function UIDialogContent({ className, children, ...props }) {
  return (
    <UIDialogPortal>
      <UIDialogOverlay />
      <DialogPrimitive.Content
        className={cn('cartlane-ui-dialog-content cartlane-focus-ring', className)}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          className="cartlane-ui-dialog-close cartlane-focus-ring"
          aria-label={__('Close', 'cartlane')}
        >
          <X width={16} height={16} aria-hidden="true" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </UIDialogPortal>
  );
}

export function UIDrawerContent({ className, children, ...props }) {
  return (
    <UIDialogPortal>
      <UIDialogOverlay />
      <DialogPrimitive.Content
        className={cn('cartlane-ui-drawer-content cartlane-focus-ring', className)}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          className="cartlane-ui-dialog-close cartlane-focus-ring"
          aria-label={__('Close', 'cartlane')}
        >
          <X width={16} height={16} aria-hidden="true" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </UIDialogPortal>
  );
}

export function UIDialogHeader({ className, ...props }) {
  return <div className={cn('cartlane-ui-dialog-header', className)} {...props} />;
}

export function UIDialogIdentityHeader({ action, className, description, icon, title, titleClassName, ...props }) {
  return (
    <UIDialogHeader className={cn('cartlane-ui-dialog-identity-header', className)} {...props}>
      <div className="cartlane-ui-dialog-identity-header__row">
        <div className="cartlane-ui-dialog-identity-header__identity">
          {icon ? <span className="cartlane-ui-dialog-identity-header__icon" aria-hidden="true">{icon}</span> : null}
          <UIDialogTitle className={cn('cartlane-ui-dialog-identity-header__title', titleClassName)}>
            {title}
          </UIDialogTitle>
        </div>
        {action ? <div className="cartlane-ui-dialog-identity-header__action">{action}</div> : null}
      </div>
      {description ? (
        <UIDialogDescription className="screen-reader-text">{description}</UIDialogDescription>
      ) : null}
    </UIDialogHeader>
  );
}

export function UIDialogTitle({ className, ...props }) {
  return <DialogPrimitive.Title className={cn('cartlane-ui-dialog-title cartlane-type-heading-sm', className)} {...props} />;
}

export function UIDialogDescription({ className, ...props }) {
  return <DialogPrimitive.Description className={cn('cartlane-ui-dialog-description cartlane-type-meta-sm', className)} {...props} />;
}
