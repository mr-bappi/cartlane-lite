import { useId } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils.js';
import { UIButton } from './button.jsx';
import { UISwitch } from './switch.jsx';
import LoadingSpinner, { Spinner } from './LoadingSpinner.jsx';
import { getAdminDialogTheme } from './dialog.jsx';
import { CheckCircle2, ChevronDown, CircleAlert, CircleX, Info, X } from 'lucide-react';
import { __ } from '../../lib/i18n.js';

export { UIButton, buttonVariants } from './button.jsx';
export { CardHeader, MetricCard, MetricGrid, UICard, UICardHeader, UICardTitle, UICardContent } from './card.jsx';
export { UIInput } from './input.jsx';
export { SearchField } from './search-field.jsx';
export { RowActionsMenu } from './row-actions-menu.jsx';
export { SegmentedControl } from './segmented-control.jsx';
export { Badge, StatusBadge, badgeVariants } from './badge.jsx';
export { Icon, ICON_NAMES, isValidIconName } from './Icon.jsx';
export { LoadingSpinner, Spinner } from './LoadingSpinner.jsx';
export { Tooltip } from './tooltip.jsx';
export { Skeleton } from './skeleton.jsx';
export { EmptyState } from './empty-state.jsx';
export { PageShell, PageIntro, PageHeader, SectionCard, ActionBar } from './layout-primitives.jsx';
export { AdminRailLayout } from '../layout/AdminRailLayout.jsx';
export { FormSection, FormField, FilterBar } from './form.jsx';
export { FilterToolbar } from './filter-toolbar.jsx';
export { DataTable } from './data-table.jsx';
export { EditorShell, PreviewCanvas } from './editor.jsx';
export { ProFeatureLock } from './pro-feature-lock.jsx';
export { ConfirmDialog } from './confirm-dialog.jsx';
export {
  UITabs,
  UITabs as Tabs,
  UITabsList,
  UITabsList as TabsList,
  UITabsTrigger,
  UITabsTrigger as TabsTrigger,
  UITabsContent,
  UITabsContent as TabsContent,
} from './tabs.jsx';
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
  UIDrawerContent,
  UIDialogHeader,
  UIDialogHeader as DialogHeader,
  UIDialogIdentityHeader,
  UIDialogTitle,
  UIDialogTitle as DialogTitle,
  UIDialogDescription,
  UIDialogDescription as DialogDescription,
} from './dialog.jsx';
export { UISwitch, UISwitch as Switch } from './switch.jsx';

export function Page({ title, subtitle, action, children }) {
  return (
    <div className="cartlane-ui-legacy-page">
      {title || subtitle || action ? (
        <header className="cartlane-ui-legacy-page__header">
          <div className="cartlane-ui-legacy-page__copy">
            {title ? <h1 className="cartlane-ui-legacy-page__title cartlane-type-heading-lg">{title}</h1> : null}
            {subtitle ? <p className="cartlane-ui-legacy-page__subtitle cartlane-type-meta-md">{subtitle}</p> : null}
          </div>
          {action ? <div>{action}</div> : null}
        </header>
      ) : null}
      {children}
    </div>
  );
}

export function Card({ title, children, className, action, contentClassName }) {
  return (
    <section className={cn('cartlane-ui-card', className)}>
      {title || action ? (
        <header className="cartlane-ui-legacy-card__header">
          {title ? <h3 className="cartlane-ui-legacy-card__title cartlane-type-heading-sm">{title}</h3> : null}
          {action ? <div>{action}</div> : null}
        </header>
      ) : null}
      <div className={cn(contentClassName || 'cartlane-ui-legacy-card__content')}>{children}</div>
    </section>
  );
}

export function Button({ children, variant = 'primary', size = 'md', loading, className, ...props }) {
  return (
    <UIButton variant={variant} size={size} className={className} {...props} disabled={props.disabled || loading}>
      {loading ? <Spinner size={12} /> : null}
      {children}
    </UIButton>
  );
}

export function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="cartlane-ui-toggle">
      <UISwitch checked={checked} onCheckedChange={onChange} />
      <div>
        {label ? <div className="cartlane-ui-toggle__label cartlane-type-button">{label}</div> : null}
        {description ? <div className="cartlane-ui-toggle__description cartlane-type-meta-sm">{description}</div> : null}
      </div>
    </label>
  );
}

function createFieldIdentifier(prefix, reactId) {
  return `${prefix}-${String(reactId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function Input({ label, labelAction, value, onChange, placeholder, type = 'text', description, prefix, suffix, id, name, ...props }) {
  const generatedId = useId();
  const fieldId = id || createFieldIdentifier('cartlane-input', generatedId);
  const fieldName = name || fieldId;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const describedBy = [props['aria-describedby'], descriptionId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="cartlane-ui-field">
      {label ? (
        <div className="cartlane-ui-field__label-row">
          <label htmlFor={fieldId} className="cartlane-ui-field__label cartlane-type-label">{label}</label>
          {labelAction ? <span className="cartlane-ui-field__action">{labelAction}</span> : null}
        </div>
      ) : null}
      <div className="cartlane-ui-input-group cartlane-focus-ring">
        {prefix ? <span className="cartlane-ui-input-group__affix is-prefix">{prefix}</span> : null}
        <input
          id={fieldId}
          name={fieldName}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="cartlane-ui-input-field cartlane-type-body"
          {...props}
          aria-describedby={describedBy}
        />
        {suffix ? <span className="cartlane-ui-input-group__affix is-suffix">{suffix}</span> : null}
      </div>
      {description ? <p id={descriptionId} className="cartlane-ui-field__description cartlane-type-meta-xs">{description}</p> : null}
    </div>
  );
}

export function Select({ className, label, labelAction, value, onChange, options, description, id, name, ...props }) {
  const generatedId = useId();
  const fieldId = id || createFieldIdentifier('cartlane-select', generatedId);
  const fieldName = name || fieldId;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const describedBy = [props['aria-describedby'], descriptionId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('cartlane-ui-field', className)}>
      {label ? (
        <div className="cartlane-ui-field__label-row">
          <label htmlFor={fieldId} className="cartlane-ui-field__label cartlane-type-label">{label}</label>
          {labelAction ? <span className="cartlane-ui-field__action">{labelAction}</span> : null}
        </div>
      ) : null}
      <div className="cartlane-ui-select-wrap cartlane-focus-ring">
        <select
          id={fieldId}
          name={fieldName}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="cartlane-ui-select-control cartlane-type-body"
          {...props}
          aria-describedby={describedBy}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={Boolean(option.disabled)}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="cartlane-ui-select-caret" aria-hidden="true">
          <ChevronDown width={16} height={16} />
        </span>
      </div>
      {description ? <p id={descriptionId} className="cartlane-ui-field__description cartlane-type-meta-xs">{description}</p> : null}
    </div>
  );
}

export function Alert({ type = 'info', children, className, icon, compact = false, onDismiss }) {
  const variants = {
    info: <Info width={16} height={16} aria-hidden="true" />,
    success: <CheckCircle2 width={16} height={16} aria-hidden="true" />,
    warning: <CircleAlert width={16} height={16} aria-hidden="true" />,
    error: <CircleX width={16} height={16} aria-hidden="true" />,
  };
  const selectedType = variants[type] ? type : 'info';
  const selectedIcon = icon || variants[selectedType];

  return (
    <div className={cn('cartlane-ui-alert cartlane-type-body', `is-${selectedType}`, compact && 'is-compact', className)}>
      <span className="cartlane-ui-alert__icon" aria-hidden="true">{selectedIcon}</span>
      <div className="cartlane-ui-alert__content">{children}</div>
      {onDismiss ? (
        <button
          type="button"
          className="cartlane-ui-alert__dismiss cartlane-focus-ring"
          aria-label={__('Dismiss alert', 'cartlane')}
          onClick={onDismiss}
        >
          <X width={14} height={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export const TOAST_AUTO_DISMISS_MS = 4200;

const TOAST_PLACEMENTS = {
  'top-right': 'cartlane-toast-stack--top-right',
  'bottom-right': 'cartlane-toast-stack--bottom-right',
};

export function ToastStack({ toasts = [], placement = 'top-right', className }) {
  const visibleToasts = toasts.filter((toast) => Boolean(toast?.message));

  if (!visibleToasts.length) return null;

  const placementClassName = TOAST_PLACEMENTS[placement] || TOAST_PLACEMENTS['top-right'];
  const theme = getAdminDialogTheme();
  const stack = (
    <div
      className={cn('cartlane-admin-theme cartlane-ac-token-scope cartlane-toast-stack', placementClassName, className)}
      data-cartlane-preset={theme.colorPreset}
      data-cartlane-font-preset={theme.fontPreset}
      aria-live="polite"
      aria-atomic="false"
      aria-relevant="additions text"
    >
      {visibleToasts.map((toast) => (
        <div
          key={toast.id || `${toast.type || 'info'}-${toast.message}`}
          className="cartlane-toast-stack__item"
          role={toast.type === 'error' ? 'alert' : 'status'}
        >
          <Alert
            type={toast.type || 'info'}
            compact={toast.compact !== false}
            className={cn('cartlane-toast', toast.className)}
            onDismiss={toast.onDismiss}
          >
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
