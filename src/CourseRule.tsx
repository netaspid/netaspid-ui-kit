import { createPattern } from './patterns/Pattern'
import { CourseRuleView } from './patterns/views/CourseRule'

export type { CourseRuleProps } from './patterns/views/CourseRule'

/** Selection rule / Online learning. */
export const CourseRule = createPattern(CourseRuleView)
