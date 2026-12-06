import { cn } from '../../../lib/utils.js';
import { __ } from '../../../lib/i18n.js';
import { CardHeader, Icon } from '../../UI/index.jsx';
import { progressClass } from '../shared/utils.js';

const MODULE_ICONS = {
  checkout: 'checkout',
  bump: 'gift',
  recovery: 'recovery',
};

export function AnalyticsModules({ modules }) {
  return (
    <section className="cartlane-ui-card cartlane-analytics-modules" aria-labelledby="cartlaneAnalyticsModulesTitle">
      <CardHeader
        icon={<Icon name="analytics" size={16} />}
        title={__('Conversion performance', 'cartlane')}
        titleId="cartlaneAnalyticsModulesTitle"
        meta={__('Current period', 'cartlane')}
      />
      <div className="cartlane-analytics-module-grid">
        {modules.map((module) => (
          <ModuleMetric key={module.key} module={module} />
        ))}
      </div>
    </section>
  );
}

export function ModuleMetric({ module }) {
  const iconName = MODULE_ICONS[module.key] || 'analytics';

  return (
    <article className={cn('cartlane-analytics-module', `is-${module.key}`, module.incomplete && 'is-incomplete')}>
      <div className="cartlane-analytics-module__identity">
        <span className="cartlane-analytics-module__icon" aria-hidden="true">
          <Icon name={iconName} size={15} />
        </span>
        <div>
          <strong className="cartlane-type-button">{module.name}</strong>
          <span className="cartlane-type-meta-xs">{module.caption}</span>
        </div>
      </div>
      <div className={cn('cartlane-analytics-module__value cartlane-type-data-lg', !module.incomplete && 'cartlane-type-number')}>{module.value}</div>
      <span className="cartlane-analytics-module__metric cartlane-type-meta-xs">{module.metric}</span>
      <div className="cartlane-analytics-progress" aria-hidden="true">
        <span className={cn(`is-${module.key}`, progressClass(module.progress))} />
      </div>
      <div className="cartlane-analytics-module__foot cartlane-type-meta-xs">
        <span>{module.left}</span>
        <span>{module.right}</span>
      </div>
      {module.notice ? <p className="cartlane-analytics-cohort-notice cartlane-type-meta-xs">{module.notice}</p> : null}
    </article>
  );
}
