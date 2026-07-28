import { useRef } from 'react';
import { Plus } from 'lucide-react';
import { Button, Select } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { ConditionRow } from './ConditionRow.jsx';

let conditionKeySequence = 0;

function createConditionKey() {
  conditionKeySequence += 1;
  return `condition-${conditionKeySequence}`;
}

function defaultOperator(type) {
  if (type === 'customer_logged_in') return 'is';
  if (type === 'date_range') return 'between';
  return 'gte';
}

// Condition values are intentionally polymorphic because each condition type has its own schema.
function defaultValue(type) { // NOSONAR
  if (type === 'customer_logged_in') return true;
  if (type === 'date_range') return { start: '', end: '' };
  return '';
}

function createCondition(type = 'cart_subtotal') {
  return {
    type,
    operator: defaultOperator(type),
    value: defaultValue(type),
  };
}

export function ConditionGroup({ value, onChange }) {
  const group = value || { relation: 'and', conditions: [], groups: [] };
  const conditions = Array.isArray(group.conditions) ? group.conditions : [];
  const conditionKeysRef = useRef([]);

  while (conditionKeysRef.current.length < conditions.length) {
    conditionKeysRef.current.push(createConditionKey());
  }
  conditionKeysRef.current.length = conditions.length;

  const conditionRows = conditions.map((condition, index) => ({
    condition,
    index,
    key: conditionKeysRef.current[index],
  }));

  const updateCondition = (index, condition) => {
    const nextConditions = [...conditions];
    nextConditions[index] = condition;
    onChange({ ...group, conditions: nextConditions });
  };

  const removeCondition = (index) => {
    conditionKeysRef.current.splice(index, 1);
    onChange({ ...group, conditions: conditions.filter((_, itemIndex) => itemIndex !== index) });
  };

  const addCondition = () => {
    conditionKeysRef.current.push(createConditionKey());
    onChange({ ...group, conditions: [...conditions, createCondition()] });
  };

  return (
    <div className="cartlane-rule-group">
      <div className="cartlane-rule-group__toolbar">
        <Select
          label={__('Match mode', 'cartlane')}
          value={group.relation === 'or' ? 'or' : 'and'}
          onChange={(relation) => onChange({ ...group, relation })}
          options={[
            { value: 'and', label: __('All conditions must match', 'cartlane') },
            { value: 'or', label: __('Any condition can match', 'cartlane') },
          ]}
        />
        <Button type="button" variant="secondary" size="sm" onClick={addCondition}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          {__('Add condition', 'cartlane')}
        </Button>
      </div>

      {conditions.length === 0 ? (
        <div className="cartlane-rule-group__empty cartlane-type-meta-sm">
          {__('No targeting conditions yet. The campaign can match any eligible shopper context.', 'cartlane')}
        </div>
      ) : (
        <div className="cartlane-rule-group__rows">
          {conditionRows.map((row) => (
            <ConditionRow
              key={row.key}
              condition={row.condition}
              index={row.index}
              onChange={(nextCondition) => updateCondition(row.index, nextCondition)}
              onRemove={() => removeCondition(row.index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
