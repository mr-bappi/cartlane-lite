import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  ListChecks,
  LockKeyhole,
  Workflow,
} from 'lucide-react';
import { Badge, Button } from '../UI/index.jsx';
import { __, sprintf } from '../../lib/i18n.js';
import { getGraph } from './utils.js';

function RailHeader({ icon: Icon, title, meta }) {
  return (
    <div className="cartlane-funnels-rail-header">
      <span className="cartlane-funnels-rail-header__icon" aria-hidden="true">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <h2 className="cartlane-type-heading-sm">{title}</h2>
      {meta ? <strong className="cartlane-funnels-rail-header__meta">{meta}</strong> : null}
    </div>
  );
}

export function FunnelGuidance({
  items,
  stats,
  activeCount = 0,
  activeLimit = 1,
  isPro = false,
  onCreate,
  onOpen,
}) {
  const guidance = resolveGuidance(items, stats, activeCount, activeLimit, isPro);

  return (
    <aside
      className="cartlane-funnels-side"
      aria-label={__('Funnel operations guidance', 'cartlane')}
    >
      <section className="cartlane-funnels-rail-card">
        <div className="cartlane-funnels-rail-section cartlane-funnels-next-action">
          <RailHeader icon={Workflow} title={__('Next step', 'cartlane')} />
          <h3 className="cartlane-funnels-next-action__title">{guidance.title}</h3>
          <p className="cartlane-funnels-next-action__copy">{guidance.description}</p>
          <Button
            variant="secondary"
            size="sm"
            className="cartlane-funnels-next-action__button"
            onClick={guidance.funnel ? () => onOpen(guidance.funnel) : onCreate}
          >
            <span>{guidance.actionLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="cartlane-funnels-rail-section cartlane-funnels-structure">
          <RailHeader icon={ListChecks} title={__('Current setup', 'cartlane')} meta={String(stats.total)} />
          <div className="cartlane-funnels-structure__list" role="list">
            <StructureItem
              icon={CheckCircle2}
              label={__('Configured', 'cartlane')}
              value={sprintf(
                /* translators: %1$s is the configured funnel count and %2$s is the total funnel count. */
                __('%1$s of %2$s', 'cartlane'),
                String(stats.configured),
                String(stats.total),
              )}
            />
            <StructureItem icon={Workflow} label={__('Steps', 'cartlane')} value={String(stats.steps)} />
            <StructureItem
              icon={isPro ? GitBranch : LockKeyhole}
              label={isPro ? __('Paths', 'cartlane') : __('Free path', 'cartlane')}
              value={isPro ? String(stats.paths) : __('Linear · 2 max', 'cartlane')}
              locked={!isPro}
            />
          </div>
          <p className="cartlane-funnels-structure__note">
            {isPro
              ? __('Blank drafts stay hidden until a journey step is saved.', 'cartlane')
              : __('One active funnel is included. Branching and deeper journeys remain available in Pro.', 'cartlane')}
          </p>
        </div>
      </section>
    </aside>
  );
}

function StructureItem({ icon: Icon, label, value, locked = false }) {
  return (
    <div className="cartlane-funnels-structure__item" role="listitem">
      <span aria-hidden="true"><Icon className="h-3.5 w-3.5" /></span>
      <div>
        <small>{label}</small>
        <strong className="cartlane-type-number">{value}</strong>
        {locked ? <Badge variant="neutral">{__('Pro', 'cartlane')}</Badge> : null}
      </div>
    </div>
  );
}

function resolveGuidance(items, stats, activeCount, activeLimit, isPro) {
  if (stats.total === 0) {
    return {
      title: __('Create the first journey', 'cartlane'),
      description: isPro
        ? __('Start with checkout, add offers, and finish with a completion step.', 'cartlane')
        : __('Start with one direct path and up to two executable steps.', 'cartlane'),
      actionLabel: __('Create funnel', 'cartlane'),
      funnel: null,
    };
  }

  const draft = items.find((funnel) => (funnel?.status || 'draft') === 'draft' && !funnel?.planBlocked);
  if (draft) {
    return {
      title: __('Review the draft', 'cartlane'),
      description: __('Check the customer path, then publish when it is ready.', 'cartlane'),
      actionLabel: __('Review draft', 'cartlane'),
      funnel: draft,
    };
  }

  if (!isPro && activeLimit > 0 && activeCount >= activeLimit) {
    const active = items.find((funnel) => funnel?.status === 'active' && !funnel?.planBlocked);
    return {
      title: __('Active slot is in use', 'cartlane'),
      description: __('Move the current live funnel to draft before activating another.', 'cartlane'),
      actionLabel: __('Review live funnel', 'cartlane'),
      funnel: active || items[0],
    };
  }

  const unconfigured = items.find((funnel) => getGraph(funnel).nodes.length === 0 && !funnel?.planBlocked);
  if (unconfigured) {
    return {
      title: __('Finish the empty journey', 'cartlane'),
      description: __('Add the customer path before publishing.', 'cartlane'),
      actionLabel: __('Open unfinished funnel', 'cartlane'),
      funnel: unconfigured,
    };
  }

  const active = items.find((funnel) => funnel?.status === 'active');
  return {
    title: __('Review the live journey', 'cartlane'),
    description: __('Recheck the saved path after checkout, product, or offer changes.', 'cartlane'),
    actionLabel: __('Review journey', 'cartlane'),
    funnel: active || items[0],
  };
}
