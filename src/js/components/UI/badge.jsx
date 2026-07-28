import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

const badgeVariants = cva(
  'inline-flex shrink-0 items-center border whitespace-nowrap font-[var(--cartlane-font-label)] font-[var(--cartlane-weight-label)] leading-none tracking-normal',
  {
    variants: {
      variant: {
        neutral: 'border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] text-[color:var(--cartlane-color-text-muted)]',
        primary: 'cartlane-theme-chip',
        success: 'border-[color:var(--cartlane-color-success)] bg-[color:var(--cartlane-color-success-soft)] text-[color:var(--cartlane-color-success)]',
        warning: 'border-[color:var(--cartlane-color-warning)] bg-[color:var(--cartlane-color-warning-soft)] text-[color:var(--cartlane-color-warning)]',
        danger: 'border-[color:var(--cartlane-color-danger)] bg-[color:var(--cartlane-color-danger-soft)] text-[color:var(--cartlane-color-danger)]',
        info: 'border-[color:var(--cartlane-color-info)] bg-[color:var(--cartlane-color-info-soft)] text-[color:var(--cartlane-color-info)]',
      },
      size: {
        xs: 'min-h-5 gap-1 px-1.5 py-0 text-[10px] leading-none',
        sm: 'min-h-6 gap-1.5 px-2 py-0.5 text-[length:var(--cartlane-size-label)]',
      },
      rounded: {
        md: 'rounded-md',
        full: 'rounded-full',
      },
      uppercase: {
        true: 'uppercase',
        false: 'normal-case',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'sm',
      rounded: 'md',
      uppercase: false,
    },
  }
);

const STATUS_BADGE_CONFIG = {
  active: { label: __('Active', 'cartlane'), variant: 'success' },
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
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {Icon && <Icon className={cn(size === 'xs' ? 'size-3' : 'size-3.5')} aria-hidden="true" />}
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
