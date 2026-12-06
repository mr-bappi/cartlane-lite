import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { __ } from '../../lib/i18n.js';
import { Icon } from './Icon.jsx';

function initialsFor(value) {
  const parts = String(value || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);

  if (!parts.length) return 'CL';
  return parts.map((part) => part.charAt(0).toUpperCase()).join('');
}

function focusMenuItem(menuRef, index) {
  const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') || []);
  if (!items.length) return;
  const normalizedIndex = ((index % items.length) + items.length) % items.length;
  items[normalizedIndex]?.focus();
}

function MenuItemIcon({ name }) {
  return (
    <span className="cartlane-store-account__item-icon" aria-hidden="true">
      <Icon name={name} size={17} />
    </span>
  );
}

function MenuItemChevron() {
  return (
    <span className="cartlane-store-account__item-chevron" aria-hidden="true">
      <Icon name="chevron-right" size={13} />
    </span>
  );
}

export function StoreAccountMenu({ config = {} }) {
  const menuId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const currentUser = config.currentUser || {};
  const storeName = String(config.siteName || __('My store', 'cartlane')).trim();
  const displayName = String(currentUser.displayName || __('Store owner', 'cartlane')).trim();
  const email = String(currentUser.email || '').trim();
  const avatarUrl = String(currentUser.avatarUrl || '').trim();
  const initials = initialsFor(displayName || storeName);
  const isPro = Boolean(config.isPro);
  const hasProPlugin = Boolean(config.isProInstalled);
  const proLicenseUrl = String(config.proLicenseUrl || '').trim();
  const docsUrl = String(config.docsUrl || '').trim();
  const shopUrl = String(config.shopUrl || '').trim();
  const planLabel = isPro ? __('Pro', 'cartlane') : __('Free', 'cartlane');

  useEffect(() => {
    if (!open) return undefined;

    const close = ({ restoreFocus = false } = {}) => {
      setOpen(false);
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

  const handleTriggerKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    setOpen(true);
    window.requestAnimationFrame(() => focusMenuItem(menuRef, event.key === 'ArrowUp' ? -1 : 0));
  };

  const handleMenuKeyDown = (event) => {
    const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') || []);
    if (!items.length) return;

    const currentIndex = items.indexOf(document.activeElement);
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

  const closeMenu = () => setOpen(false);

  const avatar = (
    <span className="cartlane-store-account__avatar" aria-hidden="true">
      {avatarUrl && !avatarFailed ? (
        <img
          className="cartlane-store-account__avatar-image"
          src={avatarUrl}
          alt=""
          onError={() => setAvatarFailed(true)}
        />
      ) : (
        <span className="cartlane-store-account__avatar-fallback">{initials}</span>
      )}
    </span>
  );

  return (
    <div ref={rootRef} className={`cartlane-store-account${open ? ' is-open' : ''}`}>
      <button
        ref={triggerRef}
        type="button"
        className="cartlane-store-account__trigger cartlane-focus-ring"
        aria-label={__('Open store account menu', 'cartlane')}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
      >
        {avatar}
        <span className="cartlane-store-account__trigger-copy">
          <span className="cartlane-store-account__trigger-name">{storeName}</span>
          <span className="cartlane-store-account__trigger-plan">{planLabel}</span>
        </span>
        <span className="cartlane-store-account__chevron" aria-hidden="true">
          <Icon name="chevron-right" size={13} />
        </span>
      </button>

      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          className="cartlane-store-account__menu"
          role="menu"
          aria-label={__('Store account', 'cartlane')}
          onKeyDown={handleMenuKeyDown}
        >
          <div className="cartlane-store-account__identity">
            <div className="cartlane-store-account__identity-copy">
              <div className="cartlane-store-account__identity-user">{displayName}</div>
              {email ? <div className="cartlane-store-account__identity-email">{email}</div> : null}
            </div>
          </div>

          <div className="cartlane-store-account__separator" role="separator" />

          {shopUrl ? (
            <a
              href={shopUrl}
              role="menuitem"
              className="cartlane-store-account__item"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <MenuItemIcon name="cart" />
              <span className="cartlane-store-account__item-label">{__('Shop page', 'cartlane')}</span>
              <MenuItemChevron />
            </a>
          ) : null}

          <Link to="/settings" role="menuitem" className="cartlane-store-account__item" onClick={closeMenu}>
            <MenuItemIcon name="settings" />
            <span className="cartlane-store-account__item-label">{__('Store settings', 'cartlane')}</span>
            <MenuItemChevron />
          </Link>

          {hasProPlugin && proLicenseUrl ? (
            <a href={proLicenseUrl} role="menuitem" className="cartlane-store-account__item" onClick={closeMenu}>
              <MenuItemIcon name="lock" />
              <span className="cartlane-store-account__item-label">{__('License & plan', 'cartlane')}</span>
              <MenuItemChevron />
            </a>
          ) : (
            <Link to="/upgrade" role="menuitem" className="cartlane-store-account__item" onClick={closeMenu}>
              <MenuItemIcon name="lock" />
              <span className="cartlane-store-account__item-label">{__('License & plan', 'cartlane')}</span>
              <MenuItemChevron />
            </Link>
          )}

          <Link to="/integrations" role="menuitem" className="cartlane-store-account__item" onClick={closeMenu}>
            <MenuItemIcon name="bolt" />
            <span className="cartlane-store-account__item-label">{__('Integrations', 'cartlane')}</span>
            <MenuItemChevron />
          </Link>

          {docsUrl ? (
            <a
              href={docsUrl}
              role="menuitem"
              className="cartlane-store-account__item"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <MenuItemIcon name="support" />
              <span className="cartlane-store-account__item-label">{__('Help & documentation', 'cartlane')}</span>
              <MenuItemChevron />
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
