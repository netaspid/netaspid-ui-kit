import { createPattern } from './patterns/Pattern'
import { FieldBookingView } from './patterns/views/FieldBooking'

export type { FieldBookingProps } from './patterns/views/FieldBooking'

/** Scheduled action / On-site service. */
export const FieldBooking = createPattern(FieldBookingView)
