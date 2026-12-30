import { createPattern } from './patterns/Pattern'
import { EstateBookingView } from './patterns/views/EstateBooking'

export type { EstateBookingProps } from './patterns/views/EstateBooking'

/** Scheduled action / Real estate. */
export const EstateBooking = createPattern(EstateBookingView)
