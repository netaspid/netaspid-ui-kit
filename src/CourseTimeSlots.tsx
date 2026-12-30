import { createPattern } from './patterns/Pattern'
import { CourseTimeSlotsView } from './patterns/views/CourseTimeSlots'

export type { CourseTimeSlotsProps } from './patterns/views/CourseTimeSlots'

/** Slots / Online learning. */
export const CourseTimeSlots = createPattern(CourseTimeSlotsView)
