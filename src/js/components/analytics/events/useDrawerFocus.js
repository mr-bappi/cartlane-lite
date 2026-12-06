import { useEffect, useRef } from 'react';

const FOCUSABLE_DRAWER_SELECTOR = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const DRAWER_OPEN_CLASS = 'has-analytics-event-drawer';

export function useEventDrawerFocus({ open, drawerRef, eventId, previousEventIdRef, onClose }) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return undefined;

    const drawerNode = drawerRef.current;
    const shellNode = drawerNode?.closest('.cartlane-admin-shell');
    const previouslyFocused = document.activeElement;
    shellNode?.classList.add(DRAWER_OPEN_CLASS);

    const focusHandle = window.requestAnimationFrame(() => {
      focusWithoutScroll(initialFocusElement(drawerNode));
    });
    const handleKeyDown = (keyboardEvent) => {
      handleDrawerKeyDown(keyboardEvent, drawerNode, onCloseRef.current);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusHandle);
      document.removeEventListener('keydown', handleKeyDown);
      shellNode?.classList.remove(DRAWER_OPEN_CLASS);
      restoreFocus(previouslyFocused);
    };
  }, [drawerRef, open]);

  useEffect(() => {
    const currentEventId = Number(eventId || 0);
    if (!open || !currentEventId) {
      previousEventIdRef.current = null;
      return undefined;
    }

    const previousEventId = previousEventIdRef.current;
    previousEventIdRef.current = currentEventId;
    if (!previousEventId || previousEventId === currentEventId) return undefined;

    const focusHandle = window.requestAnimationFrame(() => {
      focusWithoutScroll(initialFocusElement(drawerRef.current));
    });
    return () => window.cancelAnimationFrame(focusHandle);
  }, [drawerRef, eventId, open, previousEventIdRef]);
}

function focusWithoutScroll(element) {
  if (!element || typeof element.focus !== 'function') return;

  try {
    element.focus({ preventScroll: true });
  } catch {
    element.focus();
  }
}

function initialFocusElement(drawerNode) {
  return drawerNode?.querySelector('[data-drawer-initial-focus]')
    || drawerNode;
}

function firstFocusableElement(drawerNode) {
  return drawerNode?.querySelector(FOCUSABLE_DRAWER_SELECTOR);
}

function focusableDrawerElements(drawerNode) {
  return Array.from(drawerNode?.querySelectorAll(FOCUSABLE_DRAWER_SELECTOR) || []);
}

function handleDrawerKeyDown(keyboardEvent, drawerNode, onClose) {
  if (keyboardEvent.key === 'Escape') {
    keyboardEvent.preventDefault();
    onClose?.();
    return;
  }

  if (keyboardEvent.key === 'Tab') {
    trapDrawerFocus(keyboardEvent, drawerNode);
  }
}

function trapDrawerFocus(keyboardEvent, drawerNode) {
  const focusable = focusableDrawerElements(drawerNode);
  const initial = initialFocusElement(drawerNode);
  const active = document.activeElement;

  if (!focusable.length) {
    keyboardEvent.preventDefault();
    focusWithoutScroll(initial);
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (!drawerNode?.contains(active) || active === initial) {
    keyboardEvent.preventDefault();
    focusWithoutScroll(keyboardEvent.shiftKey ? last : first);
    return;
  }

  const nextElement = keyboardEvent.shiftKey ? last : first;
  const edgeElement = keyboardEvent.shiftKey ? first : last;
  if (active !== edgeElement) return;

  keyboardEvent.preventDefault();
  focusWithoutScroll(nextElement);
}

function restoreFocus(element) {
  if (element?.isConnected && typeof element.focus === 'function') {
    focusWithoutScroll(element);
  }
}
