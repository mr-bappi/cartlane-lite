import React, {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { cn } from '../../lib/utils.js';

const VIEWPORT_GAP = 12;
const TOOLTIP_GAP = 10;
const ARROW_GAP = 12;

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

export function Tooltip({ label, children, className, contentClassName }) {
  const generatedId = useId();
  const tooltipId = `cartlane-tooltip-${String(generatedId).replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const triggerRef = useRef(null);
  const contentRef = useRef(null);
  const frameRef = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isPositioned, setIsPositioned] = useState(false);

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
    const triggerCenter = triggerRect.left + triggerRect.width / 2;

    let placement = 'top';
    let top = triggerRect.top - contentHeight - TOOLTIP_GAP;

    if (top < VIEWPORT_GAP) {
      const bottomTop = triggerRect.bottom + TOOLTIP_GAP;

      if (bottomTop + contentHeight <= viewport.height - VIEWPORT_GAP) {
        placement = 'bottom';
        top = bottomTop;
      } else {
        top = VIEWPORT_GAP;
      }
    }

    const maxLeft = viewport.width - contentWidth - VIEWPORT_GAP;
    const left = clamp(triggerCenter - contentWidth / 2, VIEWPORT_GAP, Math.max(VIEWPORT_GAP, maxLeft));
    const arrowLeft = clamp(triggerCenter - left, ARROW_GAP, contentWidth - ARROW_GAP);

    content.style.setProperty('--cartlane-tooltip-top', `${Math.round(top)}px`);
    content.style.setProperty('--cartlane-tooltip-left', `${Math.round(left)}px`);
    content.style.setProperty('--cartlane-tooltip-arrow-left', `${Math.round(arrowLeft)}px`);
    content.setAttribute('data-placement', placement);
    setIsPositioned(true);
  }, []);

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

  const child = isValidElement(children)
    ? cloneElement(children, {
      'aria-describedby': [children.props['aria-describedby'], tooltipId].filter(Boolean).join(' ') || undefined,
    })
    : children;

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
    >
      {child}
      <span
        ref={contentRef}
        id={tooltipId}
        role="tooltip"
        className={cn('cartlane-tooltip__content', contentClassName)}
      >
        {label}
      </span>
    </span>
  );
}
