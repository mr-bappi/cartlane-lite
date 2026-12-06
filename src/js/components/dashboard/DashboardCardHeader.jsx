import { CardHeader } from '../UI/card.jsx';
import { Icon } from '../UI/index.jsx';
import { Tooltip } from '../UI/tooltip.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export function DashboardCardHeader({ action, className, icon, meta, title, tooltip }) {
  const titleAccessory = tooltip ? (
    <Tooltip
      className="cartlane-dashboard-card-heading__tooltip-wrap"
      contentClassName="cartlane-dashboard-card-heading__tooltip-content"
      label={tooltip}
    >
      <button
        aria-label={__('More information', 'cartlane')}
        className="cartlane-dashboard-card-heading__info"
        type="button"
      >
        <Icon name="info" size={13} />
      </button>
    </Tooltip>
  ) : null;

  return (
    <CardHeader
      action={action}
      className={cn('cartlane-dashboard-card-header', className)}
      meta={meta}
      icon={icon ? <Icon name={icon} size={16} /> : null}
      title={title}
      titleAccessory={titleAccessory}
    />
  );
}
