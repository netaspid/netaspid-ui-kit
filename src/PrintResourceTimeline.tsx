import { createPattern } from './patterns/Pattern'
import { PrintResourceTimelineView } from './patterns/views/PrintResourceTimeline'

export type { PrintResourceTimelineProps } from './patterns/views/PrintResourceTimeline'

/** Deadline / Printing. */
export const PrintResourceTimeline = createPattern(PrintResourceTimelineView)
