import { createPattern } from './patterns/Pattern'
import { BuildBookingView } from './patterns/views/BuildBooking'

export type { BuildBookingProps } from './patterns/views/BuildBooking'

/** Scheduled action / Assembling systems. */
export const BuildBooking = createPattern(BuildBookingView)
