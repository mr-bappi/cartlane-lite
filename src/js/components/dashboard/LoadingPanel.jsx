import { Spinner } from '../UI/index.jsx';

export function LoadingPanel({ compact = false }) {
  return (
    <div className={compact ? 'cartlane-dashboard-loading is-compact' : 'cartlane-dashboard-loading'}>
      <Spinner />
    </div>
  );
}
