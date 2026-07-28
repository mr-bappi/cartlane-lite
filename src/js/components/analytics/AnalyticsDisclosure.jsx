import { ChevronDown } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

export function AnalyticsDisclosure({
  title,
  description = '',
  badge = '',
  icon: Icon = null,
  children,
  defaultOpen = false,
  className = '',
  summaryLabel = ''
}) {
  return (
    <details className={cn('cartlane-analytics-disclosure', className)} open={defaultOpen || undefined}>
      <summary aria-label={summaryLabel || title}>
        <span className="cartlane-analytics-disclosure__identity">
          {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
          <span>
            <strong>{title}</strong>
            {description ? <small>{description}</small> : null}
          </span>
        </span>
        <span className="cartlane-analytics-disclosure__meta">
          {badge ? <em>{badge}</em> : null}
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </span>
      </summary>
      <div className="cartlane-analytics-disclosure__content">{children}</div>
    </details>
  );
}

export function unavailableLabel(value) {
  return value || __('Not collected', 'cartlane');
}
