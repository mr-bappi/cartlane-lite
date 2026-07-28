import { ArrowRight } from 'lucide-react';
import { buttonVariants } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';

export function UpgradeLinkButton({ children, className = '', upgradeUrl, compact = false }) {
  return (
    <a
      className={cn(
        buttonVariants({ variant: 'primary', size: compact ? 'md' : 'lg' }),
        'cartlane-upgrade-link-button',
        className
      )}
      href={upgradeUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" />
    </a>
  );
}

export function UpgradeSectionHeader({ eyebrow, title, description, id, compact = false }) {
  return (
    <header className={cn('cartlane-upgrade-section-header', compact && 'is-compact')}>
      {eyebrow && <p className="cartlane-upgrade-eyebrow">{eyebrow}</p>}
      <h2 className="cartlane-upgrade-section-title" id={id}>{title}</h2>
      {description && <p className="cartlane-upgrade-section-description">{description}</p>}
    </header>
  );
}
