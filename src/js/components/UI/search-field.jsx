import { forwardRef, useId } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

function createFieldIdentifier(prefix, reactId) {
  return `${prefix}-${String(reactId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export const SearchField = forwardRef(function SearchField({
  id,
  name,
  label,
  ariaLabel,
  value,
  onChange,
  onClear,
  placeholder,
  className,
  controlClassName,
  inputClassName,
  size = 'md',
  showLabel = false,
  clearable = false,
  ...props
}, ref) {
  const generatedId = useId();
  const fieldId = id || createFieldIdentifier('cartlane-search', generatedId);
  const fieldName = name || fieldId;
  const searchValue = value ?? '';
  const hasValue = String(searchValue).length > 0;
  const accessibleLabel = ariaLabel || label || placeholder || __('Search', 'cartlane');

  return (
    <div className={cn('cartlane-search-field-wrap', className)}>
      {label && showLabel && (
        <label htmlFor={fieldId} className="cartlane-search-field__label cartlane-type-label">
          {label}
        </label>
      )}
      <div className={cn('cartlane-search-field', `cartlane-search-field--${size}`, controlClassName)}>
        <Search className="cartlane-search-field__icon" aria-hidden="true" />
        <input
          ref={ref}
          id={fieldId}
          name={fieldName}
          type="search"
          value={searchValue}
          onChange={(event) => onChange?.(event.target.value, event)}
          placeholder={placeholder}
          aria-label={accessibleLabel}
          className={cn('cartlane-search-field__input cartlane-type-body', inputClassName)}
          {...props}
        />
        {clearable && hasValue && (
          <button
            type="button"
            className="cartlane-search-field__clear"
            onClick={() => {
              onClear?.();
              onChange?.('', null);
            }}
            aria-label={__('Clear search', 'cartlane')}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
});
