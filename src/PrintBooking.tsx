import { createPattern } from './patterns/Pattern'
import { PrintBookingView } from './patterns/views/PrintBooking'

export type { PrintBookingProps } from './patterns/views/PrintBooking'

/** Scheduled action / Printing. */
export const PrintBooking = createPattern(PrintBookingView)
