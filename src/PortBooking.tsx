import { createPattern } from './patterns/Pattern'
import { PortBookingView } from './patterns/views/PortBooking'

export type { PortBookingProps } from './patterns/views/PortBooking'

/** Scheduled action / Maritime logistics. */
export const PortBooking = createPattern(PortBookingView)
