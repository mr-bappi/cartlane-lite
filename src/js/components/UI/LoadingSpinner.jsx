import React from 'react';
import { __ } from "../../lib/i18n.js";
import { cn } from '../../lib/utils.js';

export function Spinner({ size = 20 }) {
  let sizeClass = 'h-5 w-5 border-2';
  if (size <= 12) {
    sizeClass = 'h-3 w-3 border-[2px]';
  } else if (size <= 16) {
    sizeClass = 'h-4 w-4 border-[2px]';
  }

  return <div className={cn('cartlane-spinner animate-spin rounded-full', sizeClass)} />;
}

export function LoadingSpinner() {
  return (
    <div className="flex h-[300px] items-center justify-center gap-3 text-[color:var(--cartlane-color-text-muted)]">
      <Spinner />
      <span>{__("Loading...", "cartlane")}</span>
    </div>);

}

export default LoadingSpinner;
