import { createPattern } from './patterns/Pattern'
import { CourseBookingView } from './patterns/views/CourseBooking'

export type { CourseBookingProps } from './patterns/views/CourseBooking'

/** Scheduled action / Online learning. */
export const CourseBooking = createPattern(CourseBookingView)
