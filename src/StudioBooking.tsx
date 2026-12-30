import { createPattern } from './patterns/Pattern'
import { StudioBookingView } from './patterns/views/StudioBooking'

export type { StudioBookingProps } from './patterns/views/StudioBooking'

/** Scheduled action / Photo studios. */
export const StudioBooking = createPattern(StudioBookingView)
