import { createPattern } from './patterns/Pattern'
import { CourseCalendarGridView } from './patterns/views/CourseCalendarGrid'

export type { CourseCalendarGridProps } from './patterns/views/CourseCalendarGrid'

/** Calendar / Online learning. */
export const CourseCalendarGrid = createPattern(CourseCalendarGridView)
