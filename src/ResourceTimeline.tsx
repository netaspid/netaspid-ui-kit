import { createPattern } from './patterns/Pattern'
import { ResourceTimelineView } from './patterns/views/ResourceTimeline'

export type { ResourceTimelineProps } from './patterns/views/ResourceTimeline'

/** Reservations. */
export const ResourceTimeline = createPattern(ResourceTimelineView)
