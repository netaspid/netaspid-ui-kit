import { createPattern } from './patterns/Pattern'
import { MotionTimelineView } from './patterns/views/MotionTimeline'

export type { MotionTimelineProps } from './patterns/views/MotionTimeline'

/** Movement. */
export const MotionTimeline = createPattern(MotionTimelineView)
