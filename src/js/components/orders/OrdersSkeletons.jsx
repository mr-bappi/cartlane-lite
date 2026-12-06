import { Skeleton } from '../UI/index.jsx';

export function OrdersSkeleton() {
  return (
    <div className="cartlane-orders-skeleton" aria-hidden="true">
      <div className="cartlane-orders-skeleton__tabs">
        {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="cartlane-orders-skeleton__tab" />)}
      </div>
      <Skeleton className="cartlane-orders-skeleton__toolbar" />
      <div className="cartlane-orders-skeleton__table">
        <Skeleton className="cartlane-orders-skeleton__header" />
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="cartlane-orders-skeleton__row" />
        ))}
      </div>
    </div>
  );
}

export default OrdersSkeleton;
