import { LockKeyhole } from 'lucide-react';
import { Alert, Badge, Button, Icon, Input, SectionCard, Select, Tooltip } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { DISCOUNT_OPTIONS, RULE_OPTIONS, SCOPE_OPTIONS, STATUS_OPTIONS } from './config.js';


function FieldLockHint({ label }) {
  return (
    <Tooltip label={label}>
      <button type="button" className="cartlane-ui-field-lock cartlane-focus-ring" aria-label={label}>
        <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </Tooltip>
  );
}

function ProBadge() {
  return (
    <Badge variant="neutral" className="cartlane-pricing-pro-badge">
      <LockKeyhole className="h-3 w-3" aria-hidden="true" />
      {__('Pro', 'cartlane')}
    </Badge>
  );
}

export function PricingRuleForm({ access, activeQuotaLocked = false, form, readOnly = false, setForm, onCancel, onSave, saving }) {
  const capabilities = access?.capabilities || {};
  const canRoleTarget = Boolean(capabilities.role_targeting);
  const canQuantityTier = Boolean(capabilities.quantity_tiers);
  const canSchedule = Boolean(capabilities.schedules);
  const canUseLimits = Boolean(capabilities.usage_limits);
  const advancedLocked = !access?.isPro;
  const activeQuotaMessage = __('Free plan supports one active pricing rule. Deactivate the current active rule or upgrade to Pro for unlimited active rules.', 'cartlane');
  const advancedRuleMessage = __('Role-based and quantity-tier pricing rules require CartLane Pro.', 'cartlane');
  const roleTargetingMessage = __('Customer role targeting requires CartLane Pro.', 'cartlane');

  const update = (key, value) => setForm({ ...form, [key]: value });
  const updateNested = (group, key, value) => setForm({ ...form, [group]: { ...form[group], [key]: value } });
  const statusOptions = STATUS_OPTIONS.map((option) => ({
    ...option,
    disabled: option.value === 'active' && activeQuotaLocked,
  }));
  const ruleOptions = RULE_OPTIONS.map((option) => ({
    ...option,
    disabled:
      (option.value === 'role_based' && !canRoleTarget)
      || (option.value === 'quantity_tier' && !canQuantityTier),
  }));

  return (
    <div className="cartlane-pricing-form">
      <div className="cartlane-pricing-rule-drawer__body">
        {readOnly ? (
          <Alert type="warning" className="cartlane-pricing-preserved-alert">
            {__('This rule is preserved exactly as stored. Its advanced configuration remains visible, but editing and execution require CartLane Pro.', 'cartlane')}
          </Alert>
        ) : null}

        <SectionCard
          title={__('Rule details', 'cartlane')}
          icon={<Icon name="document" size={16} />}
          className="cartlane-pricing-form-section"
        >
          <div className="cartlane-pricing-form-grid">
            <Input label={__('Title', 'cartlane')} value={form.title} onChange={(value) => update('title', value)} placeholder={__('VIP 15% discount', 'cartlane')} disabled={readOnly} />
            <Select
              label={__('Status', 'cartlane')}
              value={form.status}
              onChange={(value) => update('status', value)}
              options={statusOptions}
              labelAction={activeQuotaLocked ? <FieldLockHint label={activeQuotaMessage} /> : null}
              disabled={readOnly}
            />
            <Select
              label={__('Rule type', 'cartlane')}
              value={form.ruleType}
              onChange={(value) => update('ruleType', value)}
              options={ruleOptions}
              labelAction={advancedLocked ? <FieldLockHint label={advancedRuleMessage} /> : null}
              disabled={readOnly}
            />
            <Input label={__('Priority', 'cartlane')} type="number" value={form.priority} onChange={(value) => update('priority', value)} disabled={readOnly} />
          </div>
        </SectionCard>

        <SectionCard
          title={__('Discount action', 'cartlane')}
          icon={<Icon name="pricing" size={16} />}
          className="cartlane-pricing-form-section"
        >
          <div className="cartlane-pricing-form-grid">
            <Select label={__('Discount type', 'cartlane')} value={form.discountType} onChange={(value) => update('discountType', value)} options={DISCOUNT_OPTIONS} disabled={readOnly} />
            <Input label={__('Discount value', 'cartlane')} type="number" value={form.discountValue} onChange={(value) => update('discountValue', value)} disabled={readOnly} />
            <Input label={__('Buy quantity', 'cartlane')} type="number" value={form.actions.buyQuantity} onChange={(value) => updateNested('actions', 'buyQuantity', value)} disabled={readOnly} />
            <Input label={__('Get quantity', 'cartlane')} type="number" value={form.actions.getQuantity} onChange={(value) => updateNested('actions', 'getQuantity', value)} disabled={readOnly} />
          </div>
        </SectionCard>

        <SectionCard
          title={__('Conditions', 'cartlane')}
          icon={<Icon name="target" size={16} />}
          className="cartlane-pricing-form-section"
        >
          <div className="cartlane-pricing-form-grid">
            <Select label={__('Scope', 'cartlane')} value={form.conditions.scope} onChange={(value) => updateNested('conditions', 'scope', value)} options={SCOPE_OPTIONS} disabled={readOnly} />
            <Input label={__('Product IDs', 'cartlane')} value={form.conditions.productIds} onChange={(value) => updateNested('conditions', 'productIds', value)} placeholder={__('12, 18, 21', 'cartlane')} disabled={readOnly} />
            <Input label={__('Category IDs', 'cartlane')} value={form.conditions.categoryIds} onChange={(value) => updateNested('conditions', 'categoryIds', value)} placeholder={__('4, 9', 'cartlane')} disabled={readOnly} />
            <Input label={__('Minimum quantity', 'cartlane')} type="number" value={form.conditions.minQuantity} onChange={(value) => updateNested('conditions', 'minQuantity', value)} disabled={readOnly} />
            <Input label={__('Minimum subtotal', 'cartlane')} type="number" value={form.conditions.minSubtotal} onChange={(value) => updateNested('conditions', 'minSubtotal', value)} disabled={readOnly} />
            <Input
              label={__('Customer roles', 'cartlane')}
              value={form.conditions.customerRoles}
              onChange={(value) => updateNested('conditions', 'customerRoles', value)}
              placeholder={__('wholesale_customer, vip', 'cartlane')}
              labelAction={!canRoleTarget ? <FieldLockHint label={roleTargetingMessage} /> : null}
              disabled={readOnly || !canRoleTarget}
            />
          </div>
        </SectionCard>

        <SectionCard
          title={__('Schedule & usage', 'cartlane')}
          icon={<Icon name="calendar" size={16} />}
          action={advancedLocked ? <ProBadge /> : null}
          className="cartlane-pricing-form-section"
        >
          <div className="cartlane-pricing-form-grid">
            <Input label={__('Starts at', 'cartlane')} type="datetime-local" value={form.scheduleSettings.startsAt} onChange={(value) => updateNested('scheduleSettings', 'startsAt', value)} disabled={readOnly || !canSchedule} />
            <Input label={__('Ends at', 'cartlane')} type="datetime-local" value={form.scheduleSettings.endsAt} onChange={(value) => updateNested('scheduleSettings', 'endsAt', value)} disabled={readOnly || !canSchedule} />
            <Input label={__('Maximum uses', 'cartlane')} type="number" value={form.usageLimits.maxUses} onChange={(value) => updateNested('usageLimits', 'maxUses', value)} disabled={readOnly || !canUseLimits} />
            <Input label={__('Per customer', 'cartlane')} type="number" value={form.usageLimits.perCustomer} onChange={(value) => updateNested('usageLimits', 'perCustomer', value)} disabled={readOnly || !canUseLimits} />
          </div>
        </SectionCard>
      </div>

      <div className="cartlane-pricing-rule-drawer__footer">
        <Button variant="secondary" onClick={onCancel}>{__('Cancel', 'cartlane')}</Button>
        <Button onClick={onSave} disabled={readOnly || !form.title.trim() || saving || (activeQuotaLocked && form.status === 'active')} loading={saving}>{__('Save rule', 'cartlane')}</Button>
      </div>
    </div>
  );
}
