import { createPattern } from './patterns/Pattern'
import { CourseResourceTimelineView } from './patterns/views/CourseResourceTimeline'

export type { CourseResourceTimelineProps } from './patterns/views/CourseResourceTimeline'

/** Timeline / Online learning. */
export const CourseResourceTimeline = createPattern(CourseResourceTimelineView)
