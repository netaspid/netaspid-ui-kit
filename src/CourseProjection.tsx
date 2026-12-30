import { createPattern } from './patterns/Pattern'
import { CourseProjectionView } from './patterns/views/CourseProjection'

export type { CourseProjectionProps } from './patterns/views/CourseProjection'

/** Period forecast / Online learning. */
export const CourseProjection = createPattern(CourseProjectionView)
