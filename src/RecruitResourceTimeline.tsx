import { createPattern } from './patterns/Pattern'
import { RecruitResourceTimelineView } from './patterns/views/RecruitResourceTimeline'

export type { RecruitResourceTimelineProps } from './patterns/views/RecruitResourceTimeline'

/** Deadline / Staff selection. */
export const RecruitResourceTimeline = createPattern(RecruitResourceTimelineView)
