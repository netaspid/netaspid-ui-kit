import { createPattern } from './patterns/Pattern'
import { SalonResourceTimelineView } from './patterns/views/SalonResourceTimeline'

export type { SalonResourceTimelineProps } from './patterns/views/SalonResourceTimeline'

/** Timeline / Salons and services. */
export const SalonResourceTimeline = createPattern(SalonResourceTimelineView)
