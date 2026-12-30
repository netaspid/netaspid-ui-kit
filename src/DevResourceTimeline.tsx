import { createPattern } from './patterns/Pattern'
import { DevResourceTimelineView } from './patterns/views/DevResourceTimeline'

export type { DevResourceTimelineProps } from './patterns/views/DevResourceTimeline'

/** Deadline / Development of software. */
export const DevResourceTimeline = createPattern(DevResourceTimelineView)
