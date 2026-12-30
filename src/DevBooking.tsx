import { createPattern } from './patterns/Pattern'
import { DevBookingView } from './patterns/views/DevBooking'

export type { DevBookingProps } from './patterns/views/DevBooking'

/** Scheduled action / Development of software. */
export const DevBooking = createPattern(DevBookingView)
