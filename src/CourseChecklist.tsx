import { createPattern } from './patterns/Pattern'
import { CourseChecklistView } from './patterns/views/CourseChecklist'

export type { CourseChecklistProps } from './patterns/views/CourseChecklist'

/** Completeness check / Online learning. */
export const CourseChecklist = createPattern(CourseChecklistView)
