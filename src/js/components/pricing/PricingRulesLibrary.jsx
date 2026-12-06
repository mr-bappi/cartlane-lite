import { BadgePercent } from 'lucide-react';
import { Alert, Badge, Button, CardHeader, EmptyState, FilterToolbar, SearchField, Select, Spinner } from '../UI/index.jsx';
import { __, _x, sprintf } from '../../lib/i18n.js';
import { RULE_FILTER_OPTIONS, STATUS_FILTER_OPTIONS } from './config.js';
import { PricingRuleRow } from './PricingRuleRow.jsx';
import { normalizeRule } from './utils.js';

export function PricingRulesLibrary({
  access,
  error,
  filteredItems,
  isLoading,
  items,
  mutating,
  ruleTypeFilter,
  search,
  setEditing,
  setError,
  setRuleTypeFilter,
  setSearch,
  setStatusFilter,
  stats,
  statusFilter,
  onArchive,
  onCreate,
  onDelete,
  onDuplicate,
}) {
  return (
    <main className="cartlane-pricing-main" aria-label={__('Pricing workspace', 'cartlane')}>
      {!!error && <Alert type="error" onDismiss={() => setError('')}>{error}</Alert>}

      <section className="cartlane-pricing-card cartlane-pricing-library">
        <div className="cartlane-pricing-library__header">
          <CardHeader
            className="cartlane-pricing-library__title-row"
            divider={false}
            title={__('Pricing rules', 'cartlane')}
            action={(
              <Badge variant="neutral">{sprintf(
                /* translators: %d is the number of pricing rules. */
                _x('%d total', 'pricing rule count badge', 'cartlane'),
                stats.total
              )}</Badge>
            )}
          />

          <FilterToolbar
            className="cartlane-pricing-tools"
            search={(
              <SearchField
                value={search}
                onChange={setSearch}
                placeholder={__('Search pricing rules', 'cartlane')}
                clearable
              />
            )}
            filters={(
              <>
                <Select
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={STATUS_FILTER_OPTIONS}
                  aria-label={__('Filter pricing rules by status', 'cartlane')}
                />
                <Select
                  value={ruleTypeFilter}
                  onChange={setRuleTypeFilter}
                  options={RULE_FILTER_OPTIONS}
                  aria-label={__('Filter pricing rules by type', 'cartlane')}
                />
              </>
            )}
          />
        </div>

        <div className="cartlane-pricing-summary-strip">
          <div className="cartlane-pricing-summary-strip__copy cartlane-type-meta-xs">
            <span className="cartlane-pricing-status-dot" aria-hidden="true" />
            <span>{sprintf(
              /* translators: 1: active count, 2: draft count, 3: archived count. */
              __('%1$d active · %2$d draft · %3$d archived', 'cartlane'),
              stats.active,
              stats.draft,
              stats.archived
            )}</span>
          </div>
          <span className="cartlane-pricing-summary-strip__tag cartlane-type-label">{__('Priority order', 'cartlane')}</span>
        </div>

        <div className="cartlane-pricing-rule-list">
          {isLoading ? (
            <div className="cartlane-pricing-loading">
              <Spinner />
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              icon={<BadgePercent className="h-5 w-5" aria-hidden="true" />}
              title={__('No pricing rules yet.', 'cartlane')}
              description={access?.isPro ? __('Create your first dynamic pricing or BOGO campaign.', 'cartlane') : __('Create a basic pricing or BOGO rule now. Advanced controls stay visible and unlock with Pro.', 'cartlane')}
              action={<Button onClick={onCreate}>{__('Create rule', 'cartlane')}</Button>}
              className="cartlane-pricing-empty"
            />
          ) : filteredItems.length === 0 ? (
            <EmptyState
              title={__('No rules match this view.', 'cartlane')}
              description={__('Adjust the search, status, or rule type filter.', 'cartlane')}
              className="cartlane-pricing-empty"
            />
          ) : (
            filteredItems.map((rule) => (
              <PricingRuleRow
                key={rule.id}
                rule={rule}
                onEdit={() => setEditing(normalizeRule(rule))}
                onDuplicate={() => onDuplicate(rule.id)}
                onArchive={() => onArchive(rule.id)}
                onDelete={() => onDelete(rule)}
                mutating={mutating}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}
