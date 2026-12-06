import React, { cloneElement, isValidElement, useId } from 'react';
import { cn } from '../../lib/utils.js';

function normalizeId(prefix, reactId) {
  return `${prefix}-${String(reactId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function FormSection({ title, description, action, children, className, contentClassName }) {
  return (
    <section className={cn('cartlane-ui-form-section', className)}>
      {title || description || action ? (
        <div className="cartlane-ui-form-section__header">
          <div className="cartlane-ui-form-section__copy">
            {title ? <h2 className="cartlane-ui-form-section__title cartlane-type-heading-sm">{title}</h2> : null}
            {description ? <p className="cartlane-ui-form-section__description cartlane-type-meta-md">{description}</p> : null}
          </div>
          {action ? <div className="cartlane-ui-form-section__action">{action}</div> : null}
        </div>
      ) : null}
      <div className={cn('cartlane-ui-form-section__content', contentClassName)}>{children}</div>
    </section>
  );
}

export function FormField({ label, description, error, children, id, className }) {
  const generatedId = useId();
  const fieldId = id || normalizeId('cartlane-field', generatedId);
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;
  const control = isValidElement(children)
    ? cloneElement(children, {
      id: children.props.id || fieldId,
      'aria-describedby': [children.props['aria-describedby'], describedBy].filter(Boolean).join(' ') || undefined,
      'aria-invalid': error ? true : children.props['aria-invalid'],
    })
    : children;

  return (
    <div className={cn('cartlane-ui-form-field', className)}>
      {label ? <label htmlFor={fieldId} className="cartlane-ui-form-field__label cartlane-type-label">{label}</label> : null}
      {control}
      {description ? <p id={descriptionId} className="cartlane-ui-form-field__description cartlane-type-meta-xs">{description}</p> : null}
      {error ? <p id={errorId} className="cartlane-ui-form-field__error cartlane-type-meta-xs">{error}</p> : null}
    </div>
  );
}

export function FilterBar({ children, action, className, ...props }) {
  return (
    <div className={cn('cartlane-ui-filter-bar', className)} {...props}>
      <div className="cartlane-ui-filter-bar__content">{children}</div>
      {action ? <div className="cartlane-ui-filter-bar__action">{action}</div> : null}
    </div>
  );
}
