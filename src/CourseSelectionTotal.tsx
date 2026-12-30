import { createPattern } from './patterns/Pattern'
import { CourseSelectionTotalView } from './patterns/views/CourseSelectionTotal'

export type { CourseSelectionTotalProps } from './patterns/views/CourseSelectionTotal'

/** Selection total / Online learning. */
export const CourseSelectionTotal = createPattern(CourseSelectionTotalView)
