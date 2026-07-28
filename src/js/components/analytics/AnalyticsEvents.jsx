export { ActivityRow, RecentEventsPanel, RecentEventsTable } from './AnalyticsEventTable.jsx';
export { EventDrawer } from './EventIntelligenceDrawer.jsx';

import {
  TOP_LEVEL_KEYS,
  eventContextRows,
  eventMetadata,
  eventMetadataRows,
  eventReference,
  getRelatedRecord
} from './eventDetails.js';

export const analyticsEventInternals = {
  eventMetadata,
  eventReference,
  eventContextRows,
  eventMetadataRows,
  getRelatedRecord,
  TOP_LEVEL_KEYS
};
