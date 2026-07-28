import { StatusBadge } from '../UI/index.jsx';

export default function AbandonedCartStatusBadge({ status, compact = false }) {
  return <StatusBadge status={status || 'active'} size={compact ? 'xs' : 'sm'} />;
}
