import { createPattern } from './patterns/Pattern'
import { SalonBookingView } from './patterns/views/SalonBooking'

export type { SalonBookingProps } from './patterns/views/SalonBooking'

/** Scheduled action / Salons and services. */
export const SalonBooking = createPattern(SalonBookingView)
