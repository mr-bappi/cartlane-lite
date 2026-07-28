import { Link } from 'react-router-dom';
import { Icon } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';
import { attentionReasonTitle, formatInt, formatPercent, replaceCount } from './utils.js';
import { DashboardCardHeader } from './DashboardCardHeader.jsx';

export function DashboardSideStack({ overview }) {
  if (overview?.setup_state?.status !== 'incomplete') {
    return null;
  }

  return (
    <aside className="cartlane-dashboard-side-stack">
      <DashboardSetupChecklist setup={overview.setup_state} />
    </aside>
  );
}

export function DashboardAttention({ attention }) {
  const items = Array.isArray(attention?.items) ? attention.items : [];
  let countLabel = null;

  if (items.length === 1) {
    countLabel = __('1 action', 'cartlane');
  } else if (items.length > 1) {
    countLabel = replaceCount(
      /* translators: %s is the number of verified dashboard actions. */
      __('%s actions', 'cartlane'),
      formatInt(items.length)
    );
  }

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-events cartlane-dashboard-attention">
      <DashboardCardHeader
        action={countLabel ? <span className="cartlane-dashboard-card__badge cartlane-type-label">{countLabel}</span> : null}
        icon="target"
        title={__('Needs your attention', 'cartlane')}
        tooltip={__('Evidence-backed Revenue Intelligence actions for this dashboard period.', 'cartlane')}
      />
      <div className="cartlane-dashboard-events__body">
        {items.length > 0
          ? items.map((item) => <DashboardAttentionRow item={item} key={item.id || item.reason_code} />)
          : <DashboardEmptyState icon="check" title={__('No verified issues detected', 'cartlane')} body={__('CartLane did not find actionable Revenue Intelligence items for this period.', 'cartlane')} />}
      </div>
    </article>
  );
}

export function DashboardRecentOutcomes({ outcomes }) {
  const items = Array.isArray(outcomes?.items) ? outcomes.items : [];

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-events">
      <DashboardCardHeader
        icon="analytics"
        title={__('Recent outcomes', 'cartlane')}
        tooltip={__('Merchant-readable outcomes are shown only when source-event enrichment is verified.', 'cartlane')}
      />
      <div className="cartlane-dashboard-events__body">
        {items.length > 0
          ? items.map((item) => <DashboardOutcomeRow item={item} key={item.id} />)
          : <DashboardEmptyState icon="info" title={__('Outcome enrichment unavailable', 'cartlane')} body={__('Recent outcomes will appear after CartLane can retain verified source event identity for this dashboard contract.', 'cartlane')} />}
      </div>
    </article>
  );
}

function DashboardSetupChecklist({ setup }) {
  if (setup?.status !== 'incomplete') {
    return null;
  }

  const setupItems = setupItemsFromState(setup);
  const completeCount = setupItems.filter((item) => item.done).length;

  return (
    <article className="cartlane-dashboard-card cartlane-dashboard-checklist">
      <DashboardCardHeader
        icon="check"
        meta={replaceChecklistCount(
          /* translators: 1: completed setup check count, 2: total setup check count. */
          __('%1$s of %2$s core checks are complete.', 'cartlane'),
          completeCount,
          setupItems.length
        )}
        title={__('Setup checklist', 'cartlane')}
      />
      <div className="cartlane-dashboard-checklist__items">
        {setupItems.map((item) => <DashboardChecklistItem key={item.label} item={item} />)}
      </div>
    </article>
  );
}

function DashboardChecklistItem({ item }) {
  return (
    <Link className={item.done ? 'cartlane-dashboard-checklist__item is-complete' : 'cartlane-dashboard-checklist__item'} to={item.to}>
      <span className="cartlane-dashboard-checklist__status" aria-hidden="true">
        <Icon name={item.done ? 'check' : item.icon} size={14} />
      </span>
      <span className="cartlane-dashboard-checklist__label cartlane-type-button">{item.label}</span>
      <span className="cartlane-dashboard-checklist__meta cartlane-type-meta-xs">
        {item.done ? __('Done', 'cartlane') : __('Review', 'cartlane')}
      </span>
    </Link>
  );
}

function DashboardAttentionRow({ item }) {
  return (
    <Link className={`cartlane-dashboard-event-row is-${item.severity || 'info'}`} to={item.route || '/analytics'}>
      <span className="cartlane-dashboard-event-row__icon" aria-hidden="true"><Icon name={itemIcon(item)} size={15} /></span>
      <span className="cartlane-dashboard-event-row__main">
        <strong className="cartlane-type-button">{attentionTitle(item)}</strong>
        <small className="cartlane-type-meta-xs">{attentionSummary(item)}</small>
      </span>
      <span className="cartlane-dashboard-event-row__action cartlane-type-label">{__('Review', 'cartlane')}</span>
    </Link>
  );
}

function DashboardOutcomeRow({ item }) {
  return (
    <div className="cartlane-dashboard-event-row">
      <span className="cartlane-dashboard-event-row__icon" aria-hidden="true"><Icon name="analytics" size={15} /></span>
      <span className="cartlane-dashboard-event-row__main">
        <strong className="cartlane-type-button">{item?.title || __('Verified outcome', 'cartlane')}</strong>
        <small className="cartlane-type-meta-xs">{item?.source || __('Source-backed', 'cartlane')}</small>
      </span>
    </div>
  );
}

function DashboardEmptyState({ icon, title, body }) {
  return (
    <div className="cartlane-dashboard-events__empty-state" role="status">
      <span className="cartlane-dashboard-events__empty-icon" aria-hidden="true"><Icon name={icon} size={18} /></span>
      <strong className="cartlane-type-heading-sm">{title}</strong>
      <p className="cartlane-type-body">{body}</p>
    </div>
  );
}

function replaceChecklistCount(template, ...values) {
  let sequentialIndex = 0;

  return String(template || '').replace(/%(?:(\d+)\$)?s/g, (token, position) => {
    const valueIndex = position ? Number(position) - 1 : sequentialIndex++;
    return String(values[valueIndex] ?? token);
  });
}

function setupItemsFromState(setup) {
  const items = Array.isArray(setup?.items) ? setup.items : [];
  const labels = {
    side_cart: [__('Side cart enabled', 'cartlane'), 'cart', '/side-cart'],
    checkout: [__('Checkout tools enabled', 'cartlane'), 'checkout', '/checkout'],
    cart_recovery: [__('Recovery workflow enabled', 'cartlane'), 'recovery', '/abandoned-cart'],
    order_bumps: [__('Order bump published', 'cartlane'), 'gift', '/order-bumps'],
  };

  return items.map((item) => {
    const [label, icon, to] = labels[item.key] || [item.key, 'settings', '/settings'];
    return {
      done: item.status === 'complete',
      icon,
      label,
      to
    };
  });
}

function itemIcon(item) {
  if (item.severity === 'critical') return 'bolt';
  if (item.action === 'review_checkout') return 'checkout';
  if (String(item.action || '').includes('bump')) return 'gift';
  if (String(item.action || '').includes('recovery')) return 'recovery';
  return 'target';
}

function attentionTitle(item) {
  return attentionReasonTitle(item.reason_code);
}

function attentionSummary(item) {
  const sampleSize = positiveCount(item?.sample_size);
  const affectedCount = positiveCount(item?.affected_count);
  const reasonCode = String(item?.reason_code || '');

  if (String(item?.metric || '').includes('rate') && sampleSize > 0) {
    return replaceChecklistCount(
      /* translators: 1: measured rate, 2: measured sample count. */
      __('%1$s across %2$s measured samples.', 'cartlane'),
      formatPercent(item.value),
      formatInt(sampleSize)
    );
  }

  if (reasonCode.includes('failures') && affectedCount > 0) {
    return replaceChecklistCount(
      /* translators: %s is the number of recorded failures. */
      __('%s recorded failures need review.', 'cartlane'),
      formatInt(affectedCount)
    );
  }

  if (reasonCode.endsWith('_inactive') && (affectedCount > 0 || sampleSize > 0)) {
    return replaceChecklistCount(
      /* translators: %s is the number of configured items relevant to this recommendation. */
      __('%s configured items need review.', 'cartlane'),
      formatInt(affectedCount || sampleSize)
    );
  }

  if (affectedCount > 0) {
    return replaceChecklistCount(
      /* translators: %s is the number of source-backed records affected in the selected period. */
      __('%s source-backed records are affected.', 'cartlane'),
      formatInt(affectedCount)
    );
  }

  if (sampleSize > 0) {
    return replaceChecklistCount(
      /* translators: %s is the number of measured samples supporting a recommendation. */
      __('Based on %s measured samples.', 'cartlane'),
      formatInt(sampleSize)
    );
  }

  return __('Review the verified recommendation details.', 'cartlane');
}

function positiveCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}
