import React from 'react';
import { LockKeyhole } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { UIButton } from './button.jsx';

export function ProFeatureLock({ title, description, actionLabel, onAction, className }) {
  return (
    <div className={cn('cartlane-ui-pro-lock', className)}>
      <div className="cartlane-ui-pro-lock__icon">
        <LockKeyhole width={20} height={20} aria-hidden="true" />
      </div>
      <h3 className="cartlane-ui-pro-lock__title cartlane-type-heading-sm">{title || __('Pro feature', 'cartlane')}</h3>
      {description ? <p className="cartlane-ui-pro-lock__description cartlane-type-body">{description}</p> : null}
      {onAction ? (
        <div className="cartlane-ui-pro-lock__action">
          <UIButton type="button" onClick={onAction}>
            {actionLabel || __('Upgrade to Pro', 'cartlane')}
          </UIButton>
        </div>
      ) : null}
    </div>
  );
}
