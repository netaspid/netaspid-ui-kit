import { createPattern } from './patterns/Pattern'
import { CourseRelationView } from './patterns/views/CourseRelation'

export type { CourseRelationProps } from './patterns/views/CourseRelation'

/** Related item / Online learning. */
export const CourseRelation = createPattern(CourseRelationView)
