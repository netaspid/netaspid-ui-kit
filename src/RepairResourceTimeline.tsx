import { createPattern } from './patterns/Pattern'
import { RepairResourceTimelineView } from './patterns/views/RepairResourceTimeline'

export type { RepairResourceTimelineProps } from './patterns/views/RepairResourceTimeline'

/** Deadline / Repair of machinery. */
export const RepairResourceTimeline = createPattern(RepairResourceTimelineView)
