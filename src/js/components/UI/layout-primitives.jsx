import React from 'react';
import { cn } from '../../lib/utils.js';
import { CardHeader } from './card.jsx';

export function PageShell({ children, className, spacing = 'page' }) {
  return (
    <div
      className={cn(
        'cartlane-page-frame cartlane-ac-token-scope cartlane-ui-page-stack',
        `is-spacing-${spacing}`,
        className
      )}
    >
      {children}
    </div>
  );
}


export function PageIntro({ children, className }) {
  return <div className={cn('cartlane-ui-page-intro', className)}>{children}</div>;
}

export function PageHeader({ title, description, action, className }) {
  return (
    <header className={cn('cartlane-ui-page-header', className)}>
      <div className="cartlane-ui-page-header__copy">
        {title ? <h1 className="cartlane-ui-page-header__title cartlane-type-heading-lg">{title}</h1> : null}
        {description ? <p className="cartlane-ui-page-header__description cartlane-type-meta-md">{description}</p> : null}
      </div>
      {action ? <div className="cartlane-ui-page-header__action">{action}</div> : null}
    </header>
  );
}

export function SectionCard({
  action,
  children,
  className,
  contentClassName,
  divider = true,
  headingLevel = 'h2',
  icon,
  meta,
  title,
  titleId,
  variant = 'default',
}) {
  return (
    <section className={cn('cartlane-ui-section-card', className)}>
      {title || icon || meta || action ? (
        <CardHeader
          action={action}
          divider={divider}
          headingLevel={headingLevel}
          icon={icon}
          meta={meta}
          title={title}
          titleId={titleId}
          variant={variant}
        />
      ) : null}
      <div className={cn('cartlane-ui-section-card__content', contentClassName)}>{children}</div>
    </section>
  );
}

export function ActionBar({ children, className }) {
  return <div className={cn('cartlane-ui-action-bar', className)}>{children}</div>;
}
