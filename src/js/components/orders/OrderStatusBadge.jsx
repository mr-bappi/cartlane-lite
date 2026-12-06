import { StatusBadge } from '../UI/index.jsx';
import { orderStatusVariant } from './ordersUtils.js';

export function OrderStatusBadge({ status, label }) {
  return (
    <StatusBadge status={status} variant={orderStatusVariant(status)}>
      {label || status}
    </StatusBadge>
  );
}

export default OrderStatusBadge;
