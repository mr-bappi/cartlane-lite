import {
  Archive,
  CheckCircle2,
  Copy,
  Edit3,
  Eye,
  LockKeyhole,
  Trash2,
  Workflow,
} from 'lucide-react';
import { Badge, RowActionsMenu } from '../UI/index.jsx';
import { STATUS_LABELS, STATUS_VARIANTS } from './config.js';
import {
  formatFunnelDate,
  getGraph,
  getPreviewSteps,
  getRemainingStepCount,
  getStepSummary,
} from './utils.js';
import { __, sprintf } from '../../lib/i18n.js';

export function FunnelRow({
  funnel,
  isPro,
  onEdit,
  onDuplicate,
  onPublish,
  onDraft,
  onArchive,
  onDelete,
  busy,
}) {
  const status = funnel?.status || 'draft';
  const { nodes } = getGraph(funnel);
  const stepSummary = getStepSummary(nodes);
  const previewSteps = getPreviewSteps(nodes);
  const remainingSteps = getRemainingStepCount(nodes);
  const statusClass = STATUS_LABELS[status] ? status : 'draft';
  const title = funnel?.title || __('Untitled funnel', 'cartlane');
  const updatedLabel = formatFunnelDate(funnel?.updated_at || funnel?.created_at);
  const readOnly = !isPro && Boolean(funnel?.planBlocked || funnel?.freeCompatible === false);

  const menuItems = [
    {
      id: 'duplicate',
      label: __('Duplicate', 'cartlane'),
      icon: <Copy aria-hidden="true" />,
      disabled: busy,
      onSelect: onDuplicate,
    },
    !readOnly && status !== 'active' ? {
      id: 'publish',
      label: __('Publish', 'cartlane'),
      icon: <CheckCircle2 aria-hidden="true" />,
      tone: 'primary',
      disabled: busy,
      onSelect: onPublish,
    } : null,
    !readOnly && status === 'active' ? {
      id: 'draft',
      label: __('Move to draft', 'cartlane'),
      icon: <Archive aria-hidden="true" />,
      disabled: busy,
      onSelect: onDraft,
    } : null,
    status !== 'archived' ? {
      id: 'archive',
      label: __('Archive', 'cartlane'),
      icon: <Archive aria-hidden="true" />,
      disabled: busy,
      onSelect: onArchive,
    } : null,
    {
      id: 'delete',
      label: __('Delete', 'cartlane'),
      icon: <Trash2 aria-hidden="true" />,
      tone: 'danger',
      separatorBefore: true,
      disabled: busy,
      onSelect: onDelete,
    },
  ];


  return (
    <article
      className={`cartlane-funnels-row is-${statusClass}${readOnly ? ' is-plan-locked' : ''}`}
      aria-busy={busy}
    >
      <div className="cartlane-funnels-row__top">
        <div className="cartlane-funnels-row__identity">
          <span className="cartlane-funnels-row__icon" aria-hidden="true">
            <Workflow className="h-4 w-4" />
          </span>
          <div className="cartlane-funnels-row__heading">
            <div className="cartlane-funnels-row__title-line">
              <h3 className="cartlane-funnels-row__title">{title}</h3>
              <StatusBadge status={status} />
              {readOnly ? (
                <Badge variant="neutral" className="cartlane-funnels-capability-badge">
                  <LockKeyhole className="h-3 w-3" aria-hidden="true" />
                  {__('Pro journey', 'cartlane')}
                </Badge>
              ) : null}
            </div>
            <p className="cartlane-funnels-row__meta cartlane-type-meta-xs">
              {sprintf(
                /* translators: %s is the funnel update date. */
                __('Updated %s', 'cartlane'),
                updatedLabel,
              )}
            </p>
          </div>
        </div>

        <div className="cartlane-funnels-row__actions">
          <button
            type="button"
            onClick={onEdit}
            className="cartlane-funnels-edit-button"
            aria-label={sprintf(
              /* translators: %s is the funnel title. */
              readOnly ? __('View %s', 'cartlane') : __('Edit %s', 'cartlane'),
              title,
            )}
          >
            {readOnly ? (
              <Eye className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Edit3 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{readOnly ? __('Details', 'cartlane') : __('Edit', 'cartlane')}</span>
          </button>

          <RowActionsMenu
            ariaLabel={sprintf(
              /* translators: %s is the funnel title. */
              __('More actions for %s', 'cartlane'),
              title,
            )}
            menuLabel={__('Funnel actions', 'cartlane')}
            items={menuItems}
          />
        </div>
      </div>

      {previewSteps.length ? (
        <div className="cartlane-funnels-journey" aria-label={stepSummary}>
          {previewSteps.map((step, index) => (
            <FunnelStepPreview
              key={`${step.key}-${index}`}
              index={index}
              step={step}
            />
          ))}

          {remainingSteps > 0 ? (
            <span className="cartlane-funnels-journey__more">
              {sprintf(
                /* translators: %d is the number of additional funnel steps. */
                __('+%d more', 'cartlane'),
                remainingSteps,
              )}
            </span>
          ) : null}
        </div>
      ) : (
        <div className="cartlane-funnels-journey cartlane-funnels-journey--empty">
          <span>{__('Journey setup pending', 'cartlane')}</span>
        </div>
      )}
    </article>
  );
}

function FunnelStepPreview({ index, step }) {
  const destination = step.pageId > 0
    ? sprintf(
        /* translators: %d is the WordPress page ID used by this funnel step. */
        __('Page #%d', 'cartlane'),
        step.pageId,
      )
    : __('Store route', 'cartlane');

  return (
    <div className="cartlane-funnels-journey__group">
      {index > 0 ? (
        <span className="cartlane-funnels-connector" aria-hidden="true" />
      ) : null}
      <div className={`cartlane-funnels-step is-${step.tone}`}>
        <div className="cartlane-funnels-step__header">
          <span className="cartlane-funnels-step__label cartlane-type-number">
            {sprintf(
              /* translators: %s is the zero-padded funnel step number. */
              __('Step %s', 'cartlane'),
              String(index + 1).padStart(2, '0'),
            )}
          </span>
        </div>
        <strong className="cartlane-funnels-step__name">{step.label}</strong>
        <span className="cartlane-funnels-step__type cartlane-type-meta-xs">
          {destination}
        </span>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <Badge
      variant={STATUS_VARIANTS[status] || 'warning'}
      className="cartlane-funnels-status"
    >
      {STATUS_LABELS[status] || status || __('Draft', 'cartlane')}
    </Badge>
  );
}
