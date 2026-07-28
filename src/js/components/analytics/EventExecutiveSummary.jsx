import { Route, UserRound } from 'lucide-react';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

export function EventExecutiveSummary({ context }) {
  const journey = context?.journey?.summary || {};
  const customer = context?.customer || {};

  const items = [
    {
      key: 'journey',
      icon: Route,
      label: __('Journey', 'cartlane'),
      value: journeySummaryValue(journey),
      tone: journey.completed ? 'success' : 'neutral'
    },
    {
      key: 'customer',
      icon: UserRound,
      label: __('Customer', 'cartlane'),
      value: customerSummaryValue(customer),
      tone: 'neutral'
    },
  ];

  return (
    <dl className="cartlane-analytics-executive-summary" aria-label={__('Event executive summary', 'cartlane')}>
      {items.map(({ key, icon: Icon, label, value, tone }) => (
        <div key={key} className={cn('cartlane-analytics-executive-summary__item', `is-${key}`, `is-${tone}`)}>
          <dt><Icon className="h-4 w-4" aria-hidden="true" />{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function journeySummaryValue(journey) {
  if (!journey.available) return __('Unavailable', 'cartlane');
  if (journey.completed) return __('Completed', 'cartlane');
  return __('In progress', 'cartlane');
}

function customerSummaryValue(customer) {
  if (!customer.available) return __('Anonymous', 'cartlane');
  return customer.segment || customer.label || __('Known customer', 'cartlane');
}
