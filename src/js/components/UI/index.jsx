import { useId } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils.js';
import { UIButton } from './button.jsx';
import { UISwitch } from './switch.jsx';
import LoadingSpinner, { Spinner } from './LoadingSpinner.jsx';
import { CheckCircle2, ChevronDown, CircleAlert, CircleX, Info, X } from 'lucide-react';
import { __ } from "../../lib/i18n.js";

export { UIButton, buttonVariants } from './button.jsx';
export { UICard, UICardHeader, UICardTitle, UICardContent } from './card.jsx';
export { UIInput } from './input.jsx';
export { SearchField } from './search-field.jsx';
export { Badge, StatusBadge, badgeVariants } from './badge.jsx';
export { Icon, ICON_NAMES, isValidIconName } from './Icon.jsx';
export { LoadingSpinner, Spinner } from './LoadingSpinner.jsx';
export { Tooltip } from './tooltip.jsx';
export { Skeleton } from './skeleton.jsx';
export { EmptyState } from './empty-state.jsx';
export { PageShell, PageHeader, SectionCard, ActionBar } from './layout-primitives.jsx';
export { FormSection, FormField, FilterBar } from './form.jsx';
export { DataTable } from './data-table.jsx';
export { EditorShell, PreviewCanvas } from './editor.jsx';
export { ProFeatureLock } from './pro-feature-lock.jsx';
export {
  UITabs,
  UITabs as Tabs,
  UITabsList,
  UITabsList as TabsList,
  UITabsTrigger,
  UITabsTrigger as TabsTrigger,
  UITabsContent,
  UITabsContent as TabsContent } from
'./tabs.jsx';
export {
  UIDialog,
  UIDialog as Dialog,
  UIDialogTrigger,
  UIDialogTrigger as DialogTrigger,
  UIDialogClose,
  UIDialogClose as DialogClose,
  UIDialogPortal,
  UIDialogPortal as DialogPortal,
  UIDialogOverlay,
  UIDialogOverlay as DialogOverlay,
  UIDialogContent,
  UIDialogContent as DialogContent,
  UIDialogHeader,
  UIDialogHeader as DialogHeader,
  UIDialogTitle,
  UIDialogTitle as DialogTitle,
  UIDialogDescription,
  UIDialogDescription as DialogDescription } from
'./dialog.jsx';
export { UISwitch, UISwitch as Switch } from './switch.jsx';

export function Page({ title, subtitle, action, children }) {
  return (
    <div className="space-y-7">
      {(title || action) &&
      <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            {title && <h1 className="cartlane-type-heading-lg text-[color:var(--cartlane-color-text)]">{title}</h1>}
            {subtitle && <p className="cartlane-type-meta-md mt-1.5 text-[color:var(--cartlane-color-text-muted)]">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      }
      {children}
    </div>);

}

export function Card({ title, children, className, action, contentClassName }) {
  return (
  <section className={cn('overflow-hidden rounded-2xl bg-[color:var(--cartlane-color-surface)] cartlane-elevated ring-1 ring-[color:var(--cartlane-color-border)]', className)}>
      {(title || action) &&
      <header className="flex items-center justify-between border-b border-[color:var(--cartlane-color-border-soft)] px-5 py-4">
          {title && <h3 className="cartlane-type-heading-sm text-[color:var(--cartlane-color-text)]">{title}</h3>}
          {action && <div>{action}</div>}
        </header>
      }
      <div className={cn(contentClassName || 'p-5')}>{children}</div>
    </section>);

}

export function Button({ children, variant = 'primary', size = 'md', loading, className, ...props }) {
  return (
    <UIButton variant={variant} size={size} className={className} {...props} disabled={props.disabled || loading}>
      {loading && <Spinner size={12} />}
      {children}
    </UIButton>);

}

export function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] px-3.5 py-3 transition hover:bg-[color:var(--cartlane-color-surface-subtle)]">
      <UISwitch checked={checked} onCheckedChange={onChange} />
      <div>
        {label && <div className="cartlane-type-button text-[color:var(--cartlane-color-text-secondary)]">{label}</div>}
        {description && <div className="cartlane-type-meta-sm mt-0.5 text-[color:var(--cartlane-color-text-muted)]">{description}</div>}
      </div>
    </label>);

}

function createFieldIdentifier(prefix, reactId) {
  return `${prefix}-${String(reactId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function Input({ label, value, onChange, placeholder, type = 'text', description, prefix, suffix, id, name, ...props }) {
  const generatedId = useId();
  const fieldId = id || createFieldIdentifier('cartlane-input', generatedId);
  const fieldName = name || fieldId;

  return (
    <div className="space-y-2">
      {label && <label htmlFor={fieldId} className="cartlane-type-label block text-[color:var(--cartlane-color-text-muted)]">{label}</label>}
      <div className="flex items-center overflow-hidden rounded-xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] transition cartlane-focus-ring">
        {prefix && <span className="border-r border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] px-2.5 py-2 text-xs text-[color:var(--cartlane-color-text-muted)]">{prefix}</span>}
        <input
          id={fieldId}
          name={fieldName}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="cartlane-type-body h-10 w-full border-0 bg-transparent px-3 text-[color:var(--cartlane-color-text)] outline-none shadow-none ring-0 placeholder:text-[color:var(--cartlane-color-text-muted)] focus:border-0 focus:outline-none focus:ring-0"
          {...props} />
        
        {suffix && <span className="border-l border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] px-2.5 py-2 text-xs text-[color:var(--cartlane-color-text-muted)]">{suffix}</span>}
      </div>
      {description && <p className="cartlane-type-meta-xs text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
    </div>);

}

export function Select({ label, value, onChange, options, description, id, name, ...props }) {
  const generatedId = useId();
  const fieldId = id || createFieldIdentifier('cartlane-select', generatedId);
  const fieldName = name || fieldId;

  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={fieldId} className="cartlane-type-label block text-[color:var(--cartlane-color-text-muted)]">{label}</label>}
      <div className="cartlane-select-wrap relative rounded-xl">
        <select
          id={fieldId}
          name={fieldName}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="cartlane-select-control cartlane-type-body h-10 w-full max-w-none cursor-pointer appearance-none rounded-xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] px-3 pr-11 text-[color:var(--cartlane-color-text)] outline-none transition-colors hover:border-[color:var(--cartlane-color-border-strong)] cartlane-focus-ring"
          {...props}>
          
          {options.map((opt) =>
          <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          )}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-1 flex items-center">
          <span className="cartlane-select-caret flex h-8 w-8 items-center justify-center rounded-lg text-[color:var(--cartlane-color-text-muted)] transition-colors">
            <ChevronDown aria-hidden="true" className="h-4 w-4" />
          </span>
        </div>
      </div>
      {description && <p className="cartlane-type-meta-xs text-[color:var(--cartlane-color-text-muted)]">{description}</p>}
    </div>);

}

export function Alert({ type = 'info', children, className, icon, compact = false, onDismiss }) {
  const variants = {
    info: {
      wrap: 'border-[color:var(--cartlane-color-info)] bg-[color:var(--cartlane-color-info-soft)] text-[color:var(--cartlane-color-info)] shadow-sm',
      icon: <Info className="h-4 w-4 text-[color:var(--cartlane-color-info)]" />,
      iconWrap: 'bg-[color:var(--cartlane-color-surface)] text-[color:var(--cartlane-color-info)] ring-[color:var(--cartlane-color-info)]',
      dismiss: 'text-[color:var(--cartlane-color-info)] hover:bg-[color:var(--cartlane-color-info-soft)]'
    },
    success: {
      wrap: 'border-[color:var(--cartlane-color-success)] bg-[color:var(--cartlane-color-success-soft)] text-[color:var(--cartlane-color-success)] shadow-sm',
      icon: <CheckCircle2 className="h-4 w-4 text-[color:var(--cartlane-color-success)]" />,
      iconWrap: 'bg-[color:var(--cartlane-color-surface)] text-[color:var(--cartlane-color-success)] ring-[color:var(--cartlane-color-success)]',
      dismiss: 'text-[color:var(--cartlane-color-success)] hover:bg-[color:var(--cartlane-color-success-soft)]'
    },
    warning: {
      wrap: 'border-[color:var(--cartlane-color-warning)] bg-[color:var(--cartlane-color-warning-soft)] text-[color:var(--cartlane-color-warning)] shadow-sm',
      icon: <CircleAlert className="h-4 w-4 text-[color:var(--cartlane-color-warning)]" />,
      iconWrap: 'bg-[color:var(--cartlane-color-surface)] text-[color:var(--cartlane-color-warning)] ring-[color:var(--cartlane-color-warning)]',
      dismiss: 'text-[color:var(--cartlane-color-warning)] hover:bg-[color:var(--cartlane-color-warning-soft)]'
    },
    error: {
      wrap: 'border-[color:var(--cartlane-color-danger)] bg-[color:var(--cartlane-color-danger-soft)] text-[color:var(--cartlane-color-danger)] shadow-sm',
      icon: <CircleX className="h-4 w-4 text-[color:var(--cartlane-color-danger)]" />,
      iconWrap: 'bg-[color:var(--cartlane-color-surface)] text-[color:var(--cartlane-color-danger)] ring-[color:var(--cartlane-color-danger)]',
      dismiss: 'text-[color:var(--cartlane-color-danger)] hover:bg-[color:var(--cartlane-color-danger-soft)]'
    }
  };

  const selected = variants[type] || variants.info;
  const selectedIcon = icon || selected.icon;
  const spacing = compact ? 'cartlane-type-body gap-2.5 px-3 py-2' : 'cartlane-type-body gap-3 px-3.5 py-3';
  const iconSize = compact ? 'h-5 w-5 rounded-md' : 'h-6 w-6 rounded-lg';

  return (
    <div className={cn('flex items-center rounded-xl border', spacing, selected.wrap, className)}>
      <span className={cn('inline-flex shrink-0 items-center justify-center ring-1', iconSize, selected.iconWrap)}>
        {selectedIcon}
      </span>
      <div className="min-w-0 flex-1">{children}</div>
      {onDismiss &&
      <button
        type="button"
        className={cn('ml-2 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition cartlane-focus-ring', selected.dismiss)}
        aria-label={__("Dismiss alert", "cartlane")}
        onClick={onDismiss}>
        
          <X className="h-3.5 w-3.5" />
        </button>
      }
    </div>);

}


export const TOAST_AUTO_DISMISS_MS = 4200;

const TOAST_PLACEMENTS = {
  'top-right': 'cartlane-toast-stack--top-right',
  'bottom-right': 'cartlane-toast-stack--bottom-right'
};

export function ToastStack({ toasts = [], placement = 'top-right', className }) {
  const visibleToasts = toasts.filter((toast) => Boolean(toast?.message));

  if (!visibleToasts.length) return null;

  const placementClassName = TOAST_PLACEMENTS[placement] || TOAST_PLACEMENTS['top-right'];
  const stack = (
    <div
      className={cn('cartlane-toast-stack', placementClassName, className)}
      aria-live="polite"
      aria-atomic="false"
      aria-relevant="additions text">
      {visibleToasts.map((toast) => (
        <div
          key={toast.id || `${toast.type || 'info'}-${toast.message}`}
          className="cartlane-toast-stack__item"
          role={toast.type === 'error' ? 'alert' : 'status'}>
          <Alert
            type={toast.type || 'info'}
            compact={toast.compact !== false}
            className={cn('cartlane-toast', toast.className)}
            onDismiss={toast.onDismiss}>
            {toast.message}
          </Alert>
        </div>
      ))}
    </div>
  );

  if (typeof document === 'undefined' || !document.body) {
    return stack;
  }

  return createPortal(stack, document.body);
}

export default LoadingSpinner;
