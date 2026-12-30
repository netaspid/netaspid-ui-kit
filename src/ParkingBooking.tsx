import { createPattern } from './patterns/Pattern'
import { ParkingBookingView } from './patterns/views/ParkingBooking'

export type { ParkingBookingProps } from './patterns/views/ParkingBooking'

/** Scheduled action / Parking. */
export const ParkingBooking = createPattern(ParkingBookingView)
