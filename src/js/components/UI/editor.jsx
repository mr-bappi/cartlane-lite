import React from 'react';
import { cn } from '../../lib/utils.js';

export function EditorShell({ children, sidebar, preview, className, sidebarClassName, previewClassName }) {
  return (
    <div className={cn('cartlane-ui-editor-shell', className)}>
      <div className={cn('cartlane-ui-editor-shell__sidebar', sidebarClassName)}>
        {sidebar || children}
      </div>
      {preview ? (
        <div className={cn('cartlane-ui-editor-shell__preview', previewClassName)}>
          {preview}
        </div>
      ) : null}
    </div>
  );
}

export function PreviewCanvas({ children, title, action, className, contentClassName }) {
  return (
    <section className={cn('cartlane-ui-preview-canvas', className)}>
      {title || action ? (
        <div className="cartlane-ui-preview-canvas__header">
          {title ? <h2 className="cartlane-ui-preview-canvas__title cartlane-type-heading-sm">{title}</h2> : null}
          {action ? <div>{action}</div> : null}
        </div>
      ) : null}
      <div className={cn('cartlane-ui-preview-canvas__content', contentClassName)}>
        {children}
      </div>
    </section>
  );
}
