import React, { useEffect, useState } from 'react';
import { __, sprintf } from '../../lib/i18n.js';
import { useCartLaneExtensionData } from './useCartLaneExtensionData.js';

function TrustIcon({ icon }) {
  const common = {
    width: 14,
    height: 14,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    focusable: 'false',
  };

  if (icon === 'shield') {
    return <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
  }
  if (icon === 'star') {
    return <svg {...common}><polygon points="12 2 15.1 8.3 22 9.3 17 14.2 18.2 21 12 17.8 5.8 21 7 14.2 2 9.3 8.9 8.3 12 2" /></svg>;
  }
  if (icon === 'return') {
    return <svg {...common}><polyline points="9 14 4 9 9 4" /><path d="M20 20v-1a7 7 0 0 0-7-7H4" /></svg>;
  }
  return (
    <svg {...common}>
      <rect x="4" y="11" width="16" height="10" rx="2" ry="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function TrustSignals({ items = [], i18n = {} }) {
  if (!items.length) return null;

  return (
    <section
      className="cartlane-block-checkout__section"
      aria-label={i18n.trustSignalsLabel || __('CartLane trust signals', 'cartlane')}
    >
      <ul className="cartlane-block-checkout__trust-list">
        {items.map((item) => (
          <li key={item.key || item.text} className="cartlane-block-checkout__trust-item cartlane-trust-badge">
            <span className="cartlane-block-checkout__trust-icon cartlane-trust-badge__icon" aria-hidden="true">
              <TrustIcon icon={item.icon} />
            </span>
            <span className="cartlane-trust-badge__text">{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function formatCountdown(remaining) {
  const safeRemaining = Math.max(0, Number(remaining) || 0);
  const mins = String(Math.floor(safeRemaining / 60)).padStart(2, '0');
  const secs = String(safeRemaining % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function Countdown({ countdown, clock }) {
  if (!countdown?.enabled) return null;

  if (clock?.expired) {
    return <p className="cartlane-block-checkout__notice is-expired">{__('Checkout timer expired.', 'cartlane')}</p>;
  }

  return (
    <p className="cartlane-block-checkout__notice">
      {countdown.label}{' '}
      <strong className="cartlane-block-checkout__countdown-time" aria-live="polite">
        {formatCountdown(clock?.remaining)}
      </strong>
    </p>
  );
}
function StockScarcity({ rows = [], i18n = {} }) {
  if (!rows.length) return null;

  const stockTemplate = i18n.stockRemaining || __('Only %d left in stock.', 'cartlane');

  return (
    <section
      className="cartlane-block-checkout__section"
      aria-label={i18n.stockNoticesLabel || __('Low stock notices', 'cartlane')}
    >
      {rows.map((row) => (
        <p key={row.key || row.productName} className="cartlane-block-checkout__notice">
          <strong>{row.productName}</strong> - {sprintf(stockTemplate, row.stock)}
        </p>
      ))}
    </section>
  );
}

const DEFAULT_BUMP_DISPLAY_ORDER = ['headline', 'product_summary', 'timer', 'description', 'cta_button'];
const BUMP_TEMPLATES = new Set(['classic', 'minimal', 'highlight']);

function normalizeBumpDisplayOrder(value) {
  const incoming = Array.isArray(value) ? value : [];
  const ordered = incoming.filter((item, index) => (
    DEFAULT_BUMP_DISPLAY_ORDER.includes(item) && incoming.indexOf(item) === index
  ));
  return [...ordered, ...DEFAULT_BUMP_DISPLAY_ORDER.filter((item) => !ordered.includes(item))];
}

function useCountdownClock(timer) {
  const enabled = Boolean(timer?.enabled);
  const minutes = Math.max(1, Math.min(120, Number.parseInt(timer?.minutes, 10) || 10));
  const [remaining, setRemaining] = useState(() => (enabled ? minutes * 60 : 0));

  useEffect(() => {
    setRemaining(enabled ? minutes * 60 : 0);
    if (!enabled) return undefined;

    const interval = window.setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [enabled, minutes, timer?.mode]);

  return { enabled, remaining, expired: enabled && remaining <= 0 };
}

function BlockBumpTimer({ timer, remaining, expired }) {
  if (!timer?.enabled) return null;
  if (expired) {
    return <div className="cartlane-bump-expired-label">{__('Offer expired', 'cartlane')}</div>;
  }

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');
  return (
    <div className="cartlane-bump-timer" aria-live="polite">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2 2" />
        <path d="M9 2h6" />
      </svg>
      <span className="cartlane-bump-timer-label">{__('Offer ends in', 'cartlane')}</span>
      <span className="cartlane-bump-timer-value"><span>{mins}</span>:<span>{secs}</span></span>
    </div>
  );
}

function BlockOrderBump({ bump, isSelected, pending, onToggle, i18n, checkoutClock }) {
  const template = BUMP_TEMPLATES.has(String(bump.template || '')) ? String(bump.template) : 'classic';
  const displayOrder = normalizeBumpDisplayOrder(bump.displayOrder);
  const timer = bump.timer || { enabled: false, mode: 'off', minutes: 10, expiryBehavior: 'hide' };
  const usesCheckoutClock = Boolean(timer.enabled && timer.mode === 'global' && checkoutClock?.enabled);
  const localClock = useCountdownClock({ ...timer, enabled: Boolean(timer.enabled && !usesCheckoutClock) });
  const countdown = usesCheckoutClock ? checkoutClock : localClock;
  const expiredAndUnselected = countdown.expired && !isSelected;
  const hideExpired = expiredAndUnselected && timer.expiryBehavior === 'hide';
  const disableExpired = expiredAndUnselected && timer.expiryBehavior === 'disable';
  const disabled = pending || disableExpired;
  const productName = bump.productName || bump.title;
  const ariaTemplate = isSelected ? i18n.removeFromOrder : i18n.addToOrder;
  const ariaLabel = sprintf(ariaTemplate || __('Add %s to order', 'cartlane'), productName);

  if (hideExpired) return null;

  const content = {
    headline: (
      <div key="headline" className="cartlane-bump-headline">
        <button type="button" className="cartlane-block-bump__text-trigger" disabled={disabled} onClick={onToggle}>
          {bump.headline || bump.title}
        </button>
      </div>
    ),
    product_summary: (
      <div key="product_summary" className="cartlane-bump-product-info">
        <span className="cartlane-bump-product-name">{productName}</span>
        {bump.priceText ? <span className="cartlane-bump-product-price">{bump.priceText}</span> : null}
      </div>
    ),
    timer: (
      <BlockBumpTimer key="timer" timer={timer} remaining={countdown.remaining} expired={countdown.expired} />
    ),
    description: bump.description ? (
      <p key="description" className="cartlane-bump-description">{bump.description}</p>
    ) : null,
    cta_button: (
      <div key="cta_button" className="cartlane-bump-cta">
        <button type="button" className="cartlane-bump-cta-text cartlane-block-bump__cta-trigger" disabled={disabled} onClick={onToggle}>
          {bump.ctaText || __('Yes! Add to my order', 'cartlane')}
        </button>
      </div>
    ),
  };

  return (
    <article
      className={`cartlane-order-bump cartlane-bump-${template}${disableExpired ? ' is-expired-disabled' : ''}`}
      data-bump-id={bump.id}
      data-product-id={bump.productId}
      data-timer-mode={timer.mode || 'off'}
      data-timer-minutes={timer.minutes || 10}
      data-timer-expiry-behavior={timer.expiryBehavior || 'hide'}
    >
      {bump.badgeText ? <div className="cartlane-bump-badge">{bump.badgeText}</div> : null}
      <div className="cartlane-bump-inner">
        <label className="cartlane-bump-checkbox-label">
          <input
            type="checkbox"
            className="cartlane-bump-checkbox"
            checked={isSelected}
            disabled={disabled}
            onChange={onToggle}
            aria-label={ariaLabel}
          />
          <span className="cartlane-bump-checkmark" aria-hidden="true" />
        </label>
        {template !== 'minimal' && bump.imageUrl ? (
          <button type="button" className="cartlane-bump-image cartlane-block-bump__image-trigger" disabled={disabled} onClick={onToggle} aria-label={ariaLabel}>
            <img src={bump.imageUrl} alt={productName} width="80" height="80" loading="lazy" />
          </button>
        ) : null}
        <div className={`cartlane-bump-content${template === 'minimal' ? ' cartlane-bump-minimal-content' : ''}`}>
          {displayOrder.map((item) => content[item] || null)}
        </div>
      </div>
    </article>
  );
}

function OrderBumps({ bumps = [], extensionCartUpdate, i18n = {}, checkoutClock }) {
  const [pendingId, setPendingId] = useState(null);
  const [selected, setSelected] = useState(() => new Set());
  const [status, setStatus] = useState('');

  useEffect(() => {
    setSelected(new Set(bumps.filter((bump) => bump.selected).map((bump) => bump.id)));
  }, [bumps]);

  if (!bumps.length || typeof extensionCartUpdate !== 'function') return null;
  const mutate = async (bump) => {
    const isSelected = selected.has(bump.id);
    setPendingId(bump.id);
    setStatus('');

    try {
      await extensionCartUpdate({
        namespace: 'cartlane',
        data: {
          action: isSelected ? 'remove_bump' : 'add_bump',
          bump_id: bump.id,
        },
      });

      setSelected((current) => {
        const next = new Set(current);
        if (isSelected) next.delete(bump.id);
        else next.add(bump.id);
        return next;
      });
      setStatus(isSelected ? i18n.removed : i18n.added);
    } catch (error) {
      setStatus(error?.message || i18n.error || __('Could not update offer.', 'cartlane'));
    } finally {
      setPendingId(null);
    }
  };

  return (
    <section className="cartlane-block-checkout__section cartlane-block-checkout__bumps" aria-label={i18n.checkoutOffersLabel || __('Checkout offers', 'cartlane')}>
      {bumps.map((bump) => (
        <BlockOrderBump
          key={bump.id}
          bump={bump}
          isSelected={selected.has(bump.id)}
          pending={pendingId !== null}
          onToggle={() => mutate(bump)}
          i18n={i18n}
          checkoutClock={checkoutClock}
        />
      ))}
      <p role="status" aria-live="polite" className="cartlane-block-checkout__status">{status}</p>
    </section>
  );
}
function CheckoutAddons({ addons = [], extensionCartUpdate, i18n = {} }) {
  const [pendingId, setPendingId] = useState(null);
  const [selected, setSelected] = useState(() => new Set());
  const [status, setStatus] = useState('');

  useEffect(() => {
    setSelected(new Set(addons.filter((addon) => addon.selected).map((addon) => addon.campaignId)));
  }, [addons]);

  if (!addons.length || typeof extensionCartUpdate !== 'function') return null;

  const mutate = async (addon) => {
    const isSelected = selected.has(addon.campaignId);
    setPendingId(addon.campaignId);
    setStatus('');

    try {
      await extensionCartUpdate({
        namespace: 'cartlane',
        data: {
          action: isSelected ? 'remove_checkout_addon' : 'add_checkout_addon',
          campaign_id: addon.campaignId,
          product_id: addon.productId,
        },
      });
      setSelected((current) => {
        const next = new Set(current);
        if (isSelected) next.delete(addon.campaignId);
        else next.add(addon.campaignId);
        return next;
      });
      setStatus(isSelected ? i18n.removed : i18n.added);
    } catch (error) {
      setStatus(error?.message || i18n.error || __('Could not update add-on.', 'cartlane'));
    } finally {
      setPendingId(null);
    }
  };

  return (
    <section
      className="cartlane-block-checkout__section"
      aria-label={i18n.checkoutAddonsLabel || __('Checkout add-ons', 'cartlane')}
    >
      {addons.map((addon) => {
        const isSelected = selected.has(addon.campaignId);
        const productName = addon.productName || addon.title;
        const labelTemplate = isSelected ? i18n.removeFromOrder : i18n.addToOrder;

        return (
          <article key={`${addon.campaignId}:${addon.productId}`} className="cartlane-block-checkout__offer">
            <div className="cartlane-block-checkout__offer-copy">
              <h3>{addon.title}</h3>
              <p>{productName}</p>
              {addon.priceText ? <p className="cartlane-block-checkout__price">{addon.priceText}</p> : null}
            </div>
            <button
              type="button"
              className="cartlane-block-checkout__button"
              aria-busy={pendingId === addon.campaignId ? 'true' : 'false'}
              disabled={pendingId !== null}
              onClick={() => mutate(addon)}
            >
              {sprintf(labelTemplate || __('Add %s to order', 'cartlane'), productName)}
            </button>
          </article>
        );
      })}
      <p role="status" aria-live="polite" className="cartlane-block-checkout__status">
        {status}
      </p>
    </section>
  );
}

export function CartLaneCheckoutExtensions({ extensionCartUpdate, extensions }) {
  const data = useCartLaneExtensionData(extensions);
  const checkoutClock = useCountdownClock(data?.countdown);

  if (!data?.enabled) return null;
  return (
    <div className="cartlane-block-checkout">
      <div className="cartlane-block-checkout__inner">
        <TrustSignals items={data.trustBadges} i18n={data.i18n} />
        <Countdown countdown={data.countdown} clock={checkoutClock} />
        <StockScarcity rows={data.stockScarcity} i18n={data.i18n} />
        <OrderBumps
          bumps={data.bumps}
          extensionCartUpdate={extensionCartUpdate}
          i18n={data.i18n}
          checkoutClock={checkoutClock}
        />
        <CheckoutAddons
          addons={data.checkoutAddons}
          extensionCartUpdate={extensionCartUpdate}
          i18n={data.i18n}
        />
      </div>
    </div>
  );
}
