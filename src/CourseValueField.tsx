import { createPattern } from './patterns/Pattern'
import { CourseValueFieldView } from './patterns/views/CourseValueField'

export type { CourseValueFieldProps } from './patterns/views/CourseValueField'

/** Baseline deviation / Online learning. */
export const CourseValueField = createPattern(CourseValueFieldView)
