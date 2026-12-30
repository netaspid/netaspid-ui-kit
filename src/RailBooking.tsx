import { createPattern } from './patterns/Pattern'
import { RailBookingView } from './patterns/views/RailBooking'

export type { RailBookingProps } from './patterns/views/RailBooking'

/** Scheduled action / The railway. */
export const RailBooking = createPattern(RailBookingView)
