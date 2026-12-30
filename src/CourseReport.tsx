import { createPattern } from './patterns/Pattern'
import { CourseReportView } from './patterns/views/CourseReport'

export type { CourseReportProps } from './patterns/views/CourseReport'

/** Export report / Online learning. */
export const CourseReport = createPattern(CourseReportView)
