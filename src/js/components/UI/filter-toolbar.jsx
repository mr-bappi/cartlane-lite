import { cn } from '../../lib/utils.js';

export function FilterToolbar({ action, children, className, filters, search }) {
  return (
    <div className={cn('cartlane-filter-toolbar', className)}>
      {search ? (
        <div className="cartlane-filter-toolbar__search">
          {search}
        </div>
      ) : null}
      {filters ? (
        <div className="cartlane-filter-toolbar__filters">
          {filters}
        </div>
      ) : null}
      {action ? (
        <div className="cartlane-filter-toolbar__action">
          {action}
        </div>
      ) : null}
      {children}
    </div>
  );
}
