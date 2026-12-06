import React, {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils.js';

const VIEWPORT_GAP = 12;
const TOOLTIP_GAP = 10;
const ARROW_GAP = 12;
const PLACEMENTS = new Set(['top', 'bottom', 'right', 'left']);

function composeEventHandlers(theirHandler, ourHandler) {
  return (event) => {
    if (typeof theirHandler === 'function') {
      theirHandler(event);
    }

    if (!event.defaultPrevented) {
      ourHandler(event);
    }
  };
}

function getViewportSize() {
  if (typeof window === 'undefined') {
    return { width: 1024, height: 768 };
  }

  return {
    width: window.innerWidth || document.documentElement.clientWidth || 1024,
    height: window.innerHeight || document.documentElement.clientHeight || 768,
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function Tooltip({ label, children, className, contentClassName, placement = 'top', portal = false }) {
  const generatedId = useId();
  const tooltipId = `cartlane-tooltip-${String(generatedId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const triggerRef = useRef(null);
  const contentRef = useRef(null);
  const frameRef = useRef(0);
  const preferredPlacement = PLACEMENTS.has(placement) ? placement : 'top';
  const [isOpen, setIsOpen] = useState(false);
  const [isPositioned, setIsPositioned] = useState(false);
  const [portalRoot, setPortalRoot] = useState(null);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const content = contentRef.current;

    if (!trigger || !content || typeof window === 'undefined') {
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const viewport = getViewportSize();
    const contentWidth = Math.min(contentRect.width || 280, viewport.width - VIEWPORT_GAP * 2);
    const contentHeight = contentRect.height || 44;
    const triggerCenterX = triggerRect.left + triggerRect.width / 2;
    const triggerCenterY = triggerRect.top + triggerRect.height / 2;

    let actualPlacement = preferredPlacement;
    let top = triggerRect.top - contentHeight - TOOLTIP_GAP;
    let left = triggerCenterX - contentWidth / 2;
    let arrowLeft = triggerCenterX - left;
    let arrowTop = triggerCenterY - top;

    if (preferredPlacement === 'right' || preferredPlacement === 'left') {
      const rightLeft = triggerRect.right + TOOLTIP_GAP;
      const leftLeft = triggerRect.left - contentWidth - TOOLTIP_GAP;
      const canFitRight = rightLeft + contentWidth <= viewport.width - VIEWPORT_GAP;
      const canFitLeft = leftLeft >= VIEWPORT_GAP;

      if (preferredPlacement === 'right' && canFitRight) {
        left = rightLeft;
      } else if (preferredPlacement === 'left' && canFitLeft) {
        left = leftLeft;
      } else if (canFitRight) {
        actualPlacement = 'right';
        left = rightLeft;
      } else if (canFitLeft) {
        actualPlacement = 'left';
        left = leftLeft;
      } else {
        actualPlacement = preferredPlacement === 'right' ? 'right' : 'left';
        left = clamp(preferredPlacement === 'right' ? rightLeft : leftLeft, VIEWPORT_GAP, Math.max(VIEWPORT_GAP, viewport.width - contentWidth - VIEWPORT_GAP));
      }

      top = clamp(triggerCenterY - contentHeight / 2, VIEWPORT_GAP, Math.max(VIEWPORT_GAP, viewport.height - contentHeight - VIEWPORT_GAP));
      arrowLeft = actualPlacement === 'right' ? 0 : contentWidth;
      arrowTop = clamp(triggerCenterY - top, ARROW_GAP, contentHeight - ARROW_GAP);
    } else {
      const bottomTop = triggerRect.bottom + TOOLTIP_GAP;

      if (preferredPlacement === 'bottom') {
        if (bottomTop + contentHeight <= viewport.height - VIEWPORT_GAP) {
          actualPlacement = 'bottom';
          top = bottomTop;
        } else {
          actualPlacement = 'top';
          top = Math.max(VIEWPORT_GAP, top);
        }
      } else if (top < VIEWPORT_GAP) {
        if (bottomTop + contentHeight <= viewport.height - VIEWPORT_GAP) {
          actualPlacement = 'bottom';
          top = bottomTop;
        } else {
          top = VIEWPORT_GAP;
        }
      }

      const maxLeft = viewport.width - contentWidth - VIEWPORT_GAP;
      left = clamp(triggerCenterX - contentWidth / 2, VIEWPORT_GAP, Math.max(VIEWPORT_GAP, maxLeft));
      arrowLeft = clamp(triggerCenterX - left, ARROW_GAP, contentWidth - ARROW_GAP);
      arrowTop = 0;
    }

    content.style.setProperty('--cartlane-tooltip-top', `${Math.round(top)}px`);
    content.style.setProperty('--cartlane-tooltip-left', `${Math.round(left)}px`);
    content.style.setProperty('--cartlane-tooltip-arrow-left', `${Math.round(arrowLeft)}px`);
    content.style.setProperty('--cartlane-tooltip-arrow-top', `${Math.round(arrowTop)}px`);
    content.setAttribute('data-placement', actualPlacement);
    setIsPositioned(true);
  }, [preferredPlacement]);

  const schedulePositionUpdate = useCallback(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = window.requestAnimationFrame(updatePosition);
  }, [updatePosition]);

  const showTooltip = useCallback(() => {
    setIsOpen(true);
    setIsPositioned(false);
    schedulePositionUpdate();
  }, [schedulePositionUpdate]);

  const hideTooltip = useCallback(() => {
    setIsOpen(false);
    setIsPositioned(false);

    if (typeof window !== 'undefined' && frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    schedulePositionUpdate();

    const handleWindowChange = () => {
      schedulePositionUpdate();
    };

    window.addEventListener('resize', handleWindowChange);
    window.addEventListener('scroll', handleWindowChange, true);

    return () => {
      window.removeEventListener('resize', handleWindowChange);
      window.removeEventListener('scroll', handleWindowChange, true);
    };
  }, [isOpen, schedulePositionUpdate]);

  useEffect(() => () => {
    if (typeof window !== 'undefined' && frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
    }
  }, []);

  useEffect(() => {
    if (portal && typeof document !== 'undefined') {
      setPortalRoot(triggerRef.current?.closest('.cartlane-admin-theme') || document.body);
    }
  }, [portal]);

  const child = isValidElement(children)
    ? cloneElement(children, {
      'aria-describedby': [children.props['aria-describedby'], tooltipId].filter(Boolean).join(' ') || undefined,
      onBlur: composeEventHandlers(children.props.onBlur, (event) => {
        if (!triggerRef.current?.contains(event.relatedTarget)) {
          hideTooltip();
        }
      }),
      onFocus: composeEventHandlers(children.props.onFocus, showTooltip),
      onKeyDown: composeEventHandlers(children.props.onKeyDown, (event) => {
        if (event.key === 'Escape') {
          hideTooltip();
        }
      }),
      onMouseEnter: composeEventHandlers(children.props.onMouseEnter, showTooltip),
      onMouseLeave: composeEventHandlers(children.props.onMouseLeave, hideTooltip),
      onPointerEnter: composeEventHandlers(children.props.onPointerEnter, showTooltip),
      onPointerLeave: composeEventHandlers(children.props.onPointerLeave, hideTooltip),
    })
    : children;

  const content = (
    <span
      ref={contentRef}
      id={tooltipId}
      role="tooltip"
      className={cn('cartlane-tooltip__content', isOpen && 'is-open', isPositioned && 'is-positioned', contentClassName)}
    >
      {label}
    </span>
  );

  return (
    <span
      ref={triggerRef}
      className={cn('cartlane-tooltip', isOpen && 'is-open', isPositioned && 'is-positioned', className)}
      onBlur={(event) => {
        if (!triggerRef.current?.contains(event.relatedTarget)) {
          hideTooltip();
        }
      }}
      onFocus={showTooltip}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          hideTooltip();
        }
      }}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onPointerEnter={showTooltip}
      onPointerLeave={hideTooltip}
    >
      {child}
      {portal && portalRoot ? createPortal(content, portalRoot) : content}
    </span>
  );
}
