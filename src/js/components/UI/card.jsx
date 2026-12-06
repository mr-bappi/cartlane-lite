import React from 'react';
import { cn } from '../../lib/utils.js';

export function UICard({ className, children, as: Component = 'div', ...props }) {
  return <Component className={cn('cartlane-ui-card', className)} {...props}>{children}</Component>;
}

export function CardHeader({
  action,
  className,
  divider = true,
  headingLevel = 'h2',
  icon,
  meta,
  title,
  titleAccessory,
  titleId,
  variant = 'default',
}) {
  const Heading = headingLevel;
  const hasSideContent = Boolean(meta || action);

  return (
    <header
      className={cn(
        'cartlane-ui-card-header',
        `is-${variant}`,
        !divider && 'has-no-divider',
        className
      )}
    >
      <div className="cartlane-ui-card-header__identity">
        {icon ? <span className="cartlane-ui-card-header__icon" aria-hidden="true">{icon}</span> : null}
        <div className="cartlane-ui-card-header__copy">
          {title ? (
            <div className="cartlane-ui-card-header__title-row">
              <Heading id={titleId} className="cartlane-ui-card-header__title cartlane-type-heading-sm">{title}</Heading>
              {titleAccessory ? <span className="cartlane-ui-card-header__title-accessory">{titleAccessory}</span> : null}
            </div>
          ) : null}
        </div>
      </div>
      {hasSideContent ? (
        <div className="cartlane-ui-card-header__side">
          {meta ? <div className="cartlane-ui-card-header__meta cartlane-type-meta-xs">{meta}</div> : null}
          {action ? <div className="cartlane-ui-card-header__action">{action}</div> : null}
        </div>
      ) : null}
    </header>
  );
}

export function UICardHeader({ className, children }) {
  return <div className={cn('cartlane-ui-card__header', className)}>{children}</div>;
}

export function UICardTitle({ className, children }) {
  return <h3 className={cn('cartlane-ui-card__title cartlane-type-heading-sm', className)}>{children}</h3>;
}

export function UICardContent({ className, children }) {
  return <div className={cn('cartlane-ui-card__content', className)}>{children}</div>;
}


export function MetricGrid({ as: Component = 'section', className, children, ...props }) {
  return <Component className={cn('cartlane-ui-metric-grid', className)} {...props}>{children}</Component>;
}

export function MetricCard({
  as: Component = 'article',
  bodyClassName,
  children,
  className,
  density = 'default',
  footer,
  footerClassName,
  footerDivider = false,
  header,
  headerClassName,
  ...props
}) {
  return (
    <Component className={cn('cartlane-ui-card cartlane-ui-metric-card', `is-${density}`, className)} {...props}>
      {header ? <div className={cn('cartlane-ui-metric-card__header', headerClassName)}>{header}</div> : null}
      <div className={cn('cartlane-ui-metric-card__body', bodyClassName)}>{children}</div>
      {footer ? (
        <div
          className={cn(
            'cartlane-ui-metric-card__footer',
            footerDivider && 'has-divider',
            footerClassName
          )}
        >
          {footer}
        </div>
      ) : null}
    </Component>
  );
}
