import { Icon } from '../UI/index.jsx';
import { Tooltip } from '../UI/tooltip.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';

export function DashboardCardHeader({ action, className, icon, meta, title, tooltip }) {
  return (
    <div className={cn('cartlane-dashboard-card__header', className)}>
      <div className="cartlane-dashboard-card-heading">
        {icon ? (
          <span className="cartlane-dashboard-card-heading__icon" aria-hidden="true">
            <Icon name={icon} size={16} />
          </span>
        ) : null}
        <div className="cartlane-dashboard-card-heading__content">
          <div className="cartlane-dashboard-card-heading__title-row">
            <h2 className="cartlane-dashboard-card__title cartlane-type-heading-sm">{title}</h2>
            {tooltip ? (
              <Tooltip
                className="cartlane-dashboard-card-heading__tooltip-wrap"
                contentClassName="cartlane-dashboard-card-heading__tooltip-content"
                label={tooltip}
              >
                <button
                  aria-label={__("More information", "cartlane")}
                  className="cartlane-dashboard-card-heading__info"
                  type="button"
                >
                  <Icon name="info" size={13} />
                </button>
              </Tooltip>
            ) : null}
          </div>
          {meta ? <p className="cartlane-dashboard-card__meta cartlane-type-meta-sm">{meta}</p> : null}
        </div>
      </div>
      {action ? <div className="cartlane-dashboard-card__header-action">{action}</div> : null}
    </div>
  );
}
