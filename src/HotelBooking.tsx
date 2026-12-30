import { createPattern } from './patterns/Pattern'
import { HotelBookingView } from './patterns/views/HotelBooking'

export type { HotelBookingProps } from './patterns/views/HotelBooking'

/** Scheduled action / Hotels. */
export const HotelBooking = createPattern(HotelBookingView)
