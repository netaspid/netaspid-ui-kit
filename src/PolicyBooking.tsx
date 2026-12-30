import { createPattern } from './patterns/Pattern'
import { PolicyBookingView } from './patterns/views/PolicyBooking'

export type { PolicyBookingProps } from './patterns/views/PolicyBooking'

/** Scheduled action / Insurance. */
export const PolicyBooking = createPattern(PolicyBookingView)
