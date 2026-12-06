import { useEffect, useRef } from 'react';
import { Button, Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { FUNNEL_CREATE_TYPES } from './config.js';

const FUNNEL_CREATE_ICONS = {
  store_revenue: 'revenue',
  product_sales: 'funnel',
  custom: 'document',
};

function focusMenuItem(menuRef, index) {
  const items = menuRef.current?.querySelectorAll('[role="menuitem"]') || [];
  const target = items[index];
  if (typeof target?.focus === 'function') target.focus();
}

export function FunnelCreateMenu({ open, onOpenChange, onSelect, pending = false }) {
  const rootRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    focusMenuItem(menuRef, 0);

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) onOpenChange(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open, onOpenChange]);
  const closeAndRestoreFocus = () => {
    rootRef.current?.querySelector('.cartlane-funnels-create-trigger')?.focus();
    onOpenChange(false);
  };

  const handleMenuKeyDown = (event) => {
    const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') || []);
    const currentIndex = items.indexOf(document.activeElement);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % items.length;
    else if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + items.length) % items.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    else if (event.key === 'Escape') {
      event.preventDefault();
      closeAndRestoreFocus();
      return;
    } else return;

    event.preventDefault();
    items[nextIndex]?.focus();
  };
  const handleSelect = (funnelType) => {
    onOpenChange(false);
    onSelect(funnelType);
  };

  return (
    <div ref={rootRef} className="cartlane-funnels-create-menu">
      <Button
        className="cartlane-funnels-primary-action cartlane-funnels-create-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
        disabled={pending}
        loading={pending}
      >
        <Icon name="funnel" size={16} />
        {__('New funnel', 'cartlane')}
      </Button>

      {open ? (
        <div
          ref={menuRef}
          className="cartlane-funnels-create-popover"
          role="menu"
          aria-label={__('Choose a funnel', 'cartlane')}
          onKeyDown={handleMenuKeyDown}
        >
          <div className="cartlane-funnels-create-popover__header">
            <strong>{__('Choose a funnel', 'cartlane')}</strong>
          </div>
          <div className="cartlane-funnel-create-types">
            {FUNNEL_CREATE_TYPES.map((type) => (
              <button
                key={type.value}
                type="button"
                role="menuitem"
                className="cartlane-funnel-create-type"
                onClick={() => handleSelect(type.value)}
                disabled={pending}
              >
                <span className="cartlane-funnel-create-type__icon" data-testid="funnel-create-icon" aria-hidden="true">
                  <Icon name={FUNNEL_CREATE_ICONS[type.value]} size={17} />
                </span>
                <span className="cartlane-funnel-create-type__content">
                  <span className="cartlane-funnel-create-type__title">
                    <strong>{type.label}</strong>
                    {type.recommended ? <span>{__('Recommended', 'cartlane')}</span> : null}
                  </span>
                  <span className="cartlane-funnel-create-type__path" aria-hidden="true">
                    {type.steps.map((step) => (
                      <span key={step} className="cartlane-funnel-create-type__path-step">{step}</span>
                    ))}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
