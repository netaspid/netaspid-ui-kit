import { createPattern } from './patterns/Pattern'
import { RentalBookingView } from './patterns/views/RentalBooking'

export type { RentalBookingProps } from './patterns/views/RentalBooking'

/** Scheduled action / Rental of equipment. */
export const RentalBooking = createPattern(RentalBookingView)
