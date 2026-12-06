import { __ } from '../../../lib/i18n.js';
import { PageHeader, SegmentedControl } from '../../UI/index.jsx';
import { DAY_OPTIONS } from './config.js';

export function AnalyticsHeader({ days, isPro = true, onDaysChange }) {
  const periodControl = (
    <SegmentedControl
      ariaLabel={__('Analytics period', 'cartlane')}
      className="cartlane-analytics-period"
      onChange={onDaysChange}
      options={DAY_OPTIONS.map((option) => ({
        value: option.v,
        label: option.l,
        disabled: Boolean(option.pro && !isPro),
        count: option.pro && !isPro ? __('Pro', 'cartlane') : undefined,
      }))}
      value={days}
    />
  );

  return (
    <PageHeader
      className="cartlane-analytics-header"
      title={__('Analytics', 'cartlane')}
      description={__('Track revenue, orders, conversion, and customer activity.', 'cartlane')}
      action={periodControl}
    />
  );
}
