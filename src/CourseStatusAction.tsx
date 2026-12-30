import { createPattern } from './patterns/Pattern'
import { CourseStatusActionView } from './patterns/views/CourseStatusAction'

export type { CourseStatusActionProps } from './patterns/views/CourseStatusAction'

/** Status action / Online learning. */
export const CourseStatusAction = createPattern(CourseStatusActionView)
