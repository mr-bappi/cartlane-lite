import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

const badgeVariants = cva('cartlane-ui-badge', {
  variants: {
    variant: {
      neutral: 'cartlane-ui-badge--neutral',
      primary: 'cartlane-ui-badge--primary',
      success: 'cartlane-ui-badge--success',
      warning: 'cartlane-ui-badge--warning',
      danger: 'cartlane-ui-badge--danger',
      info: 'cartlane-ui-badge--info',
    },
    size: {
      xs: 'cartlane-ui-badge--xs',
      sm: 'cartlane-ui-badge--sm',
    },
    rounded: {
      md: 'cartlane-ui-badge--rounded',
      full: 'cartlane-ui-badge--pill',
    },
    uppercase: {
      true: 'cartlane-ui-badge--uppercase',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'neutral',
    size: 'sm',
    rounded: 'md',
    uppercase: false,
  },
});

const STATUS_BADGE_CONFIG = {
  active: { label: __('Active', 'cartlane'), variant: 'success' },
  plan_blocked: { label: __('Plan limited', 'cartlane'), variant: 'warning' },
  inactive: { label: __('Inactive', 'cartlane'), variant: 'neutral' },
  draft: { label: __('Draft', 'cartlane'), variant: 'warning' },
  published: { label: __('Published', 'cartlane'), variant: 'success' },
  archived: { label: __('Archived', 'cartlane'), variant: 'neutral' },
  abandoned: { label: __('Abandoned', 'cartlane'), variant: 'warning' },
  recovered: { label: __('Recovered', 'cartlane'), variant: 'success' },
  unsubscribed: { label: __('Unsubscribed', 'cartlane'), variant: 'neutral' },
  collecting: { label: __('Collecting data', 'cartlane'), variant: 'info' },
  attention: { label: __('Needs attention', 'cartlane'), variant: 'warning' },
  issue: { label: __('Issue', 'cartlane'), variant: 'danger' },
  healthy: { label: __('Healthy', 'cartlane'), variant: 'success' },
};

function normalizeVariant({ variant, tone }) {
  return variant || tone || 'neutral';
}

function normalizeRounded(rounded) {
  return rounded === 'full' ? 'full' : 'md';
}

export function Badge({
  children,
  className,
  dot = false,
  icon: Icon,
  rounded = 'md',
  size = 'sm',
  tone,
  uppercase = false,
  variant,
  ...props
}) {
  const iconSize = size === 'xs' ? 12 : 14;

  return (
    <span
      className={cn(
        badgeVariants({
          variant: normalizeVariant({ variant, tone }),
          size,
          rounded: normalizeRounded(rounded),
          uppercase,
        }),
        className
      )}
      {...props}
    >
      {dot ? <span className="cartlane-ui-badge__dot" aria-hidden="true" /> : null}
      {Icon ? <Icon width={iconSize} height={iconSize} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export function StatusBadge({ status, children, variant, ...props }) {
  const key = String(status || '').toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const config = STATUS_BADGE_CONFIG[key] || STATUS_BADGE_CONFIG.inactive;

  return (
    <Badge dot rounded="full" variant={variant || config.variant} {...props}>
      {children || config.label}
    </Badge>
  );
}

export { badgeVariants, STATUS_BADGE_CONFIG };
