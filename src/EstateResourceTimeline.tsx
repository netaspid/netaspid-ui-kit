import { createPattern } from './patterns/Pattern'
import { EstateResourceTimelineView } from './patterns/views/EstateResourceTimeline'

export type { EstateResourceTimelineProps } from './patterns/views/EstateResourceTimeline'

/** Deadline / Real estate. */
export const EstateResourceTimeline = createPattern(EstateResourceTimelineView)
