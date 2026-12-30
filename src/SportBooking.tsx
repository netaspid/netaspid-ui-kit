import { createPattern } from './patterns/Pattern'
import { SportBookingView } from './patterns/views/SportBooking'

export type { SportBookingProps } from './patterns/views/SportBooking'

/** Scheduled action / Sports clubs. */
export const SportBooking = createPattern(SportBookingView)
