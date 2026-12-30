import { createPattern } from './patterns/Pattern'
import { WorkshopResourceTimelineView } from './patterns/views/WorkshopResourceTimeline'

export type { WorkshopResourceTimelineProps } from './patterns/views/WorkshopResourceTimeline'

/** Deadline / Production. */
export const WorkshopResourceTimeline = createPattern(WorkshopResourceTimelineView)
