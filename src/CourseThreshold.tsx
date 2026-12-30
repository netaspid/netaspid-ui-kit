import { createPattern } from './patterns/Pattern'
import { CourseThresholdView } from './patterns/views/CourseThreshold'

export type { CourseThresholdProps } from './patterns/views/CourseThreshold'

/** Threshold check / Online learning. */
export const CourseThreshold = createPattern(CourseThresholdView)
