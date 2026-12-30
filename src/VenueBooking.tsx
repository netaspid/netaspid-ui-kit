import { createPattern } from './patterns/Pattern'
import { VenueBookingView } from './patterns/views/VenueBooking'

export type { VenueBookingProps } from './patterns/views/VenueBooking'

/** Scheduled action / Tickets and events. */
export const VenueBooking = createPattern(VenueBookingView)
