import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonVariants } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';

export function UpgradeLinkButton({ children, className = '', action, compact = false }) {
  const accessibleLabel = action?.ariaLabel && action.ariaLabel !== children ? action.ariaLabel : undefined;
  const sharedProps = {
    className: cn(
      buttonVariants({ variant: 'primary', size: compact ? 'md' : 'lg' }),
      'cartlane-upgrade-link-button',
      className
    ),
    'aria-label': accessibleLabel,
    title: accessibleLabel,
  };
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" />
    </>
  );

  if (action?.to) {
    return <Link {...sharedProps} to={action.to}>{content}</Link>;
  }

  const openInNewTab = action?.openInNewTab !== false;

  return (
    <a
      {...sharedProps}
      href={action?.href || '#'}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      target={openInNewTab ? '_blank' : undefined}
    >
      {content}
    </a>
  );
}

export function UpgradeSectionHeader({ eyebrow, title, description, id, compact = false }) {
  return (
    <div className={cn('cartlane-upgrade-section-header', compact && 'is-compact')}>
      <p className="cartlane-upgrade-eyebrow">{eyebrow}</p>
      <h2 className="cartlane-upgrade-section-title" id={id}>{title}</h2>
      {description ? <p className="cartlane-upgrade-section-description">{description}</p> : null}
    </div>
  );
}
