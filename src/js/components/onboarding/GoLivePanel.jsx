import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';

export function GoLivePanel({ summary = [], ready }) {
  const items = Array.isArray(summary) ? summary : [];

  return (
    <section className="cartlane-onboarding-panel" aria-labelledby="cartlane-go-live-title">
      <div className="cartlane-onboarding-panel__heading">
        <div>
          <span className="cartlane-onboarding-panel__ordinal cartlane-type-ordinal">04</span>
          <div>
            <h2 id="cartlane-go-live-title" className="cartlane-type-heading-md">
              {ready ? __('Your Side Cart is ready', 'cartlane') : __('Complete the remaining checks', 'cartlane')}
            </h2>
            <p className="cartlane-type-meta-sm">
              {ready
                ? __('Finish setup now that your first storefront experience is verified. You can add recovery, offers, and checkout enhancements next.', 'cartlane')
                : __('CartLane will unlock this final action after the required setup and storefront test pass.', 'cartlane')}
            </p>
          </div>
        </div>
        <span className={`cartlane-onboarding-status is-${ready ? 'ready' : 'attention'} cartlane-type-label`}>
          <Icon name={ready ? 'check' : 'info'} size={14} />
          {ready ? __('Ready to finish', 'cartlane') : __('In progress', 'cartlane')}
        </span>
      </div>

      <div className="cartlane-onboarding-summary">
        {items.map((item) => (
          <div key={item.key} className="cartlane-onboarding-summary__row">
            <span className="cartlane-type-button">{item.label}</span>
            <span className={`cartlane-onboarding-summary__status is-${item.status} cartlane-type-label`}>
              {summaryStatus(item)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function summaryStatus(item) {
  if (item.status === 'active') {
    if (Number(item.count) > 0) return String(item.count);
    return __('Active', 'cartlane');
  }
  if (item.status === 'collecting') return __('Collecting data', 'cartlane');
  if (item.status === 'optional') return __('Optional', 'cartlane');
  return __('Needs setup', 'cartlane');
}
