import { GitCompareArrows, Layers3, SearchCheck } from 'lucide-react';
import { __, sprintf } from '../../lib/i18n.js';
import { AnalyticsDisclosure } from './AnalyticsDisclosure.jsx';
import { InvestigationInsights } from './InvestigationInsights.jsx';
import { InvestigationOverview } from './InvestigationOverview.jsx';
import { RelatedObjectsPanel } from './RelatedObjectsPanel.jsx';
import { SimilarSessionsPanel } from './SimilarSessionsPanel.jsx';

export function InvestigationPanel({ investigation, onSelectEvent }) {
  const summary = investigation?.summary || {};

  if (!summary.available) {
    return (
      <section className="cartlane-analytics-event-section cartlane-analytics-investigation cartlane-analytics-intelligence-empty">
        <strong>{__('Investigation workspace', 'cartlane')}</strong>
        <p>{__('Investigation signals are unavailable for this event.', 'cartlane')}</p>
      </section>
    );
  }

  const similarCount = Number(summary.similar_sessions || 0);
  const objectCount = Array.isArray(investigation?.related_objects?.items) ? investigation.related_objects.items.length : 0;

  return (
    <section className="cartlane-analytics-event-section cartlane-analytics-investigation is-primary" aria-labelledby="cartlaneInvestigationTitle">
      <div className="cartlane-analytics-event-section__head cartlane-analytics-investigation__head">
        <div>
          <div id="cartlaneInvestigationTitle" className="cartlane-analytics-event-section__title cartlane-type-label">
            <SearchCheck className="h-4 w-4" aria-hidden="true" />
            {__('Investigation workspace', 'cartlane')}
          </div>
          <p>{__('What matters, why it matters and where to look next.', 'cartlane')}</p>
        </div>
        <span className={`cartlane-analytics-investigation__status is-${summary.health_status || 'issue'}`}>
          {healthStatusLabel(summary.health_status)}
        </span>
      </div>

      <InvestigationOverview
        health={investigation.event_health}
        revenue={investigation.revenue_impact}
      />
      <InvestigationInsights insights={investigation.insights} />

      <div className="cartlane-analytics-investigation__secondary">
        <AnalyticsDisclosure
          title={__('Similar sessions', 'cartlane')}
          description={similarSessionsDescription(investigation.similar_sessions)}
          badge={similarCount.toLocaleString()}
          icon={GitCompareArrows}
        >
          <SimilarSessionsPanel sessions={investigation.similar_sessions} onSelectEvent={onSelectEvent} compact />
        </AnalyticsDisclosure>
        <AnalyticsDisclosure
          title={__('Related records', 'cartlane')}
          description={__('Orders, customers, offers and products', 'cartlane')}
          badge={objectCount.toLocaleString()}
          icon={Layers3}
        >
          <RelatedObjectsPanel objects={investigation.related_objects} compact />
        </AnalyticsDisclosure>
      </div>
    </section>
  );
}

function healthStatusLabel(status) {
  return ({
    healthy: __('Healthy', 'cartlane'),
    attention: __('Needs attention', 'cartlane'),
    issue: __('Investigation issue', 'cartlane')
  })[status] || __('Investigation issue', 'cartlane');
}

function similarSessionsDescription(sessions) {
  if (!sessions?.available) return __('No recent comparison available', 'cartlane');

  const population = Number(sessions.population_count ?? sessions.count ?? 0);
  if (!sessions.sample_sufficient) {
    return sprintf(
      /* translators: %s is the number of comparable analytics sessions. */
      __('%s comparable sessions · limited sample', 'cartlane'),
      population.toLocaleString()
    );
  }

  return sprintf(
    /* translators: 1: comparable-session population, 2: completion percentage. */
    __('%1$s sessions · %2$s completed', 'cartlane'),
    population.toLocaleString(),
    `${Number(sessions.population_conversion_rate ?? sessions.conversion_rate ?? 0).toLocaleString()}%`
  );
}
