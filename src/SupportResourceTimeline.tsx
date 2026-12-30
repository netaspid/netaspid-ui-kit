import { createPattern } from './patterns/Pattern'
import { SupportResourceTimelineView } from './patterns/views/SupportResourceTimeline'

export type { SupportResourceTimelineProps } from './patterns/views/SupportResourceTimeline'

/** Deadline / Support. */
export const SupportResourceTimeline = createPattern(SupportResourceTimelineView)
