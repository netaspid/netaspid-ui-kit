import { createPattern } from './patterns/Pattern'
import { VenueResourceTimelineView } from './patterns/views/VenueResourceTimeline'

export type { VenueResourceTimelineProps } from './patterns/views/VenueResourceTimeline'

/** Timeline / Tickets and events. */
export const VenueResourceTimeline = createPattern(VenueResourceTimelineView)
