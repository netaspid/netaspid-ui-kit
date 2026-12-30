import { createPattern } from './patterns/Pattern'
import { OnboardResourceTimelineView } from './patterns/views/OnboardResourceTimeline'

export type { OnboardResourceTimelineProps } from './patterns/views/OnboardResourceTimeline'

/** Deadline / Staff adaptation. */
export const OnboardResourceTimeline = createPattern(OnboardResourceTimelineView)
