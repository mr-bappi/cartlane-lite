import React from 'react';
import { cn } from '../../lib/utils.js';

export function EmptyState({ icon, title, description, action, className }) {
  return (
    <div className={cn('cartlane-ui-empty-state', className)}>
      {icon ? <div className="cartlane-ui-empty-state__icon">{icon}</div> : null}
      {title ? <h3 className="cartlane-ui-empty-state__title cartlane-type-heading-sm">{title}</h3> : null}
      {description ? <p className="cartlane-ui-empty-state__description cartlane-type-body">{description}</p> : null}
      {action ? <div className="cartlane-ui-empty-state__action">{action}</div> : null}
    </div>
  );
}
