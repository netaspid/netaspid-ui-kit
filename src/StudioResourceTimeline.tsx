import { createPattern } from './patterns/Pattern'
import { StudioResourceTimelineView } from './patterns/views/StudioResourceTimeline'

export type { StudioResourceTimelineProps } from './patterns/views/StudioResourceTimeline'

/** Timeline / Photo studios. */
export const StudioResourceTimeline = createPattern(StudioResourceTimelineView)
