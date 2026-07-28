import { Badge } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { formatPercent, sprintfSafe } from './utils.js';

const DIRECTION_COPY = {
  growing: { label: __('Growing', 'cartlane'), variant: 'success' },
  declining: { label: __('Declining', 'cartlane'), variant: 'danger' },
  stable: { label: __('Stable', 'cartlane'), variant: 'neutral' },
  mixed: { label: __('Mixed movement', 'cartlane'), variant: 'warning' },
  collecting: { label: __('Collecting', 'cartlane'), variant: 'neutral' },
};

function signedPercent(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }

  const number = Number(value);
  return `${number > 0 ? '+' : ''}${formatPercent(number)}`;
}

function signedPoints(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }

  const number = Number(value);
  const signed = `${number > 0 ? '+' : ''}${number.toFixed(1)}`;
  return sprintfSafe(
    /* translators: %s is a signed conversion-rate change in percentage points. */
    __('%s pp', 'cartlane'),
    signed
  );
}

export function CustomerSegmentTrend({ trend }) {
  if (!trend) {
    return null;
  }

  const status = trend?.status || 'collecting';
  const direction = DIRECTION_COPY[trend?.direction] || DIRECTION_COPY.collecting;
  const ready = status === 'ready' || status === 'partial';
  const days = Number(trend?.days || 0);

  if (!ready) {
    const message = status === 'protected'
      ? __('Previous-period movement is protected until both cohorts reach the privacy floor.', 'cartlane')
      : __('A full previous period is needed before cohort movement can be compared.', 'cartlane');

    return (
      <div className="cartlane-customer-segments__trend is-muted">
        <div className="cartlane-customer-segments__trend-heading">
          <span className="cartlane-type-label">{__('Cohort movement', 'cartlane')}</span>
          <Badge variant="neutral">{status === 'protected' ? __('Protected', 'cartlane') : __('Collecting', 'cartlane')}</Badge>
        </div>
        <p className="cartlane-type-meta-sm">{message}</p>
      </div>
    );
  }

  const change = trend?.change || {};
  const periodCopy = sprintfSafe(
    /* translators: %s is the selected analytics period in days. */
    __('Compared with the previous %s days', 'cartlane'),
    days
  );

  return (
    <div className={`cartlane-customer-segments__trend${status === 'partial' ? ' is-partial' : ''}`}>
      <div className="cartlane-customer-segments__trend-heading">
        <div>
          <span className="cartlane-type-label">{__('Cohort movement', 'cartlane')}</span>
          <p className="cartlane-type-meta-xs">{periodCopy}</p>
        </div>
        <Badge variant={direction.variant}>{direction.label}</Badge>
      </div>

      <dl className="cartlane-customer-segments__trend-metrics">
        <div>
          <dt>{__('Revenue', 'cartlane')}</dt>
          <dd>{signedPercent(change?.revenue?.percent)}</dd>
        </div>
        <div>
          <dt>{__('Orders', 'cartlane')}</dt>
          <dd>{signedPercent(change?.orders?.percent)}</dd>
        </div>
        <div>
          <dt>{__('Population', 'cartlane')}</dt>
          <dd>{signedPercent(change?.population?.percent)}</dd>
        </div>
        <div>
          <dt>{__('Conversion', 'cartlane')}</dt>
          <dd>{signedPoints(change?.conversion_points)}</dd>
        </div>
      </dl>

      {status === 'partial' ? (
        <p className="cartlane-type-meta-xs cartlane-customer-segments__trend-note">
          {__('Movement is directional because a bounded query limit was reached.', 'cartlane')}
        </p>
      ) : null}
    </div>
  );
}
