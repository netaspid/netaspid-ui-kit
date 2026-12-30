import { createPattern } from './patterns/Pattern'
import { AirBookingView } from './patterns/views/AirBooking'

export type { AirBookingProps } from './patterns/views/AirBooking'

/** Scheduled action / Air quality. */
export const AirBooking = createPattern(AirBookingView)
