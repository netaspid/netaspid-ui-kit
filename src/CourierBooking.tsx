import { createPattern } from './patterns/Pattern'
import { CourierBookingView } from './patterns/views/CourierBooking'

export type { CourierBookingProps } from './patterns/views/CourierBooking'

/** Scheduled action / Courier delivery. */
export const CourierBooking = createPattern(CourierBookingView)
