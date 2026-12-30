import { createPattern } from './patterns/Pattern'
import { CourseChangesView } from './patterns/views/CourseChanges'

export type { CourseChangesProps } from './patterns/views/CourseChanges'

/** Change preview / Online learning. */
export const CourseChanges = createPattern(CourseChangesView)
