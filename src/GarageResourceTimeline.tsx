import { createPattern } from './patterns/Pattern'
import { GarageResourceTimelineView } from './patterns/views/GarageResourceTimeline'

export type { GarageResourceTimelineProps } from './patterns/views/GarageResourceTimeline'

/** Timeline / Autoservice. */
export const GarageResourceTimeline = createPattern(GarageResourceTimelineView)
