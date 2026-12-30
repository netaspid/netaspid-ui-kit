import { createPattern } from './patterns/Pattern'
import { GarageBookingView } from './patterns/views/GarageBooking'

export type { GarageBookingProps } from './patterns/views/GarageBooking'

/** Scheduled action / Autoservice. */
export const GarageBooking = createPattern(GarageBookingView)
