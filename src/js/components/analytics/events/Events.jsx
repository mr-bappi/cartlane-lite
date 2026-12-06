export { ActivityRow, RecentEventsPanel, RecentEventsTable } from './EventTable.jsx';
export { EventDrawer } from './IntelligenceDrawer.jsx';

import {
  TOP_LEVEL_KEYS,
  eventContextRows,
  eventMetadata,
  eventMetadataRows,
  eventReference,
  getRelatedRecord
} from './details.js';

export const analyticsEventInternals = {
  eventMetadata,
  eventReference,
  eventContextRows,
  eventMetadataRows,
  getRelatedRecord,
  TOP_LEVEL_KEYS
};
