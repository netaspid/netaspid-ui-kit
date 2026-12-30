import { createPattern } from './patterns/Pattern'
import { GrantBookingView } from './patterns/views/GrantBooking'

export type { GrantBookingProps } from './patterns/views/GrantBooking'

/** Scheduled action / Grants. */
export const GrantBooking = createPattern(GrantBookingView)
