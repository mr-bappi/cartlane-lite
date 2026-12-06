import { Link } from 'react-router-dom';
import { Icon } from '../../UI/index.jsx';
import { buttonVariants } from '../../UI/button.jsx';
import { __ } from '../../../lib/i18n.js';
import { cn } from '../../../lib/utils.js';
import { buildUpgradePath } from '../../upgrade/context.js';
import '../../../../css/routes/analytics/access.css';

export function AnalyticsAccessGate({
  title,
  description,
  items = [],
  compact = false,
  actionLabel = __('Explore CartLane Pro', 'cartlane'),
  feature = 'analytics_intelligence',
  returnTo = '/analytics',
  className = '',
}) {
  const headingId = `cartlane-analytics-access-${String(title || 'pro').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <section
      className={cn('cartlane-analytics-access-gate', compact && 'is-compact', className)}
      aria-labelledby={headingId}
    >
      <span className="cartlane-analytics-access-gate__icon" aria-hidden="true">
        <Icon name="lock" size={18} />
      </span>
      <div className="cartlane-analytics-access-gate__copy">
        <h2 id={headingId} className="cartlane-type-heading-sm">{title}</h2>
        <p className="cartlane-type-meta-sm">{description}</p>
        {items.length ? (
          <ul className="cartlane-analytics-access-gate__features">
            {items.map((item) => (
              <li key={item}>
                <Icon name="check" size={14} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <Link className={buttonVariants({ variant: 'primary', size: 'sm' })} to={buildUpgradePath(feature, returnTo)}>
        {actionLabel}
      </Link>
    </section>
  );
}
