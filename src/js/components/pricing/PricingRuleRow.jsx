import {
  Archive,
  Clock3,
  Copy,
  Edit3,
  Eye,
  Trash2,
} from 'lucide-react';
import { Badge, RowActionsMenu } from '../UI/index.jsx';
import { cn } from '../../lib/utils.js';
import { __ } from '../../lib/i18n.js';
import {
  formatDiscountValue,
  formatSchedule,
  formatScope,
  getRuleTypeIcon,
  getRuleTypeLabel,
  sanitizeClassName,
} from './utils.js';

export function StatusBadge({ status, planBlocked = false }) {
  if (planBlocked) {
    return <Badge variant="warning">{__('Plan limited', 'cartlane')}</Badge>;
  }

  const variant = status === 'active' ? 'success' : status === 'draft' ? 'warning' : 'neutral';
  const labels = {
    active: __('Active', 'cartlane'),
    draft: __('Draft', 'cartlane'),
    archived: __('Archived', 'cartlane'),
  };

  return <Badge variant={variant}>{labels[status] || status || __('Draft', 'cartlane')}</Badge>;
}

function RuleMetric({ label, value }) {
  return (
    <div className="cartlane-pricing-rule-metric">
      <span className="cartlane-type-label">{label}</span>
      <strong className="cartlane-type-number">{value}</strong>
    </div>
  );
}

export function PricingRuleRow({ rule, onEdit, onDuplicate, onArchive, onDelete, mutating }) {
  const Icon = getRuleTypeIcon(rule.ruleType);
  const hasSchedule = Boolean(rule.scheduleSettings?.startsAt || rule.scheduleSettings?.endsAt);

  const menuItems = [
    {
      id: 'duplicate',
      label: __('Duplicate', 'cartlane'),
      icon: <Copy aria-hidden="true" />,
      disabled: mutating,
      onSelect: onDuplicate,
    },
    {
      id: 'archive',
      label: __('Archive', 'cartlane'),
      icon: <Archive aria-hidden="true" />,
      disabled: mutating,
      onSelect: onArchive,
    },
    {
      id: 'delete',
      label: __('Delete', 'cartlane'),
      icon: <Trash2 aria-hidden="true" />,
      tone: 'danger',
      separatorBefore: true,
      disabled: mutating,
      onSelect: onDelete,
    },
  ];

  return (
    <div className="cartlane-pricing-rule-row">
      <article className={cn('cartlane-pricing-rule-card', rule.planBlocked && 'is-plan-limited')}>
        <div className="cartlane-pricing-rule-card__head">
          <div className="cartlane-pricing-rule-card__identity">
            <span className={cn('cartlane-pricing-rule-card__icon', `is-${sanitizeClassName(rule.ruleType)}`)}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="cartlane-pricing-rule-card__heading">
              <div className="cartlane-pricing-rule-card__title-row">
                <h3 className="cartlane-pricing-rule-card__title cartlane-type-heading-sm">
                  {rule.title || __('Untitled rule', 'cartlane')}
                </h3>
                <StatusBadge status={rule.status} planBlocked={rule.planBlocked} />
              </div>
            </div>
          </div>

          <div className="cartlane-pricing-rule-card__actions">
            <button className="cartlane-pricing-action is-primary" type="button" onClick={onEdit}>
              {rule.planBlocked ? <Eye aria-hidden="true" /> : <Edit3 aria-hidden="true" />}
              {rule.planBlocked ? __('Details', 'cartlane') : __('Edit', 'cartlane')}
            </button>
            <RowActionsMenu
              ariaLabel={__('More rule actions', 'cartlane')}
              menuLabel={__('Rule actions', 'cartlane')}
              items={menuItems}
            />
          </div>
        </div>

        <div className="cartlane-pricing-rule-card__body">
          <RuleMetric label={__('Rule type', 'cartlane')} value={getRuleTypeLabel(rule.ruleType)} />
          <RuleMetric label={__('Value', 'cartlane')} value={formatDiscountValue(rule)} />
          <RuleMetric label={__('Scope', 'cartlane')} value={formatScope(rule.conditions)} />
          <RuleMetric label={__('Priority', 'cartlane')} value={String(rule.priority ?? 0)} />
        </div>

        {hasSchedule ? (
          <div className="cartlane-pricing-rule-card__foot">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="cartlane-pricing-rule-card__schedule cartlane-type-meta-xs">
              {formatSchedule(rule.scheduleSettings)}
            </span>
          </div>
        ) : null}
      </article>
    </div>
  );
}
