import { createPattern } from './patterns/Pattern'
import { CourseMetricView } from './patterns/views/CourseMetric'

export type { CourseMetricProps } from './patterns/views/CourseMetric'

/** Period indicator / Online learning. */
export const CourseMetric = createPattern(CourseMetricView)
