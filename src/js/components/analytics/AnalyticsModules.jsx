import { Activity, CreditCard, Gift, MailCheck } from 'lucide-react';
import { cn } from "../../lib/utils.js";
import { __ } from "../../lib/i18n.js";
import { formatInt, progressClass } from "./utils.js";

const MODULE_ICONS = {
  checkout: CreditCard,
  bump: Gift,
  recovery: MailCheck
};

export function AnalyticsModules({ modules }) {
  return (
    <section className="cartlane-analytics-card">
      <div className="cartlane-analytics-card__header">
        <h2 className="cartlane-type-heading-sm">{__("Module performance", "cartlane")}</h2>
        <span className="cartlane-type-label">{__("Live metrics", "cartlane")}</span>
      </div>
      <div className="cartlane-analytics-module-grid">
        {modules.map((module) => (
          <ModuleCard key={module.key} module={module} />
        ))}
      </div>
    </section>
  );
}

export function ModuleCard({ module }) {
  const Icon = MODULE_ICONS[module.key] || Activity;
  return (
    <article className={cn('cartlane-analytics-module', `is-${module.key}`, module.incomplete && 'is-incomplete')}>
      <div className="cartlane-analytics-module__top">
        <span className="cartlane-analytics-module__icon" aria-hidden="true">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <strong className="cartlane-type-button">{module.name}</strong>
          <span>{module.caption}</span>
        </div>
      </div>
      <div className={cn('cartlane-analytics-module__value cartlane-type-data-lg', !module.incomplete && 'cartlane-type-number')}>{module.value}</div>
      <span className="cartlane-type-meta-xs">{module.metric}</span>
      <div className="cartlane-analytics-progress"><span className={cn(`is-${module.key}`, progressClass(module.progress))} /></div>
      <div className="cartlane-analytics-module__foot">
        <span>{module.left}</span>
        <span>{module.right}</span>
      </div>
      {module.notice ? <p className="cartlane-analytics-cohort-notice cartlane-type-meta-xs">{module.notice}</p> : null}
    </article>
  );
}

export function FunnelRow({ label, value, progress }) {
  return (
    <div className="cartlane-analytics-funnel-row">
      <span>{label}</span>
      <div><i className={progressClass(progress)} /></div>
      <strong className="cartlane-type-data-sm cartlane-type-number">{formatInt(value || 0)}</strong>
    </div>
  );
}
