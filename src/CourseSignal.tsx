import { createPattern } from './patterns/Pattern'
import { CourseSignalView } from './patterns/views/CourseSignal'

export type { CourseSignalProps } from './patterns/views/CourseSignal'

/** Analytics dashboard / Online learning. */
export const CourseSignal = createPattern(CourseSignalView)
