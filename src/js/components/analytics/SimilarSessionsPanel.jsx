import { ArrowRight, GitCompareArrows, UsersRound } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { formatDate, formatMoney, formatPercent } from './utils.js';

export function SimilarSessionsPanel({ sessions, onSelectEvent, compact = false }) {
  const items = Array.isArray(sessions?.preview_items)
    ? sessions.preview_items
    : (Array.isArray(sessions?.items) ? sessions.items : []);

  return (
    <section className="cartlane-analytics-investigation-block" aria-labelledby={compact ? undefined : "cartlaneSimilarSessionsTitle"}>
      {!compact ? <div className="cartlane-analytics-investigation-block__title is-spread">
        <span>
          <UsersRound className="h-4 w-4" aria-hidden="true" />
          <h3 id="cartlaneSimilarSessionsTitle">{__('Similar sessions', 'cartlane')}</h3>
        </span>
        {sessions?.available ? <em>{populationSummary(sessions)}</em> : null}
      </div> : null}

      {items.length ? (
        <ul className="cartlane-analytics-similar-sessions" aria-label={__('Comparable analytics sessions', 'cartlane')}>
          {items.map((item) => (
            <li key={item.session_id}>
              <button
                type="button"
                onClick={() => onSelectEvent?.(item.representative_event)}
                aria-label={sprintf(
                  /* translators: %s is a shortened analytics session reference. */
                  __('Investigate session %s', 'cartlane'),
                  item.session_reference
                )}
              >
                <span className="cartlane-analytics-similar-sessions__icon"><GitCompareArrows className="h-4 w-4" aria-hidden="true" /></span>
                <span className="cartlane-analytics-similar-sessions__body">
                  <strong>{item.session_reference}</strong>
                  <small>{formatDate(item.started_at)} · {Number(item.total_events || 0).toLocaleString()} {__('events', 'cartlane')}</small>
                  <span>{matchLabels(item.match_keys).join(' · ')}</span>
                </span>
                <span className="cartlane-analytics-similar-sessions__result">
                  <em className={item.completed ? 'is-completed' : 'is-open'}>{item.completed ? __('Completed', 'cartlane') : __('Open', 'cartlane')}</em>
                  <strong>{formatMoney(item.recorded_revenue || 0)}</strong>
                  <small>{Number(item.score || 0)}% {__('match', 'cartlane')}</small>
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="cartlane-analytics-investigation-empty">
          <strong>{sessions?.available ? __('Comparable-session preview unavailable', 'cartlane') : __('No comparable sessions found', 'cartlane')}</strong>
          <p>{sessions?.available
            ? __('Population metrics are available, but no recent session preview could be loaded.', 'cartlane')
            : __('Comparable sessions appear after the same event type is recorded in other recent sessions.', 'cartlane')}</p>
        </div>
      )}
    </section>
  );
}

function populationSummary(sessions) {
  const count = Number(sessions?.population_count ?? sessions?.count ?? 0);
  const rate = Number(sessions?.population_conversion_rate ?? sessions?.conversion_rate ?? 0);

  if (!sessions?.sample_sufficient) {
    return sprintf(
      /* translators: %s is the number of comparable analytics sessions. */
      __('%s sessions · limited sample', 'cartlane'),
      count.toLocaleString()
    );
  }

  return sprintf(
    /* translators: 1: comparable-session completion percentage, 2: comparable-session population. */
    __('%1$s completed · %2$s sessions', 'cartlane'),
    formatPercent(rate),
    count.toLocaleString()
  );
}

function matchLabels(keys) {
  const labels = {
    same_event_type: __('Same event', 'cartlane'),
    same_outcome: __('Same outcome', 'cartlane'),
    same_device: __('Same device', 'cartlane'),
    same_source: __('Same source', 'cartlane')
  };

  return (Array.isArray(keys) ? keys : []).map((key) => labels[key]).filter(Boolean);
}

export const similarSessionsInternals = { matchLabels, populationSummary };
