import { createPattern } from './patterns/Pattern'
import { CourseShareView } from './patterns/views/CourseShare'

export type { CourseShareProps } from './patterns/views/CourseShare'

/** Metric breakdown / Online learning. */
export const CourseShare = createPattern(CourseShareView)
