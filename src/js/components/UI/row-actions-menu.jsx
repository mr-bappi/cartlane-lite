import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { Spinner } from './LoadingSpinner.jsx';

function focusMenuItem(menuRef, index) {
  const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]:not(:disabled)') || []);
  if (!items.length) return;
  const normalizedIndex = ((index % items.length) + items.length) % items.length;
  items[normalizedIndex]?.focus();
}

export function RowActionsMenu({
  ariaLabel,
  menuLabel,
  items = [],
  boundarySelector = '',
  disabled = false,
  className,
}) {
  const menuId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);

  useLayoutEffect(() => {
    if (!open) return undefined;

    const root = rootRef.current;
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!root || !trigger || !menu) return undefined;

    const boundary = boundarySelector ? root.closest(boundarySelector) : null;
    const triggerRect = trigger.getBoundingClientRect();
    const boundaryRect = boundary?.getBoundingClientRect() || {
      top: 8,
      bottom: window.innerHeight - 8,
    };
    const gap = 6;
    const menuHeight = menu.offsetHeight;
    const spaceBelow = boundaryRect.bottom - triggerRect.bottom;
    const spaceAbove = triggerRect.top - boundaryRect.top;

    setOpenUpward(spaceBelow < menuHeight + gap && spaceAbove > spaceBelow);
    return undefined;
  }, [boundarySelector, open, items.length]);

  useEffect(() => {
    if (!open) return undefined;

    const close = ({ restoreFocus = false } = {}) => {
      setOpen(false);
      setOpenUpward(false);
      if (restoreFocus) {
        window.requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) close();
    };
    const handleFocusIn = (event) => {
      if (!rootRef.current?.contains(event.target)) close();
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close({ restoreFocus: true });
      }
    };
    const handleViewportChange = () => close();

    document.addEventListener('pointerdown', handlePointerDown, true);
    document.addEventListener('focusin', handleFocusIn, true);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, true);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('focusin', handleFocusIn, true);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange, true);
    };
  }, [open]);

  const closeAndRun = (callback) => {
    setOpen(false);
    setOpenUpward(false);
    callback?.();
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    setOpen(true);
    window.requestAnimationFrame(() => focusMenuItem(menuRef, event.key === 'ArrowUp' ? -1 : 0));
  };

  const handleMenuKeyDown = (event) => {
    const menuItems = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]:not(:disabled)') || []);
    if (!menuItems.length) return;

    const currentIndex = menuItems.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusMenuItem(menuRef, currentIndex + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusMenuItem(menuRef, currentIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusMenuItem(menuRef, 0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusMenuItem(menuRef, -1);
    }
  };

  return (
    <div
      ref={rootRef}
      className={cn('cartlane-row-actions', open && 'is-open', openUpward && 'is-upward', className)}
    >
      <button
        ref={triggerRef}
        type="button"
        className="cartlane-row-actions__trigger cartlane-focus-ring"
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
      >
        <MoreHorizontal aria-hidden="true" />
      </button>

      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          className="cartlane-row-actions__menu"
          role="menu"
          aria-label={menuLabel || ariaLabel}
          onKeyDown={handleMenuKeyDown}
        >
          {items.filter(Boolean).map((item) => (
            <Fragment key={item.id}>
              {item.separatorBefore ? <div className="cartlane-row-actions__separator" role="separator" /> : null}
              <button
                type="button"
                role="menuitem"
                className={cn(
                  'cartlane-row-actions__item',
                  item.tone === 'danger' && 'is-danger',
                  item.tone === 'primary' && 'is-primary'
                )}
                disabled={disabled || item.disabled || item.loading}
                onClick={() => closeAndRun(item.onSelect)}
              >
                <span className="cartlane-row-actions__icon" aria-hidden="true">
                  {item.loading ? <Spinner size={13} /> : item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            </Fragment>
          ))}
        </div>
      ) : null}
    </div>
  );
}
